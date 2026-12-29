// Pure shared primitives for the OpenAI Responses <-> Chat Completions request
// translators. Extracted verbatim from openai-responses.ts (no host imports).
import { createHash } from "node:crypto";
import { getProviderModels, supportsClaudeMaxEffort } from "../../../config/providerModels.ts";

export type JsonRecord = Record<string, unknown>;
export const RESPONSES_STORE_MARKER = "_omnirouteResponsesStore";
export const COPILOT_REASONING_SUMMARY_MARKER = "_omnirouteCopilotReasoningSummary";
// Set by the Chat -> Responses translator when it skipped the defaulted reasoning
// summary for a safety-block model (#18124). Only the Codex executor consumes it
// (so a Chat-translated request stays effort-only on the wire); translateRequest()
// drops it for every other provider.
export const REASONING_SUMMARY_OPT_OUT_MARKER = "_omnirouteSkipReasoningSummaryDefault";

// Forward-compatible regex: matches web_search, web_search_20250305, and future versioned names.
export const WEB_SEARCH_TOOL_TYPES = /^web_search/;
export const X_SEARCH_TOOL_TYPES = /^x_search/;
// tool_search is a Responses API built-in sent by newer Codex clients; it has no Chat Completions
// equivalent and must be silently dropped (not rejected with 400).
export const TOOL_SEARCH_TOOL_TYPES = /^tool_search/;
// image_generation is a Responses API hosted tool that Codex Desktop injects into every request
// (even text-only ones); it has no Chat Completions equivalent and must be silently dropped (#2950).
export const IMAGE_GENERATION_TOOL_TYPES = /^image_generation/;

// GPT-5 output verbosity: `verbosity` on Chat Completions, `text.verbosity` on the
// Responses API. Only these three levels are valid upstream; anything else is dropped.
export const VERBOSITY_LEVELS = new Set(["low", "medium", "high"]);
export function normalizeVerbosity(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const level = value.toLowerCase();
  return VERBOSITY_LEVELS.has(level) ? level : undefined;
}

export function toRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

// The Responses API rejects call_id values longer than 64 characters (9router#396).
// Clamp deterministically so a function_call and its matching function_call_output keep
// the same id and stay paired through the orphaned-output filter below.
export const MAX_CALL_ID_LEN = 64;
// A cut alone would merge ids that differ only at the end (`name:0`, `name:1`), so an over-long
// id keeps 55 characters plus `_` plus 8 hex of its hash. Same id in, same id out.
export function clampCallId(id: string): string {
  if (id.length <= MAX_CALL_ID_LEN) return id;
  const hash = createHash("sha256").update(id).digest("hex").slice(0, 8);
  return `${id.slice(0, MAX_CALL_ID_LEN - 9)}_${hash}`;
}

export function toArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

export function toString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

export function normalizeResponsesToolChoice(choice: unknown): unknown {
  const record = toRecord(choice);
  const { type, name, function: nested } = record;
  if (name === undefined && nested === undefined) {
    if (type === "auto" || type === "required" || type === "none") return type;
  }
  if (type !== "function" || typeof name === "string") return choice;

  const functionName = toString(toRecord(nested).name).trim();
  if (!functionName) return choice;
  const { function: _nested, ...flatChoice } = record;
  return { ...flatChoice, name: functionName };
}

export function imageUrlToText(value: unknown): string {
  if (typeof value === "string") return value;
  const record = toRecord(value);
  return toString(record.url);
}

// An inline data: URI would copy the whole base64 payload into the prompt text.
export function imagePlaceholderText(url: string): string {
  if (!url || /^data:/i.test(url.trim())) return "[Image]";
  return `[Image: ${url}]`;
}

const CODEX_MAX_EFFORT_MODEL_PATTERN =
  /^(?:gpt-5\.6-(?:sol|terra|luna)|gpt-6(?:\.1)?-(?:astra|sol|terra|luna))(?:-(?:none|low|medium|high|xhigh|max|ultra))?$/;
