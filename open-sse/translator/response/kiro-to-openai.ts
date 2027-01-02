/**
 * Kiro to OpenAI Response Translator
 * Converts Kiro/AWS CodeWhisperer streaming events to OpenAI SSE format
 */
import { register } from "../registry.ts";
import { FORMATS } from "../formats.ts";
import { fallbackToolCallId } from "../helpers/toolCallHelper.ts";

type KiroStreamState = {
  responseId: string;
  created: number;
  model?: string;
  chunkIndex: number;
  toolNameMap?: Map<string, string>;
  sawToolUse?: boolean;
  toolCallIndex?: number;
  seenToolIds?: Map<string, number>;
  emittedToolArgs?: Set<string>;
  closedToolIds?: Set<string>;
  finishReason?: string;
  usage?: unknown;
};

function parseKiroEvent(chunk: string) {
  // Parse SSE format: event:xxx\ndata:xxx
  const lines = chunk.split("\n");
  let eventType = "";
  let eventData = "";

  for (const line of lines) {
    if (line.startsWith("event:")) {
      eventType = line.slice(6).trim();
    } else if (line.startsWith(":event-type:")) {
      eventType = line.slice(12).trim();
    } else if (line.startsWith("data:")) {
      eventData = line.slice(5).trim();
    } else if (line.startsWith(":content-type:")) {
      // Skip content-type header
    } else if (line.trim() && !line.startsWith(":")) {
      // Raw JSON data
      eventData = line.trim();
    }
  }

  if (!eventData) return null;

  try {
    const data = JSON.parse(eventData);
    data._eventType = eventType;
    return data;
  } catch {
    // Not JSON, might be raw text
    return { text: eventData, _eventType: eventType };
  }
}

function emitDelta(state: KiroStreamState, fields: Record<string, unknown>) {
  const chunk = {
    id: state.responseId,
    object: "chat.completion.chunk",
    created: state.created,
    model: state.model || "kiro",
    choices: [
      {
        index: 0,
        delta: { ...(state.chunkIndex === 0 ? { role: "assistant" } : {}), ...fields },
        finish_reason: null,
      },
    ],
  };
  state.chunkIndex++;
  return chunk;
}

function hasEmittedToolArgs(state: KiroStreamState, toolUseId: string): boolean {
  return state.emittedToolArgs instanceof Set && state.emittedToolArgs.has(toolUseId);
}

function isClosedTool(state: KiroStreamState, toolUseId: string): boolean {
  return state.closedToolIds instanceof Set && state.closedToolIds.has(toolUseId);
}

function markEmittedToolArgs(state: KiroStreamState, toolUseId: string) {
  if (!(state.emittedToolArgs instanceof Set)) {
    state.emittedToolArgs = new Set();
  }
  state.emittedToolArgs.add(toolUseId);
}

function markClosedTool(state: KiroStreamState, toolUseId: string) {
  if (!(state.closedToolIds instanceof Set)) {
    state.closedToolIds = new Set();
  }
  state.closedToolIds.add(toolUseId);
}

function normalizeToolUseId(rawId: unknown): string {
  return typeof rawId === "string" && rawId.trim().length > 0 ? rawId : "";
}

function emitToolArgDelta(state: KiroStreamState, index: number, args: string) {
  state.sawToolUse = true;
  return emitDelta(state, {
    tool_calls: [{ index, function: { arguments: args } }],
  });
}

function flushZeroArgStop(state: KiroStreamState, toolUseId: string, index: number) {
  markClosedTool(state, toolUseId);
  if (hasEmittedToolArgs(state, toolUseId)) return null;
  markEmittedToolArgs(state, toolUseId);
  return emitToolArgDelta(state, index, "{}");
}

function emitStringContinuation(
  state: KiroStreamState,
  toolUseId: string,
  index: number,
  delta: string,
  isStop: boolean
) {
  if (isStop && delta.trim().length === 0 && !hasEmittedToolArgs(state, toolUseId)) {
    return flushZeroArgStop(state, toolUseId, index);
  }
  if (delta.trim().length > 0) markEmittedToolArgs(state, toolUseId);
  if (isStop) markClosedTool(state, toolUseId);
  return emitToolArgDelta(state, index, delta);
}

