// Gemini `generationConfig.thinkingConfig` -> OpenAI `reasoning_effort`, shared by the
// Gemini-shaped -> OpenAI converters (antigravity-to-openai, gemini-to-openai, the /v1beta route).
//
// A positive `thinkingBudget` is bucketed (<= 2048 low, <= 16384 medium, above high) — the
// rule antigravity-to-openai has always applied. A zero or dynamic (-1) budget carries no
// effort. `thinkingLevel` maps directly ("minimal" has no OpenAI tier and becomes "low";
// off / disabled / false / none become "none").

const DISABLED_THINKING_LEVELS = new Set(["off", "disabled", "false", "none"]);

export function effortFromGeminiThinkingBudget(budget: unknown): string | undefined {
  if (typeof budget !== "number" || !Number.isFinite(budget) || budget <= 0) return undefined;
  if (budget <= 2048) return "low";
  if (budget <= 16384) return "medium";
  return "high";
}

export function effortFromGeminiThinkingLevel(level: unknown): string | undefined {
  if (level === false) return "none";
  if (typeof level !== "string") return undefined;
  const normalized = level.trim().toLowerCase();
  if (!normalized) return undefined;
  if (DISABLED_THINKING_LEVELS.has(normalized)) return "none";
  return normalized === "minimal" ? "low" : normalized;
}

/** The effort a `thinkingConfig` asks for. An explicit level wins over a budget. */
export function effortFromGeminiThinkingConfig(config: unknown): string | undefined {
  if (!config || typeof config !== "object") return undefined;
  const c = config as Record<string, unknown>;
  return (
    effortFromGeminiThinkingLevel(c.thinkingLevel ?? c.thinking_level) ??
    effortFromGeminiThinkingBudget(c.thinkingBudget ?? c.thinking_budget)
  );
}
