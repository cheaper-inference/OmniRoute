import { supportsClaudeMaxEffort, supportsXHighEffort } from "../../../config/providerModels.ts";
import {
  getDefaultThinkingBudget,
  getModelSpec,
  isAdaptiveThinkingOnly,
} from "../../../../src/shared/constants/modelSpecs.ts";

// Reasoning-effort levels Anthropic accepts on `output_config.effort`. Used to steer
// adaptive-only Claude models (Opus 4.7+/Fable 5) without ever emitting a manual budget.
const ADAPTIVE_EFFORT_LEVELS = new Set(["low", "medium", "high", "xhigh", "max"]);

// Safe manual budget when `thinking:{type:"adaptive"}` must be downgraded to the
// compatible manual `type:"enabled"` form for a model that does not support adaptive
// thinking (#10119). 1024 is both Anthropic's MIN thinking budget (thinkingBudget.ts)
// and the `low` effort bucket, conservative for small-context models like Haiku.
const ADAPTIVE_DOWNGRADE_BUDGET = 1024;

const EFFORT_BUDGETS: Record<string, number> = {
  low: 1024,
  medium: 10240,
  high: 131072,
  max: 131072,
};

/**
 * Whether the model spec lists the Claude model as thinking-capable. Exported so the
 * Bedrock Converse executor can gate extended thinking without its own open-sse → src
 * import of modelSpecs (check:boundary:ratchet).
 */
export function claudeModelSupportsThinking(specId: string): boolean {
  return getModelSpec(specId)?.supportsThinking === true;
}

// A Bedrock model id wraps the Claude id in a region, a provider and a version
// (us.anthropic.claude-sonnet-4-5-20250929-v1:0); the model specs know the inner
// one. Shared by the Bedrock Converse executor (thinking gate) and chatCore's
// final-output-budget gate, which must mirror the executor's fitting exactly.
export const BEDROCK_CLAUDE_MODEL = /anthropic\.claude/i;

export function bedrockClaudeSpecId(model: string): string {
  return String(model)
    .replace(/^.*anthropic\./i, "")
    .replace(/-v\d+(?::.*)?$/i, "");
}

export interface ClaudeThinkingConfig {
  /** Claude `thinking` object, when the request asks for extended thinking. */
  thinking?: Record<string, unknown>;
  /** Claude `output_config.effort`, set together with adaptive thinking. */
  effort?: string;
}

function explicitThinkingConfig(
  thinking: Record<string, unknown>,
  model: string
): ClaudeThinkingConfig {
  const thinkingType = thinking.type || "enabled";
  if (thinkingType === "adaptive" && !isAdaptiveThinkingOnly(model)) {
    // Downgrade guard (#10119): a request can carry `thinking:{type:"adaptive"}` (the
    // shape built for an adaptive-only sibling such as Opus 4.7+/Sonnet-5 in a combo)
    // and be re-routed by combo/fallback to a model that only accepts manual extended
    // thinking (e.g. claude-haiku-4-5-20251001). Anthropic rejects `adaptive` on those
    // models, so convert to the compatible manual `enabled` form with a safe budget.
    const callerBudget = Number(thinking.budget_tokens);
    const safeBudget =
      (Number.isFinite(callerBudget) && callerBudget > 0 ? callerBudget : 0) ||
      getDefaultThinkingBudget(model) ||
      ADAPTIVE_DOWNGRADE_BUDGET;
    return { thinking: { type: "enabled", budget_tokens: safeBudget } };
  }
  // Anthropic requires a positive budget_tokens for `enabled`; the DeepSeek/GLM-style shape
  // `{ type: "enabled" }` (or a 0 budget) would be a 400, so give it the model's default.
  const budgetTokens =
    thinkingType === "enabled" && !(Number(thinking.budget_tokens) > 0)
      ? getDefaultThinkingBudget(model) || ADAPTIVE_DOWNGRADE_BUDGET
      : thinking.budget_tokens;
  return {
    thinking: {
      type: thinkingType,
      ...(budgetTokens && { budget_tokens: budgetTokens }),
      ...(thinking.max_tokens && { max_tokens: thinking.max_tokens }),
    },
  };
}

