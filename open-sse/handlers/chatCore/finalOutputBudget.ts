/**
 * chatCore final input/output token-budget gate (chatCore god-file decomposition, slice 2).
 *
 * Extracted byte-identically from handleChatCore, after every compression pass: run
 * enforceOutputTokenBudget against the concrete target (the context window is bypassed when
 * context-window checks are disabled; the input-token gate arrives already resolved as
 * `effectiveInputCap`), and either reject an over-budget prompt (warn-logged message; the handler
 * finalizes the pending request and returns the 400 `context_length_exceeded` result) or log any
 * adjusted output-token fields and hand back the budgeted body. The model output cap is resolved
 * by the handler (src/lib/modelCapabilities) and passed in, so this engine leaf takes no new
 * open-sse → src import edge.
 */

import { DEFAULT_MAX_TOKENS } from "../../config/constants.ts";
import { FORMATS } from "../../translator/formats.ts";
import { adjustMaxTokens } from "../../translator/helpers/maxTokensHelper.ts";
import { fitThinkingToMaxTokens } from "../../translator/request/openai-to-claude/thinkingBudget.ts";
import {
  BEDROCK_CLAUDE_MODEL,
  bedrockClaudeSpecId,
  claudeModelSupportsThinking,
  claudeThinkingFromOpenAIRequest,
} from "../../translator/request/openai-to-claude/thinkingConfig.ts";
import { declaresNamedOpenAITool } from "../../translator/request/openai-to-claude/unwrapToolDefinition.ts";
import { normalizeResponsesReasoningEffort } from "../../translator/request/openai-responses/helpers.ts";
import { normalizeClaudeAdaptiveThinking } from "../../services/claudeAdaptiveThinking.ts";
import { isWindowBoundNode, MIN_NODE_OUTPUT_TOKENS } from "./nodeOutputBudget.ts";
import { enforceOutputTokenBudget } from "./outputTokenBudget.ts";
import { estimateFinalInputTokenBreakdown } from "./contextEstimation.ts";

function forcesClaudeToolChoice(choice: unknown): boolean {
  if (choice === "required") return true;
  if (!choice || typeof choice !== "object" || Array.isArray(choice)) return false;
  const record = choice as Record<string, unknown>;
  if (record.type === "allowed_tools") {
    const spec =
      record.allowed_tools && typeof record.allowed_tools === "object"
        ? (record.allowed_tools as Record<string, unknown>)
        : record;
    return spec.mode === "required";
  }
  if (record.type === "required" || record.type === "any") return true;
  if (record.type === "tool") return Boolean(record.name);
  if (record.type === "function")
    return Boolean((record.function as Record<string, unknown> | undefined)?.name);
  return !record.type && Boolean((record.function as Record<string, unknown> | undefined)?.name);
}

/** Output room reserved for a request without a limit of its own, by wire path. */
const DEFAULT_OUTPUT_ROOM = {
  "claude-wire": DEFAULT_MAX_TOKENS,
  "bedrock-claude": DEFAULT_MAX_TOKENS,
  "compatible-node": MIN_NODE_OUTPUT_TOKENS,
  other: 0,
} as const;

/**
 * The wire path that an outbound request takes after this gate, in the terms the
 * gate needs: `claude-wire` requests get a thinking budget fitted on top of the
 * caller's response limit (translator path), `bedrock-claude` ones have the same
 * fitting done by the Converse executor post-gate, and everything else adds nothing.
 */
function wirePath(
  sourceFormat: string,
  targetFormat: string,
  model?: string,
  provider?: string
): "claude-wire" | "bedrock-claude" | "compatible-node" | "other" {
  if (targetFormat === FORMATS.CLAUDE && sourceFormat !== FORMATS.CLAUDE) {
    // A compatible node reserves only the least room: fitNodeOutputBudget fits it after the gate.
    return isWindowBoundNode(provider, targetFormat) ? "compatible-node" : "claude-wire";
  }
  // Bedrock declares registry format "openai", but its Converse executor maps Claude
  // models to the Messages-API thinking shape (claudeThinkingFields) and raises
  // inferenceConfig.maxTokens after the budget gate — same inflation as the translator.
  if (provider === "bedrock" && model && BEDROCK_CLAUDE_MODEL.test(model)) return "bedrock-claude";
  return "other";
}

