// Gemini/Antigravity buffered-SSE -> chat.completion conversion (#7408).
// Extracted verbatim from sseParser.ts (file-size cap): pure parsing, no host
// state, following the handlers submodule pattern (chatCore/, responseSanitizer/).
import type { TextualToolGate } from "../../translator/helpers/textualToolGate.ts";
import { normalizeOpenAICompatibleFinishReasonString } from "../../utils/finishReason.ts";
import { stripObfuscationZeroWidth } from "../../utils/zeroWidth.ts";
import {
  TRUNCATED_STREAM_FINISH_REASON,
  hasSseDoneMarker,
  markTruncatedStreamBody,
} from "./truncation.ts";

type UsageSnapshot = {
  prompt_tokens?: number;
  completion_tokens?: number;
  total_tokens?: number;
  prompt_tokens_details?: { cached_tokens: number };
  completion_tokens_details?: { reasoning_tokens: number };
};

function isList(value: unknown): value is readonly unknown[] {
  return Array.isArray(value);
}

function asRecord(value: unknown): Record<string, unknown> | undefined {
  return isRecord(value) ? value : undefined;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !isList(value);
}

type AccumulatedToolCall = {
  id: string;
  index: number;
  type: "function";
  function: { name: string; arguments: string };
};

/** Mutable accumulator threaded through one SSE payload's worth of parsing. */
type GeminiSSEAccumulator = {
  textContent: string;
  /** Joined `thought: true` parts, returned as `reasoning_content`. */
  reasoningContent: string;
  finishReason: string;
  sawFinishReason: boolean;
  usage: UsageSnapshot | null;
  sawContent: boolean;
  toolCalls: AccumulatedToolCall[];
  /** Which textual tool calls the request permits; absent when it is not known. */
  gate?: TextualToolGate | null;
};

function stripZeroWidth(value: unknown): unknown {
  if (typeof value === "string") return stripObfuscationZeroWidth(value);
  if (isList(value)) return value.map(stripZeroWidth);
  if (isRecord(value)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = stripZeroWidth(v);
    }
    return out;
  }
  return value;
}

/**
 * Detect the `[Tool call: name]\nArguments: {...}` textual convention some
 * Gemini/Antigravity models emit instead of a native functionCall part.
 */
function tryParseTextualToolCall(
  text: string
): { name: string; args: unknown; prefix: string } | null {
  const normalized = stripObfuscationZeroWidth(text);
  const match = normalized.match(
    /^([\s\S]*?)\[Tool call:\s*([^\]\n]+)\]\s*\nArguments:\s*([\s\S]+?)\s*$/
  );
  if (!match) return null;
  const name = match[2]?.trim();
  const rawArgs = match[3]?.trim();
  if (!name || !rawArgs) return null;
  try {
    return { name, args: stripZeroWidth(JSON.parse(rawArgs)), prefix: match[1] ?? "" };
  } catch {
    return null;
  }
}

/** Extract the markdown shortcut some Gemini variants send (top-level or nested). */
function extractGeminiMarkdownShortcut(parsed: Record<string, unknown>): string | null {
  if (typeof parsed.markdown === "string") return parsed.markdown;
  const response = asRecord(parsed.response);
  return typeof response?.markdown === "string" ? response.markdown : null;
}

function pushTextualToolCall(
  call: { name: string; args: unknown },
  acc: GeminiSSEAccumulator
): void {
  acc.toolCalls.push({
    id: `${call.name}-${Date.now()}-${acc.toolCalls.length}`,
    index: acc.toolCalls.length,
    type: "function",
    function: { name: call.name, arguments: JSON.stringify(call.args || {}) },
  });
}

