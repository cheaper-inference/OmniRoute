/**
 * Translator: OpenAI Chat Completions → OpenAI Responses API (response)
 * Converts streaming chunks from Chat Completions to Responses API events
 */
import { register } from "../registry.ts";
import {
  cacheCreationFields,
  mergeCacheCreationFields,
  readCacheWriteUsage,
} from "../../utils/cacheWriteUsage.ts";
import { FORMATS } from "../formats.ts";
import { appendToolCallArgumentDelta } from "../../utils/toolCallArguments.ts";
import {
  findToolCallSchema,
  findToolCallSchemaFor,
  hasToolCallSchemaRepair,
  repairToolCallJson,
} from "../helpers/toolCallShim.ts";
import { chargeRetained } from "../../utils/streamRetainedBudget.ts";
import { translatorToolCallLifecycle } from "./openai-responses/toolCallLifecycle.ts";
import { projectCompletedStreamError } from "../../utils/streamErrorFormat.ts";
import { fallbackToolCallId } from "../helpers/toolCallHelper.ts";
import { finalizeResponsesTerminalStatus } from "../helpers/responsesTerminalStatus.ts";
import { isAbortFinishReason } from "../../utils/finishReason.ts";
import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";
import { shouldParseTextualReasoningTags } from "../../handlers/responseSanitizer.ts";
import { getReadableReasoningValue } from "../../utils/reasoningFields.ts";
import { resolveResponsesCacheUsageDetails } from "../../utils/resolveResponsesCacheUsageDetails.ts";
import { normalizeResponsesContextUsage } from "../../utils/normalizeResponsesContextUsage.ts";
import {
  isTopLevelCacheWriteOnly,
  resolveCacheCreationInPrompt,
} from "../../utils/pickCacheCreationTokens.ts";
import {
  isInternalReasoningPlaceholder,
  stripInternalReasoningPlaceholder,
} from "../../utils/reasoningPlaceholder.ts";
import { extractReplayableResponsesReasoningText } from "../../services/reasoningInputPolicy.ts";
import {
  normalizeToolName,
  stripEmptyOptionalToolArgs,
  normalizeOutputIndex,
  normalizeUpstreamFailure,
  getVisibleResponsesReasoningSummaryText,
  resolveResponsesDoneEventType,
} from "./openai-responses/pureHelpers.ts";
import { createEventEmitter } from "./openai-responses/eventEmitter.ts";
import {
  buildResponsesToolCallItem,
  tryParseToolSearchArgumentsObject,
} from "./responsesToolItem.ts";
import { resolveRequestToolIdentity } from "./openai-responses/requestToolIdentity.ts";
import {
  canonicalizeDeclaredToolName,
  mergeDeclaredToolNames,
  toolNameSideChannelNames,
} from "./openai-responses/declaredToolName.ts";
import { logger } from "../../utils/logger.ts";
import { plaintextCollaborationFields } from "./openai-responses/collaborationPlaintextMarker.ts";
import { resolveLocalToolCallIndex } from "./openai-responses/toolCallLocalIndex.ts";
import {
  extractTextualToolCalls,
  finishTextualToolCalls,
  holdReasoning,
  holdsReasoning,
  planTextualToolCalls,
  takeHeldReasoning,
  takeHeldTextualToolCallText,
} from "./openai-responses/textualToolCalls.ts";
import { isTerminalReasoningRecoveryEnabled } from "./terminalReasoningRecovery.ts";
import { readCacheReadCounter } from "../../utils/usageEvidence.ts";
import { positiveReportedTotal } from "../../utils/reportedCounter.ts";
import {
  drainOpenToolCallArgs,
  synthesizeCompletedToolItem,
  buildFinalChunk,
  computeFinishReason,
  withAssistantRoleOnFirstDelta,
} from "./openai-responses/synthesizeCompletedToolCalls.ts";
import {
  bindResponsesTextItem,
  closeResponsesTextSnapshots,
  recordResponsesTextDelta,
  reconcileResponsesTextDone,
  synthesizeTextItemSnapshot,
  recoverTextSnapshotsByOutputIndex,
  takeReleasedText,
  textChunkResult,
} from "./openai-responses/synthesizeTextSnapshots.ts";
// normalizeUpstreamFailure is re-exported for external importers (tests).
export { normalizeUpstreamFailure } from "./openai-responses/pureHelpers.ts";

/** Carries escapeJsonStringValues's scan state (whether we're inside a JSON
 * string, and whether the fragment ended mid-escape-sequence) across calls
 * for the SAME tool call — see escapeJsonStringValues's own doc comment for
 * why this must persist across chunks rather than reset per call. */
interface JsonStringEscapeState {
  inString: boolean;
  pendingEscape: boolean;
}

function createJsonStringEscapeState(): JsonStringEscapeState {
  return { inString: false, pendingEscape: false };
}

/**
 * Escape control characters (newlines, tabs, carriage returns) that appear
 * inside JSON string values, ensuring the resulting string is valid JSON.
 * This handles upstream providers (e.g. Gemini/Gemma) that emit literal
 * newlines (0x0A) instead of \n escapes inside tool call argument JSON.
 * Only escapes characters inside string contexts to avoid double-escaping
 * already-proper JSON or corrupting structural newlines.
 *
 * `arguments` deltas arrive as arbitrary fragments of one continuous JSON
 * string (OpenAI's Chat Completions streaming contract only guarantees each
 * `tool_calls[].function.arguments` delta is the next slice, not that it
 * starts/ends on a quote or escape boundary) — a large multi-line argument
 * value routinely gets split mid-string. `escapeState` must therefore be the
 * SAME object passed in on every call for a given tool call index, not a
 * fresh `{inString: false}` each time: resetting per call made the
 * in-string/out-of-string decision (and therefore whether a raw newline
 * gets escaped) depend on where a chunk boundary happened to fall, which
 * produced a real, reported bug — a single reassembled arguments string
 * with a mix of real newlines and literal two-character `\n` sequences,
 * breaking generated code (e.g. Python) that embeds multi-line content.
 */
function escapeJsonStringValues(json: string, escapeState: JsonStringEscapeState): string {
  let result = "";
  let { inString, pendingEscape } = escapeState;

  for (let i = 0; i < json.length; i++) {
    const ch = json[i];

    // This char is the one immediately following a backslash from a
    // previous iteration (possibly in a prior fragment) — it's already
    // "consumed" by that escape sequence, pass it through untouched.
    if (pendingEscape) {
      result += ch;
      pendingEscape = false;
      continue;
    }

    // Inside a string, an unescaped backslash starts an escape sequence —
    // the char AFTER it (next iteration, possibly in the next fragment)
    // must not be reinterpreted as a quote/control-char in its own right.
    if (inString && ch === "\\") {
      result += ch;
      pendingEscape = true;
      continue;
    }

    // Toggle string state on unescaped double quotes
    if (ch === '"') {
      result += ch;
      inString = !inString;
      continue;
    }

    // Escape control characters only inside string values
    if (inString && (ch === "\n" || ch === "\r" || ch === "\t")) {
      result += ch === "\n" ? "\\n" : ch === "\r" ? "\\r" : "\\t";
      continue;
    }

    result += ch;
  }

  escapeState.inString = inString;
  escapeState.pendingEscape = pendingEscape;
  return result;
}

/** Models that over-escape a tab in tool call arguments (#12831). */
const DOUBLE_ESCAPED_TAB_MODEL = /gpt-5\.6-luna/i;

/** Scan state of fixDoubleEscapedTabs for one tool call, kept across fragments. */
interface DoubleEscapedTabState {
  inString: boolean;
  /** Backslashes read inside a string but not yet written ("", "\\" or "\\\\"). */
  held: string;
}

/**
 * Feed one character to the held backslashes of fixDoubleEscapedTabs.
 * `held` is "\\" or "\\\\". `out` is what to write now; when `consumed` is false the
 * character itself still has to be scanned by the caller.
 */
function stepHeldBackslashes(
  held: string,
  ch: string
): { held: string; out: string; consumed: boolean } {
  if (held === "\\\\") {
    // `\\t` collapses to the tab escape; any other char releases the escaped backslash.
    if (ch === "t") return { held: "", out: "\\t", consumed: true };
    return { held: "", out: "\\\\", consumed: false };
  }
  if (ch === "\\") return { held: "\\\\", out: "", consumed: true };
  return { held: "", out: "\\" + ch, consumed: true };
}

/**
 * Collapse double-escaped tab sequences inside JSON string values.
 * gpt-5.6-luna (#12831) sometimes writes `\\t` (an escaped backslash, then `t`) where it
 * means the JSON tab escape `\t`. Only call this for those models: for every other model
 * `\\t` is a valid backslash followed by `t` (Windows paths, LaTeX, regex).
 * Arguments arrive in arbitrary fragments, so the scan state persists in `tabState` and a
 * trailing backslash is held back until the next fragment shows what follows it.
 */
function fixDoubleEscapedTabs(json: string, tabState: DoubleEscapedTabState): string {
  let result = "";
  let { inString, held } = tabState;

  for (const ch of json) {
    if (held) {
      const step = stepHeldBackslashes(held, ch);
      held = step.held;
      result += step.out;
      if (step.consumed) continue;
    }

    if (inString && ch === "\\") {
      held = "\\";
      continue;
    }
    if (ch === '"') inString = !inString;
    result += ch;
  }

  tabState.inString = inString;
  tabState.held = held;
  return result;
}

// The model a Responses event names: the upstream's, else the request's. Clients validate that
// response.created/in_progress carry a string `model`. state.model itself stays upstream-only.
const responseModel = (state): string | undefined => state.model || state.requestModel || undefined;

/**
 * Translate OpenAI chunk to Responses API events
 * @returns {Array} Array of events with { event, data } structure
 */
