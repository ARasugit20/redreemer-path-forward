import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";
import { handleInboundSms, type SmsRepository } from "./handler.ts";

function requireEnv(name: string): string {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`Missing required env: ${name}`);
  return value;
}

function createRepository(supabaseUrl: string, serviceRoleKey: string): SmsRepository {
  const supabase = createClient(supabaseUrl, serviceRoleKey);

  return {
    async upsertClient(phoneNumber: string) {
      const { data, error } = await supabase
        .from("clients")
        .upsert({ phone_number: phoneNumber }, { onConflict: "phone_number" })
        .select("id, phone_number")
        .single();

      if (error) throw error;
      return data;
    },

    async insertInboundMessage({ clientId, body, twilioMessageSid }) {
      if (twilioMessageSid) {
        const { data: existing } = await supabase
          .from("messages")
          .select("id, client_id, twilio_message_sid")
          .eq("twilio_message_sid", twilioMessageSid)
          .maybeSingle();

        if (existing) {
          return { message: existing, duplicate: true };
        }
      }

      const { data, error } = await supabase
        .from("messages")
        .insert({
          client_id: clientId,
          direction: "inbound",
          body,
          twilio_message_sid: twilioMessageSid,
        })
        .select("id, client_id, twilio_message_sid")
        .single();

      if (error) {
        if (error.code === "23505" && twilioMessageSid) {
          const { data: existing } = await supabase
            .from("messages")
            .select("id, client_id, twilio_message_sid")
            .eq("twilio_message_sid", twilioMessageSid)
            .single();
          if (existing) return { message: existing, duplicate: true };
        }
        throw error;
      }

      return { message: data, duplicate: false };
    },

    async insertRiskFlag(input) {
      const { error } = await supabase.from("risk_flags").insert({
        message_id: input.messageId,
        input_text: input.inputText,
        risk_score: input.riskScore,
        matched_signals: input.matchedSignals,
        model: input.model,
      });
      if (error) throw error;
    },
  };
}

Deno.serve(async (req: Request) => {
  try {
    const supabaseUrl = requireEnv("SUPABASE_URL");
    const serviceRoleKey = requireEnv("SUPABASE_SERVICE_ROLE_KEY");
    const geminiApiKey = requireEnv("GEMINI_API_KEY");
    const twilioAuthToken = requireEnv("TWILIO_AUTH_TOKEN");
    const webhookUrl = requireEnv("TWILIO_WEBHOOK_URL");

    const repository = createRepository(supabaseUrl, serviceRoleKey);

    return await handleInboundSms(
      req,
      { twilioAuthToken, webhookUrl },
      {
        geminiApiKey,
        repository,
      },
    );
  } catch (err) {
    console.error("[inbound-sms] fatal:", err);
    return new Response("Internal server error", { status: 500 });
  }
});