/** Append one candidate content part (text or textual tool call) onto the accumulator. */
function applyCandidatePart(part: Record<string, unknown>, acc: GeminiSSEAccumulator): void {
  // Native function calls (Gemini 3.x / Antigravity)
  const fc = asRecord(part.functionCall);
  if (fc && typeof fc.name === "string") {
    acc.toolCalls.push({
      id:
        typeof fc.id === "string" && fc.id.length > 0
          ? fc.id
          : `${fc.name}-${Date.now()}-${acc.toolCalls.length}`,
      index: acc.toolCalls.length,
      type: "function",
      function: {
        name: fc.name,
        arguments: JSON.stringify(stripZeroWidth(fc.args ?? {})),
      },
    });
    acc.sawContent = true; // a tool-only stream cut before finishReason is still a cut stream
    return;
  }

  if (typeof part.text !== "string") return;
  if (part.thought === true) {
    acc.reasoningContent += part.text;
    return;
  }

  const textualToolCall = tryParseTextualToolCall(part.text);
  if (textualToolCall && (!acc.gate || acc.gate.may(textualToolCall.name))) {
    pushTextualToolCall(textualToolCall, acc);
  } else {
    acc.textContent += part.text;
  }
  acc.sawContent = true;
}

/** Walk the first candidate's content parts, if present, mutating the accumulator. */
function applyCandidateContentParts(
  candidate: Record<string, unknown> | undefined,
  acc: GeminiSSEAccumulator
): boolean {
  const content = asRecord(candidate?.content);
  const parts = content?.parts;
  if (!isList(parts)) return true;
  for (const part of parts) {
    // A null part terminates this frame, preserving content accumulated before it.
    if (part === null) return false;
    if (isRecord(part)) applyCandidatePart(part, acc);
  }
  return true;
}

/** Normalize and apply the candidate's finishReason, if present. */
function applyFinishReason(
  candidate: Record<string, unknown> | undefined,
  acc: GeminiSSEAccumulator
): void {
  if (!candidate?.finishReason) return;
  acc.sawFinishReason = true;
  acc.finishReason = normalizeOpenAICompatibleFinishReasonString(
    String(candidate.finishReason).toLowerCase()
  );
}

/** A finite, non-negative number from `value`, else `fallback`. */
function nonNegativeOr(value: unknown, fallback?: number): number | undefined {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : fallback;
}

/**
 * Resolve the cached-token count of a usage snapshot. A reported count larger than the prompt
 * is invalid; a snapshot that omits the field keeps the last valid count (snapshots are cumulative).
 */
function resolveCachedTokens(
  um: Record<string, unknown>,
  promptTokens: number | undefined,
  previousCachedTokens: number | undefined
): number | undefined {
  if (!Object.hasOwn(um, "cachedContentTokenCount")) {
    return previousCachedTokens;
  }
  const reported = nonNegativeOr(um.cachedContentTokenCount);
  return reported !== undefined && typeof promptTokens === "number" && reported <= promptTokens
    ? reported
    : undefined;
}

/**
 * Fold the resolved cached-token count into the accumulated usage. A positive count is exposed as
 * `prompt_tokens_details.cached_tokens` (a breakdown of the inclusive prompt count, not extra
 * input). A reported zero or an invalid count keeps the plain usage shape: this object is returned
 * to clients as-is, so no internal evidence marker is added to it. A snapshot that omits the field
 * keeps the last valid count.
 */
function applyCacheEvidence(
  usage: UsageSnapshot,
  um: Record<string, unknown>,
  cachedTokens: number | undefined
): void {
  if (typeof cachedTokens === "number" && cachedTokens > 0) {
    usage.prompt_tokens_details = { cached_tokens: cachedTokens };
  } else if (Object.hasOwn(um, "cachedContentTokenCount")) {
    delete usage.prompt_tokens_details;
  }
}

/**
 * The event's usageMetadata. Cloud Code nests it under `response`; native Gemini can send it at
 * the top level, also next to a `response` that carries only candidates.
 */
function readUsageMetadata(parsed: Record<string, unknown>): Record<string, unknown> | undefined {
  const response = asRecord(parsed.response);
  const um = response?.usageMetadata ?? parsed.usageMetadata;
  return asRecord(um);
}

