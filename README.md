# Redreemer Path Forward

SMS-first support for people on an independence pathway — **this repo is a frontend prototype with one real backend slice**: inbound Twilio SMS → Supabase persistence → Gemini risk classification → auditable `risk_flags` log.

**Small and true beats big and fake.** No Auth0, ElevenLabs, outbound SMS, or full caseworker CRM in this repo yet.

---

## Architecture (what is actually implemented)

```mermaid
flowchart LR
  Phone[UserPhone] --> Twilio[TwilioInboundSMS]
  Twilio --> Edge[SupabaseEdgeFunction]
  Edge --> Verify[TwilioSignatureValidation]
  Verify --> Clients[(clients)]
  Verify --> Messages[(messages)]
  Messages --> Gemini[Gemini2_5Flash]
  Gemini --> Risk[(risk_flags)]
```

| Component | Status |
|-----------|--------|
| Vite + React + TS landing/dashboard UI | **Mock data only** — not wired to Supabase |
| Supabase tables `clients`, `messages`, `risk_flags` | **Real** (migration file) |
| Edge Function `inbound-sms` | **Real** — stores SMS + classifies |
| Gemini `classifyMessage(text)` | **Real** — 3 named signals, logged to `risk_flags` |
| Twilio inbound webhook | **Real** — signature-validated |
| Outbound SMS replies | **Not implemented** |
| Auth / caseworker login | **Not implemented** |

---

## Risk signals (exactly three)

Gemini returns which of these apply; score is computed locally from fixed weights:

| Signal | Meaning | Weight |
|--------|---------|--------|
| `urgency_language` | Extreme urgency, threats, coercion, panic | +40 |
| `payment_info_request` | Asks for card, bank, routing, SSN, PIN, wire | +35 |
| `unsolicited_loan_offer` | Unsolicited payday/title/cash-advance offers | +25 |

**Score** = sum of matched weights, capped at **100**. Every classification is inserted into `risk_flags` with `input_text`, `risk_score`, `matched_signals`, and `model` — this table is your eval audit trail.

---

## Database schema

Migration: [`supabase/migrations/0001_sms_risk_schema.sql`](supabase/migrations/0001_sms_risk_schema.sql)

- **`clients`** — unique `phone_number` (Twilio `From`)
- **`messages`** — `client_id`, `direction` (`inbound`/`outbound`), `body`, unique `twilio_message_sid`
- **`risk_flags`** — `message_id`, `input_text`, `risk_score`, `matched_signals[]`, `model`

RLS is enabled with **no anon policies**; the Edge Function writes using the **service role** key.

---

## Local setup

### Prerequisites

- Node.js 18+
- [Supabase CLI](https://supabase.com/docs/guides/cli)
- Docker (for `supabase start`)
- Twilio account + Gemini API key (for live webhook only)

### 1. Frontend (mock UI)

```bash
npm install
npm run dev          # http://localhost:8080 (Vite default may vary)
```

The dashboard and landing stats use **static/mock content**. They do **not** read from Supabase.

### 2. Supabase + migration

```bash
supabase start
supabase db reset    # applies supabase/migrations/*.sql
```

### 3. Edge Function secrets

Copy [`supabase/functions/.env.example`](supabase/functions/.env.example) and set via CLI:

```bash
supabase secrets set SUPABASE_URL=... \
  SUPABASE_SERVICE_ROLE_KEY=... \
  GEMINI_API_KEY=... \
  TWILIO_AUTH_TOKEN=... \
  TWILIO_WEBHOOK_URL=https://YOUR_PROJECT.supabase.co/functions/v1/inbound-sms
```

`TWILIO_WEBHOOK_URL` must match the **exact** URL configured in Twilio (used for signature validation).

### 4. Run function locally

```bash
supabase functions serve inbound-sms --env-file supabase/functions/.env.local
```

Expose with ngrok if testing Twilio:

```bash
ngrok http 54321
# Point Twilio webhook to your deployed function URL or ngrok + /functions/v1/inbound-sms
```

In Twilio Console: Phone number → Messaging → **A message comes in** → `POST` your function URL.

### 5. Tests

```bash
npm test
```

Tests cover `classifyMessage` and the webhook handler with mocked Gemini/DB (no network).

---

## Project layout

```
supabase/
  migrations/0001_sms_risk_schema.sql
  functions/
    _shared/classifyMessage.ts    # Gemini classifier + score logic
    _shared/twilioSignature.ts    # Twilio HMAC validation
    inbound-sms/handler.ts        # Testable webhook logic
    inbound-sms/index.ts          # Deno entry + Supabase client
src/                              # React UI (mock data)
```

---

## Known limitations

- **UI is disconnected** — dashboard does not show live `clients`, `messages`, or `risk_flags`.
- **Classifier scope** — only three signals; Gemini may miss or over-match; no human review queue.
- **No outbound SMS** — webhook returns empty TwiML; users get no automated reply yet.
- **Duplicate Twilio retries** — same `MessageSid` skips re-classification (idempotent).
- **Empty body** — stored and logged with score 0 (`model: skipped-empty`); no Gemini call.
- **Prototype security** — service role in Edge Function; no retention/redaction policy defined.
- **No CI/CD** — deploy function and run migrations manually.

---

## Implemented vs mocked (quick reference)

| Feature | Mocked | Real |
|---------|--------|------|
| Landing page stats & testimonials | Yes | |
| Dashboard client list | Yes | |
| Inbound SMS storage | | Yes |
| Risk classification + audit log | | Yes |
| Twilio signature check | | Yes |