export function openaiToOpenAIResponsesResponse(chunk, state) {
  if (!chunk) {
    return flushEvents(state);
  }

  // Normalize usage from any chunk so response.completed has Responses token fields.
  // Keep it in state.responsesUsage: stream.ts fills state.usage first and billing reads
  // cost_usd and the flat cache/reasoning counters from it, so only fill state.usage when
  // no caller did. A zero or empty usage placeholder is skipped, so the finish chunk
  // still waits for the real trailing usage.
  if (chunk.usage) {
    const u = chunk.usage;
    const input_tokens = u.input_tokens ?? u.prompt_tokens ?? 0;
    const output_tokens = u.output_tokens ?? u.completion_tokens ?? 0;
    if (input_tokens + output_tokens > 0) {
      const cacheFields = mergeCacheCreationFields(state.usage, u);
      const cacheDetails = resolveResponsesCacheUsageDetails({ ...u, ...cacheFields });
      const flatCached = u.cached_tokens ?? u.cache_read_input_tokens ?? u.prompt_cache_hit_tokens;
      const rawReasoning =
        u.output_tokens_details?.reasoning_tokens ??
        u.completion_tokens_details?.reasoning_tokens ??
        u.reasoning_tokens;
      const reasoningTokens =
        typeof rawReasoning === "number" && Number.isFinite(rawReasoning) ? rawReasoning : 0;

      const ownsSharedUsage = !state.usage || state.usage === state.responsesUsage;
      state.responsesUsage = {
        ...cacheFields,
        // Exact provider-reported cost and its credit provenance; billing reads them.
        ...(u.provider_credits !== undefined && { provider_credits: u.provider_credits }),
        ...(u.cost_in_usd_ticks !== undefined && { cost_in_usd_ticks: u.cost_in_usd_ticks }),
        input_tokens,
        input_tokens_details: {
          cached_tokens:
            typeof flatCached === "number" && Number.isFinite(flatCached) ? flatCached : 0,
          ...(cacheDetails || {}),
        },
        output_tokens,
        output_tokens_details: {
          reasoning_tokens: reasoningTokens,
        },
        // A zero or negative upstream total cannot be right when the counts add up to more.
        total_tokens:
          typeof u.total_tokens === "number" && u.total_tokens > 0
            ? u.total_tokens
            : input_tokens + output_tokens,
      };
      if (ownsSharedUsage) state.usage = state.responsesUsage;
    }
  }

  // OpenRouter errors can carry empty choices or a finish_reason:"error" choice.
  // Handle the top-level error before choices so no accompanying delta becomes output.
  if (chunk.error && typeof chunk.error === "object") {
    const rawCode = chunk.error.code;
    const status = typeof rawCode === "number" && rawCode >= 400 && rawCode <= 599 ? rawCode : 502;
    state.upstreamError = {
      status,
      type: status === 429 ? "rate_limit_error" : "server_error",
      code:
        typeof chunk.error.metadata?.error_type === "string"
          ? chunk.error.metadata.error_type
          : status === 429
            ? "rate_limit_exceeded"
            : "bad_gateway",
      message: typeof chunk.error.message === "string" ? chunk.error.message : "Upstream failure",
    };
    return [];
  }

  if (!chunk.choices?.length) {
    // #6906: a deferred finish_reason (awaitingTrailingUsage, see below) completes here —
    // the trailing usage-only chunk (choices: [], usage: {...}) is what real
    // stream_options.include_usage=true upstreams send after finish_reason (see the
    // "READ THIS" block in stream.ts); state.responsesUsage was already captured above.
    // A chunk with no usable usage (a zero placeholder) keeps waiting for the real one.
    if (state.awaitingTrailingUsage && state.responsesUsage && !state.completedSent) {
      const { events, emit } = createEventEmitter(state);
      sendCompleted(state, emit);
      return events;
    }
    return [];
  }

  // Nothing may follow response.completed: a late content or tool chunk would add items after it.
  if (state.completedSent) return [];

  const { events, emit } = createEventEmitter(state);

  const choice = chunk.choices[0];
  const idx = choice.index || 0;
  const delta = choice.delta || {};
  if (state.parseTextualReasoningTags !== true && typeof chunk.model === "string") {
    state.parseTextualReasoningTags = shouldParseTextualReasoningTags(undefined, chunk.model);
  }
  const parseTextualReasoningTags = state.parseTextualReasoningTags === true;
  // #3697: remember the upstream-resolved model so response.created/in_progress/completed
  // can carry a `model` field (the Responses API spec has one; this translator previously
  // omitted it). Codex CLI compatibility shim (chatCore's echoModel pipeline) rewrites this
  // field to the client-requested effort-suffixed id for codex-originated requests.
  if (!state.model && typeof chunk.model === "string" && chunk.model.trim()) {
    state.model = chunk.model.trim();
  }

  // Emit initial events
  if (!state.started) {
    state.started = true;
    state.responseId = chunk.id ? `resp_${chunk.id}` : state.responseId;

    const createdResponse: Record<string, unknown> = {
      id: state.responseId,
      object: "response",
      created_at: state.created,
      status: "in_progress",
      background: false,
      error: null,
      output: [],
    };
    if (responseModel(state)) createdResponse.model = responseModel(state);
    emit("response.created", {
      type: "response.created",
      response: createdResponse,
    });

    const inProgressResponse: Record<string, unknown> = {
      id: state.responseId,
      object: "response",
      created_at: state.created,
      status: "in_progress",
      background: false,
      error: null,
      output: [],
    };
    if (responseModel(state)) inProgressResponse.model = responseModel(state);
    emit("response.in_progress", {
      type: "response.in_progress",
      response: inProgressResponse,
    });
  }

  const reasoning = getReadableReasoningValue(delta);
  if (reasoning && !isInternalReasoningPlaceholder(reasoning)) {
    openReasoning(state, emit, idx);
    emitOrHoldReasoning(state, emit, reasoning);
  }
  // Strip the internal reasoning placeholder if the model echoed it
  // through ordinary content (#8081). Only the text-content emission is
  // skipped when nothing meaningful remains; tool_calls / finish_reason
  // handling below must still run for this same chunk.
  if (delta.content) {
    const strippedContent = stripInternalReasoningPlaceholder(delta.content);
    if (strippedContent) {
      if (
        state.reasoningId &&
        !state.reasoningDone &&
        (!parseTextualReasoningTags || !state.inThinking)
      ) {
        closeReasoning(state, emit);
      }

      let content = strippedContent;

      if (parseTextualReasoningTags) {
        if (content.includes("<think>")) {
          state.inThinking = true;
          content = content.replaceAll("<think>", "");
          openReasoning(state, emit, idx);
        }

        if (content.includes("</think>")) {
          const parts = content.split("</think>");
          const thinkPart = parts[0];
          const textPart = parts.slice(1).join("</think>");
          if (thinkPart) emitOrHoldReasoning(state, emit, thinkPart);
          closeReasoning(state, emit);
          state.inThinking = false;
          content = textPart;
        }

        if (state.inThinking && content) {
          emitOrHoldReasoning(state, emit, content);
          // Keep processing this chunk: reasoning text can arrive in the same
          // delta as a tool call and/or finish_reason.
          content = "";
        }
      }

      // #23658: textual tool-call markup becomes function_call items at finish, not text.
      // Without declared tools, or with tool_choice "none", nothing can be promoted, so the
      // text passes through unchanged and an inline example keeps its place and its markup.
      if (content && mayPromoteTextualToolCalls(state)) {
        content = extractTextualToolCalls(state, content, (name) =>
          isDeclaredTextualToolName(state, name)
        );
      }
      if (content) {
        const msgIdx = state.reasoningId ? state.reasoningIndex + 1 : idx;
        emitTextContent(state, emit, msgIdx, content);
      }
    }
  }

  if (typeof delta.refusal === "string" && delta.refusal) {
    releaseHeldReasoning(state, emit, idx);
    emitRefusalDelta(state, emit, idx, delta.refusal);
  }

  // Handle tool_calls
  if (delta.tool_calls?.length) {
    releaseHeldReasoning(state, emit, idx);
    // Close reasoning first so tool calls do not collide with an open
    // reasoning item, then close the message at its real index.
    if (state.reasoningId && !state.reasoningDone) {
      closeReasoning(state, emit);
    }
    const msgIdx = state.reasoningId ? state.reasoningIndex + 1 : idx;
    // A post-tool-call message lives at its relocated index (msgIndexAlias);
    // close it there, or later text would append to it across this call.
    closeMessage(state, emit, aliasedMessageIndex(state, msgIdx));
    for (const tc of delta.tool_calls) {
      emitToolCall(state, emit, tc);
    }
  }

  // Handle finish_reason
  if (choice.finish_reason) {
    const normalEnd = choice.finish_reason === "stop" || choice.finish_reason === "tool_calls";
    const textualCalls = flushTextualToolCalls(state, emit, idx, normalEnd);
    // A turn that ends in textual tool calls is a tool-call turn, as on the Claude lanes.
    const finishReason =
      textualCalls && choice.finish_reason === "stop" ? "tool_calls" : choice.finish_reason;
    state.finishReason = finishReason; // read by sendCompleted() → finalizeResponsesTerminalStatus
    failAbortedTurn(state, choice.finish_reason);
    for (const i in state.msgItemAdded) closeMessage(state, emit, i);
    closeReasoning(state, emit);
    for (const i in state.funcNames) closeToolCall(state, emit, i);
    // #6906: usage already captured (same chunk or earlier) completes now; otherwise
    // defer for a trailing usage-only chunk, handled above and in flushEvents().
    if (state.responsesUsage) {
      sendCompleted(state, emit);
    } else {
      state.awaitingTrailingUsage = true;
    }
  }

  return events;
}

// Normalize output_index to a non-negative integer (replaces fragile parseInt calls)
// Record a finalized item keyed by output_index so buildDenseOutput can sort later
function recordCompletedItem(state, outputIndex, item) {
  if (!Array.isArray(state.completedOutputItems)) {
    state.completedOutputItems = [];
  }
  const normalized = normalizeOutputIndex(outputIndex);
  state.completedOutputItems.push({ output_index: normalized, item, seq: state.seq });
  return normalized;
}

// Build a dense, deterministic output array sorted by output_index then by seq
function buildDenseOutput(state) {
  const items = Array.isArray(state.completedOutputItems) ? state.completedOutputItems : [];
  return items
    .slice()
    .sort((left, right) => {
      if (left.output_index !== right.output_index) {
        return left.output_index - right.output_index;
      }
      return left.seq - right.seq;
    })
    .map(({ item }) => item);
}

// Helper functions
function startReasoning(state, emit, requestedIdx) {
  // A done item takes no new deltas: reasoning that comes back after content opens a new item.
  // The new item (and any reasoning after a message or tool call) needs a free output_index.
  const reopen = state.reasoningId && state.reasoningDone;
  if (!state.reasoningId || reopen) {
    const idx =
      reopen || state.msgItemAdded[requestedIdx] || state.funcAllocatedOutputIndexes?.[requestedIdx]
        ? nextFreeMessageIndex(state, requestedIdx)
        : requestedIdx;
    if (reopen) {
      state.reasoningBuf = "";
      state.reasoningDone = false;
      state.reasoningPartAdded = false;
    }
    state.reasoningId = `rs_${state.responseId}_${idx}`;
    state.reasoningIndex = idx;
    // Every reasoning item keeps its index: a later phase must not reopen at a done one's index.
    (state.reasoningAllocatedIndexes ??= {})[idx] = true;

    emit("response.output_item.added", {
      type: "response.output_item.added",
      output_index: idx,
      item: { id: state.reasoningId, type: "reasoning", summary: [], status: "in_progress" },
    });

    emit("response.reasoning_summary_part.added", {
      type: "response.reasoning_summary_part.added",
      item_id: state.reasoningId,
      output_index: idx,
      summary_index: 0,
      part: { type: "summary_text", text: "" },
    });
    state.reasoningPartAdded = true;
  }
}

// Reasoning after a textual tool call waits with the text before it (holdReasoning).
function openReasoning(state, emit, idx) {
  if (!holdsReasoning(state)) startReasoning(state, emit, idx);
}

function emitOrHoldReasoning(state, emit, text) {
  if (!holdReasoning(state, text)) emitReasoningDelta(state, emit, text);
}

// Send held reasoning as its own item. It was charged to the retained budget when it was held.
function emitHeldReasoning(state, emit, idx, text) {
  startReasoning(state, emit, idx);
  emitReasoningDelta(state, emit, text, true);
  closeReasoning(state, emit);
}

// A structured call or a refusal is sent at once, so the reasoning before it cannot wait longer.
function releaseHeldReasoning(state, emit, idx) {
  for (const text of takeHeldReasoning(state)) emitHeldReasoning(state, emit, idx, text);
}

