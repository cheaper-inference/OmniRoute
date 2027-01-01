/**
 * Convert an OpenAI Chat Completions stream/response into the Gemini
 * `:streamGenerateContent` / `:generateContent` shape used by the
 * `@google/genai` SDK.
 *
 * Why this exists
 * ---------------
 * The `/v1beta/models/{model}:streamGenerateContent` route delegates the
 * actual LLM call to `handleChat`, which always returns OpenAI-format SSE:
 *
 *   data: {"choices":[{"delta":{"content":"Hi"},"finish_reason":null}],...}
 *   data: {"choices":[{"delta":{},"finish_reason":"stop"}],"usage":{...},...}
 *   data: [DONE]
 *
 * `@google/genai` expects Gemini SSE, which has a different chunk shape
 * AND no terminal sentinel — the stream simply closes:
 *
 *   data: {"candidates":[{"content":{"role":"model","parts":[{"text":"Hi"}]},"index":0}]}
 *   data: {"candidates":[{"content":{"role":"model","parts":[{"text":""}]},
 *            "finishReason":"STOP","index":0}],"usageMetadata":{...},"modelVersion":"..."}
 *   (stream closes — no [DONE])
 *
 * Forwarding the raw OpenAI SSE to the Gemini SDK made it crash with
 * `SyntaxError: Unexpected token 'D', "[DONE]" is not valid JSON`, because
 * the SDK tries to `JSON.parse("[DONE]")`.
 *
 * Ported from upstream decolua/9router#225 by @SteelMorgan.
 */