function supportedEffort(requestedEffort: string, model: string): string {
  if (requestedEffort === "max" && !supportsClaudeMaxEffort(model)) return "high";
  if (requestedEffort === "xhigh" && !supportsXHighEffort("claude", model)) return "high";
  return requestedEffort;
}

/**
 * The effort OmniRoute really sends when it differs from the one the client asked for
 * (max/xhigh lowered to high on a model without them, minimal sent as no thinking), or null
 * when the request keeps its effort. An explicit `thinking` object wins over `reasoning_effort`,
 * so it reports nothing. Lets the response header show the client what was applied.
 */
export function claudeEffortRemap(
  body: Record<string, unknown> | null | undefined,
  model: string
): { requested: string; effective: string } | null {
  if (!body?.reasoning_effort || (body.thinking && typeof body.thinking === "object")) return null;
  const requested = String(body.reasoning_effort).toLowerCase();
  const effective = supportedEffort(requested, model);
  if (effective !== requested) return { requested, effective };
  if (requested === "minimal" && !isAdaptiveThinkingOnly(model)) {
    return { requested, effective: "none" };
  }
  return null;
}

// Explicit reasoning opt-outs. Omitting `thinking` is NOT "off" for a thinks-by-default
// model, so the opt-out is sent as `thinking: disabled`; normalizeThinkingForModel()
// drops it later for models that reject `disabled`.
const THINKING_OPT_OUT_EFFORTS = new Set(["none", "off"]);

function effortThinkingConfig(requestedEffort: string, model: string): ClaudeThinkingConfig {
  if (THINKING_OPT_OUT_EFFORTS.has(requestedEffort.trim())) {
    return { thinking: { type: "disabled" } };
  }
  const effort = supportedEffort(requestedEffort, model);
  if (isAdaptiveThinkingOnly(model)) {
    // Opus 4.7+/Fable 5 removed manual extended thinking: a fixed `budget_tokens`
    // (or `type:"enabled"`) is a hard 400. Steer EVERY level via adaptive +
    // output_config.effort instead of the budget buckets below. Unrecognized levels
    // leave thinking unset so the model keeps its adaptive default rather than 400ing
    // on an invalid effort value.
    return ADAPTIVE_EFFORT_LEVELS.has(effort) ? { thinking: { type: "adaptive" }, effort } : {};
  }
  if (effort === "max" || effort === "xhigh") {
    return { thinking: { type: "adaptive" }, effort };
  }
  const budget = EFFORT_BUDGETS[effort];
  return budget !== undefined && budget > 0
    ? { thinking: { type: "enabled", budget_tokens: budget } }
    : {};
}

/**
 * Map an OpenAI-shaped request's `thinking` / `reasoning_effort` to Claude's extended
 * thinking contract. Shared by the OpenAI to Claude translator and the Bedrock Converse
 * executor (which sends the same shape in `additionalModelRequestFields`).
 *
 * The result is the requested budget before it is fitted to the model's output cap;
 * callers run it through `fitThinkingToMaxTokens`.
 */
export function claudeThinkingFromOpenAIRequest(
  body: Record<string, unknown> | null | undefined,
  model: string
): ClaudeThinkingConfig {
  if (body?.thinking && typeof body.thinking === "object") {
    return explicitThinkingConfig(body.thinking as Record<string, unknown>, model);
  }
  // Convert OpenAI reasoning_effort to Claude thinking format (#627).
  // Clients like OpenCode send reasoning_effort via @ai-sdk/openai-compatible.
  if (body?.reasoning_effort) {
    return effortThinkingConfig(String(body.reasoning_effort).toLowerCase(), model);
  }
  // The OpenRouter form `reasoning: {effort: "none"}` is the same opt-out.
  const effort = (body?.reasoning as Record<string, unknown> | null | undefined)?.effort;
  return typeof effort === "string" && THINKING_OPT_OUT_EFFORTS.has(effort.trim().toLowerCase())
    ? { thinking: { type: "disabled" } }
    : {};
}