function emitReasoningDelta(state, emit, text, isCharged = false) {
  if (!text) return;
  if (isCharged || chargeRetained(state, text.length)) state.reasoningBuf += text;
  emit("response.reasoning_summary_text.delta", {
    type: "response.reasoning_summary_text.delta",
    item_id: state.reasoningId,
    output_index: state.reasoningIndex,
    summary_index: 0,
    delta: text,
  });
}

function closeReasoning(state, emit) {
  if (state.reasoningId && !state.reasoningDone) {
    state.reasoningDone = true;

    emit("response.reasoning_summary_text.done", {
      type: "response.reasoning_summary_text.done",
      item_id: state.reasoningId,
      output_index: state.reasoningIndex,
      summary_index: 0,
      text: state.reasoningBuf,
    });

    emit("response.reasoning_summary_part.done", {
      type: "response.reasoning_summary_part.done",
      item_id: state.reasoningId,
      output_index: state.reasoningIndex,
      summary_index: 0,
      part: { type: "summary_text", text: state.reasoningBuf },
    });

    const reasoningItem = {
      id: state.reasoningId,
      type: "reasoning",
      summary: [{ type: "summary_text", text: state.reasoningBuf }],
      status: "completed",
    };

    emit("response.output_item.done", {
      type: "response.output_item.done",
      output_index: state.reasoningIndex,
      item: reasoningItem,
    });

    recordCompletedItem(state, state.reasoningIndex, reasoningItem);
  }
}

// Some upstreams (deepseek-v4, Kimi-style) interleave plain text deltas AFTER
// a real tool_call has closed the message item. Emitting those onto the
// already-done output_index violates the Responses item lifecycle (#13693):
// Codex CLI aborts on "OutputTextDelta without active item" and the tail text
// is silently dropped from response.completed. Re-home post-close content onto
// a FRESH message item at the next free output_index instead — the text keeps
// flowing and every done item stays immutable. The fresh index must also stay
// clear of the tool-call block (toolCallOutputIndexBase), hence the scan past
// reasoning/message AND allocated function-call indexes.
function nextFreeMessageIndex(state, requestedIdx) {
  let candidate = normalizeOutputIndex(requestedIdx);
  const allocatedToolIndexes = state.funcAllocatedOutputIndexes || {};
  const claimed = (i) =>
    state.msgItemAdded[i] ||
    allocatedToolIndexes[i] !== undefined ||
    state.reasoningAllocatedIndexes?.[i] ||
    (state.reasoningId && i === normalizeOutputIndex(state.reasoningIndex));
  while (claimed(candidate)) candidate += 1;
  return candidate;
}

// The requested index and the index the message item actually lives at can
// differ: post-tool-call text is re-homed (below), and a tool call may already
// hold the requested index. Remember the relocation per requested index so
// later deltas for the SAME logical message reuse it — without the alias every
// delta re-ran the relocation scan and opened yet another message item.
function resolveMessageIndex(state, requestedIdx) {
  let idx = aliasedMessageIndex(state, requestedIdx);
  if (
    state.msgItemDone[idx] ||
    (!state.msgItemAdded[idx] && state.funcAllocatedOutputIndexes?.[idx])
  ) {
    idx = nextFreeMessageIndex(state, idx);
    (state.msgIndexAlias ??= {})[requestedIdx] = idx;
  }
  return idx;
}

// Where the message requested at `requestedIdx` actually lives (see above).
function aliasedMessageIndex(state, requestedIdx) {
  return state.msgIndexAlias?.[requestedIdx] ?? requestedIdx;
}

// A message part holds the model's text or its refusal (Responses spec: output_text | refusal).
// shortcut: one message item holds text or a refusal, not both; Chat upstreams never send both.
function messagePart(refusal: boolean, text: string) {
  return refusal
    ? { type: "refusal", refusal: text }
    : { type: "output_text", annotations: [], logprobs: [], text };
}

// Chat `delta.refusal` is the answer (a safety or structured-output refusal): send it as a refusal part.
function emitRefusalDelta(state, emit, idx, refusal: string) {
  if (state.reasoningId && !state.reasoningDone) closeReasoning(state, emit);
  emitTextContent(state, emit, state.reasoningId ? state.reasoningIndex + 1 : idx, refusal, true);
}

// An aborted turn (Gemini FINISH_REASON_UNSPECIFIED, OTHER, ...) is not a completed one (9router#2462):
// fail the response, the way an early EOF does, instead of ending it as `response.completed`.
// Off by default (#22154): RESPONSES_FAIL_ON_ABORT_FINISH turns it on.
function failAbortedTurn(state, finishReason: unknown) {
  if (state.upstreamError || !isAbortFinishReason(finishReason)) return;
  if (!isRegisteredFeatureFlagEnabled("RESPONSES_FAIL_ON_ABORT_FINISH")) return;
  state.upstreamError = {
    status: 502,
    type: "server_error",
    code: "upstream_aborted",
    message: `Upstream ended the turn early (finish_reason: ${finishReason})`,
  };
}

function emitTextContent(state, emit, idx, content, refusal = false) {
  idx = resolveMessageIndex(state, idx);
  if (!state.msgItemAdded[idx]) {
    state.msgItemAdded[idx] = true;
    const msgId = `msg_${state.responseId}_${idx}`;

    emit("response.output_item.added", {
      type: "response.output_item.added",
      output_index: idx,
      item: { id: msgId, type: "message", content: [], role: "assistant", status: "in_progress" },
    });
  }

  if (!state.msgContentAdded[idx]) {
    state.msgContentAdded[idx] = true;
    if (refusal) (state.msgRefusal ??= {})[idx] = true;

    emit("response.content_part.added", {
      type: "response.content_part.added",
      item_id: `msg_${state.responseId}_${idx}`,
      output_index: idx,
      content_index: 0,
      part: messagePart(refusal, ""),
    });
  }

  const deltaType = refusal ? "response.refusal.delta" : "response.output_text.delta";
  emit(deltaType, {
    type: deltaType,
    item_id: `msg_${state.responseId}_${idx}`,
    output_index: idx,
    content_index: 0,
    delta: content,
    ...(refusal ? {} : { logprobs: [] }),
  });

  if (!state.msgTextBuf[idx]) state.msgTextBuf[idx] = "";
  state.msgTextBuf[idx] += content;
}

function closeMessage(state, emit, idx) {
  if (state.msgItemAdded[idx] && !state.msgItemDone[idx]) {
    state.msgItemDone[idx] = true;
    const fullText = state.msgTextBuf[idx] || "";
    const normalizedIndex = normalizeOutputIndex(idx);
    const msgId = `msg_${state.responseId}_${normalizedIndex}`;

    const refusal = state.msgRefusal?.[idx] === true;
    const doneType = refusal ? "response.refusal.done" : "response.output_text.done";
    emit(doneType, {
      type: doneType,
      item_id: msgId,
      output_index: normalizedIndex,
      content_index: 0,
      ...(refusal ? { refusal: fullText } : { text: fullText, logprobs: [] }),
    });

    emit("response.content_part.done", {
      type: "response.content_part.done",
      item_id: msgId,
      output_index: normalizedIndex,
      content_index: 0,
      part: messagePart(refusal, fullText),
    });

    const msgItem = {
      id: msgId,
      type: "message",
      content: [messagePart(refusal, fullText)],
      role: "assistant",
      status: "completed",
    };

    emit("response.output_item.done", {
      type: "response.output_item.done",
      output_index: normalizedIndex,
      item: msgItem,
    });

    recordCompletedItem(state, normalizedIndex, msgItem);
  }
}

// Tool calls sit after reasoning (if any) AND after a text message (if one was
// actually emitted this turn) — a model commonly emits a short preamble before
// calling a tool (e.g. "Kör nu, på riktigt — apply_patch..."), and that message
// claims the same reasoningIndex+1 slot the old per-call math (`reasoningIndex
// + 1 + tcIdx`) assumed was free for tcIdx=0. Not accounting for the message
// item collided the tool call's added/delta/done events onto the same
// output_index as the just-closed message, which a client keying per-item
// state by output_index can silently drop (live incident 2026-08-08).
function toolCallOutputIndexBase(state) {
  const msgIdx = state.reasoningId ? normalizeOutputIndex(state.reasoningIndex) + 1 : 0;
  return state.msgItemAdded[msgIdx] ? msgIdx + 1 : msgIdx;
}

const declaredToolNameLog = logger("RESPONSES");

// Names this request declared, built once per stream from the state's own
// request-scoped sources (never a module-level/global table).
function getDeclaredToolNames(state) {
  if (state.declaredToolNameSet === undefined) {
    state.declaredToolNameSet = mergeDeclaredToolNames(
      state.declaredToolNames,
      state.toolSchemas instanceof Map ? state.toolSchemas.keys() : null,
      state.customToolNames,
      toolNameSideChannelNames(state.requestToolIdentityMap),
      toolNameSideChannelNames(state.toolNameMap)
    );
  }
  return state.declaredToolNameSet;
}

// Some Chat upstreams echo a prefix the client never declared (`functions.exec`
// for a declared `exec`); Responses clients reject the undeclared name. Map it
// back by exact dotted-suffix match against the declared names. A name the
// #7936 identity ledger already resolves is left alone.
function canonicalizeEmittedToolName(state, name) {
  if (!name || resolveRequestToolIdentity(state.requestToolIdentityMap, name)) return name;
  const result = canonicalizeDeclaredToolName(name, getDeclaredToolNames(state));
  if (result.unresolved) {
    if (!state.warnedToolNames) state.warnedToolNames = new Set();
    if (!state.warnedToolNames.has(name)) {
      state.warnedToolNames.add(name);
      declaredToolNameLog.warn("unresolved tool-call name forwarded unchanged", {
        emitted: name,
        declaredCount: getDeclaredToolNames(state)?.size ?? 0,
      });
    }
  }
  return result.name;
}

// A shimmed call buffers its arguments and emits them once, already repaired, when it
// closes; its raw deltas are withheld so the client never sees the malformed text.
function appendToolCallArgumentsDelta(state, emit, tcIdx, outputIndex, delta) {
  if (!delta) return;
  const selection = translatorToolCallLifecycle(state).get(tcIdx);
  if (selection?.toolSearch) return;
  const name = selection?.name || canonicalizeEmittedToolName(state, state.funcNames[tcIdx] || "");
  const toolSchema = selection
    ? findToolCallSchemaFor(selection, state.toolSchemas)
    : findToolCallSchema(name, state.toolSchemas);
  if (hasToolCallSchemaRepair(toolSchema)) return;
  emit("response.function_call_arguments.delta", {
    type: "response.function_call_arguments.delta",
    item_id: `fc_${state.funcCallIds[tcIdx]}`,
    output_index: outputIndex,
    delta,
  });
}