import { buildErrorBody, sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { resolveChoiceIndexes } from "../../utils/choiceIndexes.ts";
import {
  chargeRetained,
  isRetainedBudgetExceeded,
  RETAINED_BUDGET_EXCEEDED_MESSAGE,
} from "../../utils/streamRetainedBudget.ts";
import { getReadableReasoningValue } from "../../utils/reasoningFields.ts";
import { resolveStreamErrorFrameStatus } from "../../utils/streamErrorFormat.ts";
import { geminiCallReference } from "../helpers/geminiToolCallIds.ts";
import {
  buildGeminiUsageMetadata,
  convertChunkWithUsage,
  type GeminiUsageMetadata,
  type GeminiUsageState,
  type OpenAIUsage,
} from "./geminiUsageMetadata.ts";

/** Map OpenAI finish_reason → Gemini finishReason */
export const OPENAI_TO_GEMINI_FINISH_REASON: Record<string, string> = {
  stop: "STOP",
  length: "MAX_TOKENS",
  tool_calls: "STOP",
  content_filter: "SAFETY",
  // The stream pipeline's own failure marker: a failed turn is not a clean STOP.
  error: "OTHER",
};

interface OpenAIToolCallDelta {
  index?: number;
  id?: string;
  type?: string;
  function?: { name?: string; arguments?: string };
}

interface OpenAIChoiceDelta {
  content?: string | null;
  refusal?: string | null;
  reasoning_content?: string | null;
  role?: string;
  tool_calls?: OpenAIToolCallDelta[];
}

interface OpenAIChoice {
  index?: number;
  delta?: OpenAIChoiceDelta;
  finish_reason?: string | null;
}

interface OpenAIStreamChunk {
  choices?: OpenAIChoice[];
  usage?: OpenAIUsage | null;
  model?: string;
  error?: { message?: unknown; code?: unknown; retry_after?: unknown } | null;
}

/** Google RPC status names for the HTTP codes an in-band error frame carries. */
const RPC_STATUS_BY_CODE: Record<number, string> = {
  400: "INVALID_ARGUMENT",
  401: "UNAUTHENTICATED",
  403: "PERMISSION_DENIED",
  404: "NOT_FOUND",
  429: "RESOURCE_EXHAUSTED",
  500: "INTERNAL",
  503: "UNAVAILABLE",
  504: "DEADLINE_EXCEEDED",
};

const RETRY_INFO_TYPE = "type.googleapis.com/google.rpc.RetryInfo";

/** An in-band OpenAI error frame as the Google RPC error body a Gemini SDK reads. */
function openAIErrorToGeminiError(error: NonNullable<OpenAIStreamChunk["error"]>) {
  // The pipeline writes textual codes ("rate_limit_exceeded"), not only numeric ones.
  const httpCode = resolveStreamErrorFrameStatus(error);
  const retryAfter = error.retry_after;
  return {
    error: {
      code: httpCode,
      message: sanitizeErrorMessage(error.message) || "Upstream failure",
      status: RPC_STATUS_BY_CODE[httpCode] ?? (httpCode >= 500 ? "UNAVAILABLE" : "UNKNOWN"),
      // google.rpc.RetryInfo: the Gemini CLI reads the retry delay from here.
      ...(typeof retryAfter === "number" && Number.isFinite(retryAfter) && retryAfter > 0
        ? { details: [{ "@type": RETRY_INFO_TYPE, retryDelay: `${retryAfter}s` }] }
        : {}),
    },
  };
}

interface GeminiFunctionCall {
  name: string;
  args: Record<string, unknown>;
  id?: string;
}

interface GeminiFunctionResponse {
  name: string;
  response: Record<string, unknown>;
}

interface GeminiPart {
  text?: string;
  thought?: boolean;
  thoughtSignature?: string;
  functionCall?: GeminiFunctionCall;
  functionResponse?: GeminiFunctionResponse;
}

type ToolCallAccumulator = Record<number, { id: string; name: string; arguments: string }>;

export interface GeminiToolCallState extends GeminiUsageState {
  // Tool indexes restart at zero in each choice. Only a choice's own finish flushes its calls.
  toolCallsByChoice?: Map<number, ToolCallAccumulator>;
}

/**
 * Pick the accumulator slot for a streamed tool-call fragment. A numeric `index` is used
 * as sent. Some OpenAI-compatible endpoints omit it: then a fragment that brings a new
 * id, different from the latest call's id, starts the next call; any other fragment
 * continues the latest call.
 */
export function resolveToolCallIndex(
  accum: Record<number, { id: string }>,
  tc: { index?: number; id?: string }
): number {
  if (typeof tc.index === "number") return tc.index;
  const keys = Object.keys(accum).map(Number);
  if (keys.length === 0) return 0;
  const latest = Math.max(...keys);
  return tc.id && accum[latest].id && tc.id !== accum[latest].id ? latest + 1 : latest;
}

/** Parse tool-call arguments; null when the JSON is cut off or invalid (blank or `null` means `{}`). */
export function parseToolArguments(raw: string | undefined): Record<string, unknown> | null {
  try {
    return (JSON.parse(raw?.trim() || "{}") ?? {}) as Record<string, unknown>;
  } catch {
    return null;
  }
}

/** The next turn needs the call id to find the upstream's thought signature for this call. */
function functionCallPart(
  id: string | undefined,
  name: string,
  args: Record<string, unknown>
): GeminiPart {
  if (!id) return { functionCall: { name, args } };
  return { functionCall: { name, args, id }, thoughtSignature: geminiCallReference(id) };
}

interface GeminiCandidate {
  content: { role: "model"; parts: GeminiPart[] };
  index: number;
  finishReason?: string;
}

type GeminiErrorChunk = ReturnType<typeof openAIErrorToGeminiError> & { usageMetadata?: undefined };

interface GeminiStreamChunk {
  candidates: GeminiCandidate[];
  usageMetadata?: GeminiUsageMetadata;
  modelVersion?: string;
}

/**
 * The refusal text of an OpenAI delta or message, or "". A refusal has no `content` by design
 * (structured outputs, safety): it is literal output the client must see, like Claude's text block.
 */
export function refusalText(value: unknown): string {
  const refusal = (value as { refusal?: unknown } | null | undefined)?.refusal;
  return typeof refusal === "string" ? refusal : "";
}

/** The refusal of an OpenAI message as Gemini text parts: none, or one. */
export function refusalParts(value: unknown): Array<{ text: string }> {
  const text = refusalText(value);
  return text ? [{ text }] : [];
}

/**
 * Build a Gemini-shape chunk from a single OpenAI delta event.
 *
 * Returns `null` when the event has nothing to forward (pure role-only
 * delta with no content and no finish_reason) so the caller can skip it.
 *
 * Exported for unit testing the per-chunk mapping in isolation.
 */
export function openAIChunkToGeminiChunk(
  parsed: OpenAIStreamChunk,
  fallbackModel: string,
  state?: GeminiToolCallState
): GeminiStreamChunk | GeminiErrorChunk | null {
  if (parsed.error && typeof parsed.error === "object")
    return openAIErrorToGeminiError(parsed.error);
  if (!Array.isArray(parsed.choices)) return null;
  if (!parsed.choices.length) {
    // Transport heartbeat (`choices: []`, no usage): forward an empty Gemini chunk so a client
    // idle-read timer resets. It must be a `data:` frame: @google/genai only drains those, and a
    // colon comment or lone newline breaks some versions. No candidates keeps it out of chat history.
    return parsed.usage ? null : { candidates: [] };
  }

  const candidates = choicesToGeminiCandidates(parsed.choices, state);
  if (!candidates.length) return null;

  const out: GeminiStreamChunk = { candidates };
  if (parsed.usage && candidates.some((candidate) => candidate.finishReason)) {
    out.usageMetadata = buildGeminiUsageMetadata(parsed.usage);
    out.modelVersion = parsed.model || fallbackModel;
  }
  return out;
}

function choicesToGeminiCandidates(
  choices: OpenAIChoice[],
  state?: GeminiToolCallState
): GeminiCandidate[] {
  const candidates: GeminiCandidate[] = [];
  const indexes = resolveChoiceIndexes(choices);
  for (const [position, choice] of choices.entries()) {
    if (!choice) continue;
    const index = indexes?.[position] ?? choice.index ?? position;
    const candidate = choiceToGeminiCandidate(choice, index, state);
    if (candidate) candidates.push(candidate);
  }
  return candidates;
}

function choiceToGeminiCandidate(
  choice: OpenAIChoice,
  index: number,
  state?: GeminiToolCallState
): GeminiCandidate | null {
  const delta: OpenAIChoiceDelta = choice.delta || {};

  const parts: GeminiPart[] = [];
  // A tool call whose arguments do not parse is dropped, never run with `{}`; the turn ends MALFORMED_FUNCTION_CALL.
  let malformedCall = false;
  // `reasoning` is the OpenRouter/Groq name; reasoning_content wins, and a non-string is skipped.
  const reasoningText = getReadableReasoningValue(delta);
  if (reasoningText) {
    parts.push({ text: reasoningText, thought: true });
  }
  if (delta.content) {
    parts.push({ text: String(delta.content) });
  }
  const refusal = refusalText(delta);
  if (refusal) parts.push({ text: refusal });

  // Buffer arguments per choice, but charge every fragment to the same stream budget.
  let accum = state?.toolCallsByChoice?.get(index);
  if (state && Array.isArray(delta.tool_calls) && delta.tool_calls.length) {
    if (!accum) {
      accum = {};
      (state.toolCallsByChoice ??= new Map()).set(index, accum);
    }
    for (const tc of delta.tool_calls) {
      const idx = resolveToolCallIndex(accum, tc);
      const entry = (accum[idx] ??= { id: "", name: "", arguments: "" });
      if (tc.id) entry.id = tc.id;
      const grown = (tc.function?.name?.length ?? 0) + (tc.function?.arguments?.length ?? 0);
      if (!chargeRetained(state, grown)) continue;
      if (tc.function?.name) entry.name += tc.function.name;
      if (tc.function?.arguments) entry.arguments += tc.function.arguments;
    }
  }

  // On finish, flush accumulated tool calls as complete functionCall parts.
  if (choice.finish_reason && accum) {
    for (const entry of Object.values(accum)) {
      if (!entry.name) continue;
      const args = parseToolArguments(entry.arguments);
      if (args) parts.push(functionCallPart(entry.id, entry.name, args));
      else malformedCall = true;
    }
    // A repeated finish chunk must not emit the same calls again.
    state?.toolCallsByChoice?.delete(index);
  }

  // Skip pure role-only deltas with no content and no finish signal.
  if (parts.length === 0 && !choice.finish_reason) return null;

  const candidate: GeminiCandidate = {
    content: {
      role: "model",
      parts: parts.length > 0 ? parts : [{ text: "" }],
    },
    index,
  };

  if (choice.finish_reason) {
    candidate.finishReason = malformedCall
      ? "MALFORMED_FUNCTION_CALL"
      : (OPENAI_TO_GEMINI_FINISH_REASON[choice.finish_reason] ?? "STOP");
  }

  return candidate;
}

function copyGeminiResponseHeaders(source: Headers): Headers {
  const headers = new Headers();
  source.forEach((value, name) => {
    const normalized = name.toLowerCase();
    if (
      normalized.startsWith("x-omniroute-") ||
      normalized === "retry-after" ||
      normalized.includes("ratelimit") ||
      normalized.includes("rate-limit")
    ) {
      headers.set(name, value);
    }
  });
  return headers;
}

/**
 * Wrap an OpenAI-SSE upstream `Response` and return a new `Response` whose
 * body is the equivalent Gemini SSE stream.
 *
 * Non-OK / no-body responses are passed through unchanged so that callers
 * upstream of the route can surface the error to the client untouched.
 */
export function transformOpenAISSEToGeminiSSE(upstreamResponse: Response, model: string): Response {
  if (!upstreamResponse.ok || !upstreamResponse.body) {
    return upstreamResponse;
  }

  const decoder = new TextDecoder();
  const encoder = new TextEncoder();

  // OpenAI SSE events are delimited by a blank line. A single `chunk` may
  // contain partial lines; carry the trailing fragment over to the next
  // chunk so we never JSON.parse a half-event.
  let buffer = "";

  // Per-stream tool-call accumulator (shared across transform + flush).
  const toolCallState: GeminiToolCallState = {};
  const budgetErrorFrame = () => {
    const errorBody = buildErrorBody(502, RETAINED_BUDGET_EXCEEDED_MESSAGE, undefined, {
      type: "server_error",
      code: "invalid_sse_payload",
    });
    return encoder.encode("data: " + JSON.stringify(errorBody) + "\r\n\r\n");
  };

  const transform = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      buffer += decoder.decode(chunk, { stream: true });
      const lines = buffer.split("\n");
      // Last entry may be a partial line — keep it for the next chunk.
      buffer = lines.pop() ?? "";

      for (const rawLine of lines) {
        // Strip a trailing CR from CRLF-terminated upstreams.
        const line = rawLine.endsWith("\r") ? rawLine.slice(0, -1) : rawLine;
        if (!line.startsWith("data:")) continue;

        const data = line.slice(5).trim();
        // Drop empty lines and the OpenAI `[DONE]` sentinel — Gemini SSE
        // ends by stream close, no sentinel needed.
        if (!data || data === "[DONE]") continue;

        let parsed: OpenAIStreamChunk;
        try {
          parsed = JSON.parse(data) as OpenAIStreamChunk;
        } catch {
          continue;
        }

        const geminiChunk = convertChunkWithUsage(
          parsed,
          model,
          toolCallState,
          openAIChunkToGeminiChunk
        );
        if (isRetainedBudgetExceeded(toolCallState)) {
          // One error frame, then end the stream (terminate also cancels the upstream body).
          controller.enqueue(budgetErrorFrame());
          controller.terminate();
          return;
        }
        if (!geminiChunk) continue;

        controller.enqueue(encoder.encode("data: " + JSON.stringify(geminiChunk) + "\r\n\r\n"));
      }
    },
    flush(controller) {
      // Drain any final buffered line. Gemini SSE ends on stream close —
      // no `[DONE]` sentinel is emitted.
      const line = buffer.endsWith("\r") ? buffer.slice(0, -1) : buffer;
      buffer = "";
      if (!line.startsWith("data:")) return;
      const data = line.slice(5).trim();
      if (!data || data === "[DONE]") return;
      let parsed: OpenAIStreamChunk;
      try {
        parsed = JSON.parse(data) as OpenAIStreamChunk;
      } catch {
        return;
      }
      const geminiChunk = convertChunkWithUsage(
        parsed,
        model,
        toolCallState,
        openAIChunkToGeminiChunk
      );
      if (isRetainedBudgetExceeded(toolCallState)) return controller.enqueue(budgetErrorFrame());
      if (!geminiChunk) return;
      controller.enqueue(encoder.encode("data: " + JSON.stringify(geminiChunk) + "\r\n\r\n"));
    },
  });

  const headers = copyGeminiResponseHeaders(upstreamResponse.headers);
  headers.set("Content-Type", "text/event-stream");
  headers.set("Cache-Control", "no-cache");
  return new Response(upstreamResponse.body.pipeThrough(transform), { status: 200, headers });
}

