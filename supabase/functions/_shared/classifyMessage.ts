/**
 * Three named risk signals — weights are deterministic and documented in README.
 */
export const RISK_SIGNALS = [
  "urgency_language",
  "payment_info_request",
  "unsolicited_loan_offer",
] as const;

export type RiskSignal = (typeof RISK_SIGNALS)[number];

/** Points added per matched signal (capped at 100). */
export const SIGNAL_WEIGHTS: Record<RiskSignal, number> = {
  urgency_language: 40,
  payment_info_request: 35,
  unsolicited_loan_offer: 25,
};

export const GEMINI_MODEL = "gemini-2.5-flash";

export interface ClassificationResult {
  inputText: string;
  riskScore: number;
  matchedSignals: RiskSignal[];
  model: string;
}

export interface ClassifyOptions {
  apiKey: string;
  fetchImpl?: typeof fetch;
}

export function computeRiskScore(matchedSignals: RiskSignal[]): number {
  const score = matchedSignals.reduce(
    (sum, signal) => sum + SIGNAL_WEIGHTS[signal],
    0,
  );
  return Math.min(100, score);
}

export function parseSignalsFromGemini(raw: string): RiskSignal[] {
  const cleaned = raw
    .replace(/```json\n?/gi, "")
    .replace(/```\n?/g, "")
    .trim();

  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    return [];
  }

  if (!parsed || typeof parsed !== "object" || !("signals" in parsed)) {
    return [];
  }

  const signals = (parsed as { signals: unknown }).signals;
  if (!Array.isArray(signals)) return [];

  return signals.filter(
    (s): s is RiskSignal =>
      typeof s === "string" && RISK_SIGNALS.includes(s as RiskSignal),
  );
}

export function buildGeminiPrompt(text: string): string {
  return `You classify SMS messages for financial safety risks affecting vulnerable users.

Allowed signal names ONLY (return subset that apply):
- urgency_language: extreme urgency, threats, coercion, or panic (e.g. "act now or lose everything", "I'm desperate")
- payment_info_request: asks for card, bank account, routing number, SSN, PIN, or wire transfer details
- unsolicited_loan_offer: unsolicited payday/title/cash-advance/loan-shark offers or guaranteed fast cash

Message:
"""
${text}
"""

Return ONLY valid JSON with this shape, no markdown:
{"signals":["signal_name"]}

If none apply, return {"signals":[]}.`;
}

export async function classifyMessage(
  text: string,
  options: ClassifyOptions,
): Promise<ClassificationResult> {
  const trimmed = text.trim();

  if (!trimmed) {
    return {
      inputText: text,
      riskScore: 0,
      matchedSignals: [],
      model: "skipped-empty",
    };
  }

  const fetchImpl = options.fetchImpl ?? fetch;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(options.apiKey)}`;

  const response = await fetchImpl(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: buildGeminiPrompt(trimmed) }] }],
      generationConfig: {
        temperature: 0,
        responseMimeType: "application/json",
      },
    }),
  });

  if (!response.ok) {
    const errBody = await response.text();
    throw new Error(`Gemini API error ${response.status}: ${errBody.slice(0, 200)}`);
  }

  const data = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };

  const rawText =
    data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? '{"signals":[]}';
  const matchedSignals = parseSignalsFromGemini(rawText);
  const riskScore = computeRiskScore(matchedSignals);

  return {
    inputText: trimmed,
    riskScore,
    matchedSignals,
    model: GEMINI_MODEL,
  };
}