// A shimmed call buffered its arguments; repair them and release the single delta the
// client never received, so the delta stream and the completed item carry the same text.
function emitShimmedToolArguments(state, emit, idx, rawArgs, selection): string {
  if (selection.custom) return rawArgs;
  const toolSchema = findToolCallSchemaFor(selection, state.toolSchemas);
  // The Responses path applies the schema repair only: registered Claude Code shims
  // (`Read` clamps, `submit_pr_review` arrays) are keyed by leaf name and stay Claude-only.
  if (!hasToolCallSchemaRepair(toolSchema)) return rawArgs;
  const args = repairToolCallJson(rawArgs, toolSchema);
  if (!selection.toolSearch) {
    emit("response.function_call_arguments.delta", {
      type: "response.function_call_arguments.delta",
      item_id: `fc_${state.funcCallIds[idx]}`,
      output_index: announcedToolOutputIndex(state, idx),
      delta: args,
    });
  }
  return args;
}

function emitToolCallAdded(state, emit, idx, outputIndex, terminal = false) {
  if (state.funcItemAdded[idx] || !state.funcCallIds[idx]) return;
  // Publish the canonical spelling (#16645) without overwriting the raw
  // accumulated name. Later deltas, including empty ones, still append
  // against that raw spelling inside the lifecycle.
  const nameForSelection = canonicalizeEmittedToolName(state, state.funcNames[idx] || "");
  const selection = translatorToolCallLifecycle(state).select(idx, nameForSelection, terminal);
  if (!selection) return;
  const callId = state.funcCallIds[idx];
  emit("response.output_item.added", {
    type: "response.output_item.added",
    output_index: outputIndex,
    item: buildResponsesToolCallItem({
      callId,
      toolName: selection.name,
      custom: selection.custom,
      toolSearch: selection.toolSearch,
      namespace: selection.namespace,
    }),
  });
  state.funcItemAdded[idx] = true;
  const bufferedArgs = state.funcArgsBuf[idx] || "";
  if (bufferedArgs && !selection.custom && !selection.toolSearch) {
    appendToolCallArgumentsDelta(state, emit, idx, outputIndex, bufferedArgs);
  }
}

// Allocate a tool call's output_index ONCE per upstream index and reuse it for
// the whole lifecycle. The base is recomputed from live message state, so a
// message opened or relocated after the call's first delta used to shift the
// close-time index away from the added-time index (clients keying items by
// output_index see the identity change mid-flight). Also never land on an
// index a message, an earlier call (a replaced call keeps its own) or a
// reasoning item already holds.
function allocateToolOutputIndex(state, tcIdx) {
  if (!state.funcOutputIndex) state.funcOutputIndex = {};
  if (state.funcOutputIndex[tcIdx] === undefined) {
    let candidate = toolCallOutputIndexBase(state) + resolveLocalToolCallIndex(state, tcIdx);
    while (
      state.msgItemAdded[candidate] ||
      state.funcAllocatedOutputIndexes?.[candidate] ||
      state.reasoningAllocatedIndexes?.[candidate]
    )
      candidate += 1;
    state.funcOutputIndex[tcIdx] = candidate;
  }
  return state.funcOutputIndex[tcIdx];
}

// Reuse the index the call was announced at (allocateToolOutputIndex); the
// fallback covers states built before any emitToolCall ran.
function announcedToolOutputIndex(state, tcIdx) {
  return (
    state.funcOutputIndex?.[tcIdx] ??
    toolCallOutputIndexBase(state) + resolveLocalToolCallIndex(state, tcIdx)
  );
}

/**
 * Tail of the short fragment, not a slice of the grown buffer (a slice pins the old prefix).
 * A growing snapshot makes the tail shorter than the fragment: copy it so the event does
 * not keep the whole snapshot alive (prefixing one char forces a flat copy; slice(1) drops it).
 */
function newArgumentTail(fragment: string, grown: number): string {
  const tail = fragment.slice(fragment.length - grown);
  return grown < fragment.length ? ` ${tail}`.slice(1) : tail;
}

// Only DOUBLE_ESCAPED_TAB_MODEL needs the repair; its scan state lives per tool call index.
function repairDoubleEscapedTabs(state, tcIdx, rawArgs: string): string {
  if (!DOUBLE_ESCAPED_TAB_MODEL.test(state.model || "")) return rawArgs;
  if (!state.funcArgsTabState) state.funcArgsTabState = {};
  if (!state.funcArgsTabState[tcIdx]) {
    state.funcArgsTabState[tcIdx] = { inString: false, held: "" };
  }
  return fixDoubleEscapedTabs(rawArgs, state.funcArgsTabState[tcIdx]);
}

/** The same repair for complete arguments; arguments that already had it stay as they are. */
function repairCompleteTabs(state, rawArgs: string): string {
  if (!DOUBLE_ESCAPED_TAB_MODEL.test(state.model || "")) return rawArgs;
  const tabState: DoubleEscapedTabState = { inString: false, held: "" };
  return fixDoubleEscapedTabs(rawArgs, tabState) + tabState.held;
}

// #6459: some upstreams send the arguments as a parsed object; the escape scanners read text.
function toolArgsText(value: unknown): string {
  return typeof value === "string" ? value : JSON.stringify(value);
}

/**
 * Whether any textual tool call of this turn could become a function_call: the request
 * declared tools and its tool_choice is not "none".
 *
 * @param state - The Responses translator stream state.
 * @returns False when every textual call must stay text.
 */
function mayPromoteTextualToolCalls(state): boolean {
  if (!getDeclaredToolNames(state)) return false;
  const choice: ReadonlySet<string> | null | undefined = state.toolChoiceToolNames;
  return !choice || choice.size > 0;
}

/**
 * Whether a tool name from textual markup may become a function_call: it is one of the
 * request's tools (after the same identity mapping and canonicalization emitted names get),
 * and the request's tool_choice permits the tool it is published as ("none" permits nothing, a forced function only
 * that function, `allowed_tools` only the listed names). Without declared tools nothing is.
 *
 * @param state - The Responses translator stream state.
 * @param name - The tool name written in the markup.
 * @returns True when the name may become a function_call.
 */
function isDeclaredTextualToolName(state, name: string): boolean {
  const declared = getDeclaredToolNames(state);
  const canonical = canonicalizeDeclaredToolName(name, declared).name;
  const choice: ReadonlySet<string> | null | undefined = state.toolChoiceToolNames;
  // The request's own tools[] is the current turn's tool list (an allowed_tools choice from
  // a Responses client is already narrowed into it); the identity ledger also carries tools
  // that are not offered this turn, so it cannot admit a name on its own.
  const requestTools: ReadonlySet<string> | null | undefined = state.declaredToolNames;
  const tool = publishedTool(state, name);
  for (const list of [choice, requestTools]) {
    if (list && ![...list].some((entry) => namesPublishedTool(state, entry, name, tool)))
      return false;
  }
  if (resolveRequestToolIdentity(state.requestToolIdentityMap, name)) return true;
  if (!declared) return false;
  return declared.has(canonical);
}

type PublishedTool = ReturnType<ReturnType<typeof translatorToolCallLifecycle>["resolve"]>;

/** The tool the client receives for a name: the same steps as for an emitted call. */
function publishedTool(state, name: string): PublishedTool {
  const isLedgerName = resolveRequestToolIdentity(state.requestToolIdentityMap, name) !== null;
  const canonical = canonicalizeDeclaredToolName(name, getDeclaredToolNames(state)).name;
  return translatorToolCallLifecycle(state).resolve(isLedgerName ? name : canonical);
}

/**
 * Whether an entry of the request's tools or tool_choice stands for the tool that a call to
 * `name` is published as. A flat `exec` does not stand for the `exec` of a namespace, even when a
 * call spells that `ns.exec`. Only names the model writes get their prefix removed: the client's
 * own `ns.exec` does not stand for a flat `exec`, unless the call spells it the same way.
 */
function namesPublishedTool(state, entry: string, name: string, tool: PublishedTool): boolean {
  if (tool.wireName === entry) return true;
  const isFlat = Boolean(state.flatToolNames?.has(entry));
  if (isFlat && tool.wireName) return false;
  if (entry === name) return true;
  if (!entry.endsWith(tool.name)) return false;
  const named = translatorToolCallLifecycle(state).resolve(entry);
  if (named.name === tool.name && named.namespace === tool.namespace) return true;
  // The bare name of a namespaced tool, when the request has no flat tool of that name.
  return !isFlat && Boolean(tool.namespace) && tool.name === entry;
}

/** The raw input in the arguments of a custom tool call; null when they are not `{"input":"…"}`. */
function customToolInput(args: string): string | null {
  try {
    const input = JSON.parse(args)?.input;
    return typeof input === "string" ? input : null;
  } catch {
    return null;
  }
}

/** What the client receives for a call: the tool, under one key for every spelling, and its arguments. */
function publishedCall(state, name: string, rawArgs: string): { tool: string; args: string } {
  const tool = publishedTool(state, name);
  const schema = tool.custom ? undefined : findToolCallSchemaFor(tool, state.toolSchemas);
  const args = repairToolCallJson(repairCompleteTabs(state, rawArgs), schema);
  // The client of a custom tool gets only the input, not the fields next to it.
  const input = tool.custom ? customToolInput(args) : null;
  return {
    tool: JSON.stringify([tool.namespace ?? "", tool.name]),
    args: input === null ? args : JSON.stringify({ input }),
  };
}

/**
 * End-of-turn half of #23658: deliver the text that stays text (markup held for a
 * possibly-cut tag, and calls that are not promoted), then emit the promoted textual tool
 * calls through the same path as structured tool_calls deltas.
 *
 * @param state - The Responses translator stream state.
 * @param emit - The event emitter for this chunk.
 * @param idx - The Chat choice index of the turn.
 * @param completed - True when the upstream ended the turn normally (stop or tool_calls).
 * @returns True when at least one textual tool call was emitted.
 */
function flushTextualToolCalls(state, emit, idx, completed: boolean): boolean {
  const msgIdx = () => (state.reasoningId ? state.reasoningIndex + 1 : idx);
  const sendText = (text: string) => {
    if (!text) return;
    // Held text is not a part of a refusal that was sent before it.
    const openIdx = aliasedMessageIndex(state, msgIdx());
    if (state.msgRefusal?.[openIdx]) closeMessage(state, emit, openIdx);
    emitTextContent(state, emit, msgIdx(), text);
  };
  const isDeclared = (name: string) => isDeclaredTextualToolName(state, name);
  const rest = completed ? finishTextualToolCalls(state, isDeclared) : "";
  const plan = planTextualToolCalls(state, completed, isDeclared, (name, args) =>
    publishedCall(state, name, args)
  );
  sendText(rest);
  for (const { type, text } of plan.release) {
    if (type === "text") sendText(text);
    else emitHeldReasoning(state, emit, idx, text);
  }
  sendText(takeHeldTextualToolCallText(state));
  const calls = plan.promote;
  if (calls.length === 0) return false;
  if (state.reasoningId && !state.reasoningDone) closeReasoning(state, emit);
  closeMessage(state, emit, aliasedMessageIndex(state, msgIdx()));
  for (const tc of calls) emitToolCall(state, emit, tc);
  return true;
}