interface OpenAIToolCall {
  id?: string;
  type?: string;
  function?: { name?: string; arguments?: string };
}

interface OpenAIMessage {
  content?: string | null;
  refusal?: string | null;
  reasoning_content?: string | null;
  role?: string;
  tool_calls?: OpenAIToolCall[];
}

interface OpenAINonStreamChoice {
  index?: number;
  message?: OpenAIMessage;
  finish_reason?: string | null;
}

interface OpenAINonStreamResponse {
  candidates?: unknown;
  error?: unknown;
  choices?: OpenAINonStreamChoice[];
  usage?: OpenAIUsage | null;
  model?: string;
}

interface GeminiNonStreamResponse {
  candidates: Array<{
    content: { role: "model"; parts: GeminiPart[] };
    finishReason: string;
    index: number;
  }>;
  modelVersion: string;
  usageMetadata?: GeminiUsageMetadata;
}

function openAIMessageToGeminiParts(message: OpenAIMessage): {
  parts: GeminiPart[];
  malformedCall: boolean;
} {
  const parts: GeminiPart[] = [];
  const reasoningText = getReadableReasoningValue(message);
  if (reasoningText) {
    parts.push({ text: reasoningText, thought: true });
  }
  // Text content — only emit a text part when there is actual text, so a
  // pure tool-call response isn't padded with an empty-string part.
  const toolCalls = Array.isArray(message.tool_calls) ? message.tool_calls : [];
  const refusal = refusalText(message);
  if (message.content || (toolCalls.length === 0 && !refusal)) {
    parts.push({ text: String(message.content ?? "") });
  }
  if (refusal) parts.push({ text: refusal });
  // Tool calls → functionCall parts (arguments JSON string → object).
  let malformedCall = false;
  for (const tc of toolCalls) {
    const args = parseToolArguments(tc.function?.arguments);
    if (args) parts.push(functionCallPart(tc.id, tc.function?.name || "", args));
    else malformedCall = true;
  }
  return { parts, malformedCall };
}

