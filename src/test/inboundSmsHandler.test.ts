import { describe, it, expect, vi } from "vitest";
import {
  handleInboundSms,
  type SmsRepository,
} from "../../supabase/functions/inbound-sms/handler";
import type { ClassificationResult } from "../../supabase/functions/_shared/classifyMessage";

function twilioFormBody(fields: Record<string, string>): string {
  return new URLSearchParams(fields).toString();
}

function makeRequest(fields: Record<string, string>): Request {
  return new Request("http://localhost/inbound-sms", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: twilioFormBody(fields),
  });
}

function createMockRepo(overrides: Partial<SmsRepository> = {}): SmsRepository {
  return {
    upsertClient: vi.fn().mockResolvedValue({
      id: "client-1",
      phone_number: "+15551234567",
    }),
    insertInboundMessage: vi.fn().mockResolvedValue({
      message: {
        id: "msg-1",
        client_id: "client-1",
        twilio_message_sid: "SM123",
      },
      duplicate: false,
    }),
    insertRiskFlag: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}

const mockClassification: ClassificationResult = {
  inputText: "hello",
  riskScore: 0,
  matchedSignals: [],
  model: "test-model",
};

describe("handleInboundSms", () => {
  it("stores client, message, and risk flag on valid inbound SMS", async () => {
    const repository = createMockRepo();
    const classify = vi.fn().mockResolvedValue(mockClassification);

    const response = await handleInboundSms(
      makeRequest({
        From: "+15551234567",
        Body: "hello",
        MessageSid: "SM123",
      }),
      { twilioAuthToken: "token", webhookUrl: "http://localhost/inbound-sms" },
      {
        geminiApiKey: "gemini-key",
        repository,
        classify,
        skipSignatureValidation: true,
      },
    );

    expect(response.status).toBe(200);
    expect(repository.upsertClient).toHaveBeenCalledWith("+15551234567");
    expect(repository.insertInboundMessage).toHaveBeenCalledWith({
      clientId: "client-1",
      body: "hello",
      twilioMessageSid: "SM123",
    });
    expect(classify).toHaveBeenCalledWith("hello", {
      apiKey: "gemini-key",
      fetchImpl: undefined,
    });
    expect(repository.insertRiskFlag).toHaveBeenCalledWith({
      messageId: "msg-1",
      inputText: "hello",
      riskScore: 0,
      matchedSignals: [],
      model: "test-model",
    });
  });

  it("returns 400 when From is missing", async () => {
    const repository = createMockRepo();
    const response = await handleInboundSms(
      makeRequest({ Body: "hello", MessageSid: "SM123" }),
      { twilioAuthToken: "token", webhookUrl: "http://localhost/inbound-sms" },
      {
        geminiApiKey: "gemini-key",
        repository,
        skipSignatureValidation: true,
      },
    );

    expect(response.status).toBe(400);
    expect(repository.upsertClient).not.toHaveBeenCalled();
  });

  it("still persists message and logs risk flag for empty Body", async () => {
    const repository = createMockRepo();
    const classify = vi.fn().mockResolvedValue({
      inputText: "",
      riskScore: 0,
      matchedSignals: [],
      model: "skipped-empty",
    });

    const response = await handleInboundSms(
      makeRequest({ From: "+15551234567", Body: "", MessageSid: "SM-empty" }),
      { twilioAuthToken: "token", webhookUrl: "http://localhost/inbound-sms" },
      {
        geminiApiKey: "gemini-key",
        repository,
        classify,
        skipSignatureValidation: true,
      },
    );

    expect(response.status).toBe(200);
    expect(repository.insertInboundMessage).toHaveBeenCalledWith({
      clientId: "client-1",
      body: "",
      twilioMessageSid: "SM-empty",
    });
    expect(classify).toHaveBeenCalledWith("", expect.any(Object));
    expect(repository.insertRiskFlag).toHaveBeenCalled();
  });

  it("skips classification when Twilio MessageSid is duplicate", async () => {
    const repository = createMockRepo({
      insertInboundMessage: vi.fn().mockResolvedValue({
        message: {
          id: "msg-dup",
          client_id: "client-1",
          twilio_message_sid: "SM-dup",
        },
        duplicate: true,
      }),
    });
    const classify = vi.fn();

    const response = await handleInboundSms(
      makeRequest({
        From: "+15551234567",
        Body: "repeat",
        MessageSid: "SM-dup",
      }),
      { twilioAuthToken: "token", webhookUrl: "http://localhost/inbound-sms" },
      {
        geminiApiKey: "gemini-key",
        repository,
        classify,
        skipSignatureValidation: true,
      },
    );

    expect(response.status).toBe(200);
    expect(classify).not.toHaveBeenCalled();
    expect(repository.insertRiskFlag).not.toHaveBeenCalled();
  });
});