const KIRO_GPT_5_6_MODEL_PATTERN =
  /^(?:kiro|kr)\/gpt-5\.6-(?:sol|terra|luna)(?:-(?:none|low|medium|high|xhigh|max))?$/;
const KIRO_CLAUDE_5_5_MAX_EFFORT_MODEL_PATTERN =
  /^(?:kiro|kr)\/claude-(?:opus|sonnet)-5(?:\.|-)5(?:-thinking)?$/;
// Muse Code's Responses API accepts a literal `max` effort for Ember.
const MUSE_EMBER_MAX_EFFORT_MODEL_PATTERN = /^(?:(?:muse-code|mc)\/)?muse-ember-/;

function supportsNativeMaxReasoningEffort(model: unknown, targetFormat?: unknown): boolean {
  const originalModel = toString(model).trim().toLowerCase();
  const kiroModel =
    targetFormat === "kiro" && !originalModel.includes("/")
      ? `kiro/${originalModel}`
      : originalModel;
  const normalizedModel = toString(model)
    .trim()
    .toLowerCase()
    .replace(/^(?:codex|cx)\//, "");
  return (
    CODEX_MAX_EFFORT_MODEL_PATTERN.test(normalizedModel) ||
    KIRO_GPT_5_6_MODEL_PATTERN.test(kiroModel) ||
    KIRO_CLAUDE_5_5_MAX_EFFORT_MODEL_PATTERN.test(kiroModel) ||
    MUSE_EMBER_MAX_EFFORT_MODEL_PATTERN.test(normalizedModel)
  );
}

// Claude targets accept a literal `max` effort on the models that support it
// (Anthropic effort docs). The Anthropic registry entry is authoritative when it
// declares the model's effort tiers (e.g. Sonnet 5.5 stops at xhigh); otherwise
// fall back to the same family check the openai -> claude translator applies.
function supportsClaudeTargetMaxEffort(model: unknown): boolean {
  const modelId = toString(model).trim().toLowerCase();
  const bareModelId = modelId.slice(modelId.lastIndexOf("/") + 1);
  if (!bareModelId) return false;
  const declaredEfforts = getProviderModels("claude").find(
    (entry) => entry.id === bareModelId || entry.aliases?.includes(bareModelId)
  )?.supportedThinkingEfforts;
  if (Array.isArray(declaredEfforts)) return declaredEfforts.includes("max");
  return supportsClaudeMaxEffort(bareModelId);
}

export function normalizeResponsesReasoningEffort(
  value: unknown,
  model?: unknown,
  targetFormat?: unknown
): string {
  const effort = toString(value).toLowerCase();
  if (effort !== "max") return effort;
  if (targetFormat === "claude" && supportsClaudeTargetMaxEffort(model)) return "max";
  return supportsNativeMaxReasoningEffort(model, targetFormat) ? "max" : "xhigh";
}

/** Fill in a missing Responses effort while preserving caller-supplied reasoning options. */
export function mergeResponsesReasoningEffort(
  reasoning: unknown,
  flatEffort: unknown,
  model: unknown
): unknown {
  if (flatEffort === undefined) return reasoning;
  const options = toRecord(reasoning);
  if (options.effort !== undefined) return reasoning;
  const effort = normalizeResponsesReasoningEffort(flatEffort, model);
  return effort ? { ...options, effort } : reasoning;
}

export function shouldRequestClaudeSummarizedThinking(value: unknown): boolean {
  const summary = toString(value).toLowerCase();
  return !!summary && summary !== "off" && summary !== "none" && summary !== "disabled";
}

export function unsupportedFeature(
  message: string
): Error & { statusCode: number; errorType: string } {
  const error = new Error(message) as Error & { statusCode: number; errorType: string };
  error.statusCode = 400;
  error.errorType = "unsupported_feature";
  return error;
}