/**
 * Convert an OpenAI Chat Completions JSON response into a Gemini
 * `GenerateContentResponse` JSON. Used by the non-streaming
 * `:generateContent` path.
 */
export async function convertOpenAIResponseToGemini(
  response: Response,
  model: string
): Promise<Response> {
  if (!response.ok) return response;

  const headers = copyGeminiResponseHeaders(response.headers);
  let body: OpenAINonStreamResponse;
  try {
    body = (await response.json()) as OpenAINonStreamResponse;
  } catch (err) {
    // Body wasn't JSON. Surface a Gemini-shape error so the SDK doesn't
    // choke on an unexpected payload.
    return Response.json(
      { error: { message: sanitizeErrorMessage(err), code: response.status } },
      { status: response.status, headers }
    );
  }

  // Already Gemini-shape (some upstreams may pre-translate) — pass through.
  if (body.candidates) {
    return Response.json(body, { headers });
  }

  // Surface upstream error objects untouched.
  if (body.error) {
    return Response.json(body, { status: response.status, headers });
  }

  const choices = Array.isArray(body.choices) ? body.choices : [];
  const candidates = choices.flatMap((choice, position) => {
    if (!choice?.message) return [];
    const { parts, malformedCall } = openAIMessageToGeminiParts(choice.message);
    return [
      {
        content: { role: "model" as const, parts },
        finishReason: malformedCall
          ? "MALFORMED_FUNCTION_CALL"
          : (OPENAI_TO_GEMINI_FINISH_REASON[choice.finish_reason ?? "stop"] ?? "STOP"),
        index: choice.index ?? position,
      },
    ];
  });
  if (!candidates.length) {
    return Response.json(body, { headers });
  }

  const geminiResponse: GeminiNonStreamResponse = {
    candidates,
    modelVersion: body.model || model,
  };

  if (body.usage) {
    geminiResponse.usageMetadata = buildGeminiUsageMetadata(body.usage);
  }

  return Response.json(geminiResponse, { headers });
}