/**
 * Resolve the cumulative completion count and its reasoning part. Gemini reports thoughts apart
 * from candidates; OpenAI's completion_tokens includes them (same rule as the streaming and
 * non-stream translators). A snapshot without candidatesTokenCount keeps the last completion.
 */
function resolveCompletionTokens(
  um: Record<string, unknown>,
  previousUsage: UsageSnapshot
): { completionTokens: number | undefined; reasoningTokens: number | undefined } {
  const previousReasoningTokens = previousUsage.completion_tokens_details?.reasoning_tokens;
  const reasoningTokens = nonNegativeOr(um.thoughtsTokenCount, previousReasoningTokens);
  const candidateTokens = nonNegativeOr(um.candidatesTokenCount);
  const completionTokens =
    candidateTokens === undefined
      ? nonNegativeOr(previousUsage.completion_tokens)
      : candidateTokens + (reasoningTokens ?? 0);
  return { completionTokens, reasoningTokens };
}

/** Resolve total tokens while preserving Gemini's first-zero and later-zero semantics. */
function resolveTotalTokens(
  reportedTotalTokens: number | undefined,
  previousUsage: UsageSnapshot,
  previousTotalTokens: number | undefined,
  promptTokens: number | undefined,
  completionTokens: number | undefined
): number | undefined {
  const derivedTotal =
    typeof promptTokens === "number" && typeof completionTokens === "number"
      ? promptTokens + completionTokens
      : undefined;
  return reportedTotalTokens === 0 && !Object.hasOwn(previousUsage, "total_tokens")
    ? derivedTotal
    : (reportedTotalTokens ?? previousTotalTokens ?? derivedTotal);
}

/** Extract usageMetadata into the OpenAI-shaped usage object, if present. */
function applyUsageMetadata(parsed: Record<string, unknown>, acc: GeminiSSEAccumulator): void {
  const um = readUsageMetadata(parsed);
  if (!um) return;

  const previousUsage = acc.usage ?? {};
  const previousPromptTokens = nonNegativeOr(previousUsage.prompt_tokens);
  const previousTotalTokens = nonNegativeOr(previousUsage.total_tokens);
  const promptTokens = nonNegativeOr(um.promptTokenCount, previousPromptTokens);
  const { completionTokens, reasoningTokens } = resolveCompletionTokens(um, previousUsage);
  // Preserve the upstream total-zero semantics and the PR reasoning-inclusive counts.
  const totalTokens = resolveTotalTokens(
    nonNegativeOr(um.totalTokenCount),
    previousUsage,
    previousTotalTokens,
    promptTokens,
    completionTokens
  );

  const previousCachedTokens = previousUsage.prompt_tokens_details?.cached_tokens;
  const cachedTokens = resolveCachedTokens(
    um,
    typeof promptTokens === "number" ? promptTokens : undefined,
    previousCachedTokens
  );

  const nextUsage: UsageSnapshot = {
    ...previousUsage,
    ...(typeof promptTokens === "number" ? { prompt_tokens: promptTokens } : {}),
    ...(typeof completionTokens === "number" ? { completion_tokens: completionTokens } : {}),
    ...(typeof totalTokens === "number" ? { total_tokens: totalTokens } : {}),
    ...(typeof reasoningTokens === "number" && reasoningTokens > 0
      ? { completion_tokens_details: { reasoning_tokens: reasoningTokens } }
      : {}),
  };
  applyCacheEvidence(nextUsage, um, cachedTokens);
  acc.usage = nextUsage;
}

/** Parse one `data:` line's JSON payload and fold it into the accumulator (best-effort). */
function applyGeminiSSEDataLine(payload: string, acc: GeminiSSEAccumulator): void {
  try {
    const parsed = asRecord(JSON.parse(payload));
    if (!parsed) return;

    const markdown = extractGeminiMarkdownShortcut(parsed);
    if (markdown) {
      acc.textContent += markdown;
      acc.sawContent = true;
    }

    const response = asRecord(parsed.response ?? parsed);
    const candidates = response?.candidates;
    const candidate = isList(candidates) ? asRecord(candidates[0]) : undefined;

    if (!applyCandidateContentParts(candidate, acc)) return;
    applyFinishReason(candidate, acc);
    applyUsageMetadata(parsed, acc);
  } catch {
    // Ignore malformed lines
  }
}