/**
 * The Responses→Chat pivot promotes `reasoning.effort` to `reasoning_effort` only
 * after this gate, so read the native Responses field here in the same way the
 * pivot will: `normalizeResponsesReasoningEffort` with the final target format
 * ("claude" for the translator path, "openai" for Bedrock's registry format).
 */
function responsesReasoningEffort(
  body: Record<string, unknown>,
  model?: string,
  pivotTargetFormat?: string
): string | undefined {
  const reasoning = body.reasoning;
  if (!reasoning || typeof reasoning !== "object" || Array.isArray(reasoning)) return undefined;
  const effort = (reasoning as Record<string, unknown>).effort;
  if (typeof effort !== "string" || !effort) return undefined;
  const normalized = normalizeResponsesReasoningEffort(effort, model, pivotTargetFormat);
  return normalized || undefined;
}

/** Resolve the budget-bearing thinking config that the downstream path will fit. */
function thinkingForHeadroom(
  body: Record<string, unknown>,
  sourceFormat: string,
  model: string,
  specId: string,
  isBedrock: boolean
): Record<string, unknown> | undefined {
  // The translator drops a choice that has no named tool to force and keeps the thinking
  // (#23204); the Bedrock executor keeps its own rule.
  const forcesTool =
    forcesClaudeToolChoice(body.tool_choice) && (isBedrock || declaresNamedOpenAITool(body.tools));
  if (forcesTool) return undefined;

  const pivotTarget = isBedrock ? FORMATS.OPENAI : FORMATS.CLAUDE;
  const bodyForThinking =
    sourceFormat === FORMATS.OPENAI_RESPONSES && body.reasoning_effort === undefined
      ? { ...body, reasoning_effort: responsesReasoningEffort(body, model, pivotTarget) }
      : body;
  const { thinking } = claudeThinkingFromOpenAIRequest(bodyForThinking, specId);
  if (!thinking || Number(thinking.budget_tokens) <= 0) return undefined;

  // Adaptive-only Bedrock targets collapse manual thinking to budget-less adaptive
  // before fitting, so the budget never inflates inferenceConfig.maxTokens.
  const normalized = isBedrock
    ? normalizeClaudeAdaptiveThinking({ thinking }, specId)
    : { thinking };
  return Number(normalized.thinking?.budget_tokens) > 0 ? normalized.thinking : undefined;
}

/**
 * Reserve output tokens that the OpenAI-to-Claude translator (or the Bedrock Converse
 * executor) will request after the final gate.
 */
