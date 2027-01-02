import { register } from "../registry.ts";
import { textualToolGateForState } from "../helpers/textualToolGate.ts";
import { FORMATS } from "../formats.ts";
import {
  buildGeminiThoughtSignatureKey,
  storeGeminiThoughtSignature,
} from "../../services/geminiThoughtSignatureStore.ts";
import { caseInsensitiveToolNameLookup } from "../helpers/toolCallHelper.ts";
import { stripGeminiPlaceholderArgs } from "../helpers/geminiPlaceholderArgs.ts";
import { appendSentAnswer, geminiUrlCitations } from "../helpers/geminiUrlCitations.ts";
import {
  parseTextualToolCallCandidate,
  containsTextualToolCallMarker,
} from "../../utils/textualToolCall.ts";
import {
  normalizeOpenAICompatibleFinishReasonString,
  isMalformedToolCallFinishReason,
} from "../../utils/finishReason.ts";
import { stripAnsiCodes } from "../../utils/streamHelpers.ts";
import { stripObfuscationZeroWidth } from "../../utils/zeroWidth.ts";
import { GeminiPlanningLeakFilter } from "../../utils/geminiPlanningLeak.ts";
import { buildUsageOnlyChunk } from "../../utils/usageOnlyChunk.ts";

type GeminiToOpenAIState = {
  functionIndex: number;
  finishReason?: string;
  groundingProcessed?: boolean;
  /** Start of the answer already sent, kept until the sources arrive. */
  sentAnswer?: string;
  hasEmittedContent?: boolean;
  messageId: string;
  model: string;
  emittedCallIndexes?: Map<string, number>;
  pendingThoughtSignature?: string | null;
  signatureNamespace?: string | null;
  toolCalls: Map<number, unknown>;
  toolNameMap?: Map<string, string>;
  /** The CLIENT request's tools[], used to drop the synthetic `reason` argument. */
  clientTools?: unknown;
  textualToolCallBuffer?: string;
  textualReasoningTagBuffer?: string;
  activeTextualReasoningTag?: string;
  textualReasoningContentBuffer?: string;
  cacheEvidence?: "hit" | "miss" | "unreported" | "invalid";
  geminiReportedTotalTokens?: number;
  geminiCandidatesTokens?: number;
  geminiThoughtsTokens?: number;
  doneMarkerSeen?: boolean;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
    prompt_tokens_details?: {
      cached_tokens: number;
    };
    completion_tokens_details?: {
      reasoning_tokens: number;
    };
  };
  planningLeak?: GeminiPlanningLeakFilter;
  planningLeakEnabled?: boolean;
};

type GeminiFunctionCallPart = {
  functionCall: {
    args?: unknown;
    id?: string;
    name: string;
  };
};

const REASONING_TAG_OPEN_REGEX =
  /<(think|thinking|thought|internal_thought)(?=\s|>|\r?\n)(?:\s[^>]*)?(?:>|\r?\n)/i;
const REASONING_TAG_OPEN_PREFIXES = ["<think", "<thinking", "<thought", "<internal_thought"];

// Close-tag matchers are needed for every text delta of a streamed reasoning response.
// Building `new RegExp("</tag>", "i")` on each delta recompiles the pattern thousands of
// times over a long stream (pure CPU waste on the token hot path). The tag name comes from
// the fixed REASONING_TAG_OPEN_REGEX capture group, so the cache is naturally bounded to a
// handful of entries. The regexes are non-global, so reuse across calls is safe (no shared
// lastIndex state).
const reasoningCloseTagRegexCache = new Map<string, RegExp>();
function getReasoningCloseTagRegex(tagName: string): RegExp {
  let regex = reasoningCloseTagRegexCache.get(tagName);
  if (!regex) {
    regex = new RegExp(`</${tagName}>`, "i");
    reasoningCloseTagRegexCache.set(tagName, regex);
  }
  return regex;
}

function isIgnorableReasoningTagPrefix(value: string): boolean {
  return /^(?:\s|§\d+§)*$/.test(value);
}

function getTrailingReasoningTagPrefixStart(text: string): number {
  const lastOpen = text.lastIndexOf("<");
  if (lastOpen < 0) return -1;
  const suffix = text.slice(lastOpen).toLowerCase();
  if (!suffix || suffix.includes(">") || suffix.includes("\n") || suffix.includes("\r")) return -1;
  return REASONING_TAG_OPEN_PREFIXES.some((prefix) => prefix.startsWith(suffix)) ? lastOpen : -1;
}

