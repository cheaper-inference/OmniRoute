import { extractPermittedToolCalls } from "../helpers/textualToolGate.ts";
import { register } from "../registry.ts";
import { FORMATS } from "../formats.ts";
import {
  isAbortFinishReason,
  normalizeOpenAICompatibleFinishReason,
} from "../../utils/finishReason.ts";
import { restoreDeclaredToolName } from "../../services/declaredToolCasing.ts";
import {
  buildGeminiThoughtSignatureKey,
  storeGeminiThoughtSignature,
} from "../../services/geminiThoughtSignatureStore.ts";
import { splitMarkdownBoundary } from "../helpers/markdownBoundary.ts";
import { stripGeminiPlaceholderArgs } from "../helpers/geminiPlaceholderArgs.ts";
import {
  buildClaudeWebSearchBlockEvents,
  toClaudeWebSearchResults,
} from "../helpers/claudeServerWebSearch.ts";

function normalizeToolName(name: string, toolNameMap: unknown, clientTools: unknown): string {
  return restoreDeclaredToolName(name, toolNameMap, clientTools);
}

// Client-facing Claude usage: prompt_tokens is the accounting-only full prompt
// (Gemini's promptTokenCount already includes the cached part); the Anthropic
// usage shape carries the cache-exclusive input_tokens instead.
function toClaudeClientUsage(usage) {
  if (!usage) return { input_tokens: 0, output_tokens: 0 };
  const clientUsage = { ...usage };
  delete clientUsage.prompt_tokens;
  delete clientUsage.total_tokens;
  return clientUsage;
}

// Helper: flush any buffered Markdown boundary text before closing the open text block
function flushMarkdownBuffer(state, results) {
  const buffered = state._markdownBuffer;
  state._markdownCodeSpanRun = 0;
  state._markdownTrailingBackslash = false;
  state._markdownFenceRun = 0;
  state._markdownFenceOpening = false;
  state._markdownFenceClosingRun = 0;
  state._markdownLineIndent = 0;
  if (!buffered) return;
  state._markdownBuffer = "";
  if (state.openTextBlockIdx == null) {
    const idx = state.contentBlockIndex ?? 0;
    state.contentBlockIndex = idx + 1;
    state.openTextBlockIdx = idx;
    results.push({
      type: "content_block_start",
      index: idx,
      content_block: { type: "text", text: "" },
    });
  }
  results.push({
    type: "content_block_delta",
    index: state.openTextBlockIdx,
    delta: { type: "text_delta", text: buffered },
  });
}

/**
 * Release an unterminated <tool_call>/<invoke> tail held in the XML buffer as a text delta. At
 * finish no later chunk can complete it, so it was prose (or a MAX_TOKENS cut mid-call) after
 * all: same release the openai-to-claude finish path performs.
 */
function flushXmlInvokeBuffer(state, results) {
  const held = state._xmlInvokeBuffer;
  if (!held) return;
  state._xmlInvokeBuffer = "";
  if (state.openTextBlockIdx == null) {
    const idx = state.contentBlockIndex ?? 0;
    state.contentBlockIndex = idx + 1;
    state.openTextBlockIdx = idx;
    results.push({
      type: "content_block_start",
      index: idx,
      content_block: { type: "text", text: "" },
    });
  }
  results.push({
    type: "content_block_delta",
    index: state.openTextBlockIdx,
    delta: { type: "text_delta", text: held },
  });
}

/**
 * Extract the web hits out of Gemini Google Search grounding metadata. Gemini
 * exposes them as `groundingChunks[].web` (snake_case `grounding_chunks` on some
 * upstreams); normalization into Anthropic `web_search_result` entries is shared
 * with the other response translators (helpers/claudeServerWebSearch.ts).
 */
function collectGroundingWebItems(grounding) {
  const chunks = grounding.groundingChunks || grounding.grounding_chunks;
  if (!Array.isArray(chunks)) return [];
  return chunks.map((chunk) => ({ url: chunk?.web?.uri, title: chunk?.web?.title }));
}

