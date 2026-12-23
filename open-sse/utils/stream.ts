import { isDeepStrictEqual } from "node:util";

import { translateResponse, initState } from "../translator/index.ts";
import { FORMATS } from "../translator/formats.ts";
import { appendRequestLog } from "@/lib/usageDb";
import { mergeUsageEvidence } from "./usageEvidence.ts";
import { mergeResponsesUsage, mergeUsageSnapshot } from "./streamUsageMerge.ts";
import {
  resolveStreamAccountingUsage,
  summaryTotal,
  projectStreamingClientUsage,
  updateReportedChatTotal,
  withReportedChatTotal,
} from "./streamAccountingUsage.ts";
import { createGeneratedContentTracker } from "./streamGeneratedContent.ts";
import { createClaudeStreamTextCleanup } from "./claudeStreamTextCleanup.ts";
import { mergeCacheCreationFields } from "./cacheWriteUsage.ts";
import type { PendingRequestIdentity } from "./pendingRequestCleanup.ts";
import { clearPendingRequestOnce } from "./pendingRequestCleanup.ts";
import { resolveTrailingUsageSummary } from "./passthroughTrailingUsage.ts";
import { createUsageGuard } from "./streamUsageGuard.ts";
import { createByteLengthQueueStrategies } from "./byteQueueStrategy.ts";
import { initTranslateStreamState } from "./streamTranslateState.ts";
import { createNativeClaudeUsageTracker } from "./nativeClaudeUsage.ts";
import {
  extractUsage,
  hasValidUsage,
  logUsage,
  addBufferToUsage,
  filterUsageForFormat,
  carryCacheCreationMarker,
  normalizeUsage as normalizeTokenUsage,
  sanitizeUsagePayloadForRequest,
  type UsageLike,
} from "./usageTracking.ts";
import {
  parseSSELine,
  parseSSEDataPayload,
  createSSEDataLineNormalizer,
  createSSEEventPrefixBuffer,
  hasValuableContent,
  fixInvalidId,
  formatSSE,
  unwrapGeminiChunk,
  appendBoundedText,
  buildSyntheticChatChunk,
  hasActiveDeltaValue,
  carriesStreamContent,
  injectThinkingSignature,
} from "./streamHelpers.ts";
import { createSseEventNameTracker } from "./sseEventName.ts";
import { rejectEmptyChoicesStream, buildEmptyChoicesStreamError } from "./streamEmptyChoices.ts";
import { shouldAbortEmptyClaudeStream } from "./streamClaudeEmptyBody.ts";
import { calculateCost } from "@/lib/usage/costCalculator";
import { buildOmniRouteSseMetadataComment } from "@/domain/omnirouteResponseMeta";
import { sseCommentsEnabled } from "./sseHeartbeat.ts";
import { createStructuredSSECollector } from "./streamPayloadCollector.ts";
import {
  FETCH_BODY_TIMEOUT_MS,
  HTTP_STATUS,
  RESPONSES_DEFERRED_COMPLETION_GRACE_MS,
} from "../config/constants.ts";
import { resolveStreamIdleTimeoutMs } from "./streamIdleTimeout.ts";
import {
  OMIT_STREAMING_CHUNK_MARKER,
  isResponsesCommentaryMessageItem,
  sanitizeStreamingChunk,
} from "../handlers/responseSanitizer.ts";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import {
  createPassthroughCommentaryFilter,
  createTranslateCommentaryFilter,
} from "./responsesCommentaryDrop.ts";
import { buildErrorBody } from "./error.ts";

import { parseTextualToolCallCandidate, isValidToolCallHeaderPrefix } from "./textualToolCall.ts";
import { pickResponsesTextPart, type ResponsesTextPart } from "./responsesTextPart.ts";
import { stripObfuscationZeroWidth } from "./zeroWidth.ts";
import {
  formatTranslatedStreamError,
  prepareTranslatedStreamFailure,
  projectStreamFailureEvent,
  type ProjectedStreamFailureEvent,
  type StreamFailurePayload,
} from "./streamErrorFormat.ts";
import { createBareSseErrorBuffer } from "./bareSseError.ts";
import { createStreamFailureAborter, clearIdleTimerOnError } from "./streamFailureBoundary.ts";
import { buildStreamFailureSnapshot } from "./streamFailureSnapshot.ts";
import { nativeFinishFailure, readPassthroughChatId } from "./streamPassthroughFinish.ts";
import { createReasoningStreamObserver } from "./responsesReasoningObservation.ts";
import { recordToolLatency } from "../services/toolLatencyTracker.ts";
import { extractToolSchemaMap } from "../translator/response/openai-responses/toolSchemas.ts";
import {
  collectClientToolChoiceToolNames,
  collectDeclaredToolNames,
} from "../translator/response/openai-responses/declaredToolName.ts";
import { findDeclaredToolName } from "../services/declaredToolCasing.ts";
import { appendToolCallNameDelta } from "./toolCallName.ts";
import {
  adoptFinishChoices,
  advancePendingLineBytes,
  firstChoiceIndex,
  mergeNativeToolCalls,
  noteChoiceFinishes,
  summaryTextTailMarker,
  trackClaudeNativeToolCall,
  type StreamToolCall as ToolCall,
} from "./streamSummaryHelpers.ts";
import {
  chargeRetained,
  isRetainedBudgetExceeded,
  RETAINED_BUDGET_EXCEEDED_MESSAGE,
} from "./streamRetainedBudget.ts";
import {
  generateSessionId,
  markToolFinish,
  consumeToolFinishTime,
} from "../services/sessionManager.ts";
import {
  backfillResponsesCompletedOutput,
  filterResponsesCommentaryFromItems,
  markPendingResponsesFunctionCallsCompleted,
  normalizeResponsesCompletedUsage as normalizeUsage,
  normalizeResponsesSseIds,
  pushUniqueResponsesOutputItems,
  stringifyIdValue,
  stripResponsesLifecycleEcho,
} from "./responsesStreamHelpers.ts";
import { processBufferedPassthroughLine } from "./passthroughTailProcessor.ts";
import { getVisibleResponsesReasoningSummaryText } from "../translator/response/openai-responses/pureHelpers.ts";
import {
  getAnyReasoningValue,
  getReadableReasoningValue,
  getUnsupportedReasoningValue,
  hasUnsupportedReasoningSignal,
} from "./reasoningFields.ts";
import { applyThinkTag, flushThink, initThinkState } from "./thinkTagParser.ts";
import { restoreOpenAIToolNames } from "../translator/helpers/toolCallHelper.ts";
import { restoreClaudeToolName } from "../services/claudeCodeToolRemapper.ts";
import { normalizeFinalOpenAIStreamChunk } from "./openAIStreamChunk.ts";
import { collectClaudeDelta, collectToolUseName, withToolUseNames } from "./streamClaudeDelta.ts";
import { createStreamTiming, registerStreamTiming, type StreamTiming } from "./streamTiming.ts";
import { trackStreamPartialUsage } from "./streamPartialUsage.ts";
import { buildUsageOnlyChunk } from "./usageOnlyChunk.ts";
import { createSSEOutputSink } from "./sseOutputSink.ts";
import { normalizeArrayContentChunk } from "./arrayContentDelta.ts";
import { createDeepSeekDsmlNormalizer } from "./deepseekDsmlStream.ts";
import { drainTranslateFlushTail } from "./translateFlushTail.ts";
import {
  isTerminalStreamPayload,
  markUpstreamDone,
  TERMINAL_STREAM_EVENT_TYPES,
} from "./streamTerminalHelpers.ts";
import { restoreResponsesToolNames } from "../translator/helpers/responsesToolNameRestore.ts";
import { withBuyerCostMicro, type StreamCompletePayload } from "./streamCompletePayload.ts";
import { readBuyerCostMicro, registerStreamBuyerCost } from "./buyerCostMicro.ts";

function isLateOutputProbeEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("STREAM_LATE_OUTPUT_PROBE_ENABLED");
  } catch {
    return false;
  }
}

/** Race a body read against a timeout to prevent hanging after upstream headers arrive. */
export function withBodyTimeout<T>(
  promise: Promise<T>,
  timeoutMs: number = FETCH_BODY_TIMEOUT_MS
): Promise<T> {
  if (timeoutMs <= 0) return promise;
  let timer: ReturnType<typeof setTimeout>;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      const err = new Error(`Response body read timeout after ${timeoutMs}ms`);
      err.name = "BodyTimeoutError";
      reject(err);
    }, timeoutMs);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

export { formatSSE };
export { backfillResponsesCompletedOutput, stripResponsesLifecycleEcho };

type JsonRecord = Record<string, unknown>;
type StreamPendingRequestIdentity = PendingRequestIdentity | false;

export const PENDING_REQUEST_CLEARED_MARKER = "__omniroutePendingRequestCleared";

function markPendingRequestCleared(error: Error): Error {
  (error as Error & Record<string, unknown>)[PENDING_REQUEST_CLEARED_MARKER] = true;
  return error;
}

type StreamLogger = {
  appendProviderChunk?: (value: string) => void;
  appendConvertedChunk?: (value: string) => void;
  appendOpenAIChunk?: (value: string) => void;
};

/** Queue budget every provider used before `streamBufferBytes` existed. */
const DEFAULT_STREAM_BUFFER_BYTES = 16384;

/** Macrotask yield interval inside the transform loop. */
const STREAM_YIELD_INTERVAL_MS = 4;

type StreamOptions = {
  mode?: string;
  targetFormat?: string;
  sourceFormat?: string;
  clientResponseFormat?: string | null;
  copilotCompatibleReasoning?: boolean;
  /** Suppress the `</think>` close marker for clients that render it verbatim (#5245). */
  suppressThinkClose?: boolean;
  /**
   * True when the CLIENT explicitly asked for thinking (body.thinking.type ===
   * "enabled"). The response translator only relays upstream reasoning_content
   * as Claude thinking blocks when this is set — otherwise DeepSeek/GLM
   * reasoning would leak into UIs that never opted in.
   */
  requestedThinking?: boolean;
  /**
   * Drop internal commentary-phase output items from Responses API passthrough
   * streams before forwarding (#6199). When omitted, falls back to the
   * `RESPONSES_PASSTHROUGH_DROP_COMMENTARY` feature flag (default on).
   */
  dropResponsesCommentary?: boolean;
  customToolNames?: ReadonlySet<string>;
  /**
   * Byte budget for the transform's readable and writable queues.
   *
   * Defaults to the 16 KB every provider used before this was configurable. A
   * high-throughput provider can raise it so provider -> client pacing stays
   * ahead of the model's emission rate; nothing else should need to.
   */
  streamBufferBytes?: number;
  provider?: string | null;
  reqLogger?: StreamLogger | null;
  toolNameMap?: unknown;
  /** The CLIENT request's `tools[]`, the authority on tool-name casing for Anthropic-format clients. */
  clientTools?: unknown;
  /**
   * The CLIENT request's `tool_choice` (null when the client sent none). `body` may be the
   * provider-shaped request, whose choice an adapter has translated, rewritten or dropped;
   * textual tool-call promotion (#23658) must follow what the client asked for. Undefined
   * means the caller does not know the client request, and `body.tool_choice` is read.
   */
  clientToolChoice?: unknown;
  model?: string | null;
  connectionId?: string | null;
  apiKeyInfo?: unknown;
  body?: unknown;
  onComplete?: ((payload: StreamCompletePayload) => void) | null;
  onFailure?: ((payload: StreamFailurePayload) => boolean | void | Promise<void>) | null;
  /**
   * Request-scoped `{namespace, name}` ledger for Responses namespace child
   * tools that were flattened to a bare leaf on the Chat wire (#7936
   * round-trip closure). The Responses response translator keys on the leaf
   * name emitted in `response.function_call_arguments.*` /
   * `response.output_item.added` / `response.output_item.done` and emits
   * codex-compatible `namespace` + `name` fields.
   */
  requestToolIdentityMap?: Map<string, { namespace: string; name: string }> | null;
  pendingRequestId?: StreamPendingRequestIdentity | null;
  dropUnrequestedUsageChunk?: boolean; // passthrough only: client sent no include_usage, send no usage-only chunk
};

type TranslateState = ReturnType<typeof initState> & {
  provider?: string | null;
  toolNameMap?: unknown;
  signatureNamespace?: string | null;
  usage?: unknown;
  cacheEvidence?: "hit" | "miss" | "unreported" | "invalid";
  finishReason?: unknown;
  /** Responses translator: finish_reason seen, response.completed waits for a usage chunk. */
  awaitingTrailingUsage?: boolean;
  completedSent?: boolean;
  copilotCompatibleReasoning?: boolean;
  /** Suppress the `</think>` close marker for clients that render it verbatim (#5245). */
  suppressThinkClose?: boolean;
  /** Client's explicit thinking intent — see StreamOptions.requestedThinking. */
  requestedThinking?: boolean;
  /** Accumulated message content for call log response body */
  accumulatedContent?: string;
  /** Accumulated reasoning content (separate from content) */
  accumulatedReasoning?: string;
  /** #6951 — per-tool JSON Schema (from request `tools[]`), keyed by tool name. */
  toolSchemas?: Map<string, Record<string, unknown>> | null;
  /** Every tool name the request declared (with or without a schema). */
  declaredToolNames?: Set<string> | null;
  /** Tool names the request's `tool_choice` permits (empty for "none"); null when it does not restrict. */
  toolChoiceToolNames?: Set<string> | null;
  /** The CLIENT request's `tools[]` — the authority on tool-name casing for Anthropic-format clients. */
  clientTools?: unknown;
  customToolNames?: ReadonlySet<string>;
  requestToolIdentityMap?: Map<string, { namespace: string; name: string }> | null;
  upstreamError?: {
    status: number;
    type: string;
    code: string;
    message: string;
    streamSnapshot?: import("./streamErrorFormat.ts").StreamFailureSnapshot;
  } | null;
  doneMarkerSeen?: boolean; // see DoneMarkerState (streamTerminalHelpers.ts)
  /** openai-to-claude: finish chunk parked until a usage chunk arrives or the stream ends. */
  pendingClaudeFinishChoice?: unknown;
};

type UsageTokenRecord = Record<string, number>;

/** Calls of a Claude client summary, as chat tool calls: the exact calls the client received. */
function toolCallsFromClaudeSummary(summary: unknown): ToolCall[] {
  const content = asRecord(summary).content;
  const calls: ToolCall[] = [];
  for (const block of Array.isArray(content) ? content : []) {
    const b = asRecord(block);
    if (b.type !== "tool_use") continue;
    calls.push({
      id: typeof b.id === "string" ? b.id : null,
      index: calls.length,
      type: "function",
      function: {
        name: typeof b.name === "string" ? b.name : "",
        arguments: typeof b.input === "string" ? b.input : JSON.stringify(b.input ?? {}),
      },
    });
  }
  return calls;
}

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

/** True for a `data:` line whose payload is neither `[DONE]` nor JSON. Empty `data:` is not counted. */
function isUnparsableDataLine(line: string): boolean {
  if (!line.startsWith("data:")) return false;
  const payload = line.slice(5).trim();
  return payload !== "" && parseSSEDataPayload(payload, { logWarning: false }) === null;
}

function addRestoredResponsesToolSchemas(
  schemas: Map<string, JsonRecord> | null,
  aliases: ReadonlyMap<string, string> | null,
  identities: ReadonlyMap<string, { namespace: string; name: string }> | null
): Map<string, JsonRecord> | null {
  if (!schemas) return null;

  for (const [wireName, schema] of [...schemas]) {
    const identity = identities?.get(wireName);
    const alias = aliases?.get(wireName);
    const restoredName =
      identity && typeof identity.name === "string" && identity.name
        ? identity.name
        : typeof alias === "string" && alias
          ? alias
          : null;
    if (restoredName && !schemas.has(restoredName)) schemas.set(restoredName, schema);
  }
  return schemas;
}

function asResponsesAliasLedger(value: unknown): ReadonlyMap<string, string> | null {
  return value instanceof Map ? (value as ReadonlyMap<string, string>) : null;
}

function resolveStreamToolSchemas(
  body: unknown,
  targetFormat: string | undefined,
  aliases: ReadonlyMap<string, string> | null,
  identities: ReadonlyMap<string, { namespace: string; name: string }> | null | undefined
): Map<string, JsonRecord> | null {
  const restoresResponses = targetFormat === FORMATS.OPENAI_RESPONSES;
  return addRestoredResponsesToolSchemas(
    extractToolSchemaMap(body),
    restoresResponses ? aliases : null,
    restoresResponses ? (identities ?? null) : null
  );
}

// #7936/#18600 — passthrough Responses call items are restored through the
// shared shape-safe `restoreResponsesToolNames` helper (see the import above):
// it resolves both the string alias ledger and the `{namespace, name}` identity
// ledger by the original emitted wire key before mutating anything, so a
// string-valued alias can never corrupt a returned `name` the way the
// object-valued assumption in the previous local restorer could.

function parseTextualToolCallFromContent(text: unknown): { name: string; args: unknown } | null {
  const candidate = parseTextualToolCallCandidate(text);
  return candidate?.kind === "complete" ? { name: candidate.name, args: candidate.args } : null;
}

function containsTextualToolCallCandidate(text: unknown): boolean {
  return parseTextualToolCallCandidate(text) !== null;
}

function containsMalformedTextualToolCall(
  text: unknown,
  allowedToolNames?: Set<string> | null
): boolean {
  if (typeof text !== "string") return false;
  const normalized = stripObfuscationZeroWidth(text);

  let searchIdx = 0;
  while (true) {
    const idx = normalized.indexOf("[Tool call:", searchIdx);
    if (idx === -1) break;

    const candidate = normalized.slice(idx);
    if (isValidToolCallHeaderPrefix(candidate)) {
      const parsed = parseTextualToolCallFromContent(candidate);
      if (parsed) {
        if (allowedToolNames?.size && !allowedToolNames.has(parsed.name)) {
          return true;
        }
      } else {
        return true;
      }
    }

    searchIdx = idx + 1;
  }
  return false;
}

function asPlainRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

function declaredToolItemName(item: JsonRecord): string {
  const directName = typeof item.name === "string" ? item.name.trim() : "";
  const fn = asPlainRecord(item.function);
  const functionName = typeof fn?.name === "string" ? fn.name.trim() : "";
  return functionName || directName;
}

// Namespace children without a discriminator follow the established function
// convention; explicit custom/server children stay excluded.
function isFunctionLikeNamespaceChild(child: JsonRecord): boolean {
  return child.type === undefined || child.type === "function";
}

function addNamespaceChildNames(names: Set<string>, children: unknown[]): void {
  for (const child of children) {
    const childRecord = asPlainRecord(child);
    if (!childRecord || !isFunctionLikeNamespaceChild(childRecord)) continue;
    const name = declaredToolItemName(childRecord);
    if (name) names.add(name);
  }
}

// An EMPTY set means the request body declared no tools at all: quoted
// `[Tool call: ...]` text can never be a real call. `null` means unknown (no body,
// or tools whose names could not be read), which keeps the permissive behaviour.
function extractAllowedToolNames(body: unknown): Set<string> | null {
  if (!asPlainRecord(body)) return null;
  const record = asRecord(body);
  const tools = record.tools;
  if (tools == null || (Array.isArray(tools) && tools.length === 0)) return new Set();
  if (!Array.isArray(tools)) return null;
  const names = new Set<string>();
  for (const tool of tools) {
    const item = asPlainRecord(tool);
    if (!item) continue;
    if (item.type === "namespace" && Array.isArray(item.tools)) {
      addNamespaceChildNames(names, item.tools);
      continue;
    }
    const name = declaredToolItemName(item);
    if (name) names.add(name);
  }
  return names.size > 0 ? names : null;
}

function collectPassthroughTextualToolCall(
  text: string,
  toolCalls: Map<string, ToolCall>,
  allowedToolNames?: Set<string> | null
): ToolCall | null {
  const parsed = parseTextualToolCallFromContent(text);
  if (!parsed) return null;
  if (allowedToolNames && !allowedToolNames.has(parsed.name)) return null;
  const key = `textual:${toolCalls.size}`;
  const toolCall: ToolCall = {
    id: `call_${Date.now()}_${toolCalls.size}`,
    index: toolCalls.size,
    type: "function",
    function: {
      name: parsed.name,
      arguments: JSON.stringify(parsed.args || {}),
    },
  };
  toolCalls.set(key, toolCall);
  return toolCall;
}

/* @testonly */ export function toStreamingToolCallDelta(toolCall: ToolCall) {
  return {
    index: toolCall.index,
    id: toolCall.id != null ? String(toolCall.id) : null,
    type: toolCall.type,
    function: {
      name: toolCall.function.name,
      arguments: toolCall.function.arguments,
    },
  };
}

/* @testonly */ export function toResponsesFunctionCallItem(toolCall: ToolCall) {
  return {
    type: "function_call",
    id: (toolCall.id != null ? String(toolCall.id) : null) || `fc_${toolCall.index}`,
    call_id: (toolCall.id != null ? String(toolCall.id) : null) || `call_${toolCall.index}`,
    name: toolCall.function.name,
    arguments: toolCall.function.arguments,
    status: "completed",
  };
}

function buildResponsesFunctionCallEvents(toolCall: ToolCall) {
  const item = toResponsesFunctionCallItem(toolCall);
  return [
    {
      type: "response.output_item.added",
      output_index: toolCall.index,
      item,
    },
    {
      type: "response.function_call_arguments.done",
      item_id: item.id,
      output_index: toolCall.index,
      arguments: toolCall.function.arguments,
    },
    {
      type: "response.output_item.done",
      output_index: toolCall.index,
      item,
    },
  ];
}

function formatSSEDataEvents(events: unknown[]) {
  return events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join("");
}

function toChatCompletionChunkWithToolCall(base: JsonRecord, toolCall: ToolCall) {
  const choice = asRecord(Array.isArray(base.choices) ? base.choices[0] : null);
  const delta = { ...asRecord(choice.delta) };
  delete delta.content;
  delete delta.reasoning_content;
  return {
    ...base,
    choices: [
      {
        ...choice,
        index: typeof choice.index === "number" ? choice.index : 0,
        delta: {
          ...delta,
          tool_calls: [toStreamingToolCallDelta(toolCall)],
        },
        finish_reason: null,
      },
    ],
  };
}

function toResponsesCompletedWithToolCalls(parsed: JsonRecord, toolCalls: ToolCall[]) {
  const response = asRecord(parsed.response);
  const existingOutput = Array.isArray(response.output) ? response.output : [];
  return {
    ...parsed,
    response: {
      ...response,
      output: [
        ...existingOutput,
        ...toolCalls.map((toolCall) => toResponsesFunctionCallItem(toolCall)),
      ],
    },
  };
}

type ClaudeEmptyResponseLifecycle = {
  hasMessageStart: boolean;
  hasContentBlock: boolean;
  hasMessageDelta: boolean;
  hasMessageStop: boolean;
  hasError: boolean;
  stopReason: string | null;
  syntheticContentInjected: boolean;
  warningLogged: boolean;
  /** Native Claude upstream (passthrough): a clean empty end_turn is a real answer. A translated
   * upstream (for example an empty OpenAI stop) keeps the mid-stream empty_response error. */
  trustCleanEmptyStop?: boolean;
};

const SYNTHETIC_CLAUDE_EMPTY_RESPONSE_TEXT = "";
// Same set as CLEAN_EMPTY_STOP_REASONS in streamClaudeEmptyBody.ts (not exported there).
// `max_tokens` with no content block is a real answer too: a tiny budget spent on thinking
// (Claude Code's `max_tokens: 1` probe) ends that way, and the non-streaming path already
// returns it as a 200 Message.
const CLEAN_EMPTY_CLAUDE_STOP_REASONS = new Set([
  "end_turn",
  "stop_sequence",
  "refusal",
  "max_tokens",
]);