function getTrailingReasoningCloseTagPrefixStart(text: string, tagName: string): number {
  const lastClose = text.lastIndexOf("</");
  if (lastClose < 0) return -1;
  const suffix = text.slice(lastClose).toLowerCase();
  if (!suffix || suffix.includes(">") || suffix.includes("\n") || suffix.includes("\r")) return -1;
  return `</${tagName.toLowerCase()}>`.startsWith(suffix) ? lastClose : -1;
}

function consumeTextualReasoningTags(
  text: string,
  state: GeminiToOpenAIState,
  results: Array<Record<string, unknown>>
): string {
  const pendingTagBuffer = state.textualReasoningTagBuffer || "";

  if (state.activeTextualReasoningTag && pendingTagBuffer.startsWith("</")) {
    const combinedClose = `${pendingTagBuffer}${text}`;
    const closeTag = `</${state.activeTextualReasoningTag}>`;
    const lowerCombinedClose = combinedClose.toLowerCase();
    const lowerCloseTag = closeTag.toLowerCase();

    if (lowerCombinedClose.startsWith(lowerCloseTag)) {
      emitTextDelta(state.textualReasoningContentBuffer || "", state, results, "reasoning_content");
      state.activeTextualReasoningTag = undefined;
      state.textualReasoningContentBuffer = undefined;
      state.textualReasoningTagBuffer = undefined;
      return combinedClose.slice(closeTag.length);
    }

    if (lowerCloseTag.startsWith(lowerCombinedClose)) {
      state.textualReasoningTagBuffer = combinedClose;
      return "";
    }
  }

  let remaining = `${state.textualReasoningTagBuffer || ""}${text}`;
  state.textualReasoningTagBuffer = undefined;

  while (remaining) {
    if (state.activeTextualReasoningTag) {
      const bufferedReasoning = `${state.textualReasoningContentBuffer || ""}${remaining}`;
      const closeRegex = getReasoningCloseTagRegex(state.activeTextualReasoningTag);
      const closeMatch = closeRegex.exec(bufferedReasoning);
      if (!closeMatch || closeMatch.index < 0) {
        const partialCloseStart = getTrailingReasoningCloseTagPrefixStart(
          bufferedReasoning,
          state.activeTextualReasoningTag
        );
        if (partialCloseStart >= 0) {
          state.textualReasoningContentBuffer = bufferedReasoning.slice(0, partialCloseStart);
          state.textualReasoningTagBuffer = bufferedReasoning.slice(partialCloseStart);
          return "";
        }
        state.textualReasoningContentBuffer = bufferedReasoning;
        return "";
      }

      emitTextDelta(
        bufferedReasoning.slice(0, closeMatch.index),
        state,
        results,
        "reasoning_content"
      );
      state.activeTextualReasoningTag = undefined;
      state.textualReasoningContentBuffer = undefined;
      const closeEnd = bufferedReasoning.indexOf(">", closeMatch.index);
      remaining = bufferedReasoning.slice(
        closeEnd >= 0 ? closeEnd + 1 : closeMatch.index + closeMatch[0].length
      );
      continue;
    }

    const openMatch = REASONING_TAG_OPEN_REGEX.exec(remaining);
    if (!openMatch || openMatch.index < 0) {
      const partialStart = getTrailingReasoningTagPrefixStart(remaining);
      if (partialStart >= 0) {
        state.textualReasoningTagBuffer = remaining.slice(partialStart);
        const prefix = remaining.slice(0, partialStart);
        return isIgnorableReasoningTagPrefix(prefix) ? "" : prefix;
      }
      return remaining;
    }

    const before = remaining.slice(0, openMatch.index);
    if (before && !isIgnorableReasoningTagPrefix(before)) {
      emitTextDelta(before, state, results, "content");
    }

    const tagName = openMatch[1];
    const bodyStart = openMatch.index + openMatch[0].length;
    const afterOpen = remaining.slice(bodyStart);
    const closeRegex = getReasoningCloseTagRegex(tagName);
    const closeMatch = closeRegex.exec(afterOpen);
    if (!closeMatch || closeMatch.index < 0) {
      state.activeTextualReasoningTag = tagName;
      state.textualReasoningContentBuffer = afterOpen;
      return "";
    }

    emitTextDelta(afterOpen.slice(0, closeMatch.index), state, results, "reasoning_content");
    remaining = afterOpen.slice(closeMatch.index + closeMatch[0].length);
  }

  return "";
}

function flushOpenTextualReasoning(
  state: GeminiToOpenAIState,
  results: Array<Record<string, unknown>>
): void {
  if (!state.activeTextualReasoningTag && !state.textualReasoningContentBuffer) return;
  emitTextDelta(state.textualReasoningContentBuffer || "", state, results, "reasoning_content");
  state.activeTextualReasoningTag = undefined;
  state.textualReasoningContentBuffer = undefined;
  state.textualReasoningTagBuffer = undefined;
}