function appendEmittedToolArguments(
  state,
  emit,
  tcIdx,
  outputIndex,
  newCallId,
  selection,
  rawArgText: string
) {
  const refCallId = state.funcCallIds[tcIdx] || newCallId;
  const existingArgs = state.funcArgsBuf[tcIdx] || "";
  if (!state.funcArgsEscapeState) state.funcArgsEscapeState = {};
  if (!state.funcArgsEscapeState[tcIdx]) {
    state.funcArgsEscapeState[tcIdx] = createJsonStringEscapeState();
  }
  const rawArgs = repairDoubleEscapedTabs(state, tcIdx, rawArgText);
  const sanitized = escapeJsonStringValues(rawArgs, state.funcArgsEscapeState[tcIdx]);
  const nextArgs = appendToolCallArgumentDelta(existingArgs, sanitized, state);
  const emittedDelta = newArgumentTail(sanitized, nextArgs.length - existingArgs.length);
  state.funcArgsBuf[tcIdx] = nextArgs;

  if (
    refCallId &&
    emittedDelta &&
    !selection?.custom &&
    !selection?.toolSearch &&
    state.funcItemAdded[tcIdx]
  ) {
    appendToolCallArgumentsDelta(state, emit, tcIdx, outputIndex, emittedDelta);
  }
}

function resetReusedToolCallSlot(state, emit, lifecycle, tcIdx, newCallId) {
  if (!state.funcCallIds[tcIdx] || !newCallId || state.funcCallIds[tcIdx] === newCallId) return;
  // A new id at a reused upstream index is a second call, not an edit of the first:
  // keep the first in the final output and give the new call its own output_index.
  closeToolCall(state, emit, tcIdx);
  (state._replacedToolCalls ??= []).push({
    name: state.funcNames[tcIdx],
    args: state.funcArgsBuf[tcIdx],
  });
  delete state.funcOutputIndex?.[tcIdx];
  delete state.toolCallLocalIndex?.[tcIdx];
  delete state.funcCallIds[tcIdx];
  delete state.funcNames[tcIdx];
  delete state.funcArgsBuf[tcIdx];
  delete state.funcArgsDone[tcIdx];
  delete state.funcItemAdded[tcIdx];
  delete state.funcItemDone[tcIdx];
  delete state.funcArgsEscapeState?.[tcIdx];
  delete state.funcArgsTabState?.[tcIdx];
  lifecycle.reset(tcIdx);
}

function emitToolCall(state, emit, tc) {
  const tcIdx = tc.index ?? 0;
  const lifecycle = translatorToolCallLifecycle(state);
  const newCallId = tc.id;
  const funcName = tc.function?.name;

  // T37: If we already have a tool call at this index but the ID changed,
  // we must close the current one and start a new one to prevent merging.
  resetReusedToolCallSlot(state, emit, lifecycle, tcIdx, newCallId);

  const outputIndex = allocateToolOutputIndex(state, tcIdx);
  // Record every allocated tool-call output_index so a post-close text
  // relocation (nextFreeMessageIndex) can never collide with it.
  if (!state.funcAllocatedOutputIndexes) state.funcAllocatedOutputIndexes = {};
  state.funcAllocatedOutputIndexes[outputIndex] = true;

  // Empty or missing name deltas must not wipe a name already accumulated.
  // appendName keeps the previous spelling when the incoming delta is blank,
  // and a falsy name does not enter this branch at all.
  if (funcName)
    state.funcNames[tcIdx] = lifecycle.appendName(tcIdx, state.funcNames[tcIdx], funcName);
  if (!state.funcCallIds[tcIdx] && newCallId) state.funcCallIds[tcIdx] = newCallId;
  emitToolCallAdded(state, emit, tcIdx, outputIndex);
  const selection = lifecycle.get(tcIdx);

  if (!state.funcArgsBuf[tcIdx]) state.funcArgsBuf[tcIdx] = "";

  if (tc.function?.arguments) {
    appendEmittedToolArguments(
      state,
      emit,
      tcIdx,
      outputIndex,
      newCallId,
      selection,
      toolArgsText(tc.function.arguments)
    );
  }
}

// The final arguments of a closing tool call. A truncated stream can end inside an
// escape, so the backslashes fixDoubleEscapedTabs still holds are written back first.
function finalToolCallArgs(state, idx): string {
  const heldTab = state.funcArgsTabState?.[idx]?.held;
  if (heldTab) state.funcArgsBuf[idx] = (state.funcArgsBuf[idx] || "") + heldTab;
  return state.funcArgsBuf[idx] || "{}";
}

// Mirror the completed call into the shared state.toolCalls map (populated by the other
// response translators) so stream.ts's completion-log summary reports finish_reason
// "tool_calls" and message.tool_calls instead of "stop" with no tool calls.
function recordToolCallSummary(state, index, callId, isCustomTool, funcItem, args) {
  if (!(state.toolCalls instanceof Map)) return;
  state.toolCalls.set(index, {
    id: callId,
    index,
    type: isCustomTool ? "custom_tool_call" : "function",
    function: { name: funcItem.name, arguments: args },
  });
}

function closeToolSearchCall(state, emit, idx, normalizedIndex, callId, args): boolean {
  const parsed = tryParseToolSearchArgumentsObject(args);
  if (parsed.ok === false) {
    state.upstreamError = {
      status: 502,
      type: "server_error",
      code: "invalid_tool_search_arguments",
      message: "Invalid tool_search arguments",
    };
    state.funcItemDone[idx] = true;
    state.funcArgsDone[idx] = true;
    return false;
  }
  const funcItem = {
    id: `tsc_${callId}`,
    type: "tool_search_call",
    call_id: callId,
    execution: "client",
    arguments: parsed.arguments,
    status: "completed",
  };
  emit("response.output_item.done", {
    type: "response.output_item.done",
    output_index: normalizedIndex,
    item: funcItem,
  });
  recordCompletedItem(state, normalizedIndex, funcItem);
  return true;
}

function buildStandardToolCallItem(emit, callId, normalizedIndex, selection, args) {
  if (selection.custom) {
    // The model produced JSON {"input":"..."} against the normalized custom-tool schema.
    // Unwrap it back to the raw patch string the Codex runtime expects. (#1007)
    const rawInput = customToolInput(args) ?? args;

    emit("response.custom_tool_call_input.delta", {
      type: "response.custom_tool_call_input.delta",
      item_id: `fc_${callId}`,
      output_index: normalizedIndex,
      delta: rawInput,
    });
    emit("response.custom_tool_call_input.done", {
      type: "response.custom_tool_call_input.done",
      item_id: `fc_${callId}`,
      output_index: normalizedIndex,
      input: rawInput,
    });
    return {
      id: `fc_${callId}`,
      type: "custom_tool_call",
      input: rawInput,
      call_id: callId,
      name: selection.name,
      ...(selection.namespace ? { namespace: selection.namespace } : {}),
      status: "completed",
    };
  }

  emit("response.function_call_arguments.done", {
    type: "response.function_call_arguments.done",
    item_id: `fc_${callId}`,
    output_index: normalizedIndex,
    arguments: args,
  });
  const funcItem = {
    id: `fc_${callId}`,
    type: "function_call",
    arguments: args,
    call_id: callId,
    name: selection.name,
    ...(selection.namespace ? { namespace: selection.namespace } : {}),
    status: "completed",
  };
  Object.assign(funcItem, plaintextCollaborationFields(funcItem.namespace, funcItem.name));
  return funcItem;
}

function closeToolCall(state, emit, idx) {
  // Wait until close to generate a missing id: an upstream may send its real id late.
  if (!state.funcCallIds[idx] && state.funcNames[idx])
    state.funcCallIds[idx] = fallbackToolCallId(Number(idx));
  const callId = state.funcCallIds[idx];
  if (!callId || state.funcItemDone[idx]) return;

  const normalizedIndex = announcedToolOutputIndex(state, idx);
  const rawArgs = finalToolCallArgs(state, idx);
  emitToolCallAdded(state, emit, idx, normalizedIndex, true);
  const selection = translatorToolCallLifecycle(state).get(idx)!;
  const args = emitShimmedToolArguments(state, emit, idx, rawArgs, selection);

  if (selection.toolSearch) {
    if (closeToolSearchCall(state, emit, idx, normalizedIndex, callId, args)) {
      recordToolCallSummary(state, normalizedIndex, callId, false, { name: selection.name }, args);
      state.funcItemDone[idx] = true;
      state.funcArgsDone[idx] = true;
    }
    return;
  }

  const funcItem = buildStandardToolCallItem(emit, callId, normalizedIndex, selection, args);
  emit("response.output_item.done", {
    type: "response.output_item.done",
    output_index: normalizedIndex,
    item: funcItem,
  });
  recordCompletedItem(state, normalizedIndex, funcItem);
  recordToolCallSummary(
    state,
    normalizedIndex,
    callId,
    selection.custom,
    funcItem.name ? funcItem : { name: selection.name },
    args
  );

  state.funcItemDone[idx] = true;
  state.funcArgsDone[idx] = true;
}

function sendCompleted(state, emit) {
  if (!state.completedSent) {
    state.completedSent = true;

    // Build a dense, deterministic output array from items recorded as they were emitted
    // (each close*() call records its item via recordCompletedItem — including the
    // #1007 custom_tool_call shape for apply_patch). Sorted by output_index then by
    // emission sequence for stable ordering.
    const output = buildDenseOutput(state);

    // Surface upstream mid-stream errors (e.g. Gemini 503) in the
    // Responses-API `response.failed` event instead of silently emitting
    // `status: "completed"`. The error is set by the Gemini-to-OpenAI
    // translator or the OpenAI-Responses translator itself when the upstream
    // SSE stream emits a JSON error object after partial content.
    const upstreamErr = state.upstreamError;
    const publicUpstreamError = projectCompletedStreamError(upstreamErr);

    const response: Record<string, unknown> = {
      id: state.responseId,
      object: "response",
      created_at: state.created,
      status: upstreamErr ? "failed" : "completed",
      background: false,
      error: publicUpstreamError,
      output,
    };

    // #3697: same model echo as response.created/in_progress above.
    if (responseModel(state)) {
      response.model = responseModel(state);
    }

    if (state.responsesUsage) {
      // Preserve upstream accounting in state; expose the full context only to Responses clients.
      response.usage = normalizeResponsesContextUsage(state.responsesUsage);
    }

    const eventType = finalizeResponsesTerminalStatus(response, state.finishReason, !!upstreamErr);
    // Carry the synthesized terminal error into stream completion accounting.
    if (eventType === "response.failed" && !upstreamErr) {
      state.upstreamError = normalizeUpstreamFailure({ response });
    }
    emit(eventType, { type: eventType, response });
  }
}

function flushEvents(state) {
  if (state.completedSent) return [];

  const { events, emit } = createEventEmitter(state);

  // EOF is not a Chat Completions finish signal. Preserve partial items, but
  // surface the missing upstream terminal instead of manufacturing success.
  if (!state.finishReason && !state.upstreamError) {
    state.upstreamError = {
      status: 502,
      type: "server_error",
      code: "stream_early_eof",
      message: "Upstream stream ended without a terminal marker",
    };
  }

  // An early EOF never promotes a textual call: it reaches the client as text.
  flushTextualToolCalls(state, emit, 0, false);
  for (const i in state.msgItemAdded) closeMessage(state, emit, i);
  closeReasoning(state, emit);
  for (const i in state.funcNames) closeToolCall(state, emit, i);
  sendCompleted(state, emit);

  return events;
}