/**
 * Emit the Anthropic server-tool blocks for Gemini Google Search grounding.
 *
 * Claude Code's built-in WebSearch reads its results from a paired
 * `server_tool_use` (name "web_search") + `web_search_tool_result` block, so a
 * Gemini/Antigravity response carrying `groundingMetadata` must surface that pair
 * or the CLI reports zero results. Emitted at most once per message
 * (`state.groundingProcessed`).
 *
 * Gemini attaches groundingMetadata to the final chunk, after the answer text has
 * already streamed, so any open text/thinking block is flushed and closed first
 * and the search pair takes the next indices.
 */
function emitGroundingWebSearch(candidate, state, results) {
  if (state.groundingProcessed) return;
  const grounding = candidate.groundingMetadata || candidate.grounding_metadata;
  if (!grounding || typeof grounding !== "object") return;
  const webResults = toClaudeWebSearchResults(collectGroundingWebItems(grounding));
  if (webResults.length === 0) return;

  // Close the open text/thinking block first so the search pair gets fresh indices. On the
  // finish chunk the held XML tail is part of that answer text and goes out before the pair.
  flushMarkdownBuffer(state, results);
  if (candidate.finishReason) flushXmlInvokeBuffer(state, results);
  if (state.openTextBlockIdx !== null) {
    results.push({ type: "content_block_stop", index: state.openTextBlockIdx });
    state.openTextBlockIdx = null;
  }

  const queries = grounding.webSearchQueries || grounding.web_search_queries;
  const query = Array.isArray(queries) && typeof queries[0] === "string" ? queries[0] : "";

  const { events, nextIndex } = buildClaudeWebSearchBlockEvents({
    query,
    results: webResults,
    startIndex: state.contentBlockIndex,
  });
  results.push(...events);
  state.contentBlockIndex = nextIndex;

  state.groundingProcessed = true;
}

/**
 * Direct Gemini → Claude response translator.
 * Converts Gemini streaming chunks directly to Claude Messages API
 * streaming events, skipping the OpenAI hub intermediate step.
 *
 * Fix (issue #253): Keep the text content_block open across streaming chunks
 * instead of opening+closing it on every chunk. This prevents Claude Code
 * from rendering each delta on a separate line.
 */