export function createClaudeEmptyResponseLifecycle(): ClaudeEmptyResponseLifecycle {
  return {
    hasMessageStart: false,
    hasContentBlock: false,
    hasMessageDelta: false,
    hasMessageStop: false,
    hasError: false,
    stopReason: null,
    syntheticContentInjected: false,
    warningLogged: false,
  };
}

function getClaudeEventType(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") return null;
  const type = (payload as JsonRecord).type;
  return typeof type === "string" ? type : null;
}

function isClaudeEventPayload(payload: unknown): boolean {
  return getClaudeEventType(payload) !== null;
}

export function updateClaudeEmptyResponseLifecycle(
  lifecycle: ClaudeEmptyResponseLifecycle,
  payload: unknown
) {
  const type = getClaudeEventType(payload);
  if (!type) return;

  switch (type) {
    case "message_start":
      lifecycle.hasMessageStart = true;
      break;
    case "content_block_start":
    case "content_block_delta":
    case "content_block_stop":
      lifecycle.hasContentBlock = true;
      break;
    case "message_delta":
      lifecycle.hasMessageDelta = true;
      {
        const delta = (payload as JsonRecord).delta;
        const reason =
          delta && typeof delta === "object" ? (delta as JsonRecord).stop_reason : null;
        if (typeof reason === "string" && reason) lifecycle.stopReason = reason;
      }
      break;
    case "message_stop":
      lifecycle.hasMessageStop = true;
      break;
    case "error":
      lifecycle.hasError = true;
      break;
    default:
      break;
  }
}

function hasClaudeAssistantLifecycle(lifecycle: ClaudeEmptyResponseLifecycle): boolean {
  return lifecycle.hasMessageStart || lifecycle.hasMessageDelta || lifecycle.hasMessageStop;
}

function shouldInjectClaudeEmptyResponseBeforeCurrentEvent(
  lifecycle: ClaudeEmptyResponseLifecycle,
  payload: unknown
): boolean {
  const type = getClaudeEventType(payload);
  if (!type || lifecycle.hasError || lifecycle.hasContentBlock) return false;
  if (!hasClaudeAssistantLifecycle(lifecycle)) return false;
  const delta = (payload as JsonRecord).delta;
  // A bare `event: message_delta` line: its data line carries the stop_reason and decides.
  if (type === "message_delta" && !delta) return false;
  // A refusal has no content by design; forward it so the client sees why. A clean
  // end_turn / stop_sequence is a real empty answer: flush still aborts when
  // message_stop never arrives (shouldAbortEmptyClaudeStream).
  const stopReason =
    (delta && typeof delta === "object" ? (delta as JsonRecord).stop_reason : null) ??
    lifecycle.stopReason;
  if (stopReason === "refusal") return false;
  if (lifecycle.trustCleanEmptyStop && CLEAN_EMPTY_CLAUDE_STOP_REASONS.has(stopReason as string))
    return false;
  return type === "message_delta" || type === "message_stop";
}

function shouldInjectClaudeMissingFinalizersOnFlush(
  lifecycle: ClaudeEmptyResponseLifecycle
): boolean {
  if (lifecycle.hasError || !lifecycle.syntheticContentInjected) return false;
  return !lifecycle.hasMessageDelta || !lifecycle.hasMessageStop;
}

function buildSyntheticClaudeEmptyResponseEvents(
  lifecycle: ClaudeEmptyResponseLifecycle,
  model: string | null,
  options: {
    includeContentBlock?: boolean;
    includeMessageDelta?: boolean;
    includeMessageStop?: boolean;
  } = {}
): JsonRecord[] {
  const {
    includeContentBlock = true,
    includeMessageDelta = false,
    includeMessageStop = false,
  } = options;
  const events: JsonRecord[] = [];
  const resolvedModel = typeof model === "string" && model ? model : "unknown";

  if (includeContentBlock) {
    if (!lifecycle.hasMessageStart) {
      events.push({
        type: "message_start",
        message: {
          id: `msg_synthetic_${Date.now()}`,
          type: "message",
          role: "assistant",
          model: resolvedModel,
          content: [],
          stop_reason: null,
          stop_sequence: null,
          usage: { input_tokens: 0, output_tokens: 0 },
        },
      });
    }

    events.push(
      {
        type: "content_block_start",
        index: 0,
        content_block: { type: "text", text: "" },
      },
      {
        type: "content_block_delta",
        index: 0,
        delta: {
          type: "text_delta",
          text: SYNTHETIC_CLAUDE_EMPTY_RESPONSE_TEXT,
        },
      },
      {
        type: "content_block_stop",
        index: 0,
      }
    );
  }

  if (includeMessageDelta) {
    events.push({
      type: "message_delta",
      delta: { stop_reason: "end_turn", stop_sequence: null },
      usage: { input_tokens: 0, output_tokens: 0 },
    });
  }

  if (includeMessageStop) {
    events.push({ type: "message_stop" });
  }

  return events;
}

function getOpenAIIntermediateChunks(value: unknown): unknown[] {
  if (!value || typeof value !== "object") return [];
  const candidate = (value as JsonRecord)._openaiIntermediate;
  return Array.isArray(candidate) ? candidate : [];
}

export function restoreClaudePassthroughToolUseName(
  parsed: JsonRecord,
  toolNameMap: unknown,
  requestTools?: unknown
): boolean {
  const block =
    parsed.content_block && typeof parsed.content_block === "object"
      ? (parsed.content_block as JsonRecord)
      : null;
  if (!block || block.type !== "tool_use" || typeof block.name !== "string") return false;

  const map = toolNameMap instanceof Map ? toolNameMap : null;

  // 1) Alias ledger, direct lookups only. restoreClaudeToolName() is NOT used
  //    here on purpose: its canonical-upgrade fallback (bash -> Bash) fires
  //    even when an alias ledger exists (canonical beats the identity match),
  //    which poisoned claude->claude passthrough: the proxy_ ledger
  //    (buildClaudePassthroughToolNameMap) is always non-empty for claude
  //    passthrough, so every lowercase-declaring client (pi/OpenCode on
  //    claude-format executors like devin-cli-agentic) received "Bash" on the
  //    SSE path while the JSON path (direct map.get) stayed correct (#12721).
  if (map && map.size > 0) {
    const exact = map.get(block.name);
    if (typeof exact === "string" && exact !== block.name) {
      block.name = exact;
      return true;
    }
    const lower = block.name.toLowerCase();
    for (const [sanitized, original] of map.entries()) {
      if (sanitized.toLowerCase() !== lower && original.toLowerCase() !== lower) {
        continue;
      }
      if (original !== block.name) {
        block.name = original;
        return true;
      }
      break; // identity echo in the ledger — nothing to restore
    }
  }

  // 2) Normalize upstream case drift to the request's DECLARED casing so a
  //    passthrough can never hand the client a name it did not declare
  //    (#12721). Conversely a genuine Claude Code client (declared "Bash")
  //    still gets "Bash" back when an OpenAI-style upstream downcased it
  //    (#7926).
  const declaredName = findDeclaredToolName(requestTools, block.name);
  if (declaredName !== null) {
    if (declaredName === block.name) return false;
    block.name = declaredName;
    return true;
  }

  // 3) Undeclared name with no alias: legacy canonicalization (canonical
  //    Claude Code spelling) as a last resort for CC-shaped traffic whose
  //    request body carries no tools[] (server tools, bare probes).
  if (map && map.size > 0) return false;
  const restoredName = restoreClaudeToolName(block.name, null);
  if (restoredName === block.name) return false;
  block.name = restoredName;
  return true;
}

// Note: TextDecoder/TextEncoder are created per-stream inside createSSEStream()
// to avoid shared state issues with concurrent streams (TextDecoder with {stream:true}
// maintains internal buffering state between decode() calls).

// Stream modes
const STREAM_MODE = {
  TRANSLATE: "translate", // Full translation between formats
  PASSTHROUGH: "passthrough", // No translation, normalize output, extract usage
};

// ── Call-log accumulation (translate mode) ──────────────────────────────────
// The transform loop and both flush paths fold every raw provider chunk into the snapshot,
// so a stream that ends right after its last delta still logs it (#21339). The per-format
// readers are module-level so each stays below the complexity ratchet.

type ProviderChunk = NonNullable<ReturnType<typeof parseSSELine>>;
type CallLogAccumulationState = {
  accumulatedContent?: string;
  accumulatedReasoning?: string;
} | null;

/** Append visible text to the snapshot; returns its length for the content total. */
function appendAccumulatedContent(
  state: CallLogAccumulationState,
  text: string,
  field: "accumulatedContent" | "accumulatedReasoning" = "accumulatedContent"
): number {
  const current = state?.[field];
  if (current !== undefined) state![field] = appendBoundedText(current, text);
  return text.length;
}

function accumulateOpenAIText(parsed: ProviderChunk, state: CallLogAccumulationState): number {
  const content = parsed.choices?.[0]?.delta?.content;
  if (typeof content === "string") return appendAccumulatedContent(state, content);
  if (!Array.isArray(content)) return 0;
  let added = 0;
  for (const part of content) {
    if (typeof part?.text === "string") added += appendAccumulatedContent(state, part.text);
  }
  return added;
}

function accumulateOpenAIReasoning(
  parsed: ProviderChunk,
  state: CallLogAccumulationState,
  mirrorAliases: boolean
): number {
  const delta = parsed.choices?.[0]?.delta;
  const readable = getReadableReasoningValue(delta);
  let added = readable ? appendAccumulatedContent(state, readable, "accumulatedReasoning") : 0;
  // Mirror only client-unsupported reasoning aliases into `reasoning_content`.
  // Gate on reasoning_content being ABSENT (not on getReadableReasoningValue
  // which also includes the `reasoning` string): OpenRouter thinking models
  // return BOTH `reasoning` and `reasoning_details[].text`, and `reasoning`
  // alone previously skipped the mirror, dropping thinking traces for clients
  // that only read `reasoning_content` (#12665).
  const hasReasoningContent =
    typeof delta?.reasoning_content === "string" && delta.reasoning_content.length > 0;
  if (hasReasoningContent) return added;
  const mirrored = getUnsupportedReasoningValue(delta);
  if (typeof mirrored !== "string" || mirrored.length === 0) return added;
  // The flush paths only fold the text into the call log. Mutating the payload there would
  // add a thinking block the base flush never emitted (#21339 review).
  if (mirrorAliases) {
    parsed.choices![0].delta!.reasoning_content = mirrored;
    delete parsed.choices![0].delta!.thinking;
    delete parsed.choices![0].delta!.thought;
  }
  added += appendAccumulatedContent(state, mirrored, "accumulatedReasoning");
  return added;
}

function accumulateGeminiText(
  parsed: ProviderChunk,
  targetFormat: string | undefined,
  state: CallLogAccumulationState
): number {
  // Cloud Code API wraps in { response: { candidates: [...] } }, so unwrap.
  // Only applies to Gemini-family formats — skip for OpenAI, Claude, etc.
  if (targetFormat !== FORMATS.GEMINI && targetFormat !== FORMATS.ANTIGRAVITY) return 0;
  const parts = unwrapGeminiChunk(parsed).candidates?.[0]?.content?.parts;
  if (!parts) return 0;
  let added = 0;
  for (const part of parts) {
    if (typeof part?.text !== "string") continue;
    // `thought: true` reaches the client as reasoning (gemini-to-openai.ts), so the snapshot
    // must keep it out of the visible answer.
    added +=
      part.thought === true
        ? appendAccumulatedContent(state, part.text, "accumulatedReasoning")
        : appendAccumulatedContent(state, part.text);
  }
  return added;
}

function responsesEventTypeOf(parsed: ProviderChunk): string | null {
  return typeof parsed.type === "string" && parsed.type.startsWith("response.")
    ? parsed.type
    : null;
}

/**
 * Responses-API upstream (e.g. grok-cli): only output_text deltas are the visible answer.
 * Reasoning reaches accumulatedReasoning through the response translator (replayable text on
 * output_item.done), and the `.done` events repeat the full text as snapshots, so the generic
 * `delta`/`text` fallback must not see these events at all.
 */
function accumulateResponsesText(
  parsed: ProviderChunk,
  responsesEventType: string | null,
  state: CallLogAccumulationState
): number {
  if (!responsesEventType || typeof parsed.delta !== "string") return 0;
  return responsesEventType === "response.output_text.delta"
    ? appendAccumulatedContent(state, parsed.delta)
    : parsed.delta.length;
}

/**
 * CLOVA v3 upstream: the text sits under `message`, which the generic fallback does not
 * read. Only `token` frames add text; the `result` frame repeats the whole answer.
 * The event name comes from the `event:` line (./sseEventName.ts).
 */
function accumulateClovaText(
  parsed: ProviderChunk,
  targetFormat: string | undefined,
  state: CallLogAccumulationState
): number {
  if (targetFormat !== FORMATS.CLOVA || parsed._eventType !== "token") return 0;
  const message = parsed.message as { content?: unknown; thinkingContent?: unknown } | undefined;
  let added = 0;
  if (typeof message?.content === "string") {
    added += appendAccumulatedContent(state, message.content);
  }
  if (typeof message?.thinkingContent === "string") {
    added += appendAccumulatedContent(state, message.thinkingContent, "accumulatedReasoning");
  }
  return added;
}

/** Generic fallback: delta string, top-level content/text (e.g. some SSE payloads). */
function accumulateGenericText(
  parsed: ProviderChunk,
  responsesEventType: string | null,
  state: CallLogAccumulationState
): number {
  if (responsesEventType || state?.accumulatedContent === undefined) return 0;
  let added = 0;
  for (const field of ["delta", "content", "text"] as const) {
    const value = parsed[field];
    if (typeof value === "string") added += appendAccumulatedContent(state, value);
  }
  return added;
}

/**
 * Create unified SSE transform stream with idle timeout protection.
 * If the upstream provider stops sending data for STREAM_IDLE_TIMEOUT_MS,
 * the stream emits an error event and closes to prevent indefinite hanging.
 *
 * @param {object} options
 * @param {string} options.mode - Stream mode: translate, passthrough
 * @param {string} options.targetFormat - Provider format (for translate mode)
 * @param {string} options.sourceFormat - Client format (for translate mode)
 * @param {string} options.provider - Provider name
 * @param {object} options.reqLogger - Request logger instance
 * @param {string} options.model - Model name
 * @param {string} options.connectionId - Connection ID for usage tracking
 * @param {object|null} options.apiKeyInfo - API key metadata for usage attribution
 * @param {object} options.body - Request body (for input token estimation)
 * @param {function} options.onComplete - Callback when stream finishes: ({ status, usage }) => void
 */