// #5786 — track emitted reasoning so later snapshots do not repeat it.
function markResponsesReasoningIdentity(state, itemId: string, outputIndex: unknown) {
  learnAnonymousRunOwnerIdentity(state, itemId, outputIndex);
  // GitHub Copilot rotates the encrypted reasoning item id between events, so the
  // id alone cannot pair a delta with its output_item.done. Record output_index too.
  if (typeof outputIndex === "number") {
    if (!(state.reasoningOutputIndexesWithDelta instanceof Set)) {
      state.reasoningOutputIndexesWithDelta = new Set();
    }
    state.reasoningOutputIndexesWithDelta.add(outputIndex);
  }
  if (!itemId) return;
  if (!(state.reasoningItemsWithDelta instanceof Set)) {
    state.reasoningItemsWithDelta = new Set();
  }
  state.reasoningItemsWithDelta.add(itemId);
}

function recordResponsesReasoningDelta(state, data, text: string) {
  const itemId = data.item_id != null ? String(data.item_id) : "";
  if (itemId || typeof data.output_index === "number") {
    closeAnonymousReasoningRun(state, { itemId, outputIndex: data.output_index });
    markResponsesReasoningIdentity(state, itemId, data.output_index);
  } else if (chargeRetained(state, text.length, { optional: true })) {
    state.anonymousReasoningDelta = (state.anonymousReasoningDelta ?? "") + text;
  } else {
    // The delta still reaches the client; only its tracking copy is dropped.
    state.anonymousReasoningUntracked = true;
  }
}

interface ReasoningIdentity {
  itemId: string;
  outputIndex: unknown;
}

interface AnonymousReasoningRuns {
  texts: string[];
  // The named delta that closed each run, if any: only that item can start with the run.
  owners: (ReasoningIdentity | null)[];
  next: number;
  offset: number;
}

function closeAnonymousReasoningRun(state, owner: ReasoningIdentity | null = null) {
  const text: string | undefined = state.anonymousReasoningDelta;
  if (!text) return;
  const runs: AnonymousReasoningRuns = (state.anonymousReasoningRuns ??= {
    texts: [],
    owners: [],
    next: 0,
    offset: 0,
  });
  runs.texts.push(text);
  runs.owners.push(owner);
  state.anonymousReasoningDelta = undefined;
}

// The delta that closed a run may carry only an ID or only an index. When a later event pairs
// that half with the other one, record it on the owner so a snapshot that rotates the ID, or
// omits it, still finds the run its item started.
function learnAnonymousRunOwnerIdentity(state, itemId: string, outputIndex: unknown) {
  const runs: AnonymousReasoningRuns | undefined = state.anonymousReasoningRuns;
  if (!runs || !itemId || typeof outputIndex !== "number") return;
  for (const owner of runs.owners) {
    if (owner?.itemId === itemId && typeof owner.outputIndex !== "number") {
      owner.outputIndex = outputIndex;
    } else if (owner && !owner.itemId && owner.outputIndex === outputIndex) {
      owner.itemId = itemId;
    }
  }
}

// True when the pending run ended at a named delta of this item, so it may be the item's prefix.
function anonymousRunStartedItem(state, itemId: string, outputIndex: unknown): boolean {
  const runs: AnonymousReasoningRuns | undefined = state.anonymousReasoningRuns;
  const owner = runs?.owners[runs.next];
  if (!owner) return false;
  if (itemId && owner.itemId === itemId) return true;
  return typeof outputIndex === "number" && owner.outputIndex === outputIndex;
}

function consumeAnonymousReasoningRun(state, text: string): boolean {
  const runs: AnonymousReasoningRuns | undefined = state.anonymousReasoningRuns;
  if (!runs) return false;
  const run = runs.texts[runs.next];
  if (run.startsWith(text, runs.offset)) {
    // A single run can contain several items when upstream omits their boundaries.
    runs.offset += text.length;
    if (runs.offset < run.length) return true;
  } else if (!text.startsWith(run.slice(runs.offset))) {
    return false;
  }
  runs.texts[runs.next] = "";
  runs.next++;
  runs.offset = 0;
  if (runs.next === runs.texts.length) state.anonymousReasoningRuns = undefined;
  return true;
}

// #9500 — streaming separator helper. When summary_index increments mid-stream
// for a given item_id, a new reasoning segment begins; prefix "\n\n" so segments
// don't arrive back-to-back. Only prefixes when a delta was already emitted for
// the item AND the index advanced — never on the first segment. Lives here (not
// in pureHelpers.ts) because it reads and mutates stream state, which the pure
// leaf must not hold.
function buildResponsesReasoningSummaryDelta(state, data, reasoningDelta) {
  const itemId = data.item_id != null ? String(data.item_id) : "";
  const summaryIndex = typeof data.summary_index === "number" ? data.summary_index : null;
  if (!(state.reasoningSummaryIndex instanceof Map)) {
    state.reasoningSummaryIndex = new Map();
  }
  const lastIndex = itemId ? state.reasoningSummaryIndex.get(itemId) : undefined;
  let deltaText = reasoningDelta;
  if (summaryIndex !== null && lastIndex !== undefined && summaryIndex > lastIndex) {
    deltaText = `\n\n${reasoningDelta}`;
  }
  if (itemId && (lastIndex === undefined || summaryIndex > lastIndex)) {
    state.reasoningSummaryIndex.set(itemId, summaryIndex);
  }
  return deltaText;
}

// #5786 — build a Chat-format reasoning delta chunk in the shape the client renders in
// its thinking panel (`reasoning_content`, or `reasoning_text` for Copilot-compatible
// clients). Mirrors the `response.reasoning_summary_text.delta` branch.
function buildResponsesReasoningDeltaChunk(state, text) {
  if (isInternalReasoningPlaceholder(text)) return null;
  const delta = state.copilotCompatibleReasoning
    ? { reasoning_text: text }
    : { reasoning_content: text };
  return {
    id: state.chatId,
    object: "chat.completion.chunk",
    created: state.created,
    model: state.model || "gpt-4",
    choices: [
      {
        index: 0,
        delta,
        finish_reason: null,
      },
    ],
  };
}

// A Responses custom tool call (Codex apply_patch) holds raw text in `input`. Chat has no such call, so
// it goes out as a function call with the arguments {"input": <raw text>}, the shape the request side
// already uses to replay it. Any other item stays as it is.
function asFunctionCallItem(item) {
  if (item?.type !== "custom_tool_call") return item;
  const input = typeof item.input === "string" ? item.input : "";
  return { ...item, type: "function_call", arguments: JSON.stringify({ input }) };
}

function consumeAnonymousReasoningSnapshot(state, text: string): boolean {
  const snapshots: Map<string, number> | undefined = state.anonymousReasoningSnapshots;
  const count = snapshots?.get(text) ?? 0;
  if (count === 0) return false;
  if (count === 1) snapshots.delete(text);
  else snapshots.set(text, count - 1);
  return true;
}

function recordAnonymousReasoningSnapshot(state, text: string) {
  // Each unidentified item-done event is its own item. Match one occurrence at
  // completion so identical text can still belong to two different items.
  const snapshots: Map<string, number> = (state.anonymousReasoningSnapshots ??= new Map());
  const count = snapshots.get(text) ?? 0;
  if (count > 0 || chargeRetained(state, text.length, { optional: true })) {
    snapshots.set(text, count + 1);
  } else {
    state.anonymousReasoningUntracked = true;
  }
}

function synthesizeResponsesReasoningSnapshot(
  state,
  item: unknown,
  outputIndex: unknown,
  { replayableReasoning, fromCompleted }: { replayableReasoning?: string; fromCompleted?: boolean }
) {
  if (!item || typeof item !== "object" || !("type" in item) || item.type !== "reasoning") {
    return null;
  }

  const itemId = "id" in item && item.id != null ? String(item.id) : "";
  const emittedIds = state.reasoningItemsWithDelta;
  const emittedIndexes = state.reasoningOutputIndexesWithDelta;
  if (
    (itemId && emittedIds?.has(itemId)) ||
    (typeof outputIndex === "number" && emittedIndexes?.has(outputIndex))
  ) {
    return reconcileStreamedReasoningItem(state, item, itemId, outputIndex, replayableReasoning);
  }

  const text = replayableReasoning || getVisibleResponsesReasoningSummaryText(item);
  return recoverUnseenReasoningSnapshot(state, itemId, outputIndex, text, fromCompleted);
}

// The item already streamed under a known identity.
function reconcileStreamedReasoningItem(
  state,
  item: unknown,
  itemId: string,
  outputIndex: unknown,
  replayableReasoning?: string
) {
  // Learn the other identity now in case a later snapshot rotates or omits one.
  markResponsesReasoningIdentity(state, itemId, outputIndex);
  // An anonymous run that ended at this item's first named delta may be its prefix; claim
  // it so another item does not. A run that started after that belongs to a later item.
  const text = replayableReasoning || getVisibleResponsesReasoningSummaryText(item);
  if (text && anonymousRunStartedItem(state, itemId, outputIndex)) {
    consumeAnonymousReasoningRun(state, text);
  }
  return null;
}

// Untracked anonymous text cannot be matched, so an anonymous snapshot, or any terminal
// snapshot, may repeat text the client already has.
function mayRepeatUntrackedReasoning(state, identified: boolean, fromCompleted?: boolean) {
  return state.anonymousReasoningUntracked === true && (fromCompleted || !identified);
}

function recoverUnseenReasoningSnapshot(
  state,
  itemId: string,
  outputIndex: unknown,
  text: string,
  fromCompleted?: boolean
) {
  if (!text || isInternalReasoningPlaceholder(text)) return null;
  if (fromCompleted && consumeAnonymousReasoningSnapshot(state, text)) {
    markResponsesReasoningIdentity(state, itemId, outputIndex);
    return null;
  }

  // Without an ID or index, only claim an item whose text matches the streamed
  // prefix. Consume it once without suppressing other items in the same turn.
  const alreadyStreamed = consumeAnonymousReasoningRun(state, text);
  const identified = Boolean(itemId) || typeof outputIndex === "number";
  if (identified) markResponsesReasoningIdentity(state, itemId, outputIndex);
  if (mayRepeatUntrackedReasoning(state, identified, fromCompleted)) return null;
  if (!identified) recordAnonymousReasoningSnapshot(state, text);
  return alreadyStreamed ? null : buildResponsesReasoningDeltaChunk(state, text);
}

/**
 * Translate OpenAI Responses API chunk to OpenAI Chat Completions format
 * This is for when Codex returns data and we need to send it to an OpenAI-compatible client
 */
export function openaiResponsesToOpenAIResponse(chunk, state) {
  const result = openaiResponsesToOpenAIResponseStream(chunk, state);
  // Text held behind an earlier open item comes out first when the stream ends or fails.
  const released = takeReleasedText(state);
  const merged = released.length
    ? [...released, ...(Array.isArray(result) ? result : result ? [result] : [])]
    : result;
  return withAssistantRoleOnFirstDelta(state, merged);
}