function emitTextDelta(
  content: string,
  state: GeminiToOpenAIState,
  results: Array<Record<string, unknown>>,
  field: "content" | "reasoning_content" = "content"
) {
  if (!content) return;
  if (field === "content") state.hasEmittedContent = true;
  results.push({
    id: `chatcmpl-${state.messageId}`,
    object: "chat.completion.chunk",
    created: Math.floor(Date.now() / 1000),
    model: state.model,
    choices: [
      {
        index: 0,
        delta: { [field]: content },
        finish_reason: null,
      },
    ],
  });
}

function normalizeToolCallArgs(args: unknown): unknown {
  if (typeof args !== "string") return args;
  const trimmed = args.trim();
  if (!trimmed || !(trimmed.startsWith("{") || trimmed.startsWith("["))) return args;
  try {
    return JSON.parse(trimmed);
  } catch {
    return args;
  }
}

function buildToolCallId(
  functionCall: GeminiFunctionCallPart["functionCall"],
  toolName: string,
  toolCallIndex: number
) {
  return typeof functionCall?.id === "string" && functionCall.id.length > 0
    ? functionCall.id
    : `${toolName}-${Date.now()}-${toolCallIndex}`;
}

function getSignatureCacheKey(
  state: Pick<GeminiToOpenAIState, "signatureNamespace">,
  toolCallId: unknown
) {
  return buildGeminiThoughtSignatureKey(state?.signatureNamespace, toolCallId);
}

function emitFunctionCallPart(
  part: GeminiFunctionCallPart,
  state: GeminiToOpenAIState,
  results: Array<Record<string, unknown>>
) {
  const rawToolName = part.functionCall.name;
  const fcName = caseInsensitiveToolNameLookup(rawToolName, state.toolNameMap) ?? rawToolName;
  const fcArgs = stripGeminiPlaceholderArgs(
    fcName,
    normalizeToolCallArgs(part.functionCall.args || {}),
    state.clientTools
  );
  // Some providers re-send a growing snapshot of the same function call on
  // later chunks (id stays stable, args carry the full history so far).
  // Emitting each snapshot as a fresh tool call duplicates the delta stream:
  // clients concatenate per-index arguments and reassemble corrupted JSON
  // (#19183). The first occurrence carries the complete call, and a serialized
  // snapshot can never prefix-extend a complete JSON object (the closing
  // brace shifts), so there is no valid incremental-delta representation for
  // a repeat: it is dropped (same rule as the CLOVA translator's
  // terminal-frame dedup). Each provider call therefore surfaces exactly once.
  const providerCallId = part.functionCall.id;
  const hasProviderCallId = typeof providerCallId === "string" && providerCallId.length > 0;
  if (hasProviderCallId && (state.emittedCallIndexes ??= new Map()).has(providerCallId)) {
    return;
  }
  const toolCallIndex = state.functionIndex++;
  if (hasProviderCallId) {
    state.emittedCallIndexes!.set(providerCallId, toolCallIndex);
  }
  const toolCall = {
    id: buildToolCallId(part.functionCall, fcName, toolCallIndex),
    index: toolCallIndex,
    type: "function",
    function: {
      name: fcName,
      arguments: JSON.stringify(fcArgs),
    },
  };

  if (state.pendingThoughtSignature) {
    storeGeminiThoughtSignature(
      getSignatureCacheKey(state, toolCall.id),
      state.pendingThoughtSignature
    );
    state.pendingThoughtSignature = null;
  }

  state.toolCalls.set(toolCallIndex, toolCall);
  results.push({
    id: `chatcmpl-${state.messageId}`,
    object: "chat.completion.chunk",
    created: Math.floor(Date.now() / 1000),
    model: state.model,
    choices: [
      {
        index: 0,
        delta: { tool_calls: [toolCall] },
        finish_reason: null,
      },
    ],
  });
}

// A token count Gemini reported: a finite, non-negative number, else undefined.
function geminiCount(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : undefined;
}

// Cache side of a usage snapshot: the evidence label and the cached count to report.
// Snapshots are cumulative, so the latest valid cache count is kept when a later one omits it.
function geminiCacheUsage(usageMeta, promptTokens, previousUsage) {
  const hasCachedCount = Object.prototype.hasOwnProperty.call(usageMeta, "cachedContentTokenCount");
  const reported = geminiCount(usageMeta.cachedContentTokenCount);
  const cachedTokens = reported !== undefined && reported <= promptTokens ? reported : undefined;
  const previousCachedTokens = previousUsage?.prompt_tokens_details?.cached_tokens;
  const keepPrevious =
    !hasCachedCount &&
    typeof previousCachedTokens === "number" &&
    previousCachedTokens <= promptTokens;
  let cacheEvidence: "hit" | "miss" | "unreported" | "invalid" = "unreported";
  if (hasCachedCount)
    cacheEvidence = cachedTokens === undefined ? "invalid" : cachedTokens > 0 ? "hit" : "miss";
  return {
    cacheEvidence,
    effectiveCachedTokens: cachedTokens ?? (keepPrevious ? previousCachedTokens : undefined),
  };
}

