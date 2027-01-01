import { register } from "../registry.ts";
import { FORMATS } from "../formats.ts";
import { buildGeminiUsageMetadata } from "./geminiUsageMetadata.ts";
import {
  OPENAI_TO_GEMINI_FINISH_REASON,
  parseToolArguments,
  refusalText,
  resolveToolCallIndex,
} from "./openai-to-gemini-sse.ts";
import { chargeRetained } from "../../utils/streamRetainedBudget.ts";
import { getReadableReasoningValue } from "../../utils/reasoningFields.ts";

type AntigravityCandidate = {
  content: {
    role: string;
    parts: Array<Record<string, unknown>>;
  };
  finishReason?: string;
};

type AntigravityUsageMetadata = {
  promptTokenCount: number;
  candidatesTokenCount: number;
  totalTokenCount: number;
  thoughtsTokenCount?: number;
  cachedContentTokenCount?: number;
};

type ToolCall = { id?: string; index?: number; function?: { name?: string; arguments?: string } };
type ToolCallState = {
  _toolCallAccum: Record<string, { id: string; name: string; arguments: string }>;
};

function collectDeltaParts(
  delta: { content?: string; tool_calls?: ToolCall[] },
  state: ToolCallState
) {
  const parts: AntigravityCandidate["content"]["parts"] = [];

  // Thinking/reasoning → thought part. OpenRouter and Groq name the field `reasoning`;
  // reasoning_content wins, and a value that is not a string is not a thought.
  const reasoningText = getReadableReasoningValue(delta);
  if (reasoningText) {
    parts.push({ thought: true, text: reasoningText });
  }

  // Text content, then a refusal (no content by design; literal output the client must see)
  if (delta.content) parts.push({ text: delta.content });
  if (refusalText(delta)) parts.push({ text: refusalText(delta) });

  // Accumulate tool calls silently (no emit until finish)
  if (delta.tool_calls) {
    for (const tc of delta.tool_calls) {
      const idx = resolveToolCallIndex(state._toolCallAccum, tc);
      if (!state._toolCallAccum[idx]) {
        state._toolCallAccum[idx] = { id: "", name: "", arguments: "" };
      }
      const accum = state._toolCallAccum[idx];
      if (tc.id) accum.id = tc.id;
      appendToolCallFragment(state, accum, tc);
    }
  }
  return parts;
}

/** Returns true when a call was dropped because its arguments are cut off or invalid. */
function flushToolCalls(state: ToolCallState, parts: AntigravityCandidate["content"]["parts"]) {
  let malformedCall = false;
  for (const { name, arguments: raw } of Object.values(state._toolCallAccum)) {
    const args = parseToolArguments(raw);
    if (args) parts.push({ functionCall: { name, args } });
    else malformedCall = true;
  }
  // A repeated finish chunk must not emit the same calls again.
  state._toolCallAccum = {};
  return malformedCall;
}

// Convert OpenAI SSE chunk to Antigravity SSE format
// Real Antigravity format:
//   data: {"response":{"candidates":[{"content":{"role":"model","parts":[...]}, "finishReason":"STOP"}], "usageMetadata":{...}, "modelVersion":"...", "responseId":"..."}}
// Tool calls: OpenAI sends incremental args across chunks → accumulate and emit ONCE at finish
export function openaiToAntigravityResponse(chunk, state) {
  if (!chunk) return null;

  const choice = chunk.choices?.[0];
  if (!choice) return chunk.usage ? usageOnlyChunkResponse(chunk.usage, state) : null;

  const delta = choice.delta || {};
  const finishReason = choice.finish_reason;

  // Init state
  if (!state._toolCallAccum) state._toolCallAccum = {};
  if (!state._responseId) state._responseId = chunk.id || `resp_${Date.now()}`;
  if (!state._modelVersion) state._modelVersion = chunk.model || "";

  const parts = collectDeltaParts(delta, state);
  let malformedCall = false;
  if (finishReason) {
    malformedCall = flushToolCalls(state, parts);
    if (parts.length === 0) parts.push({ text: "" });
  } else if (parts.length === 0) {
    return null;
  }

  // Build candidate
  const candidate: AntigravityCandidate = { content: { role: "model", parts } };

  // Finish reason mapping
  if (finishReason) {
    state._finishSent = true;
    candidate.finishReason = malformedCall
      ? "MALFORMED_FUNCTION_CALL"
      : (OPENAI_TO_GEMINI_FINISH_REASON[finishReason] ?? "STOP");
  }

  // Build response
  const response: {
    candidates: AntigravityCandidate[];
    modelVersion: string;
    responseId: string;
    usageMetadata?: AntigravityUsageMetadata;
  } = {
    candidates: [candidate],
    modelVersion: state._modelVersion,
    responseId: state._responseId,
  };

  // Usage metadata
  const usage = chunk.usage || state._usage;
  if (usage) {
    response.usageMetadata = buildGeminiUsageMetadata(usage);
    state._usageSent = true;
  }

  return { response };
}

function appendToolCallFragment(
  state: unknown,
  accum: { name: string; arguments: string },
  tc: { function?: { name?: string; arguments?: string } }
): void {
  const grown = (tc.function?.name?.length ?? 0) + (tc.function?.arguments?.length ?? 0);
  if (!chargeRetained(state, grown)) return;
  if (tc.function?.name) accum.name += tc.function.name;
  if (tc.function?.arguments) accum.arguments += tc.function.arguments;
}

// OpenAI upstreams called with `stream_options.include_usage` send usage in a
// separate final chunk with `choices: []`, after the finish chunk. The finish
// chunk is already out by then, so forward it as its own chunk (empty text part,
// no finishReason) unless usage already went out. Usage seen before the finish
// chunk stays stashed for it (see openaiToAntigravityResponse).
function usageOnlyChunkResponse(usage, state) {
  if (!state._finishSent) {
    state._usage = usage;
    return null;
  }
  if (state._usageSent) return null;
  state._usageSent = true;
  return {
    response: {
      candidates: [{ content: { role: "model", parts: [{ text: "" }] } }],
      modelVersion: state._modelVersion,
      responseId: state._responseId,
      usageMetadata: buildGeminiUsageMetadata(usage),
    },
  };
}

// Register
register(FORMATS.OPENAI, FORMATS.ANTIGRAVITY, null, openaiToAntigravityResponse);