export function geminiToClaudeResponse(chunk, state) {
  if (!chunk) {
    if (!state) return null;
    const results = [];
    if (!state.claudeFinishEmitted) {
      flushMarkdownBuffer(state, results);
      flushXmlInvokeBuffer(state, results);
      if (state.openTextBlockIdx != null) {
        results.push({ type: "content_block_stop", index: state.openTextBlockIdx });
        state.openTextBlockIdx = null;
      }
      if (state.messageId && !state.upstreamError) {
        if (state.doneMarkerSeen) {
          state.claudeFinishEmitted = true;
          results.push({
            type: "message_delta",
            delta: {
              stop_reason: state.hasToolUse ? "tool_use" : "end_turn",
              stop_sequence: null,
            },
            usage: toClaudeClientUsage(state.usage),
          });
          results.push({ type: "message_stop" });
        } else {
          const message = "Upstream stream ended without a terminal marker";
          state.claudeFinishEmitted = true;
          state.upstreamError = {
            status: 502,
            type: "server_error",
            code: "stream_early_eof",
            message,
          };
          results.push({
            type: "error",
            error: { type: "api_error", message },
          });
        }
      }
    }
    return results.length > 0 ? results : null;
  }

  // Handle Antigravity wrapper
  const response = chunk.response || chunk;
  if (!response || !response.candidates?.[0]) {
    const errorObj = response?.error || chunk?.error;
    const hasObjectError =
      errorObj &&
      typeof errorObj === "object" &&
      !Array.isArray(errorObj) &&
      Object.keys(errorObj).length > 0;
    const hasStringError = typeof errorObj === "string" && errorObj.trim().length > 0;
    if (state && (hasObjectError || hasStringError)) {
      const errRecord = hasObjectError ? errorObj : null;
      const rawCode = errRecord?.code;
      const rawStatus = errRecord?.status;
      const rawStatusCode = errRecord?.status_code;
      const status =
        typeof rawStatusCode === "number" && rawStatusCode >= 400 && rawStatusCode <= 599
          ? rawStatusCode
          : typeof rawCode === "number" && rawCode >= 400 && rawCode <= 599
            ? rawCode
            : typeof rawStatus === "number" && rawStatus >= 400 && rawStatus <= 599
              ? rawStatus
              : rawStatus === "RESOURCE_EXHAUSTED"
                ? 429
                : 502;
      const message =
        typeof errRecord?.message === "string" && errRecord.message
          ? errRecord.message
          : hasStringError
            ? errorObj
            : "Gemini upstream failure";
      state.upstreamError = {
        status,
        type: status === 429 ? "rate_limit_error" : "server_error",
        code:
          typeof rawStatus === "string" && rawStatus
            ? rawStatus
            : typeof errRecord?.code === "string" && errRecord.code
              ? errRecord.code
              : status === 429
                ? "rate_limit_exceeded"
                : "bad_gateway",
        message,
      };
    }
    return null;
  }
  // message_stop closed the stream; a later chunk (for example a trailing usage chunk that
  // repeats finishReason) must not add events after it.
  if (state.claudeFinishEmitted) return null;

  const results = [];
  const candidate = response.candidates[0];
  const content = candidate.content;

  // ── Initialize: emit message_start ─────────────────────────────
  if (!state.messageId) {
    state.messageId = response.responseId || `msg_${Date.now()}`;
    state.model = response.modelVersion || "gemini";
    state.contentBlockIndex = 0;
    // Track open text block so we can keep it open across chunks
    state.openTextBlockIdx = null;
    state._markdownBuffer = "";
    state._markdownCodeSpanRun = 0;
    state._markdownTrailingBackslash = false;
    state._markdownFenceRun = 0;
    state._markdownFenceOpening = false;
    state._markdownFenceClosingRun = 0;
    state._markdownLineIndent = 0;

    results.push({
      type: "message_start",
      message: {
        id: state.messageId,
        type: "message",
        role: "assistant",
        model: state.model,
        content: [],
        stop_reason: null,
        stop_sequence: null,
        usage: { input_tokens: 0, output_tokens: 0 },
      },
    });
  }

  // ── Process parts ──────────────────────────────────────────────
  if (content?.parts) {
    for (const part of content.parts) {
      const hasThoughtSig = part.thoughtSignature || part.thought_signature;
      const isThought = part.thought === true;

      // Capture thoughtSignature so the next functionCall (or same-part call)
      // can persist it for Claude→Gemini follow-up turns (#8979 / #2504 parity).
      if (typeof hasThoughtSig === "string" && hasThoughtSig.length > 0) {
        state.pendingThoughtSignature = hasThoughtSig;
      }

      // Thinking content → thinking block (always open+close per chunk)
      if (isThought && part.text) {
        // Close any open text block first
        flushMarkdownBuffer(state, results);
        if (state.openTextBlockIdx !== null) {
          results.push({ type: "content_block_stop", index: state.openTextBlockIdx });
          state.openTextBlockIdx = null;
        }
        const idx = state.contentBlockIndex++;
        results.push({
          type: "content_block_start",
          index: idx,
          content_block: { type: "thinking", thinking: "", signature: "" },
        });
        results.push({
          type: "content_block_delta",
          index: idx,
          delta: { type: "thinking_delta", thinking: part.text },
        });
        results.push({ type: "content_block_stop", index: idx });
        continue;
      }

      // Standalone thoughtSignature part (no text / no functionCall): keep
      // pending and wait for the following functionCall — do not emit to Claude.
      if (
        typeof hasThoughtSig === "string" &&
        hasThoughtSig.length > 0 &&
        (part.text === undefined || part.text === "") &&
        !part.functionCall
      ) {
        continue;
      }

      // Function call → tool_use block
      if (part.functionCall) {
        // A later chunk can re-send a growing snapshot of a call that was already
        // emitted, with the same id (#19183). The first occurrence is kept, as in
        // gemini-to-openai.ts; a second tool_use with that id would run the call twice.
        const providerCallId = part.functionCall.id;
        if (typeof providerCallId === "string" && providerCallId.length > 0) {
          const emittedIds: Set<string> = (state.emittedToolUseIds ??= new Set());
          if (emittedIds.has(providerCallId)) {
            // The repeat can still carry this call's thoughtSignature; store it for
            // this call so the next call does not pick it up as pending.
            if (
              typeof state.pendingThoughtSignature === "string" &&
              state.pendingThoughtSignature
            ) {
              storeGeminiThoughtSignature(
                buildGeminiThoughtSignatureKey(state.signatureNamespace, providerCallId),
                state.pendingThoughtSignature
              );
              state.pendingThoughtSignature = null;
            }
            continue;
          }
          emittedIds.add(providerCallId);
        }
        // Close any open text block first
        flushMarkdownBuffer(state, results);
        if (state.openTextBlockIdx !== null) {
          results.push({ type: "content_block_stop", index: state.openTextBlockIdx });
          state.openTextBlockIdx = null;
        }
        const fc = part.functionCall;
        const rawToolName = fc.name;
        const restoredToolName = normalizeToolName(
          typeof rawToolName === "string" ? rawToolName : "",
          state.toolNameMap,
          state.clientTools
        );
        const idx = state.contentBlockIndex++;
        const toolId = fc.id || `toolu_${Date.now()}_${idx}`;

        const signatureForToolCall =
          (typeof hasThoughtSig === "string" && hasThoughtSig.length > 0 ? hasThoughtSig : null) ||
          (typeof state.pendingThoughtSignature === "string" &&
          state.pendingThoughtSignature.length > 0
            ? state.pendingThoughtSignature
            : null);
        if (signatureForToolCall) {
          storeGeminiThoughtSignature(
            buildGeminiThoughtSignatureKey(state.signatureNamespace, toolId),
            signatureForToolCall
          );
          state.pendingThoughtSignature = null;
        }

        results.push({
          type: "content_block_start",
          index: idx,
          content_block: {
            type: "tool_use",
            id: toolId,
            name: restoredToolName,
            input: {},
          },
        });

        const argsStr = JSON.stringify(
          stripGeminiPlaceholderArgs(restoredToolName, fc.args || {}, state.clientTools)
        );
        results.push({
          type: "content_block_delta",
          index: idx,
          delta: { type: "input_json_delta", partial_json: argsStr },
        });
        results.push({ type: "content_block_stop", index: idx });

        if (!state.hasToolUse) state.hasToolUse = true;
        continue;
      }

      // Regular text content → keep text block open across streaming chunks
      const isRegularText = part.text !== undefined && part.text !== "" && !hasThoughtSig;
      const isTextAfterThinking =
        hasThoughtSig &&
        part.text !== undefined &&
        part.text !== "" &&
        !isThought &&
        !part.functionCall;

      if (isRegularText || isTextAfterThinking) {
        const { cleaned, toolCalls: textToolCalls } = extractPermittedToolCalls(part.text, state);

        // Process any extracted text-format tool calls (<tool_call>, TOOL_CALL, <invoke>)
        if (textToolCalls.length > 0) {
          flushMarkdownBuffer(state, results);
          if (state.openTextBlockIdx !== null) {
            results.push({ type: "content_block_stop", index: state.openTextBlockIdx });
            state.openTextBlockIdx = null;
          }
          for (const tc of textToolCalls) {
            const idx = state.contentBlockIndex++;
            const restoredToolName = restoreDeclaredToolName(
              tc.name,
              state.toolNameMap,
              state.clientTools
            );
            const signatureForToolCall =
              (typeof hasThoughtSig === "string" && hasThoughtSig.length > 0
                ? hasThoughtSig
                : null) ||
              (typeof state.pendingThoughtSignature === "string" &&
              state.pendingThoughtSignature.length > 0
                ? state.pendingThoughtSignature
                : null);
            if (signatureForToolCall) {
              storeGeminiThoughtSignature(
                buildGeminiThoughtSignatureKey(state.signatureNamespace, tc.id),
                signatureForToolCall
              );
              state.pendingThoughtSignature = null;
            }

            results.push({
              type: "content_block_start",
              index: idx,
              content_block: { type: "tool_use", id: tc.id, name: restoredToolName, input: {} },
            });
            results.push({
              type: "content_block_delta",
              index: idx,
              delta: { type: "input_json_delta", partial_json: JSON.stringify(tc.args || {}) },
            });
            results.push({ type: "content_block_stop", index: idx });
            if (!state.hasToolUse) state.hasToolUse = true;
          }
        }

        if (cleaned) {
          // Rehydrate buffered Markdown boundary prefix before emitting.
          const bufferedPrefix = state._markdownBuffer || "";
          state._markdownBuffer = "";
          const combinedText = bufferedPrefix + cleaned;
          const {
            emit: textToEmit,
            hold: textToHold,
            backtickRun,
            trailingBackslash,
            fenceRun,
            fenceOpening,
            fenceClosingRun,
            lineIndent,
          } = splitMarkdownBoundary(
            combinedText,
            state._markdownCodeSpanRun || 0,
            state._markdownTrailingBackslash === true,
            state._markdownFenceRun || 0,
            state._markdownFenceOpening === true,
            state._markdownFenceClosingRun || 0,
            state._markdownLineIndent || 0
          );
          state._markdownBuffer = textToHold;
          state._markdownCodeSpanRun = backtickRun || 0;
          state._markdownTrailingBackslash = trailingBackslash === true;
          state._markdownFenceRun = fenceRun || 0;
          state._markdownFenceOpening = fenceOpening === true;
          state._markdownFenceClosingRun = fenceClosingRun || 0;
          state._markdownLineIndent = lineIndent || 0;

          // Fully-held chunk (e.g. "`" + "code" -> whole text deferred to the
          // boundary buffer): emitting an empty delta here opens a text block
          // and fires a zero-length text_delta for nothing. The held content
          // flushes on the next chunk; skip the event pair entirely.
          if (textToEmit) {
            // Open a new text block only if none is open yet
            if (state.openTextBlockIdx === null) {
              const idx = state.contentBlockIndex++;
              state.openTextBlockIdx = idx;
              results.push({
                type: "content_block_start",
                index: idx,
                content_block: { type: "text", text: "" },
              });
            }
            results.push({
              type: "content_block_delta",
              index: state.openTextBlockIdx,
              delta: { type: "text_delta", text: textToEmit },
            });
          }
        }
      }
    }
  }

  // ── Google Search grounding → server_tool_use + web_search_tool_result ──
  // Gemini attaches groundingMetadata to the last chunk (after the answer text
  // has streamed) and sometimes to an earlier chunk; emit the pair once, before
  // the finish block so the search blocks precede message_delta/message_stop.
  emitGroundingWebSearch(candidate, state, results);

  // ── Usage metadata ─────────────────────────────────────────────
  const usageMeta = response.usageMetadata || chunk.usageMetadata;
  if (usageMeta && typeof usageMeta === "object") {
    const previousUsage = state.usage;
    const previousRawInput =
      (previousUsage?.input_tokens ?? 0) + (previousUsage?.cache_read_input_tokens ?? 0);
    const inputTokens =
      typeof usageMeta.promptTokenCount === "number" &&
      Number.isFinite(usageMeta.promptTokenCount) &&
      usageMeta.promptTokenCount >= 0
        ? usageMeta.promptTokenCount
        : previousRawInput;
    // A count a snapshot omits keeps its last reported value. previousUsage.output_tokens
    // already holds candidates + thoughts, so the two are carried separately.
    if (
      typeof usageMeta.candidatesTokenCount === "number" &&
      Number.isFinite(usageMeta.candidatesTokenCount) &&
      usageMeta.candidatesTokenCount >= 0
    ) {
      state.geminiCandidatesTokens = usageMeta.candidatesTokenCount;
    }
    if (
      typeof usageMeta.thoughtsTokenCount === "number" &&
      Number.isFinite(usageMeta.thoughtsTokenCount) &&
      usageMeta.thoughtsTokenCount >= 0
    ) {
      state.geminiThoughtsTokens = usageMeta.thoughtsTokenCount;
    }
    const candidatesTokens = state.geminiCandidatesTokens ?? 0;
    const thoughtsTokens = state.geminiThoughtsTokens ?? 0;
    const hasCachedCount = Object.prototype.hasOwnProperty.call(
      usageMeta,
      "cachedContentTokenCount"
    );
    const reportedCachedTokens = usageMeta.cachedContentTokenCount;
    const cachedTokens =
      typeof reportedCachedTokens === "number" &&
      Number.isFinite(reportedCachedTokens) &&
      reportedCachedTokens >= 0 &&
      reportedCachedTokens <= inputTokens
        ? reportedCachedTokens
        : undefined;
    const previousCachedTokens = previousUsage?.cache_read_input_tokens;
    const effectiveCachedTokens =
      cachedTokens ??
      (!hasCachedCount &&
      typeof previousCachedTokens === "number" &&
      previousCachedTokens <= inputTokens
        ? previousCachedTokens
        : undefined);

    state.cacheEvidence = hasCachedCount
      ? cachedTokens === undefined
        ? "invalid"
        : cachedTokens > 0
          ? "hit"
          : "miss"
      : "unreported";

    state.usage = {
      // Accounting total: Gemini's promptTokenCount already includes cached content.
      // input_tokens below is the cache-exclusive Anthropic client projection.
      prompt_tokens: inputTokens,
      input_tokens: Math.max(
        0,
        inputTokens - (typeof effectiveCachedTokens === "number" ? effectiveCachedTokens : 0)
      ),
      output_tokens: candidatesTokens + thoughtsTokens,
    };
    if (typeof effectiveCachedTokens === "number") {
      state.usage.cache_read_input_tokens = effectiveCachedTokens;
    }
  }

  // ── Finish reason → close open blocks + message_delta + message_stop ──
  if (candidate.finishReason) {
    // Close any still-open text block before finishing
    flushMarkdownBuffer(state, results);
    // An unterminated <tool_call>/<invoke> tail was prose after all; release it as text.
    flushXmlInvokeBuffer(state, results);
    if (state.openTextBlockIdx !== null) {
      results.push({ type: "content_block_stop", index: state.openTextBlockIdx });
      state.openTextBlockIdx = null;
    }

    let stopReason;
    const reason = candidate.finishReason.toLowerCase();
    if (normalizeOpenAICompatibleFinishReason(reason) === "content_filter") {
      // SAFETY/RECITATION/BLOCKLIST/PROHIBITED_CONTENT/…: a safety block is a
      // refusal, not a completed turn — and it wins over an emitted tool call.
      stopReason = "refusal";
    } else if (state.hasToolUse || reason === "tool_calls") {
      stopReason = "tool_use";
    } else if (reason === "max_tokens" || reason === "length" || reason === "continuation") {
      stopReason = "max_tokens";
    } else if (isAbortFinishReason(reason)) {
      stopReason = "tool_use";
    } else {
      stopReason = "end_turn";
    }

    results.push({
      type: "message_delta",
      delta: { stop_reason: stopReason, stop_sequence: null },
      usage: toClaudeClientUsage(state.usage),
    });
    results.push({ type: "message_stop" });
    state.claudeFinishEmitted = true;
  }

  return results.length > 0 ? results : null;
}

register(FORMATS.GEMINI, FORMATS.CLAUDE, null, geminiToClaudeResponse);
register(FORMATS.ANTIGRAVITY, FORMATS.CLAUDE, null, geminiToClaudeResponse);