// Usage snapshots are cumulative: record the latest one on state.usage. A snapshot may arrive
// on a chunk with no candidate (a usage-only tail), so this runs on that path too. A count a
// snapshot omits keeps its last reported value: previousUsage.completion_tokens already holds
// candidates + thoughts, so the two are carried separately. Only provider-reported totals carry
// across snapshots; a derived total is recalculated on each chunk.
function recordGeminiUsage(usageMeta, state) {
  const previousUsage = state.usage;
  // prompt_tokens = promptTokenCount (includes cached tokens, matching claude-to-openai.js behavior)
  const promptTokens = geminiCount(usageMeta.promptTokenCount) ?? previousUsage?.prompt_tokens ?? 0;
  state.geminiThoughtsTokens =
    geminiCount(usageMeta.thoughtsTokenCount) ?? state.geminiThoughtsTokens;
  state.geminiCandidatesTokens =
    geminiCount(usageMeta.candidatesTokenCount) ?? state.geminiCandidatesTokens;
  state.geminiReportedTotalTokens =
    geminiCount(usageMeta.totalTokenCount) ?? state.geminiReportedTotalTokens;
  const thoughtsTokens = state.geminiThoughtsTokens ?? 0;
  const totalTokens = state.geminiReportedTotalTokens ?? 0;
  let candidatesTokens = state.geminiCandidatesTokens ?? 0;
  // Fallback calculation if candidatesTokenCount is 0 but totalTokenCount exists
  if (candidatesTokens === 0 && totalTokens > 0) {
    candidatesTokens = Math.max(0, totalTokens - promptTokens - thoughtsTokens);
  }
  // completion_tokens = candidatesTokenCount + thoughtsTokenCount (match Go code)
  const completionTokens = candidatesTokens + thoughtsTokens;
  const { cacheEvidence, effectiveCachedTokens } = geminiCacheUsage(
    usageMeta,
    promptTokens,
    previousUsage
  );
  state.cacheEvidence = cacheEvidence;
  state.usage = {
    prompt_tokens: promptTokens,
    completion_tokens: completionTokens,
    // Gemini may omit totalTokenCount; derive it instead of reporting 0.
    total_tokens: totalTokens || promptTokens + completionTokens,
  };
  if (typeof effectiveCachedTokens === "number") {
    state.usage.prompt_tokens_details = { cached_tokens: effectiveCachedTokens };
  }
  // Add completion_tokens_details if reasoning tokens exist
  if (thoughtsTokens > 0) {
    state.usage.completion_tokens_details = { reasoning_tokens: thoughtsTokens };
  }
}

// The upstream sent [DONE] with no finishReason: the turn finished, so close it with "stop".
// A chained client translator (Responses, Claude) needs that terminal or it flags a cut itself.
function closeGeminiTurnOnDone(state) {
  if (!state.messageId || state.finishReason || state.upstreamError) return null;
  state.finishReason = "stop";
  return [
    {
      id: `chatcmpl-${state.messageId}`,
      object: "chat.completion.chunk",
      created: Math.floor(Date.now() / 1000),
      model: state.model,
      choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
      ...(state.usage ? { usage: state.usage } : {}),
    },
  ];
}

// EOF with no finishReason is a cut turn, not a success: flag it like the Responses and Claude
// translators do, so stream.ts fails the stream instead of closing it with a clean [DONE]. An
// upstream that sent its own [DONE] (stream.ts sets doneMarkerSeen) finished, so that is no cut.
function flagTruncatedGeminiStream(state) {
  if (!state?.messageId || state.finishReason || state.upstreamError || state.doneMarkerSeen) {
    return;
  }
  state.upstreamError = {
    status: 502,
    type: "server_error",
    code: "stream_early_eof",
    message: "Upstream stream ended without a terminal marker",
  };
}