function openaiResponsesToOpenAIResponseStream(chunk, state) {
  if (state.responsesTextSnapshots?.closed) return null;
  if (!chunk) {
    closeResponsesTextSnapshots(state);
    // EOF is not a terminal event. Without response.completed, a failure or a [DONE] marker, a
    // cut stream must not end as a clean `stop`: surface it, as the Chat to Responses direction
    // does. stream.ts sets doneMarkerSeen when it drops the [DONE] line.
    if (state.started && !state.finishReasonSent && !state.doneMarkerSeen && !state.upstreamError) {
      state.upstreamError = {
        status: 502,
        type: "server_error",
        code: "stream_early_eof",
        message: "Upstream stream ended without a terminal marker",
      };
    }
    // Iterate every still-open call with a buffered argument payload — argument
    // deltas are buffered for every tool, so an incomplete stream must flush every
    // buffered call, not only the historical uppercase Agent path.
    const pendingChunks = drainOpenToolCallArgs(state);
    if (pendingChunks.length > 0) {
      state.finishReasonSent = true;
      state.finishReason = "tool_calls";
      pendingChunks.push({
        id: state.chatId,
        object: "chat.completion.chunk",
        created: state.created,
        model: state.model || "gpt-4",
        choices: [{ index: 0, delta: {}, finish_reason: "tool_calls" }],
      });
      return pendingChunks;
    }
    // Flush: send final chunk with finish_reason
    if (!state.finishReasonSent && state.started) {
      state.finishReasonSent = true;
      const finishReason = computeFinishReason(state);
      return {
        id: state.chatId || `chatcmpl-${Date.now()}`,
        object: "chat.completion.chunk",
        created: state.created || Math.floor(Date.now() / 1000),
        model: state.model || "gpt-4",
        choices: [
          {
            index: 0,
            delta: {},
            finish_reason: finishReason,
          },
        ],
      };
    }
    return null;
  }

  // Handle different event types from Responses API
  const rawEventType = chunk.type || chunk.event;
  const data = chunk.data || chunk;
  // A response.done that trails an already-handled terminal must not re-fire it.
  if (rawEventType === "response.done" && state.finishReasonSent) return null;
  const eventType = resolveResponsesDoneEventType(rawEventType, data);

  if (!state.model || state.modelIsFallback) {
    const upstreamModel =
      (data?.response && typeof data.response === "object" && data.response.model) ||
      data?.model ||
      data?.modelVersion ||
      data?.model_version ||
      null;

    if (typeof upstreamModel === "string" && upstreamModel.trim().length > 0) {
      state.model = upstreamModel.trim();
      state.modelIsFallback = false;
    } else if (!state.model) {
      // No event has named a model yet: label the chunks with the request model, until one does.
      state.model = state.requestModel || "unknown";
      state.modelIsFallback = true;
    }
  }

  // Initialize state
  if (!state.started) {
    state.started = true;
    state.chatId = `chatcmpl-${Date.now()}`;
    state.created = Math.floor(Date.now() / 1000);
    state.toolCallIndex = 0;
    // Kept for computeFinishReason (synthesizeCompletedToolCalls.ts) compatibility —
    // that snapshot path mutates it directly and expects it to exist. In a turn with
    // multiple parallel calls this only ever reflects the LAST one opened/closed, so
    // it must never be used to identify a specific call — only as the "is at least
    // one tool call in flight this turn" signal computeFinishReason needs, which
    // toolCallIndex > 0 already covers on its own once any call has been added.
    state.currentToolCallId = null;
    // Per-call state keyed by call_id (replaces the old singular
    // currentToolCallId/ArgsBuffer/Name/NeedsNormalization/Deferred fields, which
    // assumed only one function_call could ever be in flight at a time).
    state.toolCallByCallId = new Map();
    // response.function_call_arguments.delta carries `item_id`/`output_index`, not
    // `call_id` — resolve either one back to the call_id key used by
    // toolCallByCallId (two independent reverse maps, since some upstreams omit
    // item_id on delta events but still send output_index).
    state.toolCallItemToCallId = new Map();
    state.toolCallOutputIndexToCallId = new Map();
  }

  // Text content delta
  if (eventType === "response.output_text.delta" || eventType === "response.refusal.delta") {
    const delta = data.delta;
    if (typeof delta !== "string" || !delta) return null;
    return textChunkResult(
      recordResponsesTextDelta(
        state,
        data,
        delta,
        eventType === "response.refusal.delta" ? "refusal" : "content"
      )
    );
  }

  if (eventType === "response.output_text.done" || eventType === "response.refusal.done") {
    const refusal = eventType === "response.refusal.done";
    return textChunkResult(
      reconcileResponsesTextDone(
        state,
        data,
        refusal ? data.refusal : data.text,
        refusal ? "refusal" : "content"
      )
    );
  }
  if (eventType === "response.output_item.added" && data.item?.type === "message") {
    bindResponsesTextItem(state, data.item, data.output_index);
    return null;
  }
  if (eventType === "response.output_item.done" && data.item?.type === "message") {
    return textChunkResult(synthesizeTextItemSnapshot(state, data.item, data.output_index));
  }

  // Function call started
  if (
    eventType === "response.output_item.added" &&
    (data.item?.type === "function_call" || data.item?.type === "custom_tool_call")
  ) {
    const item = data.item;
    const callId = item.call_id || fallbackToolCallId();
    // Kept for computeFinishReason (synthesizeCompletedToolCalls.ts) compatibility.
    state.currentToolCallId = callId;

    const toolName = normalizeToolName(item.name);
    // Assign this call's index NOW, at .added, not at .done — two calls opened before
    // either closes (a genuine parallel dispatch) must never share an index. Deferred
    // (still-nameless) calls are the one exception: they don't claim an index until
    // .done resolves a real name, so a call that never gets one never burns a slot
    // another call could have used.
    let index: number | null = null;
    if (toolName) {
      index = state.toolCallIndex ?? 0;
      state.toolCallIndex = index + 1;
    }

    if (!(state.toolCallByCallId instanceof Map)) state.toolCallByCallId = new Map();
    state.toolCallByCallId.set(callId, {
      index,
      name: toolName,
      argsBuffer: "",
      deferred: !toolName,
      needsNormalization: toolName === "Agent",
    });
    if (!(state.toolCallItemToCallId instanceof Map)) state.toolCallItemToCallId = new Map();
    if (item.id) state.toolCallItemToCallId.set(item.id, callId);
    // `output_index` is a top-level field on every Responses API streamed event
    // (response.output_item.added/.done AND function_call_arguments.delta alike) —
    // an identifier independent of item_id, for upstreams that omit item_id on delta
    // events.
    if (!(state.toolCallOutputIndexToCallId instanceof Map)) {
      state.toolCallOutputIndexToCallId = new Map();
    }
    if (data.output_index != null) state.toolCallOutputIndexToCallId.set(data.output_index, callId);

    // Track this call_id so response.completed doesn't synthesize a duplicate
    if (!state.toolCallIdsSeen) state.toolCallIdsSeen = new Set();
    state.toolCallIdsSeen.add(callId);

    if (!toolName) {
      // Some Responses providers briefly emit placeholder/empty tool names.
      // Defer emission until output_item.done in case the final name is populated there.
      return null;
    }

    return {
      id: state.chatId,
      object: "chat.completion.chunk",
      created: state.created,
      model: state.model || "gpt-4",
      choices: [
        {
          index: 0,
          delta: {
            tool_calls: [
              {
                index,
                id: callId,
                type: "function",
                function: {
                  name: toolName,
                  arguments: "",
                },
              },
            ],
          },
          finish_reason: null,
        },
      ],
    };
  }

  // Function call arguments delta
  // NOTE: Do NOT include `id` or `type` here - only first chunk (response.output_item.added)
  // should have them. Including `id` on every chunk causes openai-to-claude.ts to emit
  // a new content_block_start for each delta, breaking Claude Code ACP sessions.
  if (eventType === "response.function_call_arguments.delta") {
    const argsDelta = data.delta || "";
    if (!argsDelta) return null;

    // Resolve which in-flight call this delta belongs to. Try item_id first (the
    // field the Responses API documents for this event), then output_index (also a
    // top-level field on this event, and independent of item_id — covers upstreams
    // that omit item_id on delta events but still send output_index). Only once both
    // identifying fields are absent/unresolved do we fall back to guessing (the
    // single open call, or the most recently opened one as a last resort).
    const map = state.toolCallByCallId instanceof Map ? state.toolCallByCallId : null;
    let callId = data.item_id ? state.toolCallItemToCallId?.get(data.item_id) : undefined;
    if (!callId && data.output_index != null) {
      callId = state.toolCallOutputIndexToCallId?.get(data.output_index);
    }
    if (!callId && map) {
      callId = map.size === 1 ? [...map.keys()][0] : state.currentToolCallId;
    }
    const entry = callId ? map?.get(callId) : undefined;
    if (!entry) return null;

    // #9168: buffer arguments until output_item.done for schema-aware null normalization
    // Previously emitted raw null values for optional enum fields (e.g. isolation: null).
    if (chargeRetained(state, argsDelta.length)) {
      entry.argsBuffer = (entry.argsBuffer || "") + argsDelta;
    }
    return null;
  }

  if (eventType === "response.output_item.done" && data.item?.type === "reasoning") {
    closeAnonymousReasoningRun(state);
    const replayableReasoning = extractReplayableResponsesReasoningText(data.item);
    if (replayableReasoning) {
      const accumulated =
        typeof state.accumulatedReasoning === "string" ? state.accumulatedReasoning : "";
      state.accumulatedReasoning = accumulated
        ? `${accumulated}\n\n${replayableReasoning}`
        : replayableReasoning;
    }
    return synthesizeResponsesReasoningSnapshot(state, data.item, data.output_index, {
      replayableReasoning,
    });
  }

  // Function call done — emit args chunk from item.arguments when no deltas were received,
  // then advance the tool-call index. This handles Codex Responses API payloads that
  // carry the complete arguments only in output_item.done (no preceding delta events).
  if (
    eventType === "response.output_item.done" &&
    (data.item?.type === "function_call" || data.item?.type === "custom_tool_call")
  ) {
    const item = asFunctionCallItem(data.item);
    const map = state.toolCallByCallId instanceof Map ? state.toolCallByCallId : null;
    let callId = item.call_id;
    if (!callId && item.id) callId = state.toolCallItemToCallId?.get(item.id);
    // A repeated done for a call that already closed is a replay, not a second call.
    if (callId && !map?.has(callId) && state.toolCallIdsSeen?.has(callId)) return null;
    if (!callId) callId = state.currentToolCallId || fallbackToolCallId();
    const trackedEntry = callId ? map?.get(callId) : undefined;
    // Some upstreams (e.g. Codex) send the complete payload only in output_item.done,
    // with no preceding output_item.added at all — there is no tracked entry to read an
    // index from. Nothing was emitted for such a call yet, so treat it as deferred: the
    // single chunk below must carry the id/type/name header together with the arguments.
    const entry = trackedEntry || { index: null, argsBuffer: "", deferred: true };

    const buffered = entry.argsBuffer || "";
    const toolName = normalizeToolName(item.name);

    // Claim (and advance) this call's index now if it wasn't assigned at .added — either
    // a deferred call whose name has just now resolved, or a Codex-style done-only
    // payload that never had an .added at all. A deferred call whose name is STILL empty
    // never claims an index (nothing was ever emitted for it either way).
    if (entry.index == null && toolName) {
      entry.index = state.toolCallIndex ?? 0;
      state.toolCallIndex = entry.index + 1;
    }
    const currentIndex = entry.index;
    const toolSchema = state.toolSchemas?.get(toolName);
    const shouldNormalizeArguments = toolName === "Agent";

    if (toolName && state.toolCalls instanceof Map) {
      const completedArguments =
        typeof item.arguments === "string" && item.arguments.length > 0 ? item.arguments : buffered;
      const normalizedArguments = stripEmptyOptionalToolArgs(
        completedArguments,
        toolName,
        toolSchema
      );
      // Keyed by index, not insertion order — readers that need call order for
      // parallel calls closed out of order should sort by this key rather than
      // relying on Map iteration order.
      // Responses→Claude uses this same shared map for Claude block lifecycle
      // state. Preserve those fields when adding the completed-call summary;
      // replacing the entry makes the arguments chunk look like a new unnamed
      // tool and emits a duplicate empty content_block_start.
      state.toolCalls.set(currentIndex, {
        ...state.toolCalls.get(currentIndex),
        id: callId,
        index: currentIndex,
        type: "function",
        function: {
          name: toolName,
          arguments:
            typeof normalizedArguments === "string"
              ? normalizedArguments
              : JSON.stringify(normalizedArguments ?? {}),
        },
      });
    }

    // Track this call_id so response.completed doesn't synthesize a duplicate
    if (!state.toolCallIdsSeen) state.toolCallIdsSeen = new Set();
    if (callId) state.toolCallIdsSeen.add(callId);

    // This call is fully closed — remove it from the in-flight map (bounds the map
    // to genuinely in-flight calls, and keeps the single-open-call fallback in the
    // function_call_arguments.delta handler correct for whichever call opens next).
    if (map && callId) map.delete(callId);
    if (state.currentToolCallId === callId) state.currentToolCallId = null;

    if (entry.deferred) {
      if (!toolName) {
        return null;
      }

      const terminalArguments =
        typeof item.arguments === "string"
          ? item.arguments.length > 0
            ? item.arguments
            : buffered
          : (item.arguments ?? buffered);
      const argsToEmit = stripEmptyOptionalToolArgs(terminalArguments, toolName, toolSchema);

      const argsStr =
        argsToEmit != null
          ? typeof argsToEmit === "string"
            ? argsToEmit
            : JSON.stringify(argsToEmit)
          : buffered;

      return {
        id: state.chatId,
        object: "chat.completion.chunk",
        created: state.created,
        model: state.model || "gpt-4",
        choices: [
          {
            index: 0,
            delta: {
              tool_calls: [
                {
                  index: currentIndex,
                  id: callId,
                  type: "function",
                  function: {
                    name: toolName,
                    arguments: argsStr || "",
                  },
                },
              ],
            },
            finish_reason: null,
          },
        ],
      };
    }

    const needsNormalization = shouldNormalizeArguments;

    // Nullable omission sentinels must be normalized before any argument bytes reach the client.
    // Other tool calls retain immediate argument streaming.
    if ((needsNormalization || !buffered) && (item.arguments != null || buffered)) {
      const terminalArguments =
        typeof item.arguments === "string"
          ? item.arguments.length > 0
            ? item.arguments
            : buffered
          : (item.arguments ?? buffered);
      const argsToEmit = stripEmptyOptionalToolArgs(terminalArguments, toolName, toolSchema);

      const argsStr = typeof argsToEmit === "string" ? argsToEmit : JSON.stringify(argsToEmit);
      if (argsStr) {
        return {
          id: state.chatId,
          object: "chat.completion.chunk",
          created: state.created,
          model: state.model || "gpt-4",
          choices: [
            {
              index: 0,
              delta: {
                tool_calls: [
                  {
                    index: currentIndex,
                    function: { arguments: argsStr },
                  },
                ],
              },
              finish_reason: null,
            },
          ],
        };
      }
    } else if (buffered) {
      // #9168: deltas were buffered — normalize against the original client schema
      // and emit the cleaned arguments once, stripping optional null values that
      // would otherwise reach the client raw.
      const argsToEmit = stripEmptyOptionalToolArgs(buffered, toolName, toolSchema);

      const argsStr = typeof argsToEmit === "string" ? argsToEmit : JSON.stringify(argsToEmit);
      if (argsStr) {
        return {
          id: state.chatId,
          object: "chat.completion.chunk",
          created: state.created,
          model: state.model || "gpt-4",
          choices: [
            {
              index: 0,
              delta: {
                tool_calls: [
                  {
                    index: currentIndex,
                    function: { arguments: argsStr },
                  },
                ],
              },
              finish_reason: null,
            },
          ],
        };
      }
    }

    return null;
  }

  // Response completed (or ended incomplete: max_output_tokens / content_filter, #15489)
  if (eventType === "response.completed" || eventType === "response.incomplete") {
    if (eventType === "response.incomplete") {
      state.incompleteReason = data.response?.incomplete_details?.reason;
    }
    // Extract usage from response.completed event
    const responseUsage = data.response?.usage;
    if (responseUsage && typeof responseUsage === "object") {
      const inputTokens = responseUsage.input_tokens || responseUsage.prompt_tokens || 0;
      const outputTokens = responseUsage.output_tokens || responseUsage.completion_tokens || 0;
      const cacheReadTokens = readCacheReadCounter(
        responseUsage,
        responseUsage.cache_read_input_tokens,
        responseUsage.input_tokens_details?.cached_tokens,
        responseUsage.prompt_tokens_details?.cached_tokens
      );
      const cacheCreationTokens = isTopLevelCacheWriteOnly(responseUsage)
        ? null
        : readCacheWriteUsage(responseUsage).total;
      const reasoningTokens =
        responseUsage.output_tokens_details?.reasoning_tokens ||
        responseUsage.completion_tokens_details?.reasoning_tokens ||
        responseUsage.reasoning_tokens ||
        0;

      const anthropicKeys = "cache_read_input_tokens" in responseUsage;
      const sourceWriteInPrompt = resolveCacheCreationInPrompt(responseUsage);
      const promptTokens =
        inputTokens +
        (anthropicKeys
          ? (cacheReadTokens ?? 0) + (sourceWriteInPrompt === true ? 0 : (cacheCreationTokens ?? 0))
          : 0);

      state.usage = {
        ...mergeCacheCreationFields(state.usage, responseUsage),
        ...(cacheCreationTokens !== null
          ? { cache_creation_input_tokens: cacheCreationTokens }
          : {}),
        ...(responseUsage.provider_credits !== undefined && {
          provider_credits: responseUsage.provider_credits,
        }),
        ...(responseUsage.cost_in_usd_ticks !== undefined && {
          cost_in_usd_ticks: responseUsage.cost_in_usd_ticks,
        }),
        prompt_tokens: promptTokens,
        completion_tokens: outputTokens,
        total_tokens:
          positiveReportedTotal(responseUsage.total_tokens) ?? promptTokens + outputTokens,
      };

      // Add prompt_tokens_details if cache tokens exist
      if (cacheReadTokens !== null || cacheCreationTokens !== null) {
        state.usage.prompt_tokens_details = { ...cacheCreationFields(state.usage) };
        if (cacheReadTokens !== null) {
          state.usage.prompt_tokens_details.cached_tokens = cacheReadTokens;
        }
        if (cacheCreationTokens !== null) {
          state.usage.prompt_tokens_details.cache_creation_tokens = cacheCreationTokens;
          state.usage.prompt_tokens_details.cache_creation_in_prompt =
            anthropicKeys || sourceWriteInPrompt !== false;
        }
      }

      // Add completion_tokens_details if reasoning tokens exist
      if (reasoningTokens > 0) {
        state.usage.completion_tokens_details = {
          reasoning_tokens: reasoningTokens,
        };
      }
    }

    // Bind text identities across the whole snapshot, then emit unseen content in
    // output order. Tools do not finalize individually: one terminal follows all items.
    const output: unknown[] = (
      Array.isArray(data.response?.output) ? data.response.output : []
    ).map(asFunctionCallItem);
    const textByIndex = recoverTextSnapshotsByOutputIndex(state, output);
    closeResponsesTextSnapshots(state);
    if (state.finishReasonSent) return null;
    // A call without output_item.done is still open: send its arguments before the terminal,
    // and report a cut (not tool_calls) when the turn ended on a limit. Drain open calls first so
    // downstream translators retain required arguments before reserving space for optional
    // reasoning from the same snapshot.
    const cutByLimit =
      state.incompleteReason === "max_output_tokens" || state.incompleteReason === "content_filter";
    state.toolCallCut =
      cutByLimit && state.toolCallByCallId instanceof Map && state.toolCallByCallId.size > 0;
    const openCallArgs = drainOpenToolCallArgs(state, output);
    closeAnonymousReasoningRun(state);
    const recovered = output.flatMap((item, index) => {
      const reasoning =
        eventType === "response.completed" && isTerminalReasoningRecoveryEnabled()
          ? synthesizeResponsesReasoningSnapshot(state, item, index, { fromCompleted: true })
          : null;
      return [
        ...(reasoning ? [reasoning] : []),
        ...(textByIndex.get(index) ?? []),
        ...synthesizeCompletedToolItem(state, item),
      ];
    });
    const finalChunk = buildFinalChunk(state);
    const before = [...openCallArgs, ...recovered];
    return before.length ? [...before, finalChunk] : finalChunk;
  }

  if (eventType === "response.failed" || eventType === "error") {
    closeResponsesTextSnapshots(state);
    state.upstreamError = normalizeUpstreamFailure(data);
    state.finishReasonSent = true;
    return null;
  }

  // Reasoning events — emit as reasoning_content in Chat format
  if (
    eventType === "response.reasoning_content_text.delta" ||
    eventType === "response.reasoning_text.delta"
  ) {
    const reasoningDelta = data.delta || "";
    if (!reasoningDelta || isInternalReasoningPlaceholder(reasoningDelta)) return null;
    recordResponsesReasoningDelta(state, data, reasoningDelta);
    return {
      id: state.chatId,
      object: "chat.completion.chunk",
      created: state.created,
      model: state.model || "gpt-4",
      choices: [
        {
          index: 0,
          delta: { reasoning_content: reasoningDelta },
          finish_reason: null,
        },
      ],
    };
  }

  // Handle true reasoning summary ("Thought for 15s"). Emit as `delta.reasoning_content`
  // — matches the `reasoning_content_text.delta` branch above and is what Chat clients
  // (OpenCode, Claude Code, Cursor, etc.) render in their thinking panel. A nested
  // `delta.reasoning.summary` object is swallowed by most stream mergers.
  if (eventType === "response.reasoning_summary_text.delta") {
    const reasoningDelta = data.delta || "";
    if (!reasoningDelta || isInternalReasoningPlaceholder(reasoningDelta)) return null;
    const deltaText = buildResponsesReasoningSummaryDelta(state, data, reasoningDelta);
    recordResponsesReasoningDelta(state, data, deltaText);
    return buildResponsesReasoningDeltaChunk(state, deltaText);
  }

  // Ignore other events
  return null;
}

// Register both directions
register(FORMATS.OPENAI, FORMATS.OPENAI_RESPONSES, null, openaiToOpenAIResponsesResponse);
register(FORMATS.OPENAI_RESPONSES, FORMATS.OPENAI, null, openaiResponsesToOpenAIResponse);
