import { convertOpenAIContentToParts } from "../../helpers/geminiHelper.ts";
import { createToolHistoryError } from "../../helpers/toolArguments.ts";
import { isToolCallOnlyMessage } from "../../helpers/toolCallHelper.ts";
import type { GeminiContent, GeminiPart } from "./helpers.ts";

type Message = Record<string, unknown>;

export function joinToolTextParts(content: unknown): unknown {
  if (!Array.isArray(content) || content.length === 0) return content;
  const texts: string[] = [];
  for (const part of content) {
    const record = part as { type?: unknown; text?: unknown } | null;
    if (record?.type !== "text" || typeof record.text !== "string") return content;
    texts.push(record.text);
  }
  return texts.join("\n");
}

function visibleMessage(
  message: Message,
  stripBillingLine: (content: unknown) => unknown
): Message {
  // The Chat content converter drops the thought flag, so exclude private parts first.
  const { role, content } = message;
  const visible = Array.isArray(content)
    ? content.filter((part) => part?.thought !== true)
    : content;
  const next = role === "system" ? stripBillingLine(visible) : visible;
  return next === content ? message : { ...message, content: next };
}

export function prepareAcpTurns(
  messages: Message[],
  stripBillingLine: (content: unknown) => unknown
) {
  const turns: Message[] = [];
  let batch: Message[] = [];
  const pending = new Set<unknown>();
  for (const original of messages) {
    const message = visibleMessage(original, stripBillingLine);
    if (message.role === "tool") pending.delete(message.tool_call_id);
    if (message.role !== "assistant" || !Array.isArray(message.tool_calls)) {
      turns.push(message);
      continue;
    }
    // Responses may split one parallel batch across system hooks. ACP resumes one assistant
    // turn, so keep its calls together and leave the hooks in order beside their results.
    if (!pending.size || turns.at(-1)?.role !== "system" || !isToolCallOnlyMessage(message)) {
      batch = [];
      turns.push({ ...message, tool_calls: batch });
    }
    for (const call of message.tool_calls) {
      pending.add(call.id);
      batch.push(call);
    }
  }
  return turns;
}

function acpReplay(messages: Message[], start: number, end: number) {
  const slots = new Map<string, GeminiPart[]>();
  const contents: GeminiContent[] = [];
  for (let i = start + 1; i <= end; i++) {
    const { role, tool_call_id, content } = messages[i];
    if (role === "tool" && tool_call_id) {
      const parts: GeminiPart[] = [];
      slots.set(String(tool_call_id), parts);
      contents.push({ role: "user", parts });
    } else if (role === "user" || role === "system") {
      const parts = convertOpenAIContentToParts(content);
      if (parts.length) contents.push({ role, parts });
    }
  }
  // Plain parallel replies stay in call order unless hooks make arrival order significant.
  return contents.length > slots.size ? { slots, contents, end } : null;
}

export function collectTurnReplies(messages: Message[], start: number, acp = false) {
  const turnToolResponses = new Map<string, unknown>();
  const failed = new Set<string>();
  let end = start;
  for (let j = start + 1; j < messages.length; j++) {
    const { role, tool_call_id, content, is_error } = messages[j];
    if (role === "assistant" || (!acp && role === "user")) break;
    end = j;
    if (role !== "tool" || !tool_call_id) continue;
    const id = String(tool_call_id);
    if (acp && turnToolResponses.has(id)) {
      throw createToolHistoryError("Duplicate tool result in ACP turn.", "invalid_request_error");
    }
    if (is_error === true) failed.add(id);
    turnToolResponses.set(id, joinToolTextParts(content));
  }
  const replay = acp && turnToolResponses.size ? acpReplay(messages, start, end) : null;
  return { turnToolResponses, failed, replay };
}
