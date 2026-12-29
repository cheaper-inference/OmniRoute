/**
 * Request-body reasoning controls the engine checks before inferring an effort.
 *
 * `hasCompetingReasoningControl` lists every provider field that already asks for a reasoning
 * amount (thinking budgets, levels, output_config.effort, template kwargs, Gemini thinking
 * config). `src/shared/reasoning/effortStandardization.ts` imports it from here, so the engine
 * and the app share one list without an open-sse -> src import.
 */

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Top-level body fields that already name a reasoning amount. */
function hasBodyReasoningField(body: Record<string, unknown>): boolean {
  return (
    body.reasoningEffort !== undefined ||
    body.thinking !== undefined ||
    body.thinkingLevel !== undefined ||
    body.thinking_level !== undefined ||
    body.thinking_budget !== undefined ||
    body.thinkingBudget !== undefined
  );
}

/** Token budgets set inside the `reasoning` object. */
function hasReasoningBudget(reasoning: Record<string, unknown>): boolean {
  return (
    reasoning.budget_tokens !== undefined ||
    reasoning.budgetTokens !== undefined ||
    reasoning.max_tokens !== undefined
  );
}

/** Nested provider configs: output_config.effort, template thinking toggles, Gemini thinking config. */
function hasNestedReasoningConfig(body: Record<string, unknown>): boolean {
  const outputConfig = isPlainObject(body.output_config) ? body.output_config : null;
  const templateKwargs = isPlainObject(body.chat_template_kwargs)
    ? body.chat_template_kwargs
    : null;
  const generationConfig = isPlainObject(body.generationConfig) ? body.generationConfig : null;
  return (
    outputConfig?.effort !== undefined ||
    typeof templateKwargs?.thinking === "boolean" ||
    typeof templateKwargs?.enable_thinking === "boolean" ||
    generationConfig?.thinkingConfig !== undefined ||
    generationConfig?.thinking_config !== undefined
  );
}

export function hasCompetingReasoningControl(
  body: Record<string, unknown>,
  reasoning: Record<string, unknown>
): boolean {
  return (
    hasBodyReasoningField(body) || hasReasoningBudget(reasoning) || hasNestedReasoningConfig(body)
  );
}

/** A lone boolean exclude controls visibility, not how much reasoning to request. */
export function hasOnlyReasoningExclusion(body: Record<string, unknown>): boolean {
  const reasoning = body.reasoning;
  const generation = isPlainObject(body.generation_config) ? body.generation_config : null;
  return (
    isPlainObject(reasoning) &&
    typeof reasoning.exclude === "boolean" &&
    Object.keys(reasoning).length === 1 &&
    body.reasoning_effort === undefined &&
    body.effort === undefined &&
    body.enable_thinking === undefined &&
    generation?.thinking_config === undefined &&
    generation?.thinkingConfig === undefined &&
    !hasCompetingReasoningControl(body, reasoning)
  );
}
