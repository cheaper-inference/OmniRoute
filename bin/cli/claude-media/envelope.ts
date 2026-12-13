import { z } from "zod";
import { parseOmniMediaArgs } from "./args.mjs";

type Message = { role?: string; content?: unknown };
const messageTag = "<command-message>omni-media</command-message>";
const nameAndArgs = "<command-name>/omni-media</command-name>\n<command-args>";
const command = messageTag + "\n" + nameAndArgs;
const end = "</command-args>\n";
const skillRoot = "Base directory for this skill: ";
const marker = "[[omni-media:v1]]";
const hook = "UserPromptExpansion hook additional context: [[omni-media:";
const receipt = /^v1 count=([12]) selection=([a-f0-9-]{36})\]\]$/;

export type MediaIntent = {
  selectionId: string;
  question: string;
  count: number;
  index: number;
  continuation: boolean;
  toolIds?: string[];
};
export class UnboundMedia extends Error {}

function blocks(message?: Message): string[] {
  if (typeof message?.content === "string") return [message.content];
  if (!Array.isArray(message?.content)) return [];
  return message.content.map((part) =>
    part?.type === "text" && typeof part.text === "string" ? part.text : ""
  );
}

function invocation(text: string[]) {
  const first = text[0] ?? "";
  return (
    first.startsWith(messageTag) ||
    first.startsWith(nameAndArgs) ||
    first === marker ||
    first.startsWith(marker + "\n") ||
    text.some((block) => block.startsWith(skillRoot) && block.includes("\n\n[[omni-media:"))
  );
}

function hookReceipt(system?: Message) {
  if (system?.role !== "system") throw new UnboundMedia();
  const rows = blocks(system)
    .flatMap((text) => text.split(/\r?\n/))
    .filter((line) => line.startsWith(hook));
  const match = rows.length === 1 && receipt.exec(rows[0].slice(hook.length));
  if (!match || !z.uuidv4().safeParse(match[2]).success) throw new UnboundMedia();
  return { count: Number(match[1]), selectionId: match[2] };
}

function parsedCommand(text: string[], system: Message, index: number) {
  if (text.length !== 2 || !text[0].startsWith(command) || !text[0].endsWith(end))
    throw new UnboundMedia();
  const args = text[0].slice(command.length, -end.length);
  if (!text[1].startsWith(skillRoot) || !text[1].endsWith("\n\n" + marker + "\n" + args + "\n"))
    throw new UnboundMedia();
  const context = hookReceipt(system);
  try {
    const { paths, question } = parseOmniMediaArgs(args);
    if (paths.length !== context.count) throw new UnboundMedia();
    return { ...context, question, index, continuation: false };
  } catch {
    throw new UnboundMedia();
  }
}

function continuation(
  intent: MediaIntent,
  message: Message,
  assistant?: Message
): MediaIntent | null {
  if (assistant?.role !== "assistant") throw new UnboundMedia();
  if (!Array.isArray(message.content)) return null;
  const results = message.content.filter((block) => block?.type === "tool_result");
  if (!results.length) return null;
  if (results.length !== message.content.length || !Array.isArray(assistant.content))
    throw new UnboundMedia();
  const ids = results.map((block) => block.tool_use_id);
  const called = assistant.content
    .filter((block) => block?.type === "tool_use")
    .map((block) => block.id);
  if (
    ids.some((id) => typeof id !== "string" || !id) ||
    new Set(ids).size !== ids.length ||
    called.length !== ids.length ||
    !ids.every((id) => called.includes(id))
  )
    throw new UnboundMedia();
  return { ...intent, continuation: true, toolIds: ids };
}

/** Claude Code sends a two-block user command immediately followed by the hook receipt. */
export function recognizeMediaTurn(input: Message[]) {
  const messages: Message[] = [];
  let intent: MediaIntent | null = null;
  let marked = false;
  let assistant: Message | undefined;
  for (let i = 0; i < input.length; i++) {
    const message = input[i];
    if (message?.role === "assistant") assistant = message;
    if (message?.role === "user") {
      if (intent) intent = continuation(intent, message, assistant);
      assistant = undefined;
      const text = blocks(message);
      if (invocation(text)) {
        try {
          intent = parsedCommand(text, input[i + 1], messages.length);
          messages.push({ role: "user", content: intent.question });
          i++;
        } catch (error) {
          // A prior interrupted expansion is never an attachment to a later question.
          // Remove its command and local paths before ordinary text routing.
          if (!isInterruptedHistory(error, input, i)) throw error;
          messages.push({ role: "user", content: "[Earlier media command]" });
          if (hasHookReceipt(input[i + 1])) i++;
          intent = null;
        }
        marked = true;
        continue;
      }
    }
    messages.push(message);
  }
  if (!marked) return null;
  if (intent && messages.at(-1)?.role !== "user") throw new UnboundMedia();
  return { messages, intent };
}

function hasHookReceipt(message?: Message) {
  return message?.role === "system" && blocks(message).some((block) => block.includes(hook));
}

function isInterruptedHistory(error: unknown, input: Message[], i: number) {
  if (!(error instanceof UnboundMedia)) return false;
  let answered = false;
  for (let j = i + 1; j < input.length; j++) {
    if (input[j]?.role === "assistant") answered = true;
    if (answered && input[j]?.role === "user" && blocks(input[j]).some(Boolean)) return true;
  }
  return false;
}

export function mainIdentity(headers: Pick<Headers, "get" | "has">) {
  const sessionId = headers.get("x-claude-code-session-id");
  const promptId = headers.get("x-claude-code-prompt-id");
  if (
    !sessionId ||
    !promptId ||
    headers.get("x-claude-code-request-class") !== "main" ||
    headers.has("x-claude-code-agent-id") ||
    headers.has("x-claude-code-agent-type")
  )
    return null;
  return { sessionId, promptId };
}