export function createSSEStream(options: StreamOptions = {}) {
  const {
    mode = STREAM_MODE.TRANSLATE,
    targetFormat,
    sourceFormat,
    clientResponseFormat = null,
    copilotCompatibleReasoning = false,
    suppressThinkClose = false,
    // No default: "absent" must stay absent instead of being coerced into an
    // explicit "thinking NOT requested". Mirrors translateNonStreamingResponse's
    // `requestedThinking?: boolean` so both translation paths spell the
    // no-intent case the same way.
    requestedThinking,
    provider = null,
    reqLogger = null,
    toolNameMap = null,
    clientTools = null,
    clientToolChoice,
    model = null,
    connectionId = null,
    apiKeyInfo = null,
    body = null,
    onComplete: completionCallback = null,
    onFailure = null,
    dropResponsesCommentary,
    customToolNames = new Set<string>(),
    requestToolIdentityMap = null,
    streamBufferBytes = DEFAULT_STREAM_BUFFER_BYTES,
    pendingRequestId = null,
  } = options;
  let buyerCostMicro: number | null = null;
  const clientToolUseNames: string[] = []; // tool_use names the Claude client got, session turns only
  const onComplete = withBuyerCostMicro(
    withToolUseNames(completionCallback, clientToolUseNames),
    () => buyerCostMicro
  );
  // Request-body-size metric (for monitoring payload size distribution & correlation with TTFT).
  // The size is JSON-serialised byte count; stored as a performance mark detail so monitoring
  // tools can query performance.getEntriesByType("mark") filtered by name.
  let bodySize = 0;
  try {
    bodySize = body ? Buffer.byteLength(JSON.stringify(body), "utf8") : 0;
  } catch {
    /* body may not be JSON-serialisable (e.g. FormData, Blob) — metric stays 0 */
  }
  if (bodySize > 0) {
    // Cleared immediately: this is a fixed-name mark created on every stream, so
    // leaving it in the global performance timeline would accumulate without bound
    // over a long-running server's lifetime. A wired PerformanceObserver still
    // receives the entry (delivery is queued independently of the buffer) even though
    // clearMarks() removes it from getEntriesByName()/getEntriesByType() right after.
    performance.mark("omni-request-body-size", { detail: bodySize });
    performance.clearMarks("omni-request-body-size");
  }

  // Canonical streaming timing (TTFT / ITL / interruption). One instance per
  // stream, marked from the transform below. ttft() = first-forwarded-SSE-chunk
  // latency (NOT token-level) — see streamTiming.ts.
  // #16927 opt-in: keep probing for late visible output past the first 64 chunks (fail
  // closed: any flag-resolution error keeps the release 64-chunk window).
  const timing: StreamTiming = createStreamTiming({ probeLateOutput: isLateOutputProbeEnabled() });

  // Drop internal commentary-phase Responses output before forwarding (#6199).
  // Explicit option wins; otherwise read the feature flag (default on) — resolved once per stream.
  const shouldDropResponsesCommentary =
    dropResponsesCommentary ?? isFeatureFlagEnabled("RESPONSES_PASSTHROUGH_DROP_COMMENTARY");
  // #18600 — the alias ledger arrives as `unknown` (cross-workspace plumbing);
  // normalize once per stream for the Responses name-restoration seams below.
  const responsesToolAliasMap = asResponsesAliasLedger(toolNameMap);
  const clientExpectsResponsesStream =
    (mode === STREAM_MODE.PASSTHROUGH
      ? clientResponseFormat === FORMATS.OPENAI_RESPONSES
      : sourceFormat === FORMATS.OPENAI_RESPONSES) === true;

  // Clients whose SSE protocol terminates naturally on the last
  // provider-shape event (not on a `data: [DONE]` line). Emitting
  // `[DONE]` to these clients produces a parser error in the SDK and
  // breaks follow-up turns (Capy/Anthropic SDK: text gets stuck in the
  // "Thought" area; subsequent /v1/messages calls retry into a corrupt
  // state). Skip the `[DONE]` for these formats.
  const clientExpectsClaudeStream =
    (mode === STREAM_MODE.PASSTHROUGH
      ? clientResponseFormat === FORMATS.CLAUDE
      : sourceFormat === FORMATS.CLAUDE) === true;
  // Forward a pre-encoded SSE chunk: TTFT/ITL marks + opt-in coalescing (sseOutputSink.ts).
  const outputSink = createSSEOutputSink(timing, { claudeClient: clientExpectsClaudeStream });
  const forward = outputSink.forward;
  const claudeTextCleanup = createClaudeStreamTextCleanup();

  // Antigravity/cloudcode streams terminate naturally on their last
  // `data: {"response":{...}}` event, not on a `[DONE]` marker. Emitting
  // `[DONE]` to the Antigravity IDE causes a protobuf parse failure
  // (proto: syntax error (line 1:1): unexpected token [) because the
  // Go binary's protobuf deserializer receives `[DONE]` as input.
  const clientExpectsAntigravityStream =
    (mode === STREAM_MODE.PASSTHROUGH
      ? clientResponseFormat === FORMATS.ANTIGRAVITY
      : sourceFormat === FORMATS.ANTIGRAVITY) === true;

  // Single source of truth for the [DONE] decision, used at both emission
  // sites below. Only OpenAI Chat Completions clients expect [DONE];
  // Responses API, Anthropic SSE, and Antigravity/cloudcode terminate on
  // their own protocol events (response.completed / message_stop / last
  // response candidate respectively).
  const shouldEmitDoneTerminator =
    !clientExpectsResponsesStream && !clientExpectsClaudeStream && !clientExpectsAntigravityStream;

  let buffer = "";
  /** UTF-8 bytes of the unfinished line held in `buffer`, counted per chunk. */
  let pendingLineBytes = 0;
  /** Start of the current yield window; null until the first chunk opens it. */
  let lastStreamYieldMs: number | null = null;
  let usage: UsageLike | null = null;
  const mergePassthroughCacheCreationUsage = (value: unknown) => {
    if (!value) return;
    const fields = mergeCacheCreationFields(usage, value);
    if (Object.keys(fields).length > 0) Object.assign((usage ??= {}), fields);
  };
  const mergeResponseUsage = (value: unknown) => (usage = mergeResponsesUsage(usage, value));
  let lastPropagatedCacheEvidence: TranslateState["cacheEvidence"];

  /** Passthrough (OpenAI CC shape): saw tool_calls in stream before finish_reason */
  let passthroughHasToolCalls = false;
  /** Passthrough: whether a chunk with non-null finish_reason was seen (#7800) */
  let passthroughSawFinishReason = false;
  /** Passthrough: choice indexes whose finish chunk was seen; a repeat of the SAME index is dropped (n>1 streams finish each choice) */
  const passthroughFinishedChoices = new Set<number>();
  /** Passthrough: choice indexes that streamed tool_calls. T18 rewrites only those choices. */
  const passthroughToolChoiceIndexes = new Set<number>();
  /** Passthrough: the upstream's own terminal finish_reason ("length", …). Kept for
   * the assembled body so the cache-store truncation guard can see a cut turn. */
  let passthroughFinishReason: string | null = null;
  /** Passthrough: a terminal event (finish reason, [DONE], response.completed, message_stop) was seen */
  let passthroughSawTerminalEvent = false;
  /** Passthrough: the newest `data:` payload was not JSON and no valid payload followed it */
  let passthroughUnparsableDataTail = false;
  /**
   * Passthrough: upstream error JSON delivered on lines without the `data:` prefix (#23768).
   * Both the live loop and the flush/tail buffer feed it, so a mid-stream bare error body
   * becomes a real stream failure instead of a clean finish with a synthetic stop.
   */
  const passthroughBareError = createBareSseErrorBuffer();
  /**
   * #23768 — loose lines of the bare-line group the detector is scanning. They join the
   * event prefix only once the group closes without an error; a detected error drops them,
   * so the raw upstream error JSON never reaches the client.
   */
  const bareErrorHeldLines: string[] = [];
  /**
   * #23768 — a detected bare error that is not confirmed yet. More answer content in a later
   * frame (the gateway carried on) or the frame's own finish chunk clears it; a stream that
   * ends with it still set fails at flush.
   */
  let pendingBareFailure: ProjectedStreamFailureEvent | null = null;
  /**
   * #23768 — true while the frame that produced the pending failure is still open: its own
   * `data:` line follows the bare loose lines, so a terminal payload of that same frame
   * (the final chunk, a named terminal event) makes the error noise. A terminal payload in
   * a later frame does not: a failure followed by `response.completed` still fails.
   */
  let pendingBareFrameOpen = false;
  /** A success or failure outcome was already recorded; the flush catch must not record a second one */
  let outcomeRecorded = false;
  /** Passthrough: accumulate tool_calls deltas for call log responseBody */
  const passthroughToolCalls = new Map<string, ToolCall>();
  // Retained-size budget owner for the passthrough tool-call log above.
  const passthroughRetained = {};
  let passthroughToolCallSeq = 0;
  /** Passthrough: native Claude tool_use blocks, kept apart so the wire never sees them as textual calls */
  const passthroughNativeToolCalls = new Map<string, ToolCall>();
  const allowedToolNames = extractAllowedToolNames(body);
  const noToolsDeclared = allowedToolNames?.size === 0;
  let skipPassthroughEvent = false;
  const thinkState = initThinkState(mode === STREAM_MODE.PASSTHROUGH, provider, model);

  // State for translate mode (accumulatedContent for call log response body)
  const state: TranslateState | null =
    mode === STREAM_MODE.TRANSLATE
      ? {
          ...(initTranslateStreamState(sourceFormat, connectionId, model) as TranslateState),
          provider,
          toolNameMap,
          copilotCompatibleReasoning,
          suppressThinkClose,
          requestedThinking,
          accumulatedContent: "",
          accumulatedReasoning: "",
          // Responses events are restored to the client identity before response
          // translation. Keep the same schema reachable under that restored name,
          // while retaining the provider wire key for untouched event shapes.
          toolSchemas: resolveStreamToolSchemas(
            body,
            targetFormat,
            responsesToolAliasMap,
            requestToolIdentityMap
          ),
          declaredToolNames: collectDeclaredToolNames(body),
          toolChoiceToolNames: collectClientToolChoiceToolNames(clientToolChoice, body),
          clientTools,
          customToolNames,
          requestToolIdentityMap,
        }
      : null;

  // Tracks whether any valuable chunk was forwarded; empty at flush => retryable 502 (#9268)
  let forwardedValuableChunk = false;

  // Track content length for usage estimation (both modes)
  let totalContentLength = 0;
  /**
   * Accumulate a raw provider chunk into the call-log snapshot and the content length.
   * Runs before translation, so the snapshot is independent of the translator output shape.
   *
   * It must also run for the two flush paths: a translated stream that ends right after its
   * last JSON payload — with zero or one trailing newline instead of the usual blank line —
   * delivers that delta through the held tail / partial buffer. Accumulating only in the
   * transform loop dropped the final delta from the call log (#21339).
   *
   * Returns whether the chunk carried a Claude text delta (feeds `translateHasContent`).
   */
  const accumulateProviderChunk = (
    parsed: ProviderChunk,
    options: { mirrorReasoningAliases?: boolean } = {}
  ) => {
    const claudeDelta = collectClaudeDelta(parsed.delta, state);
    const responsesEventType = responsesEventTypeOf(parsed);
    totalContentLength +=
      claudeDelta.contentLength +
      accumulateOpenAIText(parsed, state) +
      accumulateOpenAIReasoning(parsed, state, options.mirrorReasoningAliases !== false) +
      accumulateGeminiText(parsed, targetFormat, state) +
      accumulateClovaText(parsed, targetFormat, state) +
      accumulateResponsesText(parsed, responsesEventType, state) +
      accumulateGenericText(parsed, responsesEventType, state);
    return claudeDelta.hasText;
  };
  const nativeClaudeUsage = createNativeClaudeUsageTracker(body);
  const nativeContent = createGeneratedContentTracker();
  const observedContentLength = () => nativeContent.getLength();
  // Log metadata only: the payload (and so the client wire) is left as it was.
  const observeBuyerCostMicro = (payload: unknown) => {
    const reportedCost = readBuyerCostMicro(payload);
    if (reportedCost !== undefined) buyerCostMicro = reportedCost;
  };
  let reportedChatTotal: number | undefined;
  const observeProviderPayload = (payload: unknown) => {
    reportedChatTotal = updateReportedChatTotal(payload, providerWireFormat, reportedChatTotal);
    timing.observeProviderOutput(payload);
    observeBuyerCostMicro(payload);
    nativeClaudeUsage.observe(payload);
    nativeContent.observe(payload);
    providerPayloadCollector.push(payload);
  };
  // Accounting uses native receipt evidence rather than a client projection.
  const getAccountingUsage = (): UsageLike | null =>
    resolveStreamAccountingUsage({
      usage: state?.usage ?? usage,
      native: nativeContent.hasObserved(),
      nativeUsage: nativeClaudeUsage.getUsage(observedContentLength()),
      body,
      contentLength: observedContentLength(),
      format:
        mode === STREAM_MODE.PASSTHROUGH ? clientResponseFormat || FORMATS.OPENAI : targetFormat,
    });
  const getClientUsage = () =>
    projectStreamingClientUsage(getAccountingUsage(), targetFormat, sourceFormat);
  // One usage basis per stream, so per-chunk usage does not redo the body work (#20086).
  const usageGuard = createUsageGuard(body, clientResponseFormat, () => usage, getAccountingUsage);
  // Passthrough: accumulate content and reasoning separately for call log response body
  let passthroughAccumulatedContent = "";
  let passthroughAccumulatedReasoning = "";
  let passthroughBufferedTextualToolCallContent = "";
  let passthroughBufferedTextPart: ResponsesTextPart = {}; // #20257: identity of the buffered part
  /** Passthrough: whether a usage block was already forwarded to the client (prevents double). */
  let passthroughForwardedUsage = false;
  let passthroughForwardedUsageSummary = false;
  /** Translate: usage already reached the client, or no trailing usage chunk applies. */
  let translateForwardedUsage = sourceFormat !== FORMATS.OPENAI || !shouldEmitDoneTerminator;
  let lastTranslatedUsage: unknown;
  // Passthrough Responses SSE: snapshots of items seen via `response.output_item.done`,
  // used to backfill `response.completed.response.output` when upstream returns it
  // empty (which happens when `store: false` — see backfillResponsesCompletedOutput).
  const passthroughResponsesOutputItems: unknown[] = [];
  const passthroughResponsesPendingFunctionCalls = new Map<string, JsonRecord>();
  let passthroughResponsesId: string | null = null;
  let passthroughLastChatId: string | null = null;
  let passthroughResponsesCurrentFunctionCallKey: string | null = null;
  const passthroughResponsesReasoningSummarySeen = new Set<string>();
  // Encrypted-reasoning observation (never persisted, never stores content).
  // Single line: the factory holds tracker + flag + duration (`take()` feeds
  // both onComplete sites).
  const reasoningObserver = createReasoningStreamObserver();
  // #6199 — commentary-phase items announced via `response.output_item.added` are
  // internal. Their `response.output_text.delta`/`response.output_text.done`/
  // `response.output_item.done` events do not carry the `phase`, so the filter remembers the
  // item id + output_index and drops every matching follow-up event.
  const passthroughCommentary = createPassthroughCommentaryFilter(shouldDropResponsesCommentary);
  const dropCommentary = createTranslateCommentaryFilter(targetFormat);
  // #5786 — highest Responses-API `sequence_number` already forwarded on this stream.
  // The Responses API guarantees a strictly increasing sequence_number, so any event at
  // or below this watermark is an upstream reconnect/retry replay and must be dropped —
  // otherwise the replayed deltas glue duplicated text into the client stream. Applies to
  // both translate mode (openai-responses → claude/openai) and Responses passthrough.
  let lastSeenResponsesSequenceNumber = -1;
  const isDuplicateResponsesSequence = (value: unknown): boolean => {
    const numeric =
      typeof value === "number"
        ? value
        : typeof value === "string" && /^(?:0|[1-9]\d*)$/.test(value)
          ? Number(value)
          : NaN;
    if (!Number.isSafeInteger(numeric)) return false;
    if (numeric <= lastSeenResponsesSequenceNumber) return true;
    lastSeenResponsesSequenceNumber = numeric;
    return false;
  };
  const streamStartedAt = Date.now();

  let lastToolCallChunkTime: number | null = null;
  let toolFinishTime: number | null = null;
  let contentAfterToolSeen = false;

  // Cross-request tool latency: fingerprint the session from the request body
  // so Request 2 can pick up the tool-finish timestamp left by Request 1.
  const sessionId = generateSessionId(body as Parameters<typeof generateSessionId>[0], {
    provider: provider ?? undefined,
    connectionId: connectionId ?? undefined,
  });
  let pendingToolFinishTime: number | null = null;
  try {
    pendingToolFinishTime = consumeToolFinishTime(sessionId);
  } catch {} // best-effort read of optional timing state — absence is normal

  // Guard against duplicate [DONE] events — ensures exactly one per stream
  let doneSent = false;
  let upstreamErrorForwarded = false;
  // CLOVA v3 names each frame only on its `event:` line (see ./sseEventName.ts).
  const clovaEventNames = targetFormat === FORMATS.CLOVA ? createSseEventNameTracker() : null;
  // Wire format of the chunks pushed into providerPayloadCollector. TRANSLATE mode receives the raw
  // provider response (targetFormat). PASSTHROUGH forwards the provider's chunks unchanged, so their
  // format is the client's -- but passthrough callers (createPassthroughStreamWithLogger) pass only
  // clientResponseFormat, never sourceFormat. Falling back to clientResponseFormat keeps the
  // dashboard's Provider Response from collapsing to an empty chat.completion for a Responses
  // passthrough (e.g. Mistral's native /v1/responses).
  const providerWireFormat =
    mode === STREAM_MODE.TRANSLATE ? targetFormat : (sourceFormat ?? clientResponseFormat);
  const providerPayloadCollector = createStructuredSSECollector({
    stage: "provider_response",
    // #9315: compute the summary live from every pushed chunk (not just the
    // ones that survive the storage cap below) so a long stream never shows a
    // stale/incomplete "provider response" in the dashboard.
    //
    // Real bug: this was unconditionally `sourceFormat` (the CLIENT's wire
    // format — see this function's own @param doc above). In TRANSLATE mode
    // the chunks pushed here are the RAW PROVIDER response, whose format is
    // `targetFormat` (@param "Provider format (for translate mode)"), not
    // sourceFormat. Whenever a client's format differs from the provider's
    // (e.g. a Responses-API client routed to a plain-OpenAI-chat-completions
    // upstream — the OpenClaw/opencode-zen case that surfaced this live), the
    // reducer picked for `sourceFormat` could never recognize the provider's
    // actual event shape, so it never left its empty initial state — the
    // dashboard's "Provider Response" panel permanently showed
    // `output: []`/empty while "Client Response" (built from
    // separately-accumulated state, unaffected by this) correctly showed full
    // content, reading as if the two panels simply disagreed. PASSTHROUGH
    // mode has no separate provider/client format split — nothing gets
    // translated, so the provider's raw chunks genuinely ARE in sourceFormat
    // (and real passthrough callers, e.g. createPassthroughStreamWithLogger,
    // don't even pass targetFormat, nor sourceFormat) — see providerWireFormat above.
    format: providerWireFormat,
    fallbackModel: model,
  });
  const clientPayloadCollector = createStructuredSSECollector({
    stage: "client_response",
    // Live incident (2026-09-04): the OPENAI_RESPONSES-only carve-outs below
    // rebuilt the client summary from clientPayloadCollector.getEvents() --
    // the collector's own RETAINED (possibly cap-truncated) event array --
    // even after providerPayloadCollector got a live cap-independent reducer
    // for the exact same class of bug (#9315, see that collector's own
    // `format:` comment above). A reasoning-heavy stream that exhausts the
    // cap during the reasoning phase alone (measured live: routine, not an
    // edge case) silently dropped the terminal response.completed event from
    // the retained array, so the rebuilt-from-events summary permanently
    // showed status "in_progress" with empty output even though the client
    // itself received the real, complete reply. Wiring `format` here gives
    // this collector the SAME always-live reducer providerPayloadCollector
    // already has, so switching the carve-outs below from
    // buildStreamSummaryFromEvents(collector.getEvents(), ...) to
    // collector.getSummary() makes them cap-independent too -- strictly
    // equivalent for a stream that never hits the cap, correct instead of
    // silently empty for one that does. Same mode ternary as
    // clientExpectsResponsesStream/clientExpectsClaudeStream above: passthrough
    // forwards clientResponseFormat as-is, translate re-shapes to sourceFormat.
    format: mode === STREAM_MODE.PASSTHROUGH ? clientResponseFormat : sourceFormat,
    fallbackModel: model,
  });
  // Per-stream instances to avoid shared state with concurrent streams
  const decoder = new TextDecoder();
  // Framing validation applies to every Claude-wire upstream: a forged or
  // malformed frame must never become a success terminal, whichever client
  // format is being served. A missing message_stop at EOF is not an error here:
  // the disconnect-aware handler closes open blocks and synthesizes an honest
  // `max_tokens` terminal (upstream contract), so a cut stream can never look
  // like a clean `end_turn`. Claude-format clients still get message_stop held
  // until a clean EOF so a stop-then-error stream never publishes success.
  const guardClaude = providerWireFormat === FORMATS.CLAUDE;
  const holdClaudeStop = guardClaude && clientExpectsClaudeStream;
  let lastTextEndedWithCr = false;
  const encoder = new TextEncoder();

  // Idle timeout state — closes stream if provider stops sending data
  const streamIdleTimeoutMs = resolveStreamIdleTimeoutMs(provider);
  let lastChunkTime = Date.now();
  let idleTimer: ReturnType<typeof setInterval> | null = null;
  // Responses client: finish_reason arrived but no usage trailer or [DONE] yet.
  let deferredCompletionTimer: ReturnType<typeof setTimeout> | null = null;
  const clearDeferredCompletionTimer = () => {
    if (deferredCompletionTimer) clearTimeout(deferredCompletionTimer);
    deferredCompletionTimer = null;
  };
  let streamTimedOut = false;
  const claudeEmptyResponseLifecycle = createClaudeEmptyResponseLifecycle();
  claudeEmptyResponseLifecycle.trustCleanEmptyStop = mode === STREAM_MODE.PASSTHROUGH;
  // #12398: `timing.firstByteAt` doubles as "any upstream chunk ever arrived".
  const shouldAbortClaudeStream = () =>
    clientExpectsClaudeStream &&
    shouldAbortEmptyClaudeStream(claudeEmptyResponseLifecycle, timing.firstByteAt !== null);
  // `event:` framing is only part of the SSE protocol for OpenAI Responses API
  // and Claude Messages API passthrough; a plain OpenAI Chat-Completions-format
  // client has no `event:` field at all, so it is dropped to stop upstream
  // control lines (`id:`/`event:`/`retry:`/`:` comments) leaking to the client
  // (#10017).
  const passthroughEventPrefix = createSSEEventPrefixBuffer({
    forwardEvent:
      clientResponseFormat === FORMATS.OPENAI_RESPONSES || clientResponseFormat === FORMATS.CLAUDE,
  });
  const normalizeDsml = createDeepSeekDsmlNormalizer(providerWireFormat, provider, model, body);
  const multilineSseDataLineNormalizer = createSSEDataLineNormalizer(normalizeDsml, {
    guardClaude,
    holdClaudeStop,
  });
  const claudeTerminal = guardClaude ? multilineSseDataLineNormalizer : null;
  // Text the obfuscation-joiner cleanup still holds goes out before any Claude framing
  // error, so an incomplete terminal never swallows content already received.
  const forwardPendingClaudeText = (controller: TransformStreamDefaultController<Uint8Array>) => {
    for (const pendingText of claudeTextCleanup.flush()) {
      reqLogger?.appendConvertedChunk?.(pendingText);
      forward(controller, encoder.encode(pendingText));
    }
  };

  const clearIdleTimer = () => {
    // Every end-of-stream path (flush, cancel, idle timeout, failure abort) calls this, so the
    // deferred completion must not fire after any of them.
    clearDeferredCompletionTimer();
    if (idleTimer) {
      clearInterval(idleTimer);
      idleTimer = null;
    }
  };

  const clearPendingPassthroughEvent = () => {
    passthroughEventPrefix.clear();
  };

  /** A held textual-call header longer than this is prose, not a call: release it, never slide it. */
  const MAX_HELD_TEXTUAL_CALL_CHARS = 64 * 1024;

  // Send a held, unfinished textual-call header as plain text. Called before the terminal
  // frame so the client never gets content after finish_reason / response.completed.
  const releaseHeldTextualCallContent = (controller: TransformStreamDefaultController) => {
    const held = passthroughBufferedTextualToolCallContent;
    if (!held) return;
    passthroughBufferedTextualToolCallContent = "";
    // Same frame as the flush path: strict Responses clients correlate the delta by part identity.
    const frame = clientExpectsResponsesStream
      ? {
          type: "response.output_text.delta",
          item_id: passthroughResponsesId ? `msg_${passthroughResponsesId}_0` : "msg_0",
          output_index: 0,
          content_index: 0,
          ...passthroughBufferedTextPart,
          delta: held,
        }
      : buildSyntheticChatChunk(passthroughLastChatId, model, { content: held });
    const output = `data: ${JSON.stringify(frame)}\n\n`;
    reqLogger?.appendConvertedChunk?.(output);
    forward(controller, encoder.encode(output));
    passthroughAccumulatedContent = appendBoundedText(passthroughAccumulatedContent, held);
  };

  // A frame read in flush (the last line of the stream, without its blank line) can end the
  // stream too: the held text goes out before it, as in the live loop.
  const releaseHeldBeforeTailTerminal = (
    controller: TransformStreamDefaultController,
    payload: unknown
  ) => {
    if (!passthroughBufferedTextualToolCallContent) return;
    const record = asRecord(payload);
    const type = typeof record.type === "string" ? record.type : "";
    const endsChoiceZero =
      Array.isArray(record.choices) &&
      record.choices.some((choice) => {
        const entry = asRecord(choice);
        return (Number(entry.index) || 0) === 0 && typeof entry.finish_reason === "string";
      });
    if ((type.startsWith("response.") && TERMINAL_STREAM_EVENT_TYPES.has(type)) || endsChoiceZero) {
      releaseHeldTextualCallContent(controller);
    }
  };

  const applyTextualToolCallStreamingGuard = (parsed: Record<string, unknown>) => {
    const choice = Array.isArray((parsed as JsonRecord).choices)
      ? (((parsed as JsonRecord).choices as unknown[])[0] as JsonRecord | undefined)
      : undefined;
    const delta = asRecord(choice?.delta);
    let textualToolCallConverted = false;

    if (typeof delta?.content === "string") {
      const incomingContent = delta.content;
      const bufferedCandidate = passthroughBufferedTextualToolCallContent + incomingContent;
      if (
        !noToolsDeclared &&
        (passthroughBufferedTextualToolCallContent ||
          containsTextualToolCallCandidate(incomingContent))
      ) {
        const parsedCandidate = parseTextualToolCallCandidate(bufferedCandidate);
        if (parsedCandidate?.kind === "complete") {
          const collectedToolCall = collectPassthroughTextualToolCall(
            bufferedCandidate,
            passthroughToolCalls,
            allowedToolNames
          );
          if (collectedToolCall) {
            parsed = toChatCompletionChunkWithToolCall(parsed, collectedToolCall);
            passthroughHasToolCalls = true;
            // T18 rewrites a finish only for a choice that produced tool calls; a textual call
            // converted here belongs to this frame's choice like a native one.
            passthroughToolChoiceIndexes.add(firstChoiceIndex(parsed));
          } else {
            delete delta.content;
            delete delta.reasoning_content;
          }
          textualToolCallConverted = true;
          passthroughBufferedTextualToolCallContent = "";
        } else if (parsedCandidate?.kind === "partial") {
          textualToolCallConverted = true;
          if (bufferedCandidate.length > MAX_HELD_TEXTUAL_CALL_CHARS) {
            // Too long to be a call: send every held character instead of sliding the head out.
            delta.content = bufferedCandidate;
            passthroughAccumulatedContent = appendBoundedText(
              passthroughAccumulatedContent,
              bufferedCandidate
            );
            passthroughBufferedTextualToolCallContent = "";
          } else {
            passthroughBufferedTextualToolCallContent = bufferedCandidate;
            delta.content = "";
          }
        } else {
          if (passthroughBufferedTextualToolCallContent) {
            delta.content = passthroughBufferedTextualToolCallContent + incomingContent;
            textualToolCallConverted = true;
          }
          passthroughAccumulatedContent = appendBoundedText(
            passthroughAccumulatedContent,
            passthroughBufferedTextualToolCallContent + incomingContent
          );
          passthroughBufferedTextualToolCallContent = "";
        }
      } else {
        passthroughAccumulatedContent = appendBoundedText(
          passthroughAccumulatedContent,
          incomingContent
        );
      }
    }

    return { parsed, textualToolCallConverted };
  };

  const emitSyntheticClaudeEmptyResponse = (
    controller: TransformStreamDefaultController,
    options: {
      includeContentBlock?: boolean;
      includeMessageDelta?: boolean;
      includeMessageStop?: boolean;
    } = {}
  ) => {
    const events = buildSyntheticClaudeEmptyResponseEvents(
      claudeEmptyResponseLifecycle,
      model,
      options
    );
    if (events.length === 0) return;

    if (!claudeEmptyResponseLifecycle.warningLogged) {
      claudeEmptyResponseLifecycle.warningLogged = true;
      console.warn(
        `[STREAM] Injecting synthetic Claude SSE response for empty upstream output (${provider || "provider"}:${model || "unknown"})`
      );
    }

    if (options.includeContentBlock !== false) {
      claudeEmptyResponseLifecycle.syntheticContentInjected = true;
      if (!passthroughAccumulatedContent.trim()) {
        passthroughAccumulatedContent = SYNTHETIC_CLAUDE_EMPTY_RESPONSE_TEXT;
      }
      if (state?.accumulatedContent !== undefined && !state.accumulatedContent.trim()) {
        state.accumulatedContent = SYNTHETIC_CLAUDE_EMPTY_RESPONSE_TEXT;
      }
    }

    for (const event of events) {
      updateClaudeEmptyResponseLifecycle(claudeEmptyResponseLifecycle, event);
      clientPayloadCollector.push(event);
      const output = formatSSE(event, FORMATS.CLAUDE);
      reqLogger?.appendConvertedChunk?.(output);
      forward(controller, encoder.encode(output));
    }
  };

  // Transport adapters leave pending cleanup and ownership markers to their outer request.
  const markStreamPendingRequestCleared = (error: Error) =>
    pendingRequestId === false ? error : markPendingRequestCleared(error);
  const clearSeen = { done: false };
  const clearPendingRequestFromStream = () => {
    if (clearSeen.done || pendingRequestId === false) return;
    if (typeof pendingRequestId === "string" && !connectionId) {
      clearSeen.done = true;
      return;
    }
    clearPendingRequestOnce(clearSeen, {
      model,
      provider,
      connectionId,
      pendingRequestId,
    });
  };

  const emitClaudeEmptyStreamErrorAndAbort = (
    controller: TransformStreamDefaultController,
    decrementPendingRequest = true
  ) => {
    clearIdleTimer();
    outcomeRecorded = true;
    const msg = "Claude returned an empty response (no content block)";
    console.warn(
      `[STREAM] Empty Claude stream at flush - emitting error (${provider || "provider"}:${model || "unknown"})`
    );
    const errorBody = buildErrorBody(502, msg);
    const errorEvent: Record<string, unknown> = { type: "error", error: errorBody.error };
    const errOutput = formatSSE(errorEvent, FORMATS.CLAUDE);
    reqLogger?.appendConvertedChunk?.(errOutput);
    clientPayloadCollector.push(errorEvent);
    forward(controller, encoder.encode(errOutput));
    timing.markInterrupted();
    let failureHandled = false;
    if (onFailure) {
      try {
        failureHandled =
          onFailure({
            status: 502,
            message: msg,
            code: "empty_response",
            streamSnapshot: buildStreamFailureSnapshot(providerPayloadCollector),
          }) === true;
      } catch (e) {
        console.debug(`[STREAM] onFailure callback error (empty_response):`, e);
      }
    }
    if (decrementPendingRequest && !failureHandled) {
      clearPendingRequestFromStream();
    }
    // Preserve the `empty_response` code on the propagated Error so the
    // single-model retry classifier (chatHelpers::shouldRetryStreamEarlyEof via
    // chat.ts) can identify this as a retryable transient upstream glitch and
    // attempt one bounded re-attempt — a plain `new Error(msg)` drops the code,
    // getUpstreamErrorIdentifier (streamErrorResult.ts) reads only `error.code`,
    // and the 502 surfaces with no retry (call logs 96ef4a / 062cf6).
    const emptyStreamError = new Error(msg) as Error & { code?: string };
    emptyStreamError.code = "empty_response";
    controller.error(markStreamPendingRequestCleared(emptyStreamError));
  };

  const prepareTranslatedUsage = (item: Record<string, unknown>, isUsageOnlyChunk: boolean) => {
    const isFinishChunk =
      state?.finishReason && (item.type === "message_delta" || item.choices?.[0]?.finish_reason);
    if (isFinishChunk && !hasValidUsage(item.usage as UsageLike) && totalContentLength > 0) {
      const estimated = getClientUsage();
      item.usage = timing.withTps(filterUsageForFormat(estimated, sourceFormat));
      state.usage = estimated;
      if (hasValidUsage(estimated)) translateForwardedUsage = true; // finish chunk carries it
    } else if (isUsageOnlyChunk || (isFinishChunk && state.usage)) {
      const buffered = addBufferToUsage(getClientUsage());
      const clientUsage = carryCacheCreationMarker(
        item.usage,
        filterUsageForFormat(buffered, sourceFormat)
      );
      // Compare usage before adding time-dependent throughput.
      if (isUsageOnlyChunk && isDeepStrictEqual(clientUsage, lastTranslatedUsage)) return false;
      lastTranslatedUsage = clientUsage;
      item.usage = timing.withTps(clientUsage);
      translateForwardedUsage = true;
    }
    return true;
  };

  const emitTranslatedClientItem = (
    controller: TransformStreamDefaultController,
    item: Record<string, unknown>
  ) => {
    let itemSanitized: Record<string, unknown> = item;
    const isResponsesEvent = typeof item?.event === "string" && item.event.startsWith("response.");
    if (sourceFormat === FORMATS.OPENAI && !isResponsesEvent) {
      itemSanitized = sanitizeStreamingChunk(itemSanitized, model) as Record<string, unknown>;
    }

    const isUsageOnlyChunk =
      sourceFormat === FORMATS.OPENAI &&
      Array.isArray(itemSanitized.choices) &&
      itemSanitized.choices.length === 0 &&
      hasValidUsage(itemSanitized.usage as UsageLike);
    if (!isUsageOnlyChunk && !hasValuableContent(itemSanitized, sourceFormat)) {
      return;
    }
    if (!prepareTranslatedUsage(itemSanitized, isUsageOnlyChunk)) return;

    if (
      sourceFormat === FORMATS.CLAUDE &&
      shouldInjectClaudeEmptyResponseBeforeCurrentEvent(claudeEmptyResponseLifecycle, itemSanitized)
    ) {
      emitClaudeEmptyStreamErrorAndAbort(controller);
      return;
    }

    if (sourceFormat === FORMATS.CLAUDE && isClaudeEventPayload(itemSanitized)) {
      updateClaudeEmptyResponseLifecycle(claudeEmptyResponseLifecycle, itemSanitized);
    }

    const output = formatSSE(itemSanitized, sourceFormat);
    collectToolUseName(clientToolUseNames, itemSanitized);
    clientPayloadCollector.push(itemSanitized);
    reqLogger?.appendConvertedChunk?.(output);
    forwardedValuableChunk = true;
    forward(controller, encoder.encode(output));
  };

  const emitFinalSseMetadata = async (
    controller: TransformStreamDefaultController,
    finalUsage: UsageTokenRecord | Record<string, unknown> | null | undefined
  ) => {
    // Skip SSE metadata comment lines when OMNIROUTE_SSE_COMMENTS is disabled
    // (e.g., "off", "false", "0", "no"). Strict OpenAI-compatible clients that
    // JSON.parse every SSE line will crash on `: x-omniroute-*` comment lines.
    if (!sseCommentsEnabled()) return;

    const costUsd = finalUsage
      ? await calculateCost(provider, model, normalizeTokenUsage(finalUsage))
      : 0;
    const comment = buildOmniRouteSseMetadataComment({
      provider,
      model,
      cacheHit: false,
      latencyMs: Date.now() - streamStartedAt,
      usage: timing.withTps(finalUsage),
      costUsd,
      ttftMs: timing.ttftMs(),
    });
    if (!comment) return;
    reqLogger?.appendConvertedChunk?.(comment);
    forward(controller, encoder.encode(comment));
  };

  const getResponsesReasoningKey = (payload: Record<string, unknown>): string | null => {
    const itemId = stringifyIdValue(payload.item_id);
    if (itemId) {
      return itemId;
    }

    const item =
      payload.item && typeof payload.item === "object" && !Array.isArray(payload.item)
        ? (payload.item as Record<string, unknown>)
        : null;
    const outputItemId = item ? stringifyIdValue(item.id) : null;
    if (outputItemId) {
      return outputItemId;
    }

    const responseId = stringifyIdValue(payload.response_id) || passthroughResponsesId;
    const outputIndex =
      typeof payload.output_index === "number" && Number.isInteger(payload.output_index)
        ? payload.output_index
        : null;

    return responseId !== null && outputIndex !== null ? `${responseId}:${outputIndex}` : null;
  };

  const emitSyntheticResponsesReasoningSummary = (
    controller: TransformStreamDefaultController,
    payload: Record<string, unknown>
  ) => {
    const item =
      payload.item && typeof payload.item === "object" && !Array.isArray(payload.item)
        ? (payload.item as Record<string, unknown>)
        : null;
    if (!item || item.type !== "reasoning") {
      return;
    }

    // #7176/#7243: only synthesize summary events from real upstream plaintext —
    // never mutate `item` and never fabricate alarming placeholder text for
    // encrypted-only reasoning (`encrypted_content` still forwards intact).
    const visibleSummary = getVisibleResponsesReasoningSummaryText(item);

    if (!visibleSummary) {
      return;
    }

    const reasoningKey = getResponsesReasoningKey(payload);
    if (!reasoningKey || passthroughResponsesReasoningSummarySeen.has(reasoningKey)) {
      return;
    }
    passthroughResponsesReasoningSummarySeen.add(reasoningKey);

    const itemId = typeof item.id === "string" && item.id ? item.id : reasoningKey;
    const outputIndex =
      typeof payload.output_index === "number" && Number.isInteger(payload.output_index)
        ? payload.output_index
        : 0;

    const syntheticEvents = [
      {
        event: "response.reasoning_summary_text.delta",
        body: {
          type: "response.reasoning_summary_text.delta",
          item_id: itemId,
          output_index: outputIndex,
          summary_index: 0,
          delta: visibleSummary,
        },
      },
      {
        event: "response.reasoning_summary_part.done",
        body: {
          type: "response.reasoning_summary_part.done",
          item_id: itemId,
          output_index: outputIndex,
          summary_index: 0,
          part: { type: "summary_text", text: visibleSummary },
        },
      },
    ];

    for (const syntheticEvent of syntheticEvents) {
      clientPayloadCollector.push(syntheticEvent.body);
      const output = `event: ${syntheticEvent.event}\ndata: ${JSON.stringify(syntheticEvent.body)}\n\n`;
      reqLogger?.appendConvertedChunk?.(output);
      forward(controller, encoder.encode(output));
    }
  };

  const abortStreamFailureRaw = createStreamFailureAborter({
    onFailure,
    onComplete,
    attachFailureSnapshot: () => buildStreamFailureSnapshot(providerPayloadCollector),
    getUsage: getAccountingUsage,
    timing,
    buildProviderPayload: () =>
      providerPayloadCollector.build(providerPayloadCollector.getSummary(), {
        includeEvents: false,
      }),
    buildClientPayload: (body) => clientPayloadCollector.build(body, { includeEvents: false }),
    clearIdleTimer,
    clearPendingRequest: clearPendingRequestFromStream,
    markPendingRequestCleared: markStreamPendingRequestCleared,
    model,
  });
  const abortStreamFailure: typeof abortStreamFailureRaw = (...args) => {
    outcomeRecorded = true;
    return abortStreamFailureRaw(...args);
  };

  // Keep queued chunks only once client-visible content was forwarded. A
  // pre-content failure must still reject the stream, while a post-content
  // failure leaves its queued terminal for slow readers instead of truncating.
  const shouldPreserveQueuedChunks = (): boolean =>
    totalContentLength > 0 || passthroughHasToolCalls || forwardedValuableChunk;

  // Set once flush() starts. A preserved failure inside flush() ends the stream
  // by returning; inside transform() the stream would keep running (later chunks,
  // then flush()'s success path with finish_reason/[DONE] and a 200 onComplete),
  // so a transform-time failure must also terminate(): the readable side closes
  // after the queued terminal and the writable side errors, cancelling upstream.
  let flushing = false;
  const failureBoundaryOptions = (): { preserveQueuedChunks: boolean; terminate: boolean } => {
    const preserveQueuedChunks = shouldPreserveQueuedChunks();
    return { preserveQueuedChunks, terminate: preserveQueuedChunks && !flushing };
  };

  // One sanitized error frame in the client's protocol, one onFailure, one failure completion.
  const abortWithPublicStreamError = (
    controller: TransformStreamDefaultController<Uint8Array>,
    message: string,
    code: string
  ) => {
    const failure: StreamFailurePayload = {
      status: 502,
      message,
      code,
      type: "server_error",
      streamSnapshot: buildStreamFailureSnapshot(providerPayloadCollector),
    };
    try {
      const formatted = formatTranslatedStreamError(
        failure,
        (mode === STREAM_MODE.PASSTHROUGH ? clientResponseFormat : sourceFormat) ?? undefined
      );
      // An incomplete native Claude stream must not emit a success terminator.
      const output =
        claudeTerminal && (code === "stream_early_eof" || code === "invalid_sse_payload")
          ? formatted.replace(/data: \[DONE\]\n\n$/, "")
          : formatted;
      reqLogger?.appendConvertedChunk?.(output);
      forward(controller, encoder.encode(output));
    } catch (e) {
      console.debug(`[STREAM] failed to queue the error frame (${model || "unknown"}):`, e);
    }
    upstreamErrorForwarded = true;
    doneSent = true;
    abortStreamFailure(controller, failure, message, {
      notifyComplete: true,
      ...(claudeTerminal && code === "invalid_sse_payload"
        ? { preserveQueuedChunks: true, terminate: !flushing }
        : failureBoundaryOptions()),
    });
  };

  const abortOversizePendingLine = (controller: TransformStreamDefaultController<Uint8Array>) => {
    buffer = "";
    abortWithPublicStreamError(
      controller,
      "Upstream SSE line exceeded the size limit",
      "invalid_sse_payload"
    );
  };

  // #23768 — a non-`data:` line group carried an upstream error object (a gateway that
  // injects pretty-printed JSON mid-stream). The client never saw those lines as a frame,
  // so emit one sanitized error frame in its protocol and fail the stream with the
  // projected status. `notifyComplete` also reports the failed completion (`onComplete`),
  // since no terminal upstream event was seen before this abort.
  const abortBareUpstreamFailure = (
    controller: TransformStreamDefaultController<Uint8Array>,
    projected: ProjectedStreamFailureEvent
  ) => {
    const failure = projected.internalFailure;
    failure.streamSnapshot ??= buildStreamFailureSnapshot(providerPayloadCollector);
    try {
      const output = formatTranslatedStreamError(
        failure,
        (mode === STREAM_MODE.PASSTHROUGH ? clientResponseFormat : sourceFormat) ?? undefined
      );
      reqLogger?.appendConvertedChunk?.(output);
      forward(controller, encoder.encode(output));
    } catch (e) {
      console.debug(`[STREAM] failed to queue the error frame (${model || "unknown"}):`, e);
    }
    upstreamErrorForwarded = true;
    doneSent = true;
    abortStreamFailure(controller, failure, projected.publicMessage, {
      notifyComplete: true,
      ...failureBoundaryOptions(),
    });
  };

  /** Remember the held loose lines in the event prefix (the group was not an error). */
  const rememberHeldBareLines = () => {
    for (const heldLine of bareErrorHeldLines.splice(0)) {
      passthroughEventPrefix.remember(heldLine);
    }
  };

  /**
   * #23768 — a bare error group closed, but the gateway may still carry on with valid
   * content (or the final chunk is the data line of the same frame): hold the projected
   * failure and drop the raw lines instead of aborting here. `acceptPayload` clears the
   * hold; the flush tail fails the stream with it when no content followed.
   */
  const deferBareUpstreamFailure = (failure: ProjectedStreamFailureEvent) => {
    bareErrorHeldLines.length = 0;
    if (pendingBareFailure) return;
    pendingBareFailure = failure;
    pendingBareFrameOpen = true;
    failure.internalFailure.streamSnapshot ??= buildStreamFailureSnapshot(providerPayloadCollector);
  };

  /**
   * The bare-error line protocol shared by the live passthrough loop and the flush/tail
   * processor (#23768). Every line feeds the detector; loose lines are held until the group
   * closes without an error; a detected error is deferred to the stream end.
   */
  const passthroughBareLines = {
    /** Feed one trimmed line; true when it belongs to a bare error group and must be skipped. */
    consume(trimmed: string): boolean {
      const failure = passthroughBareError.push(trimmed);
      if (!failure) return false;
      // A group after the upstream's own terminal event is trailing noise (same policy as
      // the unparsable `data:` tail); its raw lines are dropped as well.
      if (!passthroughSawTerminalEvent) deferBareUpstreamFailure(failure);
      else bareErrorHeldLines.length = 0;
      return true;
    },
    /** Hold a loose line until its group closes; dropped while an error is pending. */
    hold(line: string): void {
      if (!pendingBareFailure) bareErrorHeldLines.push(line);
    },
    releaseHeld: rememberHeldBareLines,
    /**
     * A valid parsed payload (not `[DONE]`) arrived after a pending bare error. In the same
     * frame only its own terminal payload makes the bare lines noise; in a later frame only
     * more answer content does, with or without a finish reason. A usage chunk, an empty
     * final chunk or a closing event does not clear the failure.
     */
    acceptPayload(payload: unknown): void {
      if (!pendingBareFailure) return;
      if (pendingBareFrameOpen ? isTerminalStreamPayload(payload) : carriesStreamContent(payload)) {
        pendingBareFailure = null;
        pendingBareFrameOpen = false;
      }
    },
    /** A blank line ends the emitted frame (the normalizer emits one after every frame). */
    closeFrame(): void {
      pendingBareFrameOpen = false;
    },
    hasPending: (): boolean => pendingBareFailure !== null,
    isOpen: (): boolean => passthroughBareError.isOpen(),
  };

  /**
   * #23797 — translate mode parses only `data:` lines, so a bare error group used to be
   * dropped and the stream ended with a synthetic clean finish. It feeds the same detector
   * and pending-failure state as passthrough (a stream runs in one mode only, so the state
   * is never shared): the raw lines never reach the translator either way.
   */
  let translateSawTerminalEvent = false;
  /** Translate: inside an `event: keepalive` block, whose body is never inspected (as in passthrough). */
  let translateInKeepalive = false;
  /**
   * Feed one trimmed translate-mode line (blank lines included) into the bare-error detector.
   *
   * @param trimmed - the SSE line, already trimmed
   */
  const observeTranslateBareLine = (trimmed: string): void => {
    if (/^event:\s*keepalive\b/i.test(trimmed)) translateInKeepalive = true;
    if (translateInKeepalive) {
      if (!trimmed) translateInKeepalive = false;
      return;
    }
    if (!trimmed) passthroughBareLines.closeFrame();
    const failure = passthroughBareError.push(trimmed);
    // A group after the upstream's own terminal event is trailing noise, as in passthrough.
    if (failure && !translateSawTerminalEvent) deferBareUpstreamFailure(failure);
  };
  /**
   * #23797 — apply the passthrough confirmation rules to a parsed translate-mode payload:
   * more answer content (or the same frame's terminal payload) clears a pending bare error.
   * Returns true when the payload must be dropped: a terminal payload that did not clear the
   * pending error would publish a success finish before the error frame flush() emits.
   *
   * @param payload - a parsed upstream payload (`[DONE]` included)
   * @returns true when the caller must skip the payload
   */
  const dropsTranslatedTerminalForBareError = (payload: unknown): boolean => {
    const terminal = isTerminalStreamPayload(payload);
    if (terminal) translateSawTerminalEvent = true;
    if ((payload as { done?: unknown }).done !== true) passthroughBareLines.acceptPayload(payload);
    return pendingBareFailure !== null && terminal && !projectStreamFailureEvent(payload);
  };

  // Translators (or the passthrough tool-call log) refused to keep more text for this stream.
  const abortRetainedBudget = (controller: TransformStreamDefaultController<Uint8Array>) =>
    abortWithPublicStreamError(controller, RETAINED_BUDGET_EXCEEDED_MESSAGE, "invalid_sse_payload");

  const emitTranslatedFailureAndAbort = (
    controller: TransformStreamDefaultController<Uint8Array>,
    payload: unknown
  ): boolean => {
    const failure = prepareTranslatedStreamFailure(payload, targetFormat === FORMATS.OPENAI);
    if (!failure) return false;
    observeBuyerCostMicro(payload);
    failure.internalFailure.streamSnapshot ??= buildStreamFailureSnapshot(providerPayloadCollector);
    providerPayloadCollector.push(failure.providerPayload);
    const output = formatTranslatedStreamError(failure.record, sourceFormat);
    reqLogger?.appendConvertedChunk?.(output);
    forward(controller, encoder.encode(output));
    upstreamErrorForwarded = true;
    doneSent = true;
    abortStreamFailure(controller, failure.internalFailure, failure.publicMessage, {
      notifyComplete: true,
      ...failureBoundaryOptions(),
    });
    return true;
  };

  const sseStream = new TransformStream(
    outputSink.wrap({
      start(controller) {
        // Start idle watchdog — checks every 10s if provider has stopped sending
        if (streamIdleTimeoutMs > 0) {
          idleTimer = setInterval(() => {
            if (!streamTimedOut && Date.now() - lastChunkTime > streamIdleTimeoutMs) {
              streamTimedOut = true;
              clearIdleTimer();
              const timeoutMsg = `[STREAM] Idle timeout: no data from ${provider || "provider"} for ${streamIdleTimeoutMs}ms (model: ${model || "unknown"})`;
              console.warn(timeoutMsg);
              let failureHandled = false;
              if (onFailure) {
                try {
                  timing.markInterrupted();
                  failureHandled =
                    onFailure({
                      status: HTTP_STATUS.GATEWAY_TIMEOUT,
                      message: timeoutMsg,
                      code: "stream_idle_timeout",
                      type: "timeout_error",
                      streamSnapshot: buildStreamFailureSnapshot(providerPayloadCollector),
                    }) === true;
                } catch (e) {
                  console.debug(`[STREAM] onFailure callback error (idle_timeout):`, e);
                }
              }
              if (!failureHandled) {
                clearPendingRequestFromStream();
              }
              appendRequestLog({
                model,
                provider,
                connectionId,
                status: `FAILED ${HTTP_STATUS.GATEWAY_TIMEOUT}`,
              }).catch(() => {});
              const timeoutError = new Error(timeoutMsg);
              timeoutError.name = "StreamIdleTimeoutError";
              controller.error(markStreamPendingRequestCleared(timeoutError));
            }
          }, 10_000);
        }
      },

      transform: clearIdleTimerOnError(clearIdleTimer, async (chunk, controller, final = false) => {
        if (streamTimedOut || upstreamErrorForwarded) return;
        const now = Date.now();
        if (!final) {
          timing.markByte();
          lastChunkTime = now;
        }
        const nextPendingLineBytes = advancePendingLineBytes(pendingLineBytes, chunk);
        if (nextPendingLineBytes === null) return abortOversizePendingLine(controller);
        pendingLineBytes = nextPendingLineBytes;
        let text = final ? decoder.decode() : decoder.decode(chunk, { stream: true });
        if (!final || text) reqLogger?.appendProviderChunk?.(text);

        // Yield one macrotask per window so a fast upstream can't starve
        // timers and /healthz behind one unbroken burst. The first chunk only
        // opens the window, so a stream's first frame is never delayed.
        // setImmediate (not setTimeout) so fake-clock tests that mock
        // setTimeout don't hang on the yield.
        if (!final) {
          if (lastStreamYieldMs === null) {
            lastStreamYieldMs = now;
          } else if (now - lastStreamYieldMs >= STREAM_YIELD_INTERVAL_MS) {
            lastStreamYieldMs = now;
            await new Promise<void>((resolve) => setImmediate(resolve));
          }
        }
        // SSE ends a line at CR, LF or CRLF. A CR that ends a chunk is a line end now; an LF that
        // opens the next chunk is the second half of that CRLF and is dropped.
        if (text && (lastTextEndedWithCr || text.includes("\r"))) {
          if (lastTextEndedWithCr && text.startsWith("\n")) text = text.slice(1);
          lastTextEndedWithCr = text.endsWith("\r");
          text = text.replace(/\r\n?/g, "\n");
        }
        const framedText = final && !guardClaude ? `${text}\n\n` : text;
        buffer += framedText;
        // Scan only the new text: a line without a newline must not be re-walked per chunk.
        const textNlIdx = framedText.lastIndexOf("\n");
        const nlIdx = textNlIdx >= 0 ? buffer.length - framedText.length + textNlIdx : -1;
        const lines = nlIdx >= 0 ? buffer.slice(0, nlIdx).split("\n") : [];
        if (nlIdx >= 0) buffer = buffer.slice(nlIdx + 1);

        for (const line of multilineSseDataLineNormalizer.normalize(lines, final && !guardClaude)) {
          const trimmed = line.trim();

          // Passthrough mode: normalize and forward
          if (mode === STREAM_MODE.PASSTHROUGH) {
            let output: string;
            let injectedUsage = false;
            let clientPayload: unknown = null;
            let failurePayload: StreamFailurePayload | null = null;
            let publicFailureMessage: string | null = null;

            if (skipPassthroughEvent) {
              if (!trimmed) {
                skipPassthroughEvent = false;
                clearPendingPassthroughEvent();
              }
              continue;
            }

            // #23768 — a bare error JSON group must fail the stream, never reach the
            // clean-finish path with a synthetic stop. Every non-skipped line feeds the
            // detector (a blank/`data:`/control line closes the group). A detected error is
            // deferred, not aborted: more answer content clears the hold (the gateway
            // carried on), as does the frame's own finish chunk after its loose lines, and
            // only a stream ending with the hold still set fails (see flush()).
            if (passthroughBareLines.consume(trimmed)) continue;

            // Drop whole keepalive event blocks — strict OpenAI-compatible SDKs
            // try to JSON.parse empty keepalive payloads and crash.
            if (/^event:\s*keepalive\b/i.test(trimmed)) {
              rememberHeldBareLines();
              skipPassthroughEvent = true;
              clearPendingPassthroughEvent();
              continue;
            }

            if (/^event:/i.test(trimmed)) {
              rememberHeldBareLines();
              const eventType = trimmed.replace(/^event:\s*/i, "");
              if (
                shouldInjectClaudeEmptyResponseBeforeCurrentEvent(claudeEmptyResponseLifecycle, {
                  type: eventType,
                })
              ) {
                emitClaudeEmptyStreamErrorAndAbort(controller);
                return;
              }

              passthroughEventPrefix.remember(line);
              continue;
            }

            if (/^(?::|id:|retry:)/i.test(trimmed)) {
              rememberHeldBareLines();
              passthroughEventPrefix.remember(line);
              continue;
            }

            if (!trimmed) {
              passthroughBareLines.closeFrame();
              // A blank line inside an open `"error"` value does not end the frame yet.
              if (passthroughBareError.isOpen()) continue;
              rememberHeldBareLines();
              // The bare error group had no data line in its frame: drop any `event:` line
              // the frame carried instead of flushing it as an event with no payload.
              if (pendingBareFailure) {
                clearPendingPassthroughEvent();
                continue;
              }
              const pendingOutput = passthroughEventPrefix.flush();
              if (pendingOutput) {
                reqLogger?.appendConvertedChunk?.(pendingOutput);
                forward(controller, encoder.encode(pendingOutput));
              }
              clearPendingPassthroughEvent();
              continue;
            }

            if (!trimmed.startsWith("data:")) {
              passthroughBareLines.hold(line);
              continue;
            }
            rememberHeldBareLines();

            const parsedPassthroughData = trimmed.startsWith("data:")
              ? parseSSEDataPayload(trimmed.slice(5), {
                  eventType: passthroughEventPrefix.eventType(),
                })
              : null;

            // #5786 — drop replayed Responses-API events (a re-sent event carrying an
            // already-seen sequence_number) so their deltas are not forwarded twice.
            if (
              parsedPassthroughData &&
              typeof parsedPassthroughData.type === "string" &&
              parsedPassthroughData.type.startsWith("response.") &&
              isDuplicateResponsesSequence(parsedPassthroughData.sequence_number)
            ) {
              clearPendingPassthroughEvent();
              continue;
            }

            if (trimmed.startsWith("data:")) {
              const providerPayload = parsedPassthroughData ?? parseSSELine(trimmed);
              if (providerPayload) {
                observeProviderPayload(providerPayload);
                passthroughUnparsableDataTail = false;
                if (isTerminalStreamPayload(providerPayload)) passthroughSawTerminalEvent = true;
                if ((providerPayload as { done?: unknown }).done === true) {
                  continue;
                }
                // Clears the held failure when the gateway carried on with more content (or
                // the frame's own finish chunk followed its loose lines): the bare lines
                // were noise.
                passthroughBareLines.acceptPayload(providerPayload);
                // A terminal payload that did not clear the pending bare error is dropped
                // instead of publishing a success terminal before the error frame that
                // flush() emits.
                if (
                  pendingBareFailure &&
                  isTerminalStreamPayload(providerPayload) &&
                  !projectStreamFailureEvent(providerPayload)
                ) {
                  continue;
                }
              }
            }

            if (trimmed.startsWith("data:") && trimmed.slice(5).trim() === "[DONE]") {
              continue;
            }

            if (trimmed.startsWith("data:") && trimmed.slice(5).trim() !== "[DONE]") {
              try {
                let parsed = parsedPassthroughData ?? JSON.parse(trimmed.slice(5).trim());
                const projectedFailure = projectStreamFailureEvent(parsed);
                if (projectedFailure) {
                  parsed = projectedFailure.publicPayload;
                  failurePayload = projectedFailure.internalFailure;
                  failurePayload.streamSnapshot ??= buildStreamFailureSnapshot(
                    providerPayloadCollector,
                    providerPayloadCollector.getEventCount() - 1
                  );
                  publicFailureMessage = projectedFailure.publicMessage;
                  output = `data: ${JSON.stringify(parsed)}\n\n`;
                  injectedUsage = true;
                }

                // Some upstream Responses-compatible providers leak an initial Chat Completions
                // bootstrap chunk (assistant role + empty content) before emitting proper
                // `response.*` events. That chunk is invalid on /v1/responses and breaks strict
                // clients like OpenCode, so drop it only for Responses-native consumers.

                const isEmptyAssistantBootstrapChunkForResponsesClient =
                  clientExpectsResponsesStream &&
                  parsed?.object === "chat.completion.chunk" &&
                  Array.isArray(parsed?.choices) &&
                  parsed.choices.length > 0 &&
                  parsed.choices.every((choice) => {
                    const candidate = choice && typeof choice === "object" ? choice : {};
                    const delta =
                      candidate.delta && typeof candidate.delta === "object"
                        ? candidate.delta
                        : null;

                    if (!delta || delta.role !== "assistant") return false;
                    if (hasActiveDeltaValue(delta.content)) return false;
                    if (candidate.finish_reason !== null && candidate.finish_reason !== undefined) {
                      return false;
                    }

                    const { role: _role, content: _content, ...restDelta } = delta;
                    return !hasActiveDeltaValue(restDelta);
                  });

                if (isEmptyAssistantBootstrapChunkForResponsesClient) {
                  continue;
                }

                // Detect Responses SSE payloads (have a `type` field like "response.created",
                // "response.output_item.added", etc.) and skip Chat Completions-specific
                // sanitization to avoid corrupting the stream for Responses-native clients.
                const isResponsesSSE =
                  parsed.type &&
                  typeof parsed.type === "string" &&
                  parsed.type.startsWith("response.");

                // Detect Claude SSE payloads. Includes "ping" and "error" to ensure
                // they bypass the Chat Completions sanitization path which would
                // incorrectly process or drop them.
                const isClaudeSSE =
                  parsed.type &&
                  typeof parsed.type === "string" &&
                  (parsed.type.startsWith("message") ||
                    parsed.type.startsWith("content_block") ||
                    parsed.type === "ping" ||
                    parsed.type === "error");
                if (usageGuard.sanitizePassthrough(parsed)) {
                  output = `data: ${JSON.stringify(parsed)}\n\n`;
                  injectedUsage = true;
                }
                if (isResponsesSSE) {
                  // #6199/#6561 — statefully drop internal commentary-phase output (see
                  // ./responsesCommentaryDrop.ts) and clear the buffered `event:` line
                  // for the same frame, or it flushes alone as an event-only SSE frame.
                  if (passthroughCommentary.drops(parsed as JsonRecord)) {
                    clearPendingPassthroughEvent();
                    continue;
                  }

                  const commentaryGapClosed = passthroughCommentary.closeGap(parsed as JsonRecord);

                  if (TERMINAL_STREAM_EVENT_TYPES.has(parsed.type as string)) {
                    releaseHeldTextualCallContent(controller);
                  }

                  const responsesIdsNormalized = normalizeResponsesSseIds(parsed as JsonRecord);
                  const parsedResponse =
                    parsed.response &&
                    typeof parsed.response === "object" &&
                    !Array.isArray(parsed.response)
                      ? (parsed.response as JsonRecord)
                      : null;
                  const responseId =
                    (parsedResponse ? stringifyIdValue(parsedResponse.id) : null) ||
                    stringifyIdValue(parsed.response_id);
                  if (responseId) {
                    passthroughResponsesId = responseId;
                  }
                  // Responses SSE: only extract usage, forward payload as-is
                  mergeResponseUsage(extractUsage(parsed));
                  // Keep generic Responses deltas for fallback usage estimates,
                  // but only visible text deltas may become assistant content in
                  // logs/replay payloads.
                  if (typeof parsed.delta === "string") {
                    totalContentLength += parsed.delta.length;
                  }
                  if (
                    parsed.type === "response.output_text.delta" &&
                    typeof parsed.delta === "string"
                  ) {
                    const incomingDelta = parsed.delta;
                    const bufferedCandidate =
                      passthroughBufferedTextualToolCallContent + incomingDelta;
                    if (
                      !noToolsDeclared &&
                      (passthroughBufferedTextualToolCallContent ||
                        containsTextualToolCallCandidate(incomingDelta))
                    ) {
                      const parsedCandidate = parseTextualToolCallCandidate(bufferedCandidate);
                      if (parsedCandidate?.kind === "complete") {
                        const collectedToolCall = collectPassthroughTextualToolCall(
                          bufferedCandidate,
                          passthroughToolCalls,
                          allowedToolNames
                        );
                        if (collectedToolCall) {
                          passthroughHasToolCalls = true;
                          const responseToolCallEvents =
                            buildResponsesFunctionCallEvents(collectedToolCall);
                          for (const event of responseToolCallEvents) {
                            restoreResponsesToolNames(
                              event,
                              responsesToolAliasMap,
                              requestToolIdentityMap
                            );
                          }
                          output = formatSSEDataEvents(responseToolCallEvents);
                          for (const event of responseToolCallEvents) {
                            clientPayloadCollector.push(event);
                          }
                          reqLogger?.appendConvertedChunk?.(output);
                          forward(controller, encoder.encode(output));
                          injectedUsage = true;
                        } else {
                          output = `data: ${JSON.stringify(parsed)}\n\n`;
                          injectedUsage = true;
                        }
                        passthroughBufferedTextualToolCallContent = "";
                        parsed.delta = "";
                        if (collectedToolCall) continue;
                      } else if (parsedCandidate?.kind === "partial") {
                        if (bufferedCandidate.length > MAX_HELD_TEXTUAL_CALL_CHARS) {
                          // Too long to be a call: send every held character instead of sliding.
                          parsed.delta = bufferedCandidate;
                          passthroughAccumulatedContent = appendBoundedText(
                            passthroughAccumulatedContent,
                            bufferedCandidate
                          );
                          passthroughBufferedTextualToolCallContent = "";
                        } else {
                          if (!passthroughBufferedTextualToolCallContent)
                            passthroughBufferedTextPart = pickResponsesTextPart(parsed);
                          passthroughBufferedTextualToolCallContent = bufferedCandidate;
                          parsed.delta = "";
                        }
                        output = `data: ${JSON.stringify(parsed)}\n\n`;
                        injectedUsage = true;
                      } else {
                        if (passthroughBufferedTextualToolCallContent) {
                          parsed.delta = passthroughBufferedTextualToolCallContent + incomingDelta;
                          output = `data: ${JSON.stringify(parsed)}\n\n`;
                          injectedUsage = true;
                        }
                        passthroughAccumulatedContent = appendBoundedText(
                          passthroughAccumulatedContent,
                          passthroughBufferedTextualToolCallContent + incomingDelta
                        );
                        passthroughBufferedTextualToolCallContent = "";
                      }
                    } else {
                      passthroughAccumulatedContent = appendBoundedText(
                        passthroughAccumulatedContent,
                        incomingDelta
                      );
                    }
                  }
                  if (
                    parsed.type === "response.reasoning_summary_text.delta" ||
                    parsed.type === "response.reasoning_summary_text.done" ||
                    parsed.type === "response.reasoning_summary_part.done"
                  ) {
                    const reasoningKey = getResponsesReasoningKey(parsed);
                    if (reasoningKey) {
                      passthroughResponsesReasoningSummarySeen.add(reasoningKey);
                    }
                  }
                  // Track a reasoning opening (paired at `done` for the duration).
                  if (
                    parsed.type === "response.output_item.added" &&
                    parsed.item?.type === "reasoning"
                  )
                    reasoningObserver.note(parsed, Date.now());
                  if (
                    parsed.type === "response.output_item.added" &&
                    parsed.item?.type === "function_call"
                  ) {
                    const item =
                      parsed.item && typeof parsed.item === "object" && !Array.isArray(parsed.item)
                        ? { ...(parsed.item as JsonRecord) }
                        : null;
                    // #18600 — restore the client's original tool name on the
                    // pending copy too: it is pushed into the backfill buffer at
                    // `arguments.done` / the completed merge, so a stream that
                    // never emits `output_item.done` would otherwise backfill the
                    // alias into the empty-output snapshot.
                    if (item) {
                      restoreResponsesToolNames(
                        [item],
                        responsesToolAliasMap,
                        requestToolIdentityMap
                      );
                    }
                    const pendingKey =
                      item && typeof item.id === "string"
                        ? item.id
                        : item && typeof item.call_id === "string"
                          ? item.call_id
                          : null;
                    if (item && pendingKey) {
                      if (typeof item.arguments !== "string") {
                        item.arguments = "";
                      }
                      passthroughResponsesPendingFunctionCalls.set(pendingKey, item);
                      passthroughResponsesCurrentFunctionCallKey = pendingKey;
                    }
                  }
                  if (parsed.type === "response.function_call_arguments.delta") {
                    const pendingKey =
                      typeof parsed.item_id === "string"
                        ? parsed.item_id
                        : passthroughResponsesCurrentFunctionCallKey;
                    const pending = pendingKey
                      ? passthroughResponsesPendingFunctionCalls.get(pendingKey)
                      : undefined;
                    if (pending && typeof parsed.delta === "string") {
                      const previousArgs =
                        typeof pending.arguments === "string" ? pending.arguments : "";
                      pending.arguments = previousArgs + parsed.delta;
                    }
                  }
                  if (parsed.type === "response.function_call_arguments.done") {
                    const pendingKey =
                      typeof parsed.item_id === "string"
                        ? parsed.item_id
                        : passthroughResponsesCurrentFunctionCallKey;
                    const pending = pendingKey
                      ? passthroughResponsesPendingFunctionCalls.get(pendingKey)
                      : undefined;
                    if (pending) {
                      if (typeof parsed.arguments === "string") {
                        pending.arguments = parsed.arguments;
                      }
                      pushUniqueResponsesOutputItems(
                        passthroughResponsesOutputItems,
                        markPendingResponsesFunctionCallsCompleted([pending])
                      );
                    }
                  }
                  // Capture each completed output item so the final
                  // response.completed snapshot can be backfilled when upstream
                  // returns an empty `output` (happens with store: false).
                  let responsesIdentityRestored = false;
                  if (parsed.type === "response.output_item.done" && parsed.item) {
                    emitSyntheticResponsesReasoningSummary(controller, parsed);
                    // #18600 — restore the client's original tool name BEFORE this
                    // item joins the backfill buffer, or the alias returns through
                    // the empty-output snapshot backfill below. `doneItemRestored`
                    // feeds the re-serialization latch further down.
                    const doneItemRestored = restoreResponsesToolNames(
                      parsed as JsonRecord,
                      responsesToolAliasMap,
                      requestToolIdentityMap
                    );
                    if (doneItemRestored) {
                      responsesIdentityRestored = true;
                    }
                    pushUniqueResponsesOutputItems(passthroughResponsesOutputItems, [parsed.item]);
                    // L12 replay already filtered above via isDuplicateResponsesSequence.
                    reasoningObserver.note(parsed, Date.now());
                    if (parsed.item?.type === "function_call") {
                      const pendingKey =
                        typeof parsed.item.id === "string"
                          ? parsed.item.id
                          : typeof parsed.item.call_id === "string"
                            ? parsed.item.call_id
                            : null;
                      if (pendingKey) {
                        passthroughResponsesPendingFunctionCalls.delete(pendingKey);
                        if (passthroughResponsesCurrentFunctionCallKey === pendingKey) {
                          passthroughResponsesCurrentFunctionCallKey = null;
                        }
                      }
                    }
                  }
                  if (
                    parsed.type === "response.completed" &&
                    Array.isArray(parsed.response?.output) &&
                    parsed.response.output.length > 0
                  ) {
                    // #18600 — restore the client's original tool names on the
                    // terminal snapshot BEFORE it seeds the backfill buffer, so
                    // the buffered copy matches what the client receives. The
                    // generic branch below skips `response.completed` because it
                    // is handled here; `snapshotRestored` feeds the same
                    // re-serialization latch.
                    const snapshotRestored = restoreResponsesToolNames(
                      parsed as JsonRecord,
                      responsesToolAliasMap,
                      requestToolIdentityMap
                    );
                    pushUniqueResponsesOutputItems(
                      passthroughResponsesOutputItems,
                      parsed.response.output
                    );
                    if (snapshotRestored) {
                      responsesIdentityRestored = true;
                    }
                  }
                  // #7936/#18600 — restore provider tool-name aliases (and the
                  // #7936 `{namespace, name}` identities) on every passthrough
                  // Responses event through the shared shape-safe helper: call items,
                  // argument events, and the tools/tool_choice any response object
                  // echoes (created, in_progress, terminal snapshots). The done and
                  // completed branches above already restored their own copies and the
                  // helper is idempotent. The restoration mutates `parsed`, so a real
                  // change must be re-serialized; otherwise the client still receives
                  // the alias.
                  if (typeof parsed.type === "string") {
                    if (
                      restoreResponsesToolNames(
                        parsed as JsonRecord,
                        responsesToolAliasMap,
                        requestToolIdentityMap
                      )
                    ) {
                      responsesIdentityRestored = true;
                    }
                  }
                  if (
                    parsed.type === "response.completed" &&
                    passthroughResponsesPendingFunctionCalls.size > 0
                  ) {
                    pushUniqueResponsesOutputItems(
                      passthroughResponsesOutputItems,
                      markPendingResponsesFunctionCallsCompleted(
                        passthroughResponsesPendingFunctionCalls.values(),
                        passthroughResponsesOutputItems
                      )
                    );
                    passthroughResponsesPendingFunctionCalls.clear();
                    passthroughResponsesCurrentFunctionCallKey = null;
                  }
                  // Two transport-level fixes for Responses passthrough:
                  //   1) Strip echoed `instructions` + `tools` from lifecycle
                  //      events — they can balloon a single SSE event past
                  //      100 KB and break parsers (e.g. GitHub Copilot CLI).
                  //   2) Backfill `response.completed.response.output` when
                  //      upstream sent it empty (store: false) — some clients
                  //      build their tool-call list from that snapshot rather
                  //      than from per-item events.
                  const textualToolCallBackfilled =
                    parsed.type === "response.completed" && passthroughToolCalls.size > 0;
                  if (textualToolCallBackfilled) {
                    parsed = toResponsesCompletedWithToolCalls(parsed as JsonRecord, [
                      ...passthroughToolCalls.values(),
                    ]) as typeof parsed;
                    if (
                      restoreResponsesToolNames(
                        parsed as JsonRecord,
                        responsesToolAliasMap,
                        requestToolIdentityMap
                      )
                    ) {
                      responsesIdentityRestored = true;
                    }
                  }
                  const stripped = stripResponsesLifecycleEcho(parsed);
                  // Belt-and-suspenders for #10156: filter the backfill buffer itself
                  // before it can seed an empty `response.completed.response.output`,
                  // in case a future code path pushes a commentary item into it
                  // without going through the response.completed branch above.
                  const backfillCandidates =
                    shouldDropResponsesCommentary && parsed.type === "response.completed"
                      ? filterResponsesCommentaryFromItems(
                          passthroughResponsesOutputItems,
                          isResponsesCommentaryMessageItem
                        ).items
                      : passthroughResponsesOutputItems;
                  const backfilled = backfillResponsesCompletedOutput(parsed, backfillCandidates);
                  const usageNormalized = normalizeUsage(parsed);
                  if (
                    stripped ||
                    backfilled ||
                    textualToolCallBackfilled ||
                    commentaryGapClosed ||
                    responsesIdsNormalized ||
                    usageNormalized ||
                    responsesIdentityRestored
                  ) {
                    output = `data: ${JSON.stringify(parsed)}\n\n`;
                    injectedUsage = true;
                  }
                  // Passthrough mode never pushes a Responses SSE event into
                  // clientPayloadCollector on the common (non-tool-call, non-
                  // commentary) path -- only the textual-tool-call conversion
                  // branch above pushes its own synthesized events. Push just
                  // the fully-processed terminal `response.completed` (after
                  // the backfill/strip/tool-call-merge above, so it matches
                  // exactly what the client receives): that alone is enough
                  // for buildStreamSummaryFromEvents' reducer to recover a
                  // real Responses `id` + `output` for previous_response_id
                  // continuation storage (src/lib/db/responsesContinuationStore.ts).
                  // Pushing every delta here would double-count events the
                  // tool-call branch already pushes its own synthesized copy of.
                  if (parsed.type === "response.completed") {
                    clientPayloadCollector.push(parsed);
                  }
                } else if (isClaudeSSE) {
                  // Claude SSE: extract usage, track content, forward as-is
                  const thinkingSignatureInjected = injectThinkingSignature(parsed, provider);
                  const extracted = extractUsage(parsed);
                  if (extracted) {
                    // Non-destructive merge: never overwrite a positive value with 0
                    // message_start carries input_tokens, message_delta carries output_tokens;
                    if (!usage) usage = {};
                    const u = usage;
                    const eu = extracted as UsageTokenRecord;
                    Object.assign(
                      u,
                      { usage_evidence: mergeUsageEvidence(u, extracted) },
                      mergeCacheCreationFields(u, extracted)
                    );
                    if (eu.prompt_tokens > 0) u.prompt_tokens = eu.prompt_tokens;
                    if (eu.completion_tokens > 0) u.completion_tokens = eu.completion_tokens;
                    if (eu.total_tokens > 0) u.total_tokens = eu.total_tokens;
                    if (eu.cache_read_input_tokens !== undefined)
                      u.cache_read_input_tokens = eu.cache_read_input_tokens;
                    if (eu.cache_creation_input_tokens !== undefined)
                      u.cache_creation_input_tokens = eu.cache_creation_input_tokens;
                  }
                  if (
                    shouldInjectClaudeEmptyResponseBeforeCurrentEvent(
                      claudeEmptyResponseLifecycle,
                      parsed
                    )
                  ) {
                    emitClaudeEmptyStreamErrorAndAbort(controller);
                    return;
                  }
                  updateClaudeEmptyResponseLifecycle(claudeEmptyResponseLifecycle, parsed);
                  const restoredToolName = restoreClaudePassthroughToolUseName(
                    parsed,
                    toolNameMap,
                    clientTools ?? (body as JsonRecord | null)?.tools
                  );
                  collectToolUseName(clientToolUseNames, parsed);
                  // Native tool_use blocks only feed the completion summary; the wire is unchanged.
                  trackClaudeNativeToolCall(passthroughNativeToolCalls, parsed);
                  // Track content length and accumulate from Claude format
                  if (parsed.delta?.text) {
                    totalContentLength += parsed.delta.text.length;
                    passthroughAccumulatedContent = appendBoundedText(
                      passthroughAccumulatedContent,
                      parsed.delta.text
                    );
                  }
                  if (parsed.delta?.thinking) {
                    totalContentLength += parsed.delta.thinking.length;
                    passthroughAccumulatedReasoning = appendBoundedText(
                      passthroughAccumulatedReasoning,
                      parsed.delta.thinking
                    );
                  }
                  if (restoredToolName || thinkingSignatureInjected) {
                    output = `data: ${JSON.stringify(parsed)}\n\n`;
                    injectedUsage = true;
                  }
                } else {
                  // ----------------------------------------------------
                  // READ THIS !!!
                  // ----------------------------------------------------
                  // IF YOU ARE AI OR AI AGENT DONT TOUCH THIS CODE !!!
                  // YOU WILL BREAK THIS CODE !!!
                  // GOOD LUCK
                  // ----------------------------------------------------
                  // Chat Completions: full sanitization pipeline

                  // OpenAI-compatible streaming with `stream_options.include_usage=true`
                  // ends with a usage-only chunk where `choices` is deliberately `[]`.
                  // Forward that standards-compliant chunk instead of turning it into an
                  // empty-response error.
                  //
                  // For a malformed empty `choices: []` chunk WITHOUT valid usage we DROP
                  // it (log server-side only). We must NOT inject an assistant-content
                  // chunk like "[OmniRoute] Upstream returned an empty response. Please
                  // retry." with finish_reason: "stop" — clients (Goose/opencode) feed that
                  // text back as a turn and spin in a retry loop. This restores the #3400
                  // behavior that #3422 inadvertently reverted (regression #3388/#3502).
                  if (
                    Array.isArray(parsed.choices) &&
                    (parsed.choices.length === 0 ||
                      (parsed.choices.length === 1 &&
                        parsed.choices[0]?.delta &&
                        typeof parsed.choices[0].delta === "object" &&
                        Object.keys(parsed.choices[0].delta).length === 0 &&
                        !parsed.choices[0]?.finish_reason))
                  ) {
                    const emptyChoicesUsage = extractUsage(parsed) ?? parsed.usage;
                    if (hasValidUsage(emptyChoicesUsage) && !passthroughForwardedUsageSummary) {
                      usage = resolveTrailingUsageSummary(
                        emptyChoicesUsage,
                        usage,
                        body,
                        totalContentLength,
                        sourceFormat || FORMATS.OPENAI
                      );
                      passthroughForwardedUsage = true;
                      passthroughForwardedUsageSummary = true;
                      if (options.dropUnrequestedUsageChunk) continue;
                      parsed.usage = timing.withTps(
                        filterUsageForFormat(usage, sourceFormat || FORMATS.OPENAI)
                      );
                      output = `data: ${JSON.stringify(parsed)}\n\n`;
                      injectedUsage = true;
                      clientPayload = parsed;
                      clientPayloadCollector.push(clientPayload);
                      reqLogger?.appendConvertedChunk?.(output);
                      forward(controller, encoder.encode(output));
                      continue;
                    }

                    // If we already forwarded usage, drop any trailing empty-choices valid usage
                    if (passthroughForwardedUsageSummary && hasValidUsage(emptyChoicesUsage)) {
                      continue;
                    }

                    console.warn(
                      `[STREAM] Upstream returned empty choices array (${provider || "provider"}:${model || "unknown"}) — dropping chunk`
                    );
                    continue;
                  }

                  const hadNonStringToolCallId = Array.isArray(parsed.choices)
                    ? parsed.choices.some(
                        (choice) =>
                          Array.isArray(choice?.delta?.tool_calls) &&
                          choice.delta.tool_calls.some(
                            (tc) => tc?.id != null && typeof tc.id !== "string"
                          )
                      )
                    : false;
                  const hadNonStringTopLevelId =
                    parsed?.id != null && typeof parsed.id !== "string";
                  const rawDelta = parsed.choices?.[0]?.delta;
                  const hadReasoningAlias = hasUnsupportedReasoningSignal(rawDelta);
                  const hadUpstreamReasoningContent =
                    typeof rawDelta?.reasoning_content === "string" &&
                    rawDelta.reasoning_content.length > 0;
                  // Typed content-part arrays are folded into strings by
                  // sanitizeStreamingChunk, so the raw line must not be forwarded.
                  const hadArrayContent = Array.isArray(rawDelta?.content);
                  const nativeFailure = nativeFinishFailure(parsed); // before sanitize drops it
                  const rawToolCallCount = Array.isArray(rawDelta?.tool_calls)
                    ? rawDelta.tool_calls.length
                    : 0;

                  // Client sanitization may remove diagnostic status fields.
                  // Capture provider evidence first without changing token totals.
                  mergePassthroughCacheCreationUsage(extractUsage(parsed));
                  const hadCreated = parsed?.created != null;
                  const hadModel = parsed?.model != null;
                  if (!projectedFailure) {
                    parsed = sanitizeStreamingChunk(parsed, model);
                    if (
                      parsed &&
                      typeof parsed === "object" &&
                      !Array.isArray(parsed) &&
                      (parsed as Record<string, unknown>)[OMIT_STREAMING_CHUNK_MARKER] === true
                    ) {
                      continue;
                    }
                  }

                  const restoredOpenAIToolName = restoreOpenAIToolNames(parsed, toolNameMap);
                  const idFixed = hadNonStringTopLevelId ? false : fixInvalidId(parsed);

                  // A same-format /v1/antigravity passthrough carries Cloud Code envelopes with no
                  // top-level choices, so judge those as Antigravity; every other client keeps the
                  // OpenAI gate. hasValuableContent does not unwrap the envelope: an event with empty
                  // text can still carry usageMetadata or a thoughtSignature the client needs.
                  const contentGateFormat =
                    clientResponseFormat === FORMATS.ANTIGRAVITY
                      ? FORMATS.ANTIGRAVITY
                      : FORMATS.OPENAI;
                  if (!projectedFailure && !hasValuableContent(parsed, contentGateFormat)) {
                    continue;
                  }

                  const delta = parsed.choices?.[0]?.delta;
                  let textualToolCallConverted = false;
                  let toolCallIdCoerced = false;
                  let splitMixedReasoningContent = false;
                  const thinkParsed = applyThinkTag(thinkState, delta);

                  // Split combined reasoning+content deltas into separate SSE events.
                  // Standard OpenAI streaming never mixes both fields in one delta;
                  // clients (e.g. LobeChat) may skip content when reasoning_content
                  // is present, causing the first content token to be lost.
                  if (delta?.reasoning_content && delta?.content) {
                    // Shallow-clone only the mutated fields instead of a full
                    // structuredClone — the original `parsed` is a JSON-derived
                    // object so spreading preserves every field while skipping
                    // the deep-clone overhead (GC pressure, polyfill fallback).
                    const reasoningChunk = {
                      ...parsed,
                      usage: undefined,
                      choices: [
                        {
                          ...parsed.choices[0],
                          delta: { ...parsed.choices[0].delta, content: undefined },
                          finish_reason: null,
                        },
                        ...parsed.choices.slice(1),
                      ],
                    };
                    const rOutput = `data: ${JSON.stringify(reasoningChunk)}\n\n`;
                    passthroughAccumulatedReasoning = appendBoundedText(
                      passthroughAccumulatedReasoning,
                      delta.reasoning_content
                    );
                    totalContentLength += delta.reasoning_content.length;
                    clientPayloadCollector.push(reasoningChunk);
                    reqLogger?.appendConvertedChunk?.(rOutput);
                    forward(controller, encoder.encode(rOutput));
                    delete delta.reasoning_content;
                    splitMixedReasoningContent = true;
                  }

                  // Track whether we need to re-serialize (separate from injectedUsage
                  // to avoid blocking subsequent finish_reason / usage mutations).
                  // sanitizeStreamingChunk above can MIRROR reasoning_details[].text
                  // into reasoning_content when the upstream only sent `reasoning`
                  // (OpenRouter thinking models, #12665). hadReasoningAlias covers
                  // reasoning_text/thinking/thought aliases, but a populated `reasoning`
                  // string makes hasUnsupportedReasoningSignal return false — so we also
                  // force a re-serialize when sanitize added a reasoning_content that the
                  // upstream delta did not already carry.
                  const needsReserialization =
                    hadArrayContent ||
                    // sanitize filled a `created` / `model` the upstream chunk lacked
                    (!hadCreated && parsed.created != null) ||
                    (!hadModel && parsed.model != null) ||
                    // sanitize dropped empty tool_call placeholders from this chunk
                    rawToolCallCount > (delta?.tool_calls?.length ?? 0) ||
                    splitMixedReasoningContent ||
                    thinkParsed ||
                    hadReasoningAlias ||
                    (delta?.content === "" && delta?.reasoning_content) ||
                    (!hadUpstreamReasoningContent &&
                      typeof delta?.reasoning_content === "string" &&
                      delta.reasoning_content.length > 0);

                  // T18: Track if we saw tool calls & accumulate for call log
                  if (delta?.tool_calls && delta.tool_calls.length > 0) {
                    passthroughHasToolCalls = true;
                    passthroughToolChoiceIndexes.add(firstChoiceIndex(parsed));
                    lastToolCallChunkTime = now;
                    for (const tc of delta.tool_calls) {
                      // Note: sanitizeStreamingChunk above already coerces non-string
                      // tool_call IDs, but this defensive check catches edge cases
                      // where sanitize didn't run (e.g. flush path shortcuts).
                      if (tc?.id != null && typeof tc.id !== "string") {
                        tc.id = String(tc.id);
                        toolCallIdCoerced = true;
                      }
                      // Key by index first — id only appears on the first delta in OpenAI streaming
                      let key: string;
                      if (Number.isInteger(tc?.index)) {
                        key = `idx:${tc.index}`;
                      } else if (tc?.id != null) {
                        key = `id:${tc.id}`;
                      } else {
                        key = `seq:${++passthroughToolCallSeq}`;
                      }
                      const existing = passthroughToolCalls.get(key);
                      const deltaArgs =
                        typeof tc?.function?.arguments === "string" ? tc.function.arguments : "";
                      const nameLength =
                        typeof tc?.function?.name === "string" ? tc.function.name.length : 0;
                      if (!chargeRetained(passthroughRetained, deltaArgs.length + nameLength)) {
                        return abortRetainedBudget(controller);
                      }
                      if (!existing) {
                        // A fragment that opens a new slot must carry an id — strict
                        // OpenAI-compatible clients (@ai-sdk/openai-compatible) throw
                        // "Expected 'id' to be a string." otherwise. Fill a stable one
                        // and force re-serialization so the client sees it (9router #4992).
                        if (tc && (tc.id == null || tc.id === "")) {
                          tc.id = `call_${crypto.randomUUID().replace(/-/g, "").slice(0, 24)}`;
                          toolCallIdCoerced = true;
                        }
                        passthroughToolCalls.set(key, {
                          id: tc?.id != null ? String(tc.id) : null,
                          index: Number.isInteger(tc?.index) ? tc.index : passthroughToolCalls.size,
                          type: tc?.type || "function",
                          function: {
                            name: tc?.function?.name || "",
                            arguments: deltaArgs,
                          },
                        });
                      } else {
                        if (tc?.id) existing.id = existing.id || String(tc.id);
                        // Accumulate name deltas — a split declared name
                        // (`functions__` + `exec`) must not be truncated to one
                        // fragment (arguments already append below).
                        if (tc?.function?.name)
                          existing.function.name = appendToolCallNameDelta(
                            existing.function.name,
                            tc.function.name
                          );
                        existing.function.arguments += deltaArgs;
                      }
                    }
                  }

                  const content = delta?.content;
                  if (typeof content === "string") {
                    totalContentLength += content.length;

                    if (!contentAfterToolSeen) {
                      const toolTs = toolFinishTime || pendingToolFinishTime;
                      const lastChunkTs = lastToolCallChunkTime;
                      if (toolTs || lastChunkTs) {
                        contentAfterToolSeen = true;
                        try {
                          recordToolLatency(
                            provider || "unknown",
                            toolTs ? now - toolTs : null,
                            lastChunkTs ? now - lastChunkTs : null
                          );
                        } catch {} // best-effort telemetry — must never break the stream
                        pendingToolFinishTime = null;
                      }
                    }
                  }
                  const reasoningDelta = getReadableReasoningValue(delta);
                  if (reasoningDelta) {
                    totalContentLength += reasoningDelta.length;
                  }
                  {
                    const guarded = applyTextualToolCallStreamingGuard(
                      parsed as Record<string, unknown>
                    );
                    parsed = guarded.parsed as typeof parsed;
                    textualToolCallConverted = guarded.textualToolCallConverted;
                  }
                  if (reasoningDelta)
                    passthroughAccumulatedReasoning = appendBoundedText(
                      passthroughAccumulatedReasoning,
                      reasoningDelta
                    );

                  const extracted = extractUsage(parsed);
                  if (extracted) {
                    usage = {
                      ...mergeUsageSnapshot(usage, extracted),
                      ...mergeCacheCreationFields(usage, extracted),
                    };
                  }

                  passthroughLastChatId = readPassthroughChatId(parsed) ?? passthroughLastChatId;

                  // One choice's repeated finish is dropped. Siblings, their deltas, and usage stay.
                  // The raw reason is recorded before T18, and an incomplete reason is not replaced.
                  const choiceZeroWasOpen = !passthroughFinishedChoices.has(0);
                  const adoptedFinishes = adoptFinishChoices(
                    parsed,
                    passthroughFinishedChoices,
                    passthroughFinishReason,
                    passthroughToolChoiceIndexes
                  );
                  passthroughFinishReason = adoptedFinishes.reason;
                  if (adoptedFinishes.sawNewFinish) {
                    if (nativeFailure && !totalContentLength && !passthroughHasToolCalls)
                      return abortStreamFailure(controller, nativeFailure, nativeFailure.message, {
                        ...failureBoundaryOptions(),
                      });
                    passthroughSawFinishReason = true;
                    if (passthroughHasToolCalls) {
                      toolFinishTime = now;
                      try {
                        markToolFinish(sessionId);
                      } catch {} // best-effort bookkeeping write — a miss just skips latency correlation
                    }
                  }
                  // The guard holds text of choice 0 only: a sibling choice that ends first must
                  // not turn an open call of choice 0 into plain text.
                  if (choiceZeroWasOpen && passthroughFinishedChoices.has(0)) {
                    releaseHeldTextualCallContent(controller);
                  }
                  if (adoptedFinishes.dropFrame) continue;
                  if (adoptedFinishes.changed) {
                    // injectedUsage is the "output already rewritten" latch — without it the
                    // raw line overwrites this rewrite further down.
                    output = `data: ${JSON.stringify(parsed)}\n\n`;
                    injectedUsage = true;
                  }
                  const isFinishChunk = adoptedFinishes.sawNewFinish;
                  // #12151 follow-up: do NOT inject estimated usage into the finish chunk.
                  // A genuine OpenAI upstream sends its usage in a trailing empty-choices
                  // chunk AFTER the finish; estimating here marked passthroughForwardedUsage
                  // and made the real trailing block get dropped in favor of the estimate
                  // (billing regression pinned by tests/unit/stream-utils.test.ts). The
                  // estimate is now emitted in flush(), only when the upstream stayed silent.
                  if (isFinishChunk && hasValidUsage(usage) && !passthroughForwardedUsage) {
                    const buffered = addBufferToUsage(usage);
                    parsed.usage = timing.withTps(
                      carryCacheCreationMarker(
                        parsed.usage,
                        filterUsageForFormat(buffered, sourceFormat || FORMATS.OPENAI)
                      )
                    );
                    output = `data: ${JSON.stringify(parsed)}\n\n`;
                    passthroughForwardedUsage = true;
                    injectedUsage = true;
                  } else if (textualToolCallConverted) {
                    output = `data: ${JSON.stringify(parsed)}\n\n`;
                    injectedUsage = true;
                  } else if (
                    idFixed ||
                    needsReserialization ||
                    toolCallIdCoerced ||
                    hadNonStringToolCallId ||
                    hadNonStringTopLevelId ||
                    restoredOpenAIToolName
                  ) {
                    output = `data: ${JSON.stringify(parsed)}\n\n`;
                    injectedUsage = true;
                  }
                }

                clientPayload = parsed;
              } catch {
                // Skip non-JSON data lines silently — don't forward garbage to clients.
                // Upstream providers sometimes return plain-text errors (HTML, rate-limit
                // messages) in the SSE stream that would break downstream JSON decoders.
                // Remember it, though: if the stream ends on this line with no terminal
                // event, flush() reports one error frame instead of a clean success.
                if (
                  parsedPassthroughData == null &&
                  !passthroughSawTerminalEvent &&
                  isUnparsableDataLine(trimmed)
                ) {
                  passthroughUnparsableDataTail = true;
                }
                continue;
              }
            }

            if (!injectedUsage) {
              if (line.startsWith("data:") && !line.startsWith("data: ")) {
                output = "data: " + line.slice(5) + "\n\n";
              } else {
                output = line + "\n\n";
              }
            }

            output = passthroughEventPrefix.prefixData(output, line);

            if (clientPayload) {
              clientPayloadCollector.push(clientPayload);
            }

            const clientOutputs =
              clientExpectsClaudeStream && clientPayload
                ? claudeTextCleanup.push(clientPayload as JsonRecord, output)
                : [output];
            for (const clientOutput of clientOutputs) {
              reqLogger?.appendConvertedChunk?.(clientOutput);
              forward(controller, encoder.encode(clientOutput));
            }
            if (failurePayload) {
              abortStreamFailure(
                controller,
                failurePayload,
                publicFailureMessage || "Upstream failure",
                failureBoundaryOptions()
              );
              return;
            }
            if (!trimmed) {
              clearPendingPassthroughEvent();
            }
            continue;
          }

          // Translate mode
          observeTranslateBareLine(trimmed);
          if (clovaEventNames?.consume(trimmed)) continue;
          if (!trimmed) continue;

          if (state?.upstreamError) {
            continue;
          }

          const parsed = parseSSELine(trimmed);
          clovaEventNames?.tag(trimmed, parsed);
          if (!parsed) continue;

          if (upstreamErrorForwarded) continue;

          if (emitTranslatedFailureAndAbort(controller, parsed)) return;

          // OpenAI-format upstreams may stream `delta.content` as typed part arrays
          // (Mistral thinking chunks); translators expect a string.
          if (targetFormat === FORMATS.OPENAI) normalizeArrayContentChunk(parsed);

          // #5786 — drop replayed Responses-API events (identical/lower sequence_number
          // re-sent on an upstream reconnect) so their deltas are not glued twice into
          // the translated client stream.
          if (
            targetFormat === FORMATS.OPENAI_RESPONSES &&
            isDuplicateResponsesSequence((parsed as JsonRecord).sequence_number)
          ) {
            continue;
          }

          // Encrypted-reasoning observation on the raw event (replay already
          // filtered above; never stores content, only presence + timing).
          if (
            targetFormat === FORMATS.OPENAI_RESPONSES &&
            (parsed.type === "response.output_item.added" ||
              parsed.type === "response.output_item.done") &&
            (parsed as JsonRecord).item !== undefined
          )
            reasoningObserver.note(parsed, Date.now());

          if (shouldDropResponsesCommentary && dropCommentary(parsed as JsonRecord)) continue;
          if (dropsTranslatedTerminalForBareError(parsed)) continue;
          observeProviderPayload(parsed);
          if (markUpstreamDone(parsed, state)) {
            // [DONE] ends the upstream: no usage chunk can follow, so release the finish the
            // translator parked for it now instead of waiting for the connection to close.
            if (state?.pendingClaudeFinishChoice) {
              for (const item of translateResponse(targetFormat, sourceFormat, null, state) || []) {
                emitTranslatedClientItem(controller, item);
              }
            }
            continue;
          }
          sanitizeUsagePayloadForRequest(parsed, body, targetFormat, usageGuard.basis);
          if (parsed.choices?.[0]?.delta?.tool_calls) {
            lastToolCallChunkTime = now;
          }
          if (parsed.choices?.[0]?.finish_reason === "tool_calls") {
            toolFinishTime = now;
            try {
              markToolFinish(sessionId);
            } catch {} // best-effort bookkeeping write — a miss just skips latency correlation
          }

          // Accumulate the raw provider chunk for the call log before translation, so the
          // snapshot captures content regardless of the translator output shape.
          const claudeDeltaHasText = accumulateProviderChunk(parsed);

          const translateHasContent =
            claudeDeltaHasText ||
            typeof parsed.choices?.[0]?.delta?.content === "string" ||
            Boolean(getAnyReasoningValue(parsed.choices?.[0]?.delta));
          if (translateHasContent && !contentAfterToolSeen) {
            const toolTs = toolFinishTime || pendingToolFinishTime;
            const lastChunkTs = lastToolCallChunkTime;
            if (toolTs || lastChunkTs) {
              contentAfterToolSeen = true;
              try {
                recordToolLatency(
                  provider || "unknown",
                  toolTs ? now - toolTs : null,
                  lastChunkTs ? now - lastChunkTs : null
                );
              } catch {} // best-effort telemetry — must never break the stream
              pendingToolFinishTime = null;
            }
          }

          // Extract usage
          const extracted = extractUsage(parsed);
          if (extracted) {
            if (!state.usage) {
              state.usage = extracted;
            } else {
              const su = state.usage as UsageLike;
              const eu = extracted as UsageLike;
              Object.assign(
                su,
                { usage_evidence: mergeUsageEvidence(su, extracted) },
                mergeCacheCreationFields(su, extracted)
              );
              if (eu.prompt_tokens > 0) su.prompt_tokens = eu.prompt_tokens;
              if (eu.completion_tokens > 0) su.completion_tokens = eu.completion_tokens;
              if (eu.total_tokens > 0) su.total_tokens = eu.total_tokens;
              if (eu.input_tokens > 0) su.input_tokens = eu.input_tokens;
              if (eu.output_tokens > 0) su.output_tokens = eu.output_tokens;
              if (eu.cache_read_input_tokens !== undefined)
                su.cache_read_input_tokens = eu.cache_read_input_tokens;
              if (eu.cache_creation_input_tokens !== undefined)
                su.cache_creation_input_tokens = eu.cache_creation_input_tokens;
              if (eu.cache_evidence === "invalid") {
                delete su.cached_tokens;
              } else if (eu.cached_tokens !== undefined) {
                su.cached_tokens = eu.cached_tokens;
              }
              if (eu.cache_evidence !== undefined) su.cache_evidence = eu.cache_evidence;
              if (eu.reasoning_tokens > 0) su.reasoning_tokens = eu.reasoning_tokens;
            }
          }

          // Translate: targetFormat -> openai -> sourceFormat
          // #18600 — restore provider tool-name aliases (and #7936 identities) on
          // raw upstream Responses events BEFORE translation consumes them, so
          // the Responses→Chat/Claude converters never emit an internal alias.
          if (
            targetFormat === FORMATS.OPENAI_RESPONSES &&
            typeof (parsed as JsonRecord).type === "string"
          ) {
            restoreResponsesToolNames(
              parsed as JsonRecord,
              responsesToolAliasMap,
              requestToolIdentityMap
            );
          }
          const translated = translateResponse(targetFormat, sourceFormat, parsed, state);
          if (isRetainedBudgetExceeded(state)) return abortRetainedBudget(controller);
          if (state?.cacheEvidence !== lastPropagatedCacheEvidence) {
            usage = { ...usage, cache_evidence: state?.cacheEvidence };
            lastPropagatedCacheEvidence = state?.cacheEvidence;
          }

          // Log OpenAI intermediate chunks (if available)
          for (const item of getOpenAIIntermediateChunks(translated)) {
            const openaiOutput = formatSSE(item, FORMATS.OPENAI);
            reqLogger?.appendOpenAIChunk?.(openaiOutput);
          }

          if (translated?.length > 0) {
            for (const item of translated) {
              emitTranslatedClientItem(controller, item);
            }
          }

          // The Responses translator defers response.completed for a trailing usage
          // chunk. If neither usage nor [DONE] follows, flush it after a short grace.
          if (state?.awaitingTrailingUsage && !state.completedSent && !deferredCompletionTimer) {
            deferredCompletionTimer = setTimeout(() => {
              deferredCompletionTimer = null;
              try {
                for (const item of translateResponse(targetFormat, sourceFormat, null, state) ||
                  []) {
                  emitTranslatedClientItem(controller, item);
                }
              } catch (error) {
                // Every end-of-stream path clears this timer, so the stream is still live:
                // report the failure and give the client a terminal error (as the transformer does).
                console.warn(
                  `[STREAM] deferred completion flush failed (${model || "unknown"}):`,
                  error
                );
                controller.error(error);
              }
            }, RESPONSES_DEFERRED_COMPLETION_GRACE_MS);
            deferredCompletionTimer.unref?.();
          }
        }
        if (claudeTerminal?.invalid()) {
          forwardPendingClaudeText(controller);
          abortWithPublicStreamError(controller, "Invalid Claude SSE frame", "invalid_sse_payload");
        }
      }),

      async flush(controller) {
        flushing = true;
        clearDeferredCompletionTimer();
        if (idleTimer) clearIdleTimer();
        if (streamTimedOut) return;
        try {
          const remaining = decoder.decode();
          if (remaining) buffer += remaining;
          // A complete trailing line without a blank delimiter is still a valid
          // final event: flush it through the normalizer, then decide from the
          // framing state (message_stop seen / invalid frame) rather than from
          // the mere presence of an unterminated buffer.
          if (normalizeDsml && !upstreamErrorForwarded)
            await this.transform(new Uint8Array(), controller, true);
          if (upstreamErrorForwarded) {
            clearPendingRequestFromStream();
            return;
          }
          // #23768 — a held Claude `message_stop` belongs to a frame that preceded the bare
          // error. Releasing it would publish a success before the error frame (the hold
          // exists to prevent exactly that), and it must not clear the pending failure.
          if (
            pendingBareFailure &&
            holdClaudeStop &&
            multilineSseDataLineNormalizer.hasHeldStop()
          ) {
            forwardPendingClaudeText(controller);
            abortBareUpstreamFailure(controller, pendingBareFailure);
            return;
          }
          let normalizedTailLines: string[] = [];
          if (multilineSseDataLineNormalizer.hasPending() || holdClaudeStop) {
            const unterminatedTail = buffer !== "";
            const tailLines = buffer ? [buffer, ""] : [""];
            normalizedTailLines = multilineSseDataLineNormalizer.normalize(
              tailLines,
              holdClaudeStop
            );
            buffer = "";
            if (claudeTerminal?.invalid()) {
              forwardPendingClaudeText(controller);
              // An invalid frame that only became visible in the final,
              // unterminated tail is a premature EOF; a complete frame with
              // invalid framing is a payload error.
              abortWithPublicStreamError(
                controller,
                unterminatedTail
                  ? "Claude stream ended before message_stop"
                  : "Invalid Claude SSE frame",
                unterminatedTail ? "stream_early_eof" : "invalid_sse_payload"
              );
              return;
            }
          }

          if (mode === STREAM_MODE.PASSTHROUGH) {
            const tailProcessorContext = {
              getSkipPassthroughEvent: () => skipPassthroughEvent,
              setSkipPassthroughEvent: (value: boolean) => {
                skipPassthroughEvent = value;
              },
              clearPendingPassthroughEvent,
              shouldAbortOnClaudeLifecycle: (payload: unknown) =>
                shouldInjectClaudeEmptyResponseBeforeCurrentEvent(
                  claudeEmptyResponseLifecycle,
                  payload
                ),
              emitClaudeEmptyStreamErrorAndAbort: () =>
                emitClaudeEmptyStreamErrorAndAbort(controller),
              isClaudeEventPayload,
              updateClaudeEmptyResponseLifecycle: (payload: unknown) =>
                updateClaudeEmptyResponseLifecycle(claudeEmptyResponseLifecycle, payload),
              passthroughEventPrefix,
              emitConvertedOutput: (output: string) => {
                reqLogger?.appendConvertedChunk?.(output);
                forward(controller, encoder.encode(output));
              },
              emitClientPayloadOutput: (payload: JsonRecord, output: string) => {
                const outputs = clientExpectsClaudeStream
                  ? claudeTextCleanup.push(payload, output)
                  : [output];
                for (const clientOutput of outputs) {
                  reqLogger?.appendConvertedChunk?.(clientOutput);
                  forward(controller, encoder.encode(clientOutput));
                }
              },
              pushProviderPayload: observeProviderPayload,
              pushClientPayload: (payload: unknown) => clientPayloadCollector.push(payload),
              sanitizeUsagePayload: usageGuard.sanitizePassthrough,
              setPassthroughResponsesId: (value: string) => {
                passthroughResponsesId = value;
              },
              setUsage: mergeResponseUsage,
              mergeCacheCreationUsage: mergePassthroughCacheCreationUsage,
              addTotalContentLength: (value: number) => {
                totalContentLength += value;
              },
              appendPassthroughContent: (value: string) => {
                passthroughAccumulatedContent = appendBoundedText(
                  passthroughAccumulatedContent,
                  value
                );
              },
              appendPassthroughReasoning: (value: string) => {
                passthroughAccumulatedReasoning = appendBoundedText(
                  passthroughAccumulatedReasoning,
                  value
                );
              },
              getResponsesReasoningKey,
              markResponsesReasoningSummarySeen: (key: string) => {
                passthroughResponsesReasoningSummarySeen.add(key);
              },
              passthroughCommentary,
              emitSyntheticResponsesReasoningSummary: (payload: Record<string, unknown>) =>
                emitSyntheticResponsesReasoningSummary(controller, payload),
              passthroughResponsesOutputItems,
              passthroughResponsesPendingFunctionCalls,
              getPassthroughResponsesCurrentFunctionCallKey: () =>
                passthroughResponsesCurrentFunctionCallKey,
              setPassthroughResponsesCurrentFunctionCallKey: (value: string | null) => {
                passthroughResponsesCurrentFunctionCallKey = value;
              },
              hasPassthroughToolCalls: () => passthroughToolCalls.size > 0,
              toResponsesCompletedWithToolCalls: (parsed: JsonRecord) =>
                toResponsesCompletedWithToolCalls(parsed, [
                  ...passthroughToolCalls.values(),
                ]) as JsonRecord,
              restoreResponsesToolNames: (parsed: JsonRecord) =>
                restoreResponsesToolNames(parsed, responsesToolAliasMap, requestToolIdentityMap),
              restoreOpenAIToolNames: (parsed: JsonRecord) =>
                restoreOpenAIToolNames(parsed, toolNameMap),
              abortFailure: (failure: StreamFailurePayload, publicMessage: string) =>
                abortStreamFailure(controller, failure, publicMessage, {
                  ...failureBoundaryOptions(),
                }),
              bareLines: passthroughBareLines,
            };

            for (const line of normalizedTailLines) {
              // Same accumulation as the live loop: a Claude frame forwarded from
              // the normalized tail must reach the call-log text too.
              const tailPayload = parseSSELine(line.trim());
              if (tailPayload && isClaudeEventPayload(tailPayload)) {
                const claudeTail = {
                  accumulatedContent: passthroughAccumulatedContent,
                  accumulatedReasoning: passthroughAccumulatedReasoning,
                };
                totalContentLength += collectClaudeDelta(
                  (tailPayload as JsonRecord).delta,
                  claudeTail
                ).contentLength;
                passthroughAccumulatedContent = claudeTail.accumulatedContent;
                passthroughAccumulatedReasoning = claudeTail.accumulatedReasoning;
              }
              if (!skipPassthroughEvent && isUnparsableDataLine(line.trim())) {
                // Same policy as the raw tail below: never forward it, report it once.
                // A `data:` line also closes any bare error group.
                rememberHeldBareLines();
                passthroughBareError.push(line.trim());
                if (!passthroughSawTerminalEvent) passthroughUnparsableDataTail = true;
                clearPendingPassthroughEvent();
                continue;
              }
              releaseHeldBeforeTailTerminal(controller, tailPayload);
              if (processBufferedPassthroughLine(line, tailProcessorContext)) {
                return;
              }
            }
            const bufferedLine = buffer.trim();
            // A skipped keepalive block (or its body) is never inspected, so it must not
            // feed the bare-error detector either.
            const skipBareTail =
              skipPassthroughEvent || /^event:\s*keepalive\b/i.test(bufferedLine);
            // #23768 — the error JSON may also be the unterminated tail (the closing `}` of
            // the error object is the last line of the stream, with no trailing blank line).
            const bufferedBareFailure =
              bufferedLine && !skipBareTail ? passthroughBareError.push(bufferedLine) : null;
            if (bufferedBareFailure) {
              // Never forward the raw line that closes a bare error group (a single-line
              // error object or the closing `}` of pretty JSON), even after the upstream's
              // own terminal event: the group's earlier lines are held out of the prefix,
              // and forwarding this one would leak the error JSON to the client (#23768).
              if (!passthroughSawTerminalEvent) deferBareUpstreamFailure(bufferedBareFailure);
              else bareErrorHeldLines.length = 0;
              clearPendingPassthroughEvent();
            } else if (skipBareTail) {
              skipPassthroughEvent = false;
              clearPendingPassthroughEvent();
            } else if (isUnparsableDataLine(bufferedLine)) {
              // A cut or plain-text `data:` tail is not forwarded raw as a broken SSE frame.
              if (!passthroughSawTerminalEvent) passthroughUnparsableDataTail = true;
              clearPendingPassthroughEvent();
            } else if (passthroughCommentary.drops(parseSSELine(bufferedLine))) {
              clearPendingPassthroughEvent();
            } else if (
              pendingBareFailure &&
              isTerminalStreamPayload(parseSSELine(bufferedLine)) &&
              !carriesStreamContent(parseSSELine(bufferedLine)) &&
              !projectStreamFailureEvent(parseSSELine(bufferedLine))
            ) {
              // A terminal payload without content does not clear the pending bare error:
              // drop it instead of publishing a success terminal before the error frame.
              clearPendingPassthroughEvent();
            } else if (buffer) {
              let output = buffer;
              let bufferedProjectedFailure: ReturnType<typeof projectStreamFailureEvent> = null;
              if (buffer.startsWith("data:") && !buffer.startsWith("data: ")) {
                output = "data: " + buffer.slice(5);
              }
              let bufferedPayload = parseSSELine(bufferedLine);
              releaseHeldBeforeTailTerminal(controller, bufferedPayload);
              if (bufferedPayload) {
                observeProviderPayload(bufferedPayload);
                passthroughUnparsableDataTail = false;
                // More content after a bare error group means the gateway carried on: the
                // bare lines were noise, so clear the hold.
                passthroughBareLines.acceptPayload(bufferedPayload);
                bufferedProjectedFailure = projectStreamFailureEvent(bufferedPayload);
                if (bufferedProjectedFailure) {
                  bufferedPayload = bufferedProjectedFailure.publicPayload;
                  bufferedProjectedFailure.internalFailure.streamSnapshot ??=
                    buildStreamFailureSnapshot(
                      providerPayloadCollector,
                      providerPayloadCollector.getEventCount() - 1
                    );
                  output = `data: ${JSON.stringify(bufferedPayload)}\n\n`;
                }
                if (usageGuard.sanitizePassthrough(bufferedPayload))
                  output = `data: ${JSON.stringify(bufferedPayload)}\n\n`;
                const bufferedUsage = extractUsage(bufferedPayload);
                mergePassthroughCacheCreationUsage(bufferedUsage);
                if (
                  shouldInjectClaudeEmptyResponseBeforeCurrentEvent(
                    claudeEmptyResponseLifecycle,
                    bufferedPayload
                  )
                ) {
                  emitClaudeEmptyStreamErrorAndAbort(controller);
                  return;
                }
                if (isClaudeEventPayload(bufferedPayload)) {
                  updateClaudeEmptyResponseLifecycle(claudeEmptyResponseLifecycle, bufferedPayload);
                }
                let bufferedResponsesCollected = false;
                // Normalize numeric IDs for final buffered data: chunk (same as transform path)
                if (typeof bufferedPayload === "object" && !Array.isArray(bufferedPayload)) {
                  let flushedParsed = bufferedPayload as JsonRecord;
                  const flushedType =
                    typeof flushedParsed.type === "string" ? flushedParsed.type : "";
                  const isResponses = flushedType.startsWith("response.");
                  const isClaude = isClaudeEventPayload(flushedParsed);
                  if (isResponses) {
                    mergeResponseUsage(bufferedUsage);
                    const textualToolCallBackfilled =
                      flushedType === "response.completed" && passthroughToolCalls.size > 0;
                    if (textualToolCallBackfilled) {
                      flushedParsed = toResponsesCompletedWithToolCalls(flushedParsed, [
                        ...passthroughToolCalls.values(),
                      ]) as JsonRecord;
                      bufferedPayload = flushedParsed;
                    }
                    const commentaryGapClosed = passthroughCommentary.closeGap(flushedParsed);
                    const idsNormalized = normalizeResponsesSseIds(flushedParsed);
                    const usageNormalized = normalizeUsage(flushedParsed);
                    // #18600 — restore tool-name aliases on the final buffered
                    // Responses frame too (a terminal snapshot can end without a
                    // trailing newline and reach this flush path).
                    const identityRestored = restoreResponsesToolNames(
                      flushedParsed,
                      responsesToolAliasMap,
                      requestToolIdentityMap
                    );
                    if (
                      commentaryGapClosed ||
                      idsNormalized ||
                      usageNormalized ||
                      identityRestored ||
                      textualToolCallBackfilled
                    ) {
                      output = `data: ${JSON.stringify(flushedParsed)}\n\n`;
                    }
                    // The collector snapshots payloads immediately. Capture only
                    // after identity restoration so completion/log summaries match
                    // the bytes emitted for an unterminated Responses frame.
                    clientPayloadCollector.push(flushedParsed);
                    bufferedResponsesCollected = true;
                  } else if (isClaude) {
                    // Same accumulation as the live loop: the frame was forwarded, so the
                    // call-log text must hold it too.
                    const claudeTail = {
                      accumulatedContent: passthroughAccumulatedContent,
                      accumulatedReasoning: passthroughAccumulatedReasoning,
                    };
                    totalContentLength += collectClaudeDelta(
                      flushedParsed.delta,
                      claudeTail
                    ).contentLength;
                    passthroughAccumulatedContent = claudeTail.accumulatedContent;
                    passthroughAccumulatedReasoning = claudeTail.accumulatedReasoning;
                  } else {
                    const { changed: flushChanged } = normalizeFinalOpenAIStreamChunk(
                      flushedParsed,
                      toolNameMap
                    );
                    // #7800: track finish_reason in the flush path too, so a
                    // final chunk without trailing newline still suppresses the
                    // synthetic finish_reason synthesis. Any choice counts, and a
                    // later stop must not erase an incomplete reason already stored.
                    const notedFinishes = noteChoiceFinishes(
                      flushedParsed.choices,
                      passthroughFinishedChoices,
                      passthroughFinishReason
                    );
                    if (notedFinishes.sawFinish) passthroughSawFinishReason = true;
                    passthroughFinishReason = notedFinishes.reason;
                    if (flushChanged) {
                      output = `data: ${JSON.stringify(flushedParsed)}\n\n`;
                    }
                  }
                }
                if (!bufferedResponsesCollected) clientPayloadCollector.push(bufferedPayload);
              }
              if (!bufferedLine) output = passthroughEventPrefix.flush() || output;
              output = passthroughEventPrefix.prefixData(output, buffer);
              if (output && !output.endsWith("\n\n")) {
                output = output.endsWith("\n") ? `${output}\n` : `${output}\n\n`;
              }
              const tailOutputs =
                clientExpectsClaudeStream && bufferedPayload
                  ? claudeTextCleanup.push(bufferedPayload as JsonRecord, output)
                  : [output];
              for (const tailOutput of tailOutputs) {
                reqLogger?.appendConvertedChunk?.(tailOutput);
                forward(controller, encoder.encode(tailOutput));
              }
              if (bufferedProjectedFailure) {
                abortStreamFailure(
                  controller,
                  bufferedProjectedFailure.internalFailure,
                  bufferedProjectedFailure.publicMessage,
                  failureBoundaryOptions()
                );
                return;
              }
            }

            forwardPendingClaudeText(controller);
            // #23768 — the bare error group was never followed by valid content (a parsed
            // payload or the frame's own finish chunk): confirm it as the stream failure.
            if (pendingBareFailure) {
              abortBareUpstreamFailure(controller, pendingBareFailure);
              return;
            }
            if (shouldAbortClaudeStream()) {
              emitClaudeEmptyStreamErrorAndAbort(controller);
              return;
            }
            if (passthroughUnparsableDataTail) {
              abortWithPublicStreamError(
                controller,
                "Upstream sent a stream event that is not valid JSON",
                "invalid_sse_payload"
              );
              return;
            }

            if (shouldAbortClaudeStream()) {
              emitClaudeEmptyStreamErrorAndAbort(controller);
              return;
            } else if (shouldInjectClaudeMissingFinalizersOnFlush(claudeEmptyResponseLifecycle)) {
              emitSyntheticClaudeEmptyResponse(controller, {
                includeContentBlock: false,
                includeMessageDelta: !claudeEmptyResponseLifecycle.hasMessageDelta,
                includeMessageStop: !claudeEmptyResponseLifecycle.hasMessageStop,
              });
            }
            clearPendingPassthroughEvent();

            if (passthroughBufferedTextualToolCallContent) {
              // Flush any remaining buffered content as plain text.
              // Previously gated on !includes("Arguments:"), which silently dropped
              // incomplete tool-call headers (buffer held "Arguments:" but JSON was
              // never finished before stream ended) — fix #3355 bug 2.
              let flushOutput = "";
              if (clientExpectsResponsesStream) {
                const syntheticChunk = {
                  type: "response.output_text.delta",
                  item_id: passthroughResponsesId ? `msg_${passthroughResponsesId}_0` : "msg_0",
                  output_index: 0,
                  content_index: 0,
                  ...passthroughBufferedTextPart,
                  delta: passthroughBufferedTextualToolCallContent,
                };
                flushOutput = `data: ${JSON.stringify(syntheticChunk)}\n\n`;
              } else if (clientExpectsClaudeStream) {
                const syntheticChunk = {
                  type: "content_block_delta",
                  index: 0,
                  delta: {
                    type: "text_delta",
                    text: passthroughBufferedTextualToolCallContent,
                  },
                };
                flushOutput = `data: ${JSON.stringify(syntheticChunk)}\n\n`;
              } else {
                const syntheticChunk = buildSyntheticChatChunk(passthroughResponsesId, model, {
                  content: passthroughBufferedTextualToolCallContent,
                });
                flushOutput = `data: ${JSON.stringify(syntheticChunk)}\n\n`;
              }
              reqLogger?.appendConvertedChunk?.(flushOutput);
              forward(controller, encoder.encode(flushOutput));
              passthroughAccumulatedContent = appendBoundedText(
                passthroughAccumulatedContent,
                passthroughBufferedTextualToolCallContent
              );
              passthroughBufferedTextualToolCallContent = "";
            }

            const accR = passthroughAccumulatedReasoning;
            const accC = passthroughAccumulatedContent;
            const thinkFlush = flushThink(thinkState, passthroughResponsesId, accR, accC);
            if (thinkFlush) {
              passthroughAccumulatedReasoning = thinkFlush.reasoning;
              passthroughAccumulatedContent = thinkFlush.content;
              totalContentLength += thinkFlush.addedLength;
              clientPayloadCollector.push(thinkFlush.syntheticChunk);
              reqLogger?.appendConvertedChunk?.(thinkFlush.flushOutput);
              forward(controller, encoder.encode(thinkFlush.flushOutput));
            }

            // Estimate usage if provider didn't return valid usage
            usage = getAccountingUsage();

            if (hasValidUsage(usage)) {
              logUsage(provider, usage, model, connectionId, apiKeyInfo);
            } else {
              appendRequestLog({
                model,
                provider,
                connectionId,
                tokens: null,
                status: "200 OK",
              }).catch(() => {});
            }
            if (!doneSent) {
              // #7800: Some providers close the SSE stream without emitting a final
              // chunk carrying a non-null finish_reason. OpenAI spec requires the
              // terminal chunk to include finish_reason (e.g. "stop"); strict clients
              // (pi CLI) reject the stream with "Stream ended without finish_reason".
              // Synthesize a terminal chunk when the upstream omitted one.
              if (shouldEmitDoneTerminator && !passthroughSawFinishReason) {
                const syntheticFinishChunk = buildSyntheticChatChunk(
                  passthroughResponsesId,
                  model,
                  {},
                  passthroughHasToolCalls ? "tool_calls" : "stop"
                );
                const finishOutput = `data: ${JSON.stringify(syntheticFinishChunk)}\n\n`;
                reqLogger?.appendConvertedChunk?.(finishOutput);
                forward(controller, encoder.encode(finishOutput));
                clientPayloadCollector.push(syntheticFinishChunk);
              }
              // #12151: upstream never reported usage — emit the estimate as a
              // canonical OpenAI trailing usage-only chunk (empty choices) before
              // [DONE], so metered clients still see token counts. When the
              // upstream DID send usage (trailing or in-band), it was forwarded
              // already and passthroughForwardedUsage guards this off.
              if (
                shouldEmitDoneTerminator &&
                !passthroughForwardedUsage &&
                !options.dropUnrequestedUsageChunk &&
                hasValidUsage(usage)
              ) {
                const usageOnlyChunk = buildUsageOnlyChunk(
                  passthroughLastChatId ?? passthroughResponsesId,
                  model,
                  timing.withTps(filterUsageForFormat(usage, sourceFormat || FORMATS.OPENAI))
                );
                const usageOutput = `data: ${JSON.stringify(usageOnlyChunk)}\n\n`;
                reqLogger?.appendConvertedChunk?.(usageOutput);
                forward(controller, encoder.encode(usageOutput));
                clientPayloadCollector.push(usageOnlyChunk);
                passthroughForwardedUsage = true;
              }
              await emitFinalSseMetadata(controller, usage);
              doneSent = true;
              if (shouldEmitDoneTerminator) {
                clientPayloadCollector.push({ done: true });
                const doneOutput = "data: [DONE]\n\n";
                reqLogger?.appendConvertedChunk?.(doneOutput);
                forward(controller, encoder.encode(doneOutput));
              }
            }
            // Notify caller for call log persistence (include full response body with accumulated content)
            if (onComplete) {
              try {
                const u = usage;
                const prompt = Number(u?.prompt_tokens ?? u?.input_tokens ?? 0);
                const completion = Number(u?.completion_tokens ?? u?.output_tokens ?? 0);
                const total = summaryTotal(clientExpectsResponsesStream, u, prompt + completion);
                let content = passthroughAccumulatedContent.trim() || "";
                const finalBufferedTextualToolCall =
                  passthroughBufferedTextualToolCallContent.trim();
                if (finalBufferedTextualToolCall) {
                  if (
                    collectPassthroughTextualToolCall(
                      finalBufferedTextualToolCall,
                      passthroughToolCalls,
                      allowedToolNames
                    )
                  ) {
                    passthroughHasToolCalls = true;
                  }
                  passthroughBufferedTextualToolCallContent = "";
                }
                if (
                  content &&
                  collectPassthroughTextualToolCall(content, passthroughToolCalls, allowedToolNames)
                ) {
                  passthroughHasToolCalls = true;
                  content = "";
                } else if (containsMalformedTextualToolCall(content, allowedToolNames)) {
                  content = "";
                }
                const message: Record<string, unknown> = {
                  role: "assistant",
                  content: content || null,
                };
                const reasoning = passthroughAccumulatedReasoning.trim();
                if (reasoning) {
                  message.reasoning_content = reasoning;
                }
                // Native Claude / Responses calls already went to the client as wire events;
                // list them here too so logs and the cache keep them (the wire is unchanged).
                const summaryToolCalls = mergeNativeToolCalls(
                  [...passthroughToolCalls.values()],
                  [...passthroughNativeToolCalls.values()],
                  passthroughResponsesOutputItems,
                  passthroughResponsesPendingFunctionCalls.values()
                );
                const summaryHasToolCalls = passthroughHasToolCalls || summaryToolCalls.length > 0;
                if (summaryToolCalls.length > 0) {
                  message.tool_calls = summaryToolCalls;
                }
                // Hardening: log empty assistant response after tool completion
                // for observability — helps diagnose Copilot "Sorry, no response was returned".
                // A valid tool-call-only turn is content:null + tool_calls +
                // empty reasoning, so warn only on a genuinely empty turn (none of the three).
                if (!summaryHasToolCalls && !content.trim() && !reasoning.trim()) {
                  console.warn(
                    `[STREAM] Empty assistant response (${provider || "provider"}:${model || "unknown"}) — sessionId=${sessionId}`
                  );
                } else if (summaryHasToolCalls && !content.trim() && reasoning.trim()) {
                  message.content = "";
                }

                const responseBody = {
                  choices: [
                    {
                      message,
                      // Keep the upstream's own terminal reason ("length",
                      // "content_filter", …): masking it made a cut reply cache as
                      // complete. Only "stop" upgrades to "tool_calls".
                      finish_reason:
                        passthroughFinishReason && passthroughFinishReason !== "stop"
                          ? passthroughFinishReason
                          : summaryHasToolCalls
                            ? "tool_calls"
                            : "stop",
                    },
                  ],
                  usage: {
                    ...usage,
                    prompt_tokens: prompt,
                    completion_tokens: completion,
                    total_tokens: total,
                  },
                  _streamed: true,
                  ...summaryTextTailMarker(
                    passthroughAccumulatedContent,
                    passthroughAccumulatedReasoning
                  ),
                };
                const callLogResponseBody = withReportedChatTotal(responseBody, reportedChatTotal);
                outcomeRecorded = true;
                onComplete({
                  status: 200,
                  usage,
                  cacheEvidence: usage?.cache_evidence as StreamCompletePayload["cacheEvidence"],
                  responseBody,
                  callLogResponseBody,
                  reasoningMeta: reasoningObserver.take(),
                  ...timing.completionTiming(),
                  // #9315 replaced the summary with the accumulated responseBody. Its synthesized
                  // Chat Completions shape requires a Responses-shaped summary for OPENAI_RESPONSES.
                  // Set `object: "chat.completion"` on a shallow copy only for the dashboard panel.
                  // Use getSummary() because buildStreamSummaryFromEvents(getEvents(), ...) sees
                  // only retained events, which the cap can truncate. It missed a late
                  // response.completed in the 2026-09-04 incident.
                  providerPayload: providerPayloadCollector.build(
                    providerWireFormat === FORMATS.OPENAI_RESPONSES
                      ? providerPayloadCollector.getSummary()
                      : { object: "chat.completion", ...callLogResponseBody },
                    { includeEvents: false }
                  ),
                  // Same OPENAI_RESPONSES carve-out as providerPayload above, but keyed on
                  // clientResponseFormat (what the client actually receives) rather than
                  // providerWireFormat (what the upstream sent) -- they're equal in passthrough
                  // mode but conceptually distinct. Without this, `entry.responseId` in
                  // src/lib/usage/callLogs.ts is always null for a Responses-API client
                  // (extractResponsesId reads `clientResponse.id`, which the chat-shaped
                  // responseBody never has), so previous_response_id continuation lookups
                  // in src/lib/db/responsesContinuationStore.ts always miss. getSummary(),
                  // not buildStreamSummaryFromEvents(getEvents(), ...) -- same cap-truncation
                  // reasoning as providerPayload above; clientPayloadCollector's own `format:`
                  // construction above gives it the same live, cap-independent reducer.
                  clientPayload: clientPayloadCollector.build(
                    clientResponseFormat === FORMATS.OPENAI_RESPONSES
                      ? clientPayloadCollector.getSummary()
                      : responseBody,
                    { includeEvents: false }
                  ),
                });
              } catch (e) {
                console.debug(`[STREAM] onComplete callback error (${model || "unknown"}):`, e);
              }
            } else {
              clearPendingRequestFromStream();
            }
            return;
          }

          // Translate mode: process remaining buffer
          // Held tail lines first, then the partial buffer below: exactly one
          // of the two ever holds data (the normalizer clears `buffer` when it
          // produces the tail), so the two paths never emit twice.
          if (
            drainTranslateFlushTail(normalizedTailLines, controller, {
              targetFormat,
              consumeLine: (line) => {
                // #23797 — the held tail can carry (or close) a bare error group too.
                observeTranslateBareLine(line);
                return clovaEventNames?.consume(line) ?? false;
              },
              tagPayload: (line, parsed) => clovaEventNames?.tag(line, parsed),
              dropPayload: dropsTranslatedTerminalForBareError,
              openaiFormat: FORMATS.OPENAI,
              openaiResponsesFormat: FORMATS.OPENAI_RESPONSES,
              body,
              usageBasis: usageGuard.basis,
              state: state as TranslateState & Record<string, unknown>,
              sessionId,
              now: () => Date.now(),
              getLastToolCallChunkTime: () => lastToolCallChunkTime,
              setLastToolCallChunkTime: (value) => {
                lastToolCallChunkTime = value;
              },
              getToolFinishTime: () => toolFinishTime,
              setToolFinishTime: (value) => {
                toolFinishTime = value;
              },
              noteReasoning: (parsed, nowMs) => {
                if (
                  targetFormat === FORMATS.OPENAI_RESPONSES &&
                  ((parsed as JsonRecord).type === "response.output_item.added" ||
                    (parsed as JsonRecord).type === "response.output_item.done") &&
                  (parsed as JsonRecord).item !== undefined
                )
                  reasoningObserver.note(parsed, nowMs);
              },
              isDuplicateSequence: (value) => isDuplicateResponsesSequence(value),
              shouldDropCommentary: (parsed) =>
                shouldDropResponsesCommentary ? dropCommentary(parsed as JsonRecord) : false,
              pushProviderPayload: (payload) => {
                observeProviderPayload(payload);
              },
              accumulateContent: (parsed) => {
                // Snapshot-only: the base flush never mirrored reasoning aliases into the
                // payload, and translating here must keep the client events unchanged.
                accumulateProviderChunk(parsed as NonNullable<ReturnType<typeof parseSSELine>>, {
                  mirrorReasoningAliases: false,
                });
              },
              emitFailureAndAbort: (ctrl, parsed) =>
                emitTranslatedFailureAndAbort(
                  ctrl as TransformStreamDefaultController<Uint8Array>,
                  parsed
                ),
              translateAndEmit: (ctrl, parsed) => {
                // #18600 — restore aliases before translation (same seam as the
                // main translate loop; the flush tail replays through here).
                if (
                  targetFormat === FORMATS.OPENAI_RESPONSES &&
                  typeof (parsed as JsonRecord).type === "string"
                ) {
                  restoreResponsesToolNames(
                    parsed as JsonRecord,
                    responsesToolAliasMap,
                    requestToolIdentityMap
                  );
                }
                const translated = translateResponse(targetFormat, sourceFormat, parsed, state);
                for (const item of getOpenAIIntermediateChunks(translated)) {
                  const openaiOutput = formatSSE(item, FORMATS.OPENAI);
                  reqLogger?.appendOpenAIChunk?.(openaiOutput);
                }
                if (translated?.length > 0) {
                  for (const item of translated) {
                    emitTranslatedClientItem(
                      ctrl as TransformStreamDefaultController<Uint8Array>,
                      item as Record<string, unknown>
                    );
                  }
                }
              },
            })
          )
            return;
          if (buffer.trim()) {
            // #23797 — the closing line of a bare error group may be the unterminated tail.
            observeTranslateBareLine(buffer.trim());
            const parsed = parseSSELine(buffer.trim());
            clovaEventNames?.tag(buffer.trim(), parsed);
            if (parsed && emitTranslatedFailureAndAbort(controller, parsed)) return;
            if (
              parsed &&
              !dropsTranslatedTerminalForBareError(parsed) &&
              !markUpstreamDone(parsed, state) &&
              (targetFormat !== FORMATS.OPENAI_RESPONSES ||
                !isDuplicateResponsesSequence(parsed.sequence_number)) &&
              !(shouldDropResponsesCommentary && dropCommentary(parsed))
            ) {
              if (targetFormat === FORMATS.OPENAI) normalizeArrayContentChunk(parsed);
              observeProviderPayload(parsed);
              // Same as the live loop: an unterminated last frame is sanitized and collected too.
              sanitizeUsagePayloadForRequest(parsed, body, targetFormat, usageGuard.basis);
              // A stream that ends on this partial line still delivered the delta to the
              // client through `translateResponse` below; fold it into the call-log
              // snapshot with the same accumulation the transform loop runs (#21339).
              // `accumulateProviderChunk` already counts `collectClaudeDelta`, so the base
              // branch's extra length increment must not be repeated here.
              accumulateProviderChunk(parsed, { mirrorReasoningAliases: false });
              // Extract usage from remaining buffer — if the usage-bearing event
              // (e.g. response.completed) is the last SSE line, it ends up here
              // in the flush handler where extractUsage was not called.
              // Non-destructive merge: some providers send usage across multiple
              // events (e.g. prompt_tokens in message_start, completion_tokens
              // in message_delta). Direct assignment would lose earlier data.
              const extracted = extractUsage(parsed);
              if (extracted) {
                if (!state.usage) {
                  state.usage = extracted;
                } else {
                  const su = state.usage as UsageLike;
                  const eu = extracted as UsageLike;
                  Object.assign(
                    su,
                    { usage_evidence: mergeUsageEvidence(su, extracted) },
                    mergeCacheCreationFields(su, extracted)
                  );
                  if (eu.prompt_tokens > 0) su.prompt_tokens = eu.prompt_tokens;
                  if (eu.completion_tokens > 0) su.completion_tokens = eu.completion_tokens;
                  if (eu.total_tokens > 0) su.total_tokens = eu.total_tokens;
                  if (eu.input_tokens > 0) su.input_tokens = eu.input_tokens;
                  if (eu.output_tokens > 0) su.output_tokens = eu.output_tokens;
                  if (eu.cache_read_input_tokens !== undefined)
                    su.cache_read_input_tokens = eu.cache_read_input_tokens;
                  if (eu.cache_creation_input_tokens !== undefined)
                    su.cache_creation_input_tokens = eu.cache_creation_input_tokens;
                  if (eu.cache_evidence === "invalid") {
                    delete su.cached_tokens;
                  } else if (eu.cached_tokens !== undefined) {
                    su.cached_tokens = eu.cached_tokens;
                  }
                  if (eu.cache_evidence !== undefined) su.cache_evidence = eu.cache_evidence;
                  if (eu.reasoning_tokens > 0) su.reasoning_tokens = eu.reasoning_tokens;
                }
              }

              // #18600 — restore aliases before translation on the flush-path
              // partial buffer too (same seam as the main translate loop).
              if (
                targetFormat === FORMATS.OPENAI_RESPONSES &&
                typeof (parsed as JsonRecord).type === "string"
              ) {
                restoreResponsesToolNames(
                  parsed as JsonRecord,
                  responsesToolAliasMap,
                  requestToolIdentityMap
                );
              }
              const translated = translateResponse(targetFormat, sourceFormat, parsed, state);
              if (state?.cacheEvidence !== lastPropagatedCacheEvidence) {
                usage = { ...usage, cache_evidence: state?.cacheEvidence };
                lastPropagatedCacheEvidence = state?.cacheEvidence;
              }

              // Log OpenAI intermediate chunks
              for (const item of getOpenAIIntermediateChunks(translated)) {
                const openaiOutput = formatSSE(item, FORMATS.OPENAI);
                reqLogger?.appendOpenAIChunk?.(openaiOutput);
              }

              if (translated?.length > 0) {
                for (const item of translated) {
                  emitTranslatedClientItem(controller, item);
                }
              }
            }
          }

          if (isRetainedBudgetExceeded(state)) return abortRetainedBudget(controller);

          if (state?.upstreamError) {
            const err = state.upstreamError;

            // Flush pending translation events BEFORE erroring the stream.
            // This lets the openai-responses translator emit a proper
            // `response.failed` with `status: "failed"` and close any
            // open items (reasoning, tool calls, etc.), instead of silently
            // aborting the stream and leaving partial items dangling.
            try {
              const flushed = translateResponse(targetFormat, sourceFormat, null, state);
              if (flushed?.length > 0) {
                for (const item of flushed) {
                  emitTranslatedClientItem(controller, item);
                }
              }
            } catch {
              // Swallow flush errors — the failure abort below is the terminal
              // signal for the client (controller.error before any content, or
              // the queued error event once content was forwarded).
            }

            const errorBody = buildErrorBody(err.status, err.message);
            const publicErrorMessage = errorBody.error.message;
            err.streamSnapshot ??= buildStreamFailureSnapshot(providerPayloadCollector);
            abortStreamFailure(controller, err, publicErrorMessage, {
              notifyComplete: true,
              ...failureBoundaryOptions(),
            });
            return;
          }

          // #23797 — a bare error group that no later content (or the same frame's final
          // chunk) cleared is the stream failure, as in passthrough. The translator is not
          // flushed first: its closing events would publish a clean finish before the error.
          if (pendingBareFailure) {
            abortBareUpstreamFailure(controller, pendingBareFailure);
            return;
          }

          // #9268: reject a translate-mode stream that forwarded no valuable chunk
          // (all-empty `choices: []`) instead of completing with an empty 200.
          if (
            mode === STREAM_MODE.TRANSLATE &&
            rejectEmptyChoicesStream({
              forwardedValuableChunk,
              hasValidUsage: hasValidUsage(state?.usage),
              providerPayloadCollector,
              clientPayloadCollector,
              targetFormat,
              model,
              usage: state?.usage,
              onFailure,
              onComplete,
              clearPendingRequestFromStream,
            })
          ) {
            controller.error(markStreamPendingRequestCleared(buildEmptyChoicesStreamError()));
            return;
          }

          // Preserve the established empty-response classification before EOF handling.
          if (shouldAbortClaudeStream()) {
            emitClaudeEmptyStreamErrorAndAbort(controller);
            return;
          }

          // Flush remaining events (only once at stream end)
          const flushed = translateResponse(targetFormat, sourceFormat, null, state);

          // Log OpenAI intermediate chunks for flushed events
          for (const item of getOpenAIIntermediateChunks(flushed)) {
            const openaiOutput = formatSSE(item, FORMATS.OPENAI);
            reqLogger?.appendOpenAIChunk?.(openaiOutput);
          }

          if (flushed?.length > 0) {
            for (const item of flushed) {
              emitTranslatedClientItem(controller, item);
            }
          }

          // A translator can discover a missing upstream terminal during flush.
          // Record that failure before usage estimation or successful completion.
          if (state?.upstreamError) {
            const err = state.upstreamError;
            const publicErrorMessage = buildErrorBody(err.status, err.message).error.message;
            err.streamSnapshot ??= buildStreamFailureSnapshot(providerPayloadCollector);
            abortStreamFailure(controller, err, publicErrorMessage, {
              notifyComplete: true,
              preserveQueuedChunks: true,
            });
            return;
          }

          if (sourceFormat === FORMATS.CLAUDE) {
            if (shouldAbortClaudeStream()) {
              emitClaudeEmptyStreamErrorAndAbort(controller);
              return;
            } else if (shouldInjectClaudeMissingFinalizersOnFlush(claudeEmptyResponseLifecycle)) {
              emitSyntheticClaudeEmptyResponse(controller, {
                includeContentBlock: false,
                includeMessageDelta: !claudeEmptyResponseLifecycle.hasMessageDelta,
                includeMessageStop: !claudeEmptyResponseLifecycle.hasMessageStop,
              });
            }
          }

          // Finalize accounting fields independently; input alone cannot validate output.
          // Estimate usage if provider didn't return valid usage (for translate mode)
          state.usage = getAccountingUsage();

          // Send [DONE] (only if not already sent during transform)
          if (!doneSent) {
            // Upstream stayed silent on usage: send the estimate as the canonical
            // trailing usage-only chunk before [DONE], like the passthrough flush.
            if (!translateForwardedUsage && hasValidUsage(state?.usage)) {
              const usageOnlyChunk = buildUsageOnlyChunk(
                (state as unknown as Record<string, unknown>)?.chatId,
                model,
                timing.withTps(filterUsageForFormat(state.usage, sourceFormat))
              );
              const usageOutput = `data: ${JSON.stringify(usageOnlyChunk)}\n\n`;
              reqLogger?.appendConvertedChunk?.(usageOutput);
              forward(controller, encoder.encode(usageOutput));
              clientPayloadCollector.push(usageOnlyChunk);
            }
            await emitFinalSseMetadata(controller, state?.usage as Record<string, unknown> | null);
            doneSent = true;
            if (shouldEmitDoneTerminator) {
              clientPayloadCollector.push({ done: true });
              const doneOutput = "data: [DONE]\n\n";
              reqLogger?.appendConvertedChunk?.(doneOutput);
              forward(controller, encoder.encode(doneOutput));
            }
          }

          const accountingUsage = getAccountingUsage();
          if (hasValidUsage(accountingUsage)) {
            logUsage(
              state.provider || targetFormat,
              accountingUsage,
              model,
              connectionId,
              apiKeyInfo
            );
          } else {
            appendRequestLog({
              model,
              provider,
              connectionId,
              tokens: null,
              status: "200 OK",
            }).catch(() => {});
          }
          // Notify caller for call log persistence (include full response body with accumulated content)
          if (onComplete) {
            try {
              const u = accountingUsage;
              const prompt = Number(u?.prompt_tokens ?? u?.input_tokens ?? 0);
              const completion = Number(u?.completion_tokens ?? u?.output_tokens ?? 0);
              const total = summaryTotal(targetFormat, u, prompt + completion);
              let content = (state?.accumulatedContent ?? "").trim() || "";
              const stateToolCalls: ToolCall[] = state?.toolCalls?.size
                ? [...state.toolCalls.values()]
                    .map((tc: Record<string, unknown>): ToolCall => ({
                      id: tc.id != null ? String(tc.id) : null,
                      index: (tc.index as number) ?? (tc.blockIndex as number) ?? 0,
                      type: (tc.type as string) ?? "function",
                      function: (tc.function as ToolCall["function"]) ?? {
                        name: (tc.name as string) ?? "",
                        arguments: "",
                      },
                    }))
                    .sort((a, b) => a.index - b.index)
                : [];
              // A Claude client's state entries carry their arguments in a separate buffer, so
              // where the translator kept calls, the client summary supplies the exact calls it
              // received. Where it kept none (a Gemini upstream), the body gains no calls: the
              // tool names reach the session turn through the side channel instead
              // (agent-session-messages-translated-streams.test.ts).
              const claudeClientCalls =
                sourceFormat === FORMATS.CLAUDE && stateToolCalls.length > 0
                  ? toolCallsFromClaudeSummary(clientPayloadCollector.getSummary())
                  : [];
              const normalizedToolCalls = claudeClientCalls.length
                ? claudeClientCalls
                : stateToolCalls;
              const textualToolCall = parseTextualToolCallFromContent(content);
              if (textualToolCall) {
                normalizedToolCalls.push({
                  id: `call_${Date.now()}_${normalizedToolCalls.length}`,
                  index: normalizedToolCalls.length,
                  type: "function",
                  function: {
                    name: textualToolCall.name,
                    arguments: JSON.stringify(textualToolCall.args || {}),
                  },
                });
                content = "";
              } else if (containsMalformedTextualToolCall(content, allowedToolNames)) {
                content = "";
              }
              const reasoning = (state?.accumulatedReasoning ?? "").trim();
              const message: Record<string, unknown> = {
                role: "assistant",
                content: content || null,
              };
              if (reasoning) {
                message.reasoning_content = reasoning;
              }
              const hasToolCalls = normalizedToolCalls.length > 0;
              if (hasToolCalls) {
                message.tool_calls = normalizedToolCalls;
              }
              // Same rule as the passthrough branch: the translators record the
              // upstream's terminal reason on state.finishReason — keep it when it
              // is not "stop" so the cache-store truncation guard can see a cut turn.
              const upstreamFinishReason =
                typeof state?.finishReason === "string" && state.finishReason
                  ? state.finishReason
                  : null;
              const responseBody = {
                choices: [
                  {
                    message,
                    finish_reason:
                      upstreamFinishReason && upstreamFinishReason !== "stop"
                        ? upstreamFinishReason
                        : hasToolCalls
                          ? "tool_calls"
                          : "stop",
                  },
                ],
                usage: {
                  ...accountingUsage,
                  prompt_tokens: prompt,
                  completion_tokens: completion,
                  total_tokens: total,
                },
                _streamed: true,
                ...summaryTextTailMarker(state?.accumulatedContent, state?.accumulatedReasoning),
              };
              const callLogResponseBody = withReportedChatTotal(responseBody, reportedChatTotal);
              outcomeRecorded = true;
              onComplete({
                status: 200,
                usage: accountingUsage,
                cacheEvidence: state?.cacheEvidence,
                responseBody,
                callLogResponseBody,
                ...timing.completionTiming(),
                reasoningMeta: reasoningObserver.take(),
                // Same OPENAI_RESPONSES carve-out as the passthrough branch above —
                // the synthesized chat-shaped responseBody drops the `response` object,
                // and (like the passthrough branch) never carries an `object` marker at
                // all — stamp `object: "chat.completion"` on a shallow copy used only
                // for this summary; responseBody itself (sent to the client / below)
                // stays untouched.
                // getSummary(), not buildStreamSummaryFromEvents(getEvents(), ...) -- the
                // latter only sees the collector's RETAINED (possibly cap-truncated)
                // events, silently losing a late response.completed event on a long
                // reasoning-heavy stream (live incident 2026-09-04) -- see
                // providerPayloadCollector's own `format:` construction comment above.
                providerPayload: providerPayloadCollector.build(
                  targetFormat === FORMATS.OPENAI_RESPONSES
                    ? providerPayloadCollector.getSummary()
                    : { object: "chat.completion", ...callLogResponseBody },
                  { includeEvents: false }
                ),
                // Same OPENAI_RESPONSES carve-out as providerPayload above and the
                // passthrough branch's onComplete, but keyed on sourceFormat (what the
                // client requested/receives in translate mode) rather than targetFormat
                // (what the upstream provider speaks) -- translateResponse(targetFormat,
                // sourceFormat, ...) above confirms that direction. emitTranslatedClientItem
                // already pushes every client-visible translated item into
                // clientPayloadCollector unconditionally, so the events are already there;
                // getSummary() (not buildStreamSummaryFromEvents(getEvents(), ...)) makes
                // reading them back cap-independent -- same reasoning as providerPayload
                // above; clientPayloadCollector's own `format:` construction gives it the
                // same live reducer.
                clientPayload: clientPayloadCollector.build(
                  sourceFormat === FORMATS.OPENAI_RESPONSES
                    ? clientPayloadCollector.getSummary()
                    : responseBody,
                  { includeEvents: false }
                ),
              });
            } catch (e) {
              console.debug(
                `[STREAM] onComplete callback error in flush (${model || "unknown"}):`,
                e
              );
            }
          } else {
            clearPendingRequestFromStream();
          }
        } catch (error) {
          console.log(`[STREAM] Error in flush (${model || "unknown"}):`, error.message || error);
          // A throw while closing the stream (e.g. a malformed tail frame) still needs one
          // terminal outcome: an error frame, onFailure, a failure completion, pending cleanup.
          if (!outcomeRecorded) {
            try {
              abortWithPublicStreamError(
                controller,
                "Upstream stream could not be processed",
                "stream_error"
              );
            } catch (abortError) {
              console.debug(
                `[STREAM] flush failure path error (${model || "unknown"}):`,
                abortError
              );
              clearPendingRequestFromStream();
            }
          }
        }
      },
      cancel: () => clearIdleTimer(),
    }),
    ...createByteLengthQueueStrategies(streamBufferBytes)
  );
  registerStreamBuyerCost(sseStream, () => buyerCostMicro);
  trackStreamPartialUsage(sseStream, body, () => [getAccountingUsage(), observedContentLength()]);
  return registerStreamTiming(sseStream, timing);
}