export function requiredOutputHeadroom(
  body: Record<string, unknown>,
  sourceFormat: string,
  targetFormat: string,
  model?: string,
  provider?: string,
  contextLimit = 0
): number {
  const path = wirePath(sourceFormat, targetFormat, model, provider);
  if (path === "other") return 0;
  const hasExplicitLimit = ["max_tokens", "max_completion_tokens"].some((field) => {
    const value = body[field];
    return typeof value === "number" && Number.isFinite(value) && value > 0;
  });
  const defaultHeadroom = hasExplicitLimit ? 0 : DEFAULT_OUTPUT_ROOM[path];
  if (path === "compatible-node") {
    // Compaction keeps a third of the window for the answer. The gate asks only for the least room.
    const share = Math.min(DEFAULT_MAX_TOKENS, Math.floor(contextLimit / 3));
    return hasExplicitLimit ? 0 : Math.max(defaultHeadroom, share);
  }
  if (!model || !provider || ["kimi-coding", "kimi-coding-apikey", "ant-ling"].includes(provider)) {
    return defaultHeadroom;
  }
  const isBedrock = path === "bedrock-claude";
  const specId = isBedrock ? bedrockClaudeSpecId(model) : model;
  if (isBedrock && !claudeModelSupportsThinking(specId)) return 0;

  const thinking = thinkingForHeadroom(body, sourceFormat, model, specId, isBedrock);
  if (!thinking) return defaultHeadroom;
  // The final gate caps an explicit response limit to available room; the
  // translator (or the Bedrock executor) can then add a fitted thinking budget on
  // top of that limit.
  const translatedMaxTokens = fitThinkingToMaxTokens(
    specId,
    adjustMaxTokens(body, { honorExplicitCap: true }),
    thinking,
    provider
  ).maxTokens;
  return hasExplicitLimit ? translatedMaxTokens : Math.max(DEFAULT_MAX_TOKENS, translatedMaxTokens);
}

type LoggerLike =
  { info?: (...args: unknown[]) => void; warn?: (...args: unknown[]) => void } | null | undefined;

type RejectedBudget = {
  estimatedInputTokens: number;
  contextLimit: number;
  maxInputTokens?: number;
};

function rejectionMessage(
  budget: RejectedBudget,
  provider: string,
  effectiveModel: string
): string {
  const exceededInputCap = budget.maxInputTokens !== undefined;
  return (
    `Input exceeds ${exceededInputCap ? "maximum input tokens" : "context window"} for ${provider}/${effectiveModel}: ` +
    `estimated ${budget.estimatedInputTokens} input tokens, ${exceededInputCap ? `max input ${budget.maxInputTokens}` : `limit ${budget.contextLimit}`}. ` +
    `Reduce the prompt or route to a model with a larger ${exceededInputCap ? "input limit" : "context window"}.`
  );
}

function claudeOverflowMessage(budget: RejectedBudget): string {
  return `prompt is too long: ${budget.estimatedInputTokens} tokens > ${budget.maxInputTokens ?? budget.contextLimit} maximum`;
}

/**
 * Anthropic cache-warm ping: a non-streaming Messages request with max_tokens 0. The translators
 * would turn a 0 into the default, so only a Claude-to-Claude request keeps it.
 */
function keepsZeroMaxTokens(sourceFormat: string, targetFormat: string, stream?: boolean): boolean {
  return sourceFormat === FORMATS.CLAUDE && targetFormat === FORMATS.CLAUDE && stream === false;
}

/** A Messages warm-up ping that this target cannot run: without the 0 it would buy a full answer. */
function isUnsupportedCacheWarmPing(
  body: Record<string, unknown>,
  sourceFormat: string,
  targetFormat: string,
  stream?: boolean
): boolean {
  return (
    sourceFormat === FORMATS.CLAUDE &&
    body.max_tokens === 0 &&
    !keepsZeroMaxTokens(sourceFormat, targetFormat, stream)
  );
}