function emitToolContinuation(
  state: KiroStreamState,
  toolUseId: string,
  index: number,
  toolUse: ToolUse
) {
  if (isClosedTool(state, toolUseId)) return null;
  const isStop = toolUse.stop === true;

  if (typeof toolUse.input === "string" && toolUse.input.length > 0) {
    return emitStringContinuation(state, toolUseId, index, toolUse.input, isStop);
  }
  if (typeof toolUse.input !== "string" && toolUse.input !== undefined && toolUse.input !== null) {
    markClosedTool(state, toolUseId);
    if (hasEmittedToolArgs(state, toolUseId)) return null;
    markEmittedToolArgs(state, toolUseId);
    return emitToolArgDelta(state, index, JSON.stringify(toolUse.input));
  }
  return isStop ? flushZeroArgStop(state, toolUseId, index) : null;
}

function resolveInitialStringArgs(
  state: KiroStreamState,
  toolUseId: string,
  input: string,
  isStop: boolean
): string {
  if (toolUseId && isStop) markClosedTool(state, toolUseId);
  if (input.trim().length > 0) {
    if (toolUseId) markEmittedToolArgs(state, toolUseId);
    return input;
  }
  if (!toolUseId || isStop) {
    if (toolUseId) markEmittedToolArgs(state, toolUseId);
    return "{}";
  }
  return input;
}

function resolveInitialToolArgs(
  state: KiroStreamState,
  toolUseId: string,
  toolUse: ToolUse
): string {
  const isStop = toolUse.stop === true;
  if (typeof toolUse.input === "string") {
    return resolveInitialStringArgs(state, toolUseId, toolUse.input, isStop);
  }
  const hasObjectInput = toolUse.input !== undefined && toolUse.input !== null;
  if (!hasObjectInput && toolUseId && !isStop) return "";
  if (toolUseId) {
    markEmittedToolArgs(state, toolUseId);
    markClosedTool(state, toolUseId);
  }
  return hasObjectInput ? JSON.stringify(toolUse.input) : "{}";
}

function emitToolUse(state: KiroStreamState, toolUse: ToolUse) {
  const toolUseId = normalizeToolUseId(toolUse.toolUseId);
  if (toolUseId) {
    if (!(state.seenToolIds instanceof Map)) {
      state.seenToolIds = new Map();
    }
    const existingIndex = state.seenToolIds.get(toolUseId);
    if (existingIndex !== undefined) {
      return emitToolContinuation(state, toolUseId, existingIndex, toolUse);
    }
  }

  const toolIndex = state.toolCallIndex ?? 0;
  state.toolCallIndex = toolIndex + 1;
  const toolCallId = toolUseId || fallbackToolCallId(toolIndex);
  if (toolUseId) {
    (state.seenToolIds as Map<string, number>).set(toolUseId, toolIndex);
  }
  // #1375: long tool names were hash-truncated for Kiro (sanitizeKiroTools).
  // Map the streamed name back to the original so the client sees the name
  // it sent. `state.toolNameMap` carries truncated → original entries.
  const rawName = toolUse.name || "";
  const toolName =
    state.toolNameMap instanceof Map ? state.toolNameMap.get(rawName) || rawName : rawName;
  const serializedArgs = resolveInitialToolArgs(state, toolUseId, toolUse);

  // #3980: record that this stream produced tool calls so the terminal
  // event reports finish_reason: "tool_calls" instead of "stop" — otherwise
  // agent clients (Hermes) treat the tool-call turn as finished and break.
  state.sawToolUse = true;

  return emitDelta(state, {
    tool_calls: [
      {
        index: toolIndex,
        id: toolCallId,
        type: "function",
        function: { name: toolName, arguments: serializedArgs },
      },
    ],
  });
}

