import { describe, it, expect, vi } from "vitest";
import {
  classifyMessage,
  computeRiskScore,
  parseSignalsFromGemini,
  SIGNAL_WEIGHTS,
} from "../../supabase/functions/_shared/classifyMessage";

describe("classifyMessage", () => {
  it("returns score 0 and skips API for empty message", async () => {
    const fetchMock = vi.fn();
    const result = await classifyMessage("   ", {
      apiKey: "test-key",
      fetchImpl: fetchMock,
    });

    expect(result.riskScore).toBe(0);
    expect(result.matchedSignals).toEqual([]);
    expect(result.model).toBe("skipped-empty");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("parses Gemini JSON and computes weighted score from named signals", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        candidates: [
          {
            content: {
              parts: [
                {
                  text: JSON.stringify({
                    signals: ["urgency_language", "unsolicited_loan_offer"],
                  }),
                },
              ],
            },
          },
        ],
      }),
    });

    const result = await classifyMessage("Act now — guaranteed payday loan!", {
      apiKey: "test-key",
      fetchImpl: fetchMock,
    });

    expect(result.matchedSignals).toEqual([
      "urgency_language",
      "unsolicited_loan_offer",
    ]);
    expect(result.riskScore).toBe(
      SIGNAL_WEIGHTS.urgency_language + SIGNAL_WEIGHTS.unsolicited_loan_offer,
    );
    expect(result.model).toBe("gemini-2.5-flash");
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("returns score 0 when Gemini reports no matching signals", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        candidates: [
          {
            content: {
              parts: [{ text: JSON.stringify({ signals: [] }) }],
            },
          },
        ],
      }),
    });

    const result = await classifyMessage("Thanks, I got to the shelter.", {
      apiKey: "test-key",
      fetchImpl: fetchMock,
    });

    expect(result.riskScore).toBe(0);
    expect(result.matchedSignals).toEqual([]);
  });
});

describe("parseSignalsFromGemini", () => {
  it("ignores unknown signal names", () => {
    const signals = parseSignalsFromGemini(
      JSON.stringify({ signals: ["urgency_language", "fake_signal"] }),
    );
    expect(signals).toEqual(["urgency_language"]);
  });

  it("returns empty array for invalid JSON", () => {
    expect(parseSignalsFromGemini("not json")).toEqual([]);
  });
});

describe("computeRiskScore", () => {
  it("caps score at 100 when all signals match", () => {
    const score = computeRiskScore([
      "urgency_language",
      "payment_info_request",
      "unsolicited_loan_offer",
    ]);
    expect(score).toBe(100);
  });
});
