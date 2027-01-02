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

function emitToolUse(state: KiroStreamState, toolUse: ToolUse) {
  const toolUseId =
    typeof toolUse.toolUseId === "string" && toolUse.toolUseId.trim().length > 0
      ? toolUse.toolUseId
      : "";
  const hasInput = toolUse.input !== undefined && toolUse.input !== null;
  const isStringInput = typeof toolUse.input === "string";
  const isStop = toolUse.stop === true;

  if (toolUseId) {
    if (!(state.seenToolIds instanceof Map)) {
      state.seenToolIds = new Map();
    }
    const existingIndex = state.seenToolIds.get(toolUseId);
    if (existingIndex !== undefined) {
      if (state.closedToolIds instanceof Set && state.closedToolIds.has(toolUseId)) {
        return null;
      }
      const alreadyEmitted =
        state.emittedToolArgs instanceof Set && state.emittedToolArgs.has(toolUseId);
      if (isStringInput) {
        const delta = toolUse.input as string;
        if (delta.length > 0) {
          if (delta.trim().length > 0) {
            markEmittedToolArgs(state, toolUseId);
          }
          if (isStop) {
            markClosedTool(state, toolUseId);
          }
          state.sawToolUse = true;
          return emitDelta(state, {
            tool_calls: [{ index: existingIndex, function: { arguments: delta } }],
          });
        }
      } else if (hasInput) {
        markClosedTool(state, toolUseId);
        if (alreadyEmitted) {
          return null;
        }
        markEmittedToolArgs(state, toolUseId);
        state.sawToolUse = true;
        return emitDelta(state, {
          tool_calls: [
            { index: existingIndex, function: { arguments: JSON.stringify(toolUse.input) } },
          ],
        });
      }
      if (isStop) {
        markClosedTool(state, toolUseId);
        if (!alreadyEmitted) {
          markEmittedToolArgs(state, toolUseId);
          state.sawToolUse = true;
          return emitDelta(state, {
            tool_calls: [{ index: existingIndex, function: { arguments: "{}" } }],
          });
        }
      }
      return null;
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

  let serializedArgs: string;
  if (isStringInput) {
    const strInput = toolUse.input as string;
    if (strInput.trim().length > 0) {
      serializedArgs = strInput;
      if (toolUseId) markEmittedToolArgs(state, toolUseId);
    } else if (!toolUseId || isStop) {
      serializedArgs = "{}";
      if (toolUseId) markEmittedToolArgs(state, toolUseId);
    } else {
      serializedArgs = strInput;
    }
    if (toolUseId && isStop) {
      markClosedTool(state, toolUseId);
    }
  } else if (hasInput) {
    serializedArgs = JSON.stringify(toolUse.input);
    if (toolUseId) {
      markEmittedToolArgs(state, toolUseId);
      markClosedTool(state, toolUseId);
    }
  } else if (!toolUseId || isStop) {
    serializedArgs = "{}";
    if (toolUseId) {
      markEmittedToolArgs(state, toolUseId);
      markClosedTool(state, toolUseId);
    }
  } else {
    serializedArgs = "";
  }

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

function finishStream(state: KiroStreamState) {
  const emptyArgChunks: Record<string, unknown>[] = [];
  if (state.seenToolIds instanceof Map && state.seenToolIds.size > 0) {
    for (const [toolUseId, toolIndex] of state.seenToolIds) {
      if (state.emittedToolArgs instanceof Set && state.emittedToolArgs.has(toolUseId)) {
        continue;
      }
      markEmittedToolArgs(state, toolUseId);
      markClosedTool(state, toolUseId);
      emptyArgChunks.push(
        emitDelta(state, {
          tool_calls: [{ index: toolIndex, function: { arguments: "{}" } }],
        })
      );
    }
  }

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