/** Assemble the final non-streaming chat.completion payload from the accumulator. */
function buildChatCompletionFromAccumulator(
  acc: GeminiSSEAccumulator,
  fallbackModel: string
): Record<string, unknown> {
  const message: Record<string, unknown> = {
    role: "assistant",
    content: acc.textContent || null,
  };
  if (acc.reasoningContent) message.reasoning_content = acc.reasoningContent;

  let finishReason = acc.finishReason;
  if (acc.toolCalls.length > 0) {
    message.tool_calls = acc.toolCalls;
    finishReason = "tool_calls";
  }

  const result: Record<string, unknown> = {
    id: `chatcmpl-${Date.now()}`,
    object: "chat.completion",
    created: Math.floor(Date.now() / 1000),
    model: fallbackModel || "unknown",
    choices: [
      {
        index: 0,
        message,
        finish_reason: finishReason,
      },
    ],
  };

  if (acc.usage) {
    result.usage = acc.usage;
  }

  return result;
}

/**
 * Convert Gemini/Antigravity SSE chunks into a single non-streaming OpenAI
 * chat.completion JSON response.  Gemini SSE carries payloads like:
 *
 *   data: {"markdown":"...chunk..."}
 *   data: {"response":{"candidates":[{"content":{"parts":[{"text":"..."}]},"finishReason":"STOP"}],"usageMetadata":{...}}}
 *   data: {"remainingCredits":[...]}
 *
 * Reuses the same parsing logic as processAntigravitySSEPayload() in sseCollect.ts
 * so that format conversion is functionally equivalent to the previous
 * collectStreamToResponse() approach.  Intentional differences:
 *   - remainingCredits is NOT embedded into the result (handled separately
 *     by the credits-extraction TransformStream in antigravity.ts).
 *   - The synthetic `id` uses `chatcmpl-${Date.now()}` (no UUID suffix)
 *     because this path runs once per response, not per chunk.
 */
export function parseSSEToGeminiResponse(
  rawSSE: string,
  fallbackModel: string,
  gate?: TextualToolGate | null
): Record<string, unknown> | null {
  const lines = String(rawSSE || "").split("\n");
  const acc: GeminiSSEAccumulator = {
    textContent: "",
    reasoningContent: "",
    finishReason: "stop",
    sawFinishReason: false,
    usage: null,
    sawContent: false,
    toolCalls: [],
    gate,
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("data:")) continue;
    const payload = trimmed.slice(5).trim();
    if (!payload || payload === "[DONE]") continue;

    applyGeminiSSEDataLine(payload, acc);
  }

  // The marker and its arguments are usually split over several parts: retry on the joined text.
  const joinedToolCall = tryParseTextualToolCall(acc.textContent);
  if (joinedToolCall && (!gate || gate.may(joinedToolCall.name))) {
    pushTextualToolCall(joinedToolCall, acc);
    // Only the marker and its arguments are the call: prose before the marker stays content.
    acc.textContent = joinedToolCall.prefix.trim() ? joinedToolCall.prefix.trimEnd() : "";
  }

  if (!acc.sawContent && acc.toolCalls.length === 0) return null;

  // #18432 — content but no candidate finishReason (nor [DONE]): the stream was cut.
  const streamCut = !acc.sawFinishReason && acc.sawContent && !hasSseDoneMarker(rawSSE);
  if (streamCut) {
    acc.finishReason = TRUNCATED_STREAM_FINISH_REASON;
  }

  return markTruncatedStreamBody(buildChatCompletionFromAccumulator(acc, fallbackModel), streamCut);
}
