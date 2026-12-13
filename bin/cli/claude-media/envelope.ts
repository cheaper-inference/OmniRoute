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

// Claude may send just the command header or the skill's arguments if expansion stops.
function commandBlock(first: string) {
  if (first.startsWith(nameAndArgs)) return true;
  const tag = [messageTag, marker].find((prefix) => first.startsWith(prefix));
  if (!tag) return false;
  const rest = first.slice(tag.length).trimStart();
  if (!rest || rest.startsWith("<command-")) return true;

  // An explanation after a tag is ordinary text. A file selection still needs a receipt.
  if (!rest.includes("--")) return false;
  try {
    return parseOmniMediaArgs(rest).paths.some((path: string) => /\.mp[34]$/i.test(path));
  } catch {
    return false;
  }
}

function invocation(text: string[]) {
  return (
    commandBlock(text[0] ?? "") ||
    text.some((block) => block.startsWith(skillRoot) && block.includes("\n\n[[omni-media:"))
  );
}

function receiptRows(system?: Message) {
  if (system?.role !== "system") return [];
  return blocks(system)
    .filter((text) => text.includes(hook))
    .flatMap((text) => text.split(/\r?\n/))
    .filter((line) => line.startsWith(hook));
}

function hookReceipt(rows: string[]) {
  const match = rows.length === 1 && receipt.exec(rows[0].slice(hook.length));
  if (!match || !z.uuidv4().safeParse(match[2]).success) throw new UnboundMedia();
  return { count: Number(match[1]), selectionId: match[2] };
}

function parsedCommand(text: string[], rows: string[], index: number) {
  if (text.length !== 2 || !text[0].startsWith(command) || !text[0].endsWith(end))
    throw new UnboundMedia();
  const args = text[0].slice(command.length, -end.length);
  if (!text[1].startsWith(skillRoot) || !text[1].endsWith("\n\n" + marker + "\n" + args + "\n"))
    throw new UnboundMedia();
  const context = hookReceipt(rows);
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

function readExpansion(input: Message[], i: number, index: number) {
  const text = blocks(input[i]);
  if (!invocation(text)) return null;
  const rows = receiptRows(input[i + 1]);
  let intent: MediaIntent | null;
  try {
    intent = parsedCommand(text, rows, index);
  } catch (error) {
    // A later question must not send an interrupted command's paths upstream.
    if (!isInterruptedHistory(error, input, i)) throw error;
    intent = null;
  }
  return {
    intent,
    content: intent?.question ?? "[Earlier media command]",
    hasReceipt: rows.length > 0,
  };
}

/** Claude Code sends a two-block user command immediately followed by the hook receipt. */
export function recognizeMediaTurn(input: Message[]) {
  const messages: Message[] = [];
  let intent: MediaIntent | null = null;
  let marked = false;
  let assistant: Message | undefined;
  for (let i = 0; i < input.length; i++) {
    const message = input[i];
    // Bound receipts are consumed with the preceding command. Never forward an orphan.
    if (receiptRows(message).length) throw new UnboundMedia();
    if (message?.role === "assistant") assistant = message;
    if (message?.role === "user") {
      if (intent) intent = continuation(intent, message, assistant);
      assistant = undefined;
      const expansion = readExpansion(input, i, messages.length);
      if (expansion) {
        intent = expansion.intent;
        messages.push({ role: "user", content: expansion.content });
        if (expansion.hasReceipt) i++;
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
