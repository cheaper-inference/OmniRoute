/**
 * Thinking-budget helpers extracted from base.ts.
 *
 * Pure utilities for reading / clamping the thinking budget fields that
 * different providers nest inside the request body.
 */

function isConfigObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function hasActiveClaudeThinking(body: Record<string, unknown>): boolean {
  const thinking = body.thinking;
  return isConfigObject(thinking) && (thinking.type === "enabled" || thinking.type === "adaptive");
}

/**
 * Collect every `thinkingConfig` object in a transformed request body that holds
 * a thinking budget, wherever the provider's envelope nests it:
 *   - body.generationConfig.thinkingConfig            (native Gemini / openai→gemini)
 *   - body.request.generationConfig.thinkingConfig    (Antigravity Cloud Code envelope)
 * Returns only objects that actually carry a `thinkingBudget`/`thinking_budget`
 * field — a request without thinking config is never mutated.
 */
export function collectThinkingConfigs(body: unknown): Array<Record<string, unknown>> {
  if (!isConfigObject(body)) return [];
  const configs: Array<Record<string, unknown>> = [];
  const { generationConfig, request } = body;
  const envelopes = [
    generationConfig,
    isConfigObject(request) ? request.generationConfig : undefined,
  ];
  for (const envelope of envelopes) {
    if (!isConfigObject(envelope)) continue;
    const config = envelope.thinkingConfig;
    if (isConfigObject(config) && ("thinkingBudget" in config || "thinking_budget" in config)) {
      configs.push(config);
    }
  }
  return configs;
}

/**
 * Read the first thinking budget found in the body (any supported nest / naming).
 * Returns null when the body carries no readable numeric budget.
 */
export function readNestedThinkingBudget(body: unknown): number | null {
  for (const tc of collectThinkingConfigs(body)) {
    const raw = tc.thinkingBudget ?? tc.thinking_budget;
    const n = Number(raw);
    if (Number.isFinite(n)) return n;
  }
  return null;
}

/**
 * Clamp every thinking budget in the body down to `max` (only lowers; never
 * raises a budget already below max). Mutates in place. Returns true when at
 * least one budget was actually lowered (i.e. a retry would send a different
 * body) — false means the 400 was not caused by an over-max budget we hold, so
 * retrying would resend an identical body and loop.
 */
export function clampNestedThinkingBudget(body: unknown, max: number): boolean {
  let changed = false;
  for (const tc of collectThinkingConfigs(body)) {
    for (const key of ["thinkingBudget", "thinking_budget"] as const) {
      const n = Number(tc[key]);
      if (Number.isFinite(n) && n > max) {
        tc[key] = max;
        changed = true;
      }
    }
  }
  return changed;
}
