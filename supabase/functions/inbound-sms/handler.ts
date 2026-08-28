import {
  classifyMessage,
  type ClassificationResult,
} from "../_shared/classifyMessage.ts";

export interface StoredClient {
  id: string;
  phone_number: string;
}

export interface StoredMessage {
  id: string;
  client_id: string;
  twilio_message_sid: string | null;
}

export interface SmsRepository {
  upsertClient(phoneNumber: string): Promise<StoredClient>;
  insertInboundMessage(input: {
    clientId: string;
    body: string;
    twilioMessageSid: string | null;
  }): Promise<{ message: StoredMessage; duplicate: boolean }>;
  insertRiskFlag(input: {
    messageId: string;
    inputText: string;
    riskScore: number;
    matchedSignals: string[];
    model: string;
  }): Promise<void>;
}

export interface InboundSmsHandlerDeps {
  geminiApiKey: string;
  repository: SmsRepository;
  classify?: typeof classifyMessage;
  fetchImpl?: typeof fetch;
  skipSignatureValidation?: boolean;
}

export interface InboundSmsEnv {
  twilioAuthToken: string;
  webhookUrl: string;
}

function twiml(message: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?><Response>${message}</Response>`;
}

function xmlResponse(body: string, status = 200): Response {
  return new Response(body, {
    status,
    headers: { "Content-Type": "text/xml" },
  });
}

export async function handleInboundSms(
  request: Request,
  env: InboundSmsEnv,
  deps: InboundSmsHandlerDeps,
): Promise<Response> {
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/x-www-form-urlencoded")) {
    return new Response("Unsupported content type", { status: 415 });
  }

  const formData = await request.formData();
  const params: Record<string, string> = {};
  formData.forEach((value, key) => {
    params[key] = String(value);
  });

  if (!deps.skipSignatureValidation) {
    const signature = request.headers.get("X-Twilio-Signature");
    const { validateTwilioSignature } = await import("../_shared/twilioSignature.ts");
    const valid = await validateTwilioSignature(
      env.twilioAuthToken,
      signature,
      env.webhookUrl,
      params,
    );
    if (!valid) {
      return new Response("Invalid Twilio signature", { status: 403 });
    }
  }

  const from = params.From?.trim();
  if (!from) {
    return new Response("Missing From", { status: 400 });
  }

  const body = params.Body ?? "";
  const messageSid = params.MessageSid?.trim() || null;

  const client = await deps.repository.upsertClient(from);
  const { message, duplicate } = await deps.repository.insertInboundMessage({
    clientId: client.id,
    body,
    twilioMessageSid: messageSid,
  });

  if (duplicate) {
    return xmlResponse(twiml(""));
  }

  const classifyFn = deps.classify ?? classifyMessage;
  let classification: ClassificationResult;

  try {
    classification = await classifyFn(body, {
      apiKey: deps.geminiApiKey,
      fetchImpl: deps.fetchImpl,
    });
  } catch (err) {
    console.error("[inbound-sms] classification failed:", err);
    classification = {
      inputText: body.trim(),
      riskScore: 0,
      matchedSignals: [],
      model: "classification-error",
    };
  }

  await deps.repository.insertRiskFlag({
    messageId: message.id,
    inputText: classification.inputText,
    riskScore: classification.riskScore,
    matchedSignals: classification.matchedSignals,
    model: classification.model,
  });

  return xmlResponse(twiml(""));
}