export default createSSEStream;

// Convenience functions for backward compatibility
export function createSSETransformStreamWithLogger(
  targetFormat: string,
  sourceFormat: string,
  provider: string | null = null,
  reqLogger: StreamLogger | null = null,
  toolNameMap: unknown = null,
  model: string | null = null,
  connectionId: string | null = null,
  body: unknown = null,
  onComplete: ((payload: StreamCompletePayload) => void) | null = null,
  apiKeyInfo: unknown = null,
  onFailure: ((payload: StreamFailurePayload) => boolean | void | Promise<void>) | null = null,
  copilotCompatibleReasoning = false,
  suppressThinkClose = false,
  requestedThinking: boolean | undefined = undefined,
  customToolNames: ReadonlySet<string> = new Set(),
  requestToolIdentityMap: Map<string, { namespace: string; name: string }> | null = null,
  clientTools: unknown = null,
  streamBufferBytes: number = DEFAULT_STREAM_BUFFER_BYTES,
  pendingRequestId: StreamPendingRequestIdentity | null = null
) {
  return createSSEStream({
    mode: STREAM_MODE.TRANSLATE,
    targetFormat,
    sourceFormat,
    provider,
    reqLogger,
    toolNameMap,
    model,
    connectionId,
    apiKeyInfo,
    body,
    onComplete,
    onFailure,
    copilotCompatibleReasoning,
    suppressThinkClose,
    requestedThinking,
    customToolNames,
    requestToolIdentityMap,
    streamBufferBytes,
    clientTools,
    pendingRequestId,
  });
}

export function createPassthroughStreamWithLogger(
  provider: string | null = null,
  reqLogger: StreamLogger | null = null,
  toolNameMap: unknown = null,
  model: string | null = null,
  connectionId: string | null = null,
  body: unknown = null,
  onComplete: ((payload: StreamCompletePayload) => void) | null = null,
  apiKeyInfo: unknown = null,
  onFailure: ((payload: StreamFailurePayload) => boolean | void | Promise<void>) | null = null,
  clientResponseFormat: string | null = null,
  requestToolIdentityMap: Map<string, { namespace: string; name: string }> | null = null,
  clientTools: unknown = null,
  pendingRequestId: StreamPendingRequestIdentity | null = null,
  dropUnrequestedUsageChunk = false
) {
  return createSSEStream({
    mode: STREAM_MODE.PASSTHROUGH,
    provider,
    reqLogger,
    toolNameMap,
    model,
    connectionId,
    apiKeyInfo,
    body,
    onComplete,
    onFailure,
    clientResponseFormat,
    requestToolIdentityMap,
    clientTools,
    pendingRequestId,
    dropUnrequestedUsageChunk,
  });
}

export { COLORS } from "./usageTracking.ts";