export function enforceFinalOutputTokenBudget({
  body,
  finalEstimatedInputTokens,
  finalContextLimit,
  contextWindowChecksDisabled,
  modelOutputCap,
  effectiveInputCap,
  provider,
  effectiveModel,
  sourceFormat,
  targetFormat,
  stream,
  log,
}: {
  body: Record<string, unknown>;
  finalEstimatedInputTokens: number;
  /** null: the window is an unsourced placeholder, so only `effectiveInputCap` can reject. */
  finalContextLimit: number | null;
  contextWindowChecksDisabled: boolean;
  modelOutputCap: number | null;
  effectiveInputCap: number | null;
  provider: string;
  effectiveModel: string;
  sourceFormat: string;
  targetFormat: string;
  /** Only an explicit `false` lets a Claude `max_tokens: 0` through. */
  stream?: boolean;
  log?: LoggerLike;
}):
  | { ok: false; message: string }
  | { ok: true; body: Record<string, unknown>; availableOutputTokens: number } {
  const path = wirePath(sourceFormat, targetFormat, effectiveModel, provider);
  const outputBudget = enforceOutputTokenBudget(
    body as Record<string, unknown>,
    finalEstimatedInputTokens,
    contextWindowChecksDisabled || finalContextLimit == null
      ? Number.MAX_SAFE_INTEGER
      : finalContextLimit,
    path === "bedrock-claude" ? 0 : DEFAULT_OUTPUT_ROOM[path],
    modelOutputCap,
    effectiveInputCap,
    keepsZeroMaxTokens(sourceFormat, targetFormat, stream)
  );
  if (outputBudget.ok === false) {
    const message = rejectionMessage(outputBudget, provider, effectiveModel);
    // #21840: a rejection whose number sits far above what this body can produce is otherwise
    // undiagnosable from the operator's side. Re-scan only on this (rare) path and log the
    // per-section breakdown plus the guard/raw ratio the calibration applied.
    const breakdown = estimateFinalInputTokenBreakdown(body, targetFormat);
    const factor =
      breakdown.total > 0
        ? (outputBudget.estimatedInputTokens / breakdown.total).toFixed(2)
        : "n/a";
    log?.warn?.(
      "CONTEXT",
      `${message} [breakdown: messages=${breakdown.messages} tools=${breakdown.tools} ` +
        `system=${breakdown.system} instructions=${breakdown.instructions} ` +
        `rawTotal=${breakdown.total} guardTotal=${outputBudget.estimatedInputTokens} ` +
        `factor=${factor}]`
    );
    // Claude Code compacts only on Anthropic's own overflow wording and reads both counts from it.
    return {
      ok: false,
      message: sourceFormat === FORMATS.CLAUDE ? claudeOverflowMessage(outputBudget) : message,
    };
  }
  if (outputBudget.adjustedFields.length > 0) {
    // A field can also be adjusted by *removal* (invalid/non-positive value), which
    // the cap did not cause — so state the ceiling in effect rather than claiming
    // the cap drove this particular adjustment.
    const modelCapIsBinding =
      modelOutputCap != null && modelOutputCap < outputBudget.availableOutputTokens;
    log?.info?.(
      "CONTEXT",
      `Adjusted invalid or oversized output token fields (${outputBudget.adjustedFields.join(", ")}); ` +
        `${outputBudget.availableOutputTokens} tokens remain for output` +
        (modelCapIsBinding
          ? ` (output ceiling in effect: ${modelOutputCap}, ${provider}/${effectiveModel}'s own cap)`
          : "")
    );
  }
  return {
    ok: true,
    body: outputBudget.body,
    availableOutputTokens: outputBudget.availableOutputTokens,
  };
}

/**
 * The gate the chat handler runs before translation: refuse a cache-warm ping that this target
 * cannot run, then apply the final token budget. Pass `stream: true` when the client or the
 * upstream call streams: targets that always stream upstream, and the Claude Code bridge, count
 * as streaming here.
 */
export function gateFinalOutput(
  options: Parameters<typeof enforceFinalOutputTokenBudget>[0]
):
  | { ok: false; message: string; code?: string; type?: string }
  | { ok: true; body: Record<string, unknown>; availableOutputTokens: number } {
  const { body, sourceFormat, targetFormat, stream } = options;
  if (isUnsupportedCacheWarmPing(body, sourceFormat, targetFormat, stream)) {
    return {
      ok: false,
      message:
        "max_tokens must be at least 1 for this target; 0 (cache warm-up) needs a Claude target and a non-streaming request",
    };
  }
  const budget = enforceFinalOutputTokenBudget(options);
  if (budget.ok === false) {
    return { ...budget, code: "context_length_exceeded", type: "invalid_request_error" };
  }
  return budget;
}