function flushEmptyToolArgs(state: KiroStreamState): Record<string, unknown>[] {
  const chunks: Record<string, unknown>[] = [];
  if (!(state.seenToolIds instanceof Map)) return chunks;
  for (const [toolUseId, toolIndex] of state.seenToolIds) {
    if (hasEmittedToolArgs(state, toolUseId)) continue;
    markEmittedToolArgs(state, toolUseId);
    markClosedTool(state, toolUseId);
    chunks.push(emitToolArgDelta(state, toolIndex, "{}"));
  }
  return chunks;
}

function finishStream(state: KiroStreamState) {
  const emptyArgChunks = flushEmptyToolArgs(state);

  // #3980: if the stream produced tool calls, the terminal finish_reason must
  // be "tool_calls" (OpenAI semantics), not "stop".
  const finishReason = state.sawToolUse ? "tool_calls" : "stop";
  state.finishReason = finishReason; // Mark for usage injection in stream.js

  const openaiChunk: Record<string, unknown> = {
    id: state.responseId,
    object: "chat.completion.chunk",
    created: state.created,
    model: state.model || "kiro",
    choices: [
      {
        index: 0,
        delta: {},
        finish_reason: finishReason,
      },
    ],
  };

  // Include usage in final chunk if available
  if (state.usage && typeof state.usage === "object") {
    openaiChunk.usage = state.usage;
  }

  return emptyArgChunks.length > 0 ? [...emptyArgChunks, openaiChunk] : openaiChunk;
}

/**
 * Parse Kiro SSE event and convert to OpenAI format
 * Kiro events: assistantResponseEvent, codeEvent, supplementaryWebLinksEvent, etc.
 */
export function convertKiroToOpenAI(chunk, state) {
  if (!chunk) return null;

  // If chunk is already in OpenAI format (from executor transform), return as-is
  if (chunk.object === "chat.completion.chunk" && chunk.choices) {
    return chunk;
  }

  const data = typeof chunk === "string" ? parseKiroEvent(chunk) : chunk;
  if (!data) return null;

  // Initialize state if needed
  if (!state.responseId) {
    state.responseId = `chatcmpl-${Date.now()}`;
    state.created = Math.floor(Date.now() / 1000);
    state.chunkIndex = 0;
  }

  return translateKiroEvent(data, state);
}

type ToolUse = { toolUseId?: string; name?: string; input?: unknown; stop?: boolean };
type Usage = { inputTokens?: number; outputTokens?: number };
type KiroEvent = ToolUse &
  Usage & {
    _eventType?: string;
    event?: string;
    content?: string;
    assistantResponseEvent?: { content?: string };
    reasoningContentEvent?: { content?: string };
    toolUseEvent?: ToolUse;
    messageStopEvent?: unknown;
    usageEvent?: Usage;
  };

function recordUsage(data: KiroEvent, state: KiroStreamState) {
  const usage = data.usageEvent || data;
  if (usage && typeof usage === "object") {
    state.usage = {
      prompt_tokens: usage.inputTokens || 0,
      completion_tokens: usage.outputTokens || 0,
      total_tokens: (usage.inputTokens || 0) + (usage.outputTokens || 0),
    };
  }
}

function emitText(state: KiroStreamState, data: KiroEvent, field: "content" | "reasoning_content") {
  const event = field === "content" ? data.assistantResponseEvent : data.reasoningContentEvent;
  const content = event?.content || data.content;
  return content ? emitDelta(state, { [field]: content }) : null;
}

function translateKiroEvent(data: KiroEvent, state: KiroStreamState) {
  const eventType = data._eventType || data.event;
  if (eventType === "assistantResponseEvent" || data.assistantResponseEvent) {
    return emitText(state, data, "content");
  }
  if (eventType === "reasoningContentEvent" || data.reasoningContentEvent) {
    return emitText(state, data, "reasoning_content");
  }
  if (eventType === "toolUseEvent" || data.toolUseEvent) {
    return emitToolUse(state, data.toolUseEvent || data);
  }
  if (eventType === "messageStopEvent" || eventType === "done" || data.messageStopEvent) {
    return finishStream(state);
  }
  if (eventType === "usageEvent" || data.usageEvent) {
    recordUsage(data, state);
  }
  return null;
}

// Register translator
register(FORMATS.KIRO, FORMATS.OPENAI, null, convertKiroToOpenAI);