// Convert Gemini response chunk to OpenAI format
export function geminiToOpenAIResponse(chunk, state) {
  if (!chunk) {
    if (state?.doneMarkerSeen) return closeGeminiTurnOnDone(state);
    flagTruncatedGeminiStream(state);
    return null;
  }

  // Handle Antigravity wrapper
  const response = chunk.response || chunk;
  if (!response) return null;

  const modelVersion =
    typeof response.modelVersion === "string" ? response.modelVersion.toLowerCase() : "";
  const parseTextualReasoningTags = !chunk.response && !modelVersion.startsWith("antigravity/");
  const results = [];
  const candidate = response.candidates?.[0];

  if (!candidate) {
    // Mid-stream Gemini API error: the stream can emit an error object
    // `{ "error": { "code": 503, "message": "...", "status": "UNAVAILABLE" } }`
    // (optionally wrapped in `response`) instead of a candidates payload — typically
    // after some partial content. Without this branch the chunk has no candidates and
    // no promptFeedback, so it is dropped (return null) and the stream ends with a
    // default finish_reason "stop", masking the failure and skipping combo fallback.
    // Surface it as state.upstreamError so stream.ts errors the stream out (mirrors the
    // openai-responses translator's normalizeUpstreamFailure path).
    const errorObj = response.error || chunk.error;
    if (errorObj && typeof errorObj === "object") {
      const rawCode = errorObj.code;
      const rawStatus = errorObj.status;
      const status =
        typeof rawCode === "number" && rawCode >= 400 && rawCode <= 599
          ? rawCode
          : rawStatus === "RESOURCE_EXHAUSTED"
            ? 429
            : 502;
      const message =
        typeof errorObj.message === "string" ? errorObj.message : "Gemini upstream failure";
      state.upstreamError = {
        status,
        type: status === 429 ? "rate_limit_error" : "server_error",
        code:
          typeof rawStatus === "string" && rawStatus
            ? rawStatus
            : status === 429
              ? "rate_limit_exceeded"
              : "bad_gateway",
        message,
      };
      return null;
    }

    const promptFeedback = response.promptFeedback || chunk.promptFeedback;
    if (!promptFeedback) {
      const usageOnly = response.usageMetadata || chunk.usageMetadata;
      if (usageOnly && typeof usageOnly === "object") recordGeminiUsage(usageOnly, state);
      return null;
    }

    if (!state.messageId) {
      state.messageId = response.responseId || `msg_${Date.now()}`;
      state.model = response.modelVersion || "gemini";
      results.push({
        id: `chatcmpl-${state.messageId}`,
        object: "chat.completion.chunk",
        created: Math.floor(Date.now() / 1000),
        model: state.model,
        choices: [
          {
            index: 0,
            delta: { role: "assistant", content: "" },
            finish_reason: null,
          },
        ],
      });
    }

    results.push({
      id: `chatcmpl-${state.messageId}`,
      object: "chat.completion.chunk",
      created: Math.floor(Date.now() / 1000),
      model: state.model,
      choices: [
        {
          index: 0,
          delta: {},
          finish_reason: "content_filter",
        },
      ],
    });
    state.finishReason = "content_filter";

    return results;
  }

  const content = candidate.content;

  // Initialize state
  if (!state.messageId) {
    state.messageId = response.responseId || `msg_${Date.now()}`;
    state.model = response.modelVersion || "gemini";
    state.functionIndex = 0;
    results.push({
      id: `chatcmpl-${state.messageId}`,
      object: "chat.completion.chunk",
      created: Math.floor(Date.now() / 1000),
      model: state.model,
      choices: [
        {
          index: 0,
          delta: { role: "assistant" },
          finish_reason: null,
        },
      ],
    });
  }

  // Process parts
  if (content?.parts) {
    for (const part of content.parts) {
      // Normalize the part text once: strip ANSI/VT100 escape codes that some
      // upstreams (gemini-cli terminal redraws) inject, so the `<thinking>` /
      // `[Tool call:]` textual parsers below never see stray control bytes (#2273).
      let partText = stripAnsiCodes(part.text);
      const hasThoughtSig = part.thoughtSignature || part.thought_signature;
      const isThought = part.thought === true;
      if (hasThoughtSig && typeof hasThoughtSig === "string") {
        state.pendingThoughtSignature = hasThoughtSig;
      }

      // Handle thought signature (thinking mode) or native gemini thought flag
      if (hasThoughtSig || isThought) {
        const hasTextContent = partText !== undefined && partText !== "";
        const hasFunctionCall = !!part.functionCall;

        // Gemini/Antigravity can emit thoughtSignature as a standalone part
        // immediately before the functionCall part. Keep it pending so the
        // following functionCall is cached and can be re-attached on later
        // turns; otherwise OpenAI-format clients lose the signature and the
        // next Gemini request has to stringify historical tool calls.
        if (
          hasThoughtSig &&
          !hasTextContent &&
          !hasFunctionCall &&
          !(part.inlineData || part.inline_data)
        ) {
          continue;
        }

        if (hasTextContent) {
          if (!isThought) {
            state.hasEmittedContent = true;
          }
          results.push({
            id: `chatcmpl-${state.messageId}`,
            object: "chat.completion.chunk",
            created: Math.floor(Date.now() / 1000),
            model: state.model,
            choices: [
              {
                index: 0,
                delta: isThought ? { reasoning_content: partText } : { content: partText },
                finish_reason: null,
              },
            ],
          });
        }

        if (hasFunctionCall) {
          if (parseTextualReasoningTags) {
            // Flush any still-open textual reasoning wrapper as reasoning_content BEFORE
            // the tool call. A signed native functionCall arriving while a `<thinking>`
            // (etc.) tag opened in an earlier chunk is still buffered must not silently
            // drop that buffered reasoning — flushOpenTextualReasoning emits it and clears
            // the active-tag/content buffers. (LEDGER-4 / #3821-review)
            flushOpenTextualReasoning(state, results);
            // Also drop any partial open-tag fragment buffered at a chunk boundary
            // (flushOpenTextualReasoning early-returns when only this is set), matching the
            // pre-fix branch which cleared all three buffers. (#3821-review convergence)
            state.textualReasoningTagBuffer = undefined;
          }
          emitFunctionCallPart(part, state, results);
        }
        if (!(hasThoughtSig && (part.inlineData || part.inline_data))) continue;
      }

      // Text content (non-thinking). Some Gemini/Antigravity turns can imitate
      // the request-side signatureless history fallback and emit a textual
      // "[Tool call: ...]" block instead of native functionCall. Convert that
      // back to a structured OpenAI tool call so clients/tools do not see it as
      // assistant prose.
      if (partText !== undefined && partText !== "") {
        if (state.planningLeakEnabled === undefined) {
          state.planningLeakEnabled = /gemini.*flash/i.test(state.model || "");
          if (state.planningLeakEnabled) {
            state.planningLeak = new GeminiPlanningLeakFilter();
          }
        }
        if (state.planningLeak) {
          partText = state.planningLeak.feed(partText);
        }
        if (!partText) continue;
        const afterReasoning = parseTextualReasoningTags
          ? consumeTextualReasoningTags(partText, state, results)
          : partText;
        if (!afterReasoning) continue;

        let accumulated = (state.textualToolCallBuffer || "") + afterReasoning;

        let candidate = parseTextualToolCallCandidate(accumulated);
        // A call the request does not permit is ordinary text.
        const gate = textualToolGateForState(state);
        if (gate?.off || (candidate?.kind === "complete" && gate && !gate.may(candidate.name))) {
          candidate = null;
        }

        if (candidate) {
          accumulated = stripObfuscationZeroWidth(accumulated);
          let toolCallIndex = accumulated.lastIndexOf("(empty)[Tool call:");
          if (toolCallIndex < 0) {
            toolCallIndex = accumulated.lastIndexOf("[Tool call:");
          }
          if (toolCallIndex < 0) {
            const lastParen = accumulated.lastIndexOf("(");
            if (lastParen !== -1 && "(empty)[Tool call:".startsWith(accumulated.slice(lastParen))) {
              toolCallIndex = lastParen;
            } else {
              const lastBracket = accumulated.lastIndexOf("[");
              if (lastBracket !== -1 && "[Tool call:".startsWith(accumulated.slice(lastBracket))) {
                toolCallIndex = lastBracket;
              }
            }
          }

          if (toolCallIndex > 0) {
            const leftPart = accumulated.slice(0, toolCallIndex);
            state.hasEmittedContent = true;
            results.push({
              id: `chatcmpl-${state.messageId}`,
              object: "chat.completion.chunk",
              created: Math.floor(Date.now() / 1000),
              model: state.model,
              choices: [
                {
                  index: 0,
                  delta: { content: leftPart },
                  finish_reason: null,
                },
              ],
            });

            accumulated = accumulated.slice(toolCallIndex);
            candidate = parseTextualToolCallCandidate(accumulated);
          }

          if (candidate) {
            if (candidate.kind === "complete") {
              emitFunctionCallPart(
                {
                  functionCall: {
                    name: candidate.name,
                    args: candidate.args,
                  },
                },
                state,
                results
              );
              state.textualToolCallBuffer = "";
            } else {
              state.textualToolCallBuffer = accumulated;
            }
            continue;
          }
        }

        if (state.textualToolCallBuffer) {
          const flushedText = state.textualToolCallBuffer + afterReasoning;
          state.textualToolCallBuffer = "";
          state.hasEmittedContent = true;
          results.push({
            id: `chatcmpl-${state.messageId}`,
            object: "chat.completion.chunk",
            created: Math.floor(Date.now() / 1000),
            model: state.model,
            choices: [
              {
                index: 0,
                delta: { content: flushedText },
                finish_reason: null,
              },
            ],
          });
          continue;
        }

        state.hasEmittedContent = true;
        results.push({
          id: `chatcmpl-${state.messageId}`,
          object: "chat.completion.chunk",
          created: Math.floor(Date.now() / 1000),
          model: state.model,
          choices: [
            {
              index: 0,
              delta: { content: afterReasoning },
              finish_reason: null,
            },
          ],
        });
      }

      // Function call
      if (part.functionCall) {
        emitFunctionCallPart(part, state, results);
      }

      // Inline data (images)
      const inlineData = part.inlineData || part.inline_data;
      if (inlineData?.data) {
        const mimeType = inlineData.mimeType || inlineData.mime_type || "image/png";
        results.push({
          id: `chatcmpl-${state.messageId}`,
          object: "chat.completion.chunk",
          created: Math.floor(Date.now() / 1000),
          model: state.model,
          choices: [
            {
              index: 0,
              delta: {
                images: [
                  {
                    type: "image_url",
                    image_url: { url: `data:${mimeType};base64,${inlineData.data}` },
                  },
                ],
              },
              finish_reason: null,
            },
          ],
        });
      }
    }
  }

  // Grounding Metadata (Google Search)
  const grounding = candidate.groundingMetadata || candidate.grounding_metadata;
  if (grounding && !state.groundingProcessed) {
    const citations = [];
    if (grounding.groundingChunks || grounding.grounding_chunks) {
      const chunks = grounding.groundingChunks || grounding.grounding_chunks;
      for (const chunk of chunks) {
        if (chunk.web) {
          citations.push({
            title: chunk.web.title,
            url: chunk.web.uri,
          });
        }
      }
    }

    if (citations.length > 0) {
      results.push({
        id: `chatcmpl-${state.messageId}`,
        object: "chat.completion.chunk",
        created: Math.floor(Date.now() / 1000),
        model: state.model,
        choices: [
          {
            index: 0,
            delta: {
              citations,
              annotations: geminiUrlCitations(
                grounding,
                appendSentAnswer(state.sentAnswer, results)
              ),
            },
            finish_reason: null,
          },
        ],
      });
      state.groundingProcessed = true;
    }
  }

  // Usage metadata - extract before finish reason so we can include it
  const usageMeta = response.usageMetadata || chunk.usageMetadata;
  const hasUsageMeta = usageMeta && typeof usageMeta === "object";
  if (hasUsageMeta) recordGeminiUsage(usageMeta, state);

  // A replayed final frame can report usage after the choice has already finished.
  const finishAlreadySent = Boolean(candidate.finishReason && state.finishReason);
  if (finishAlreadySent && hasUsageMeta) {
    results.push(buildUsageOnlyChunk(`chatcmpl-${state.messageId}`, state.model, state.usage));
  }

  // Finish reason - include usage in final chunk
  if (candidate.finishReason && !finishAlreadySent) {
    if (state.planningLeak) {
      const flushed = state.planningLeak.flush();
      if (flushed) {
        state.hasEmittedContent = true;
        results.push({
          id: `chatcmpl-${state.messageId}`,
          object: "chat.completion.chunk",
          created: Math.floor(Date.now() / 1000),
          model: state.model,
          choices: [
            {
              index: 0,
              delta: { content: flushed },
              finish_reason: null,
            },
          ],
        });
      }
    }
    if (parseTextualReasoningTags) {
      flushOpenTextualReasoning(state, results);
    }

    if (state.textualToolCallBuffer) {
      const remainingText = state.textualToolCallBuffer;
      state.textualToolCallBuffer = "";
      const textualToolCall = parseTextualToolCallCandidate(remainingText);
      if (textualToolCall && textualToolCall.kind === "complete") {
        emitFunctionCallPart(
          {
            functionCall: {
              name: textualToolCall.name,
              args: textualToolCall.args,
            },
          },
          state,
          results
        );
      } else if (state.hasEmittedContent || !containsTextualToolCallMarker(remainingText)) {
        state.hasEmittedContent = true;
        results.push({
          id: `chatcmpl-${state.messageId}`,
          object: "chat.completion.chunk",
          created: Math.floor(Date.now() / 1000),
          model: state.model,
          choices: [
            {
              index: 0,
              delta: { content: remainingText },
              finish_reason: null,
            },
          ],
        });
      }
    }

    // A tag prefix held at a chunk boundary ("<", "<th") never became a tag: it is text.
    // flushOpenTextualReasoning above already cleared it when a reasoning tag was open.
    if (state.textualReasoningTagBuffer) {
      emitTextDelta(state.textualReasoningTagBuffer, state, results);
      state.textualReasoningTagBuffer = undefined;
    }

    // Live incident (dashboard log id 1784489701456-d8c0e9): MALFORMED_FUNCTION_CALL /
    // UNEXPECTED_TOOL_CALL mean Gemini's OWN parser rejected an attempted tool call —
    // there is no real functionCall part to translate, only a human-readable
    // finishMessage. Passing "malformed_function_call" through raw as finish_reason
    // (the 9router#2462 fix below) is honest but useless to a real OpenAI-format
    // client: it isn't one of the 5 values the spec defines, so a client like OpenClaw
    // has no handling for it at all and just silently never notices the turn failed.
    // Synthesize a tool_calls entry instead so finish_reason becomes the standard
    // "tool_calls" — that routes the failure into the ordinary "tool call arguments
    // didn't parse" path every OpenAI-compatible agent loop already handles, instead
    // of an unrecognized enum value nothing is watching for.
    //
    // Follow-up live incident (log id 1784589106014-2a42f8): Gemini can emit a REAL,
    // valid functionCall (e.g. "openclaw") AND still finish the SAME candidate with
    // MALFORMED_FUNCTION_CALL — the model attempted multiple tool calls in one turn,
    // one parsed cleanly and another (e.g. "exec"+"cron") did not. The first version of
    // this fix skipped synthesis whenever state.toolCalls.size > 0, on the assumption
    // that a real call already existing meant the model was retrying a LATER, separate
    // attempt after an earlier one already succeeded — but that's indistinguishable,
    // from here, from a real call and a malformed one arriving in the very same turn.
    // Skipping silently discarded the malformed attempt's failure entirely: the client
    // saw "openclaw" succeed and never learned "exec"/"cron" were attempted and
    // rejected. Always synthesize instead — multiple tool_calls in one response is
    // normal, well-supported OpenAI behavior (parallel tool calls), so this adds the
    // failure as an additional entry rather than replacing or hiding the real one.
    const isMalformedToolCall = isMalformedToolCallFinishReason(candidate.finishReason);
    if (isMalformedToolCall) {
      emitFunctionCallPart(
        {
          functionCall: {
            name: "malformed_tool_call",
            args: {
              error: candidate.finishReason,
              message: typeof candidate.finishMessage === "string" ? candidate.finishMessage : null,
            },
          },
        },
        state,
        results
      );
    }

    // normalizeOpenAICompatibleFinishReasonString lowercases, maps max_tokens→length,
    // and folds Gemini safety reasons (safety/recitation/blocklist/...) → content_filter
    // so downstream clients can distinguish a blocked completion from a normal stop.
    // Abort reasons (MALFORMED_FUNCTION_CALL, UNEXPECTED_TOOL_CALL, ...) are NOT in
    // either mapped set, so they surface here unchanged (e.g. raw
    // "malformed_function_call") rather than being folded into a misleading "stop" —
    // isAbortFinishReason() (finishReason.ts) is what the openai→claude hub step
    // uses downstream to recognize this raw value and keep it off a clean end_turn
    // (9router#2462 sub-bug #2).
    let finishReason = normalizeOpenAICompatibleFinishReasonString(candidate.finishReason);
    if ((finishReason === "stop" || isMalformedToolCall) && state.toolCalls.size > 0) {
      // Covers (1) a clean stop with tool calls already accumulated (pre-existing
      // behavior, unchanged) and (2) any malformed-tool-call abort — always true here
      // since the synthesis above guarantees state.toolCalls.size > 0 whenever
      // isMalformedToolCall is true.
      finishReason = "tool_calls";
    }

    const finalChunk: Record<string, unknown> = {
      id: `chatcmpl-${state.messageId}`,
      object: "chat.completion.chunk",
      created: Math.floor(Date.now() / 1000),
      model: state.model,
      choices: [
        {
          index: 0,
          delta: {},
          finish_reason: finishReason,
        },
      ],
    };

    // Include usage in final chunk for downstream translators
    if (state.usage) {
      finalChunk.usage = state.usage;
    }

    results.push(finalChunk);
    state.finishReason = finishReason;
  }

  if (!state.groundingProcessed) state.sentAnswer = appendSentAnswer(state.sentAnswer, results);
  return results.length > 0 ? results : null;
}

// Register
register(FORMATS.GEMINI, FORMATS.OPENAI, null, geminiToOpenAIResponse);
register(FORMATS.ANTIGRAVITY, FORMATS.OPENAI, null, geminiToOpenAIResponse);
