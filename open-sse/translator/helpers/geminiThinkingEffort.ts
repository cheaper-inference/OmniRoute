// Gemini `generationConfig.thinkingConfig` -> OpenAI `reasoning_effort`, shared by the
// Gemini-shaped -> OpenAI converters (antigravity-to-openai, gemini-to-openai, the /v1beta route).
//
// A positive `thinkingBudget` is bucketed (<= 2048 low, <= 16384 medium, above high) — the
// rule antigravity-to-openai has always applied. A zero or dynamic (-1) budget carries no
// effort. `thinkingLevel` maps directly ("minimal" has no OpenAI tier and becomes "low";
// off / disabled / false / none become "none"). Any other value, such as Google's own
// THINKING_LEVEL_UNSPECIFIED, asks for nothing: a provider would refuse it as an effort.

const DISABLED_THINKING_LEVELS = new Set(["off", "disabled", "false", "none"]);
const THINKING_LEVELS = new Set(["low", "medium", "high", "xhigh", "max", "ultra", "auto"]);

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
  if (normalized === "minimal") return "low";
  return THINKING_LEVELS.has(normalized) ? normalized : undefined;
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
