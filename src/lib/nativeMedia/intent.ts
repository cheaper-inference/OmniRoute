import { parseOmniMediaArgs } from "../../../bin/cli/claude-media/args.mjs";
import { MediaError } from "@omniroute/open-sse/handlers/chatCore/nativeMediaContract.ts";

export type MediaIntent = {
  selectionId: string;
  question: string;
  count: number;
  index: number;
  continuation: boolean;
};
type Message = { role?: string; content?: unknown };
const COMMAND =
  "<command-message>omni-media</command-message>\n<command-name>/omni-media</command-name>\n<command-args>";
const END = "</command-args>\n";
const MARK = "[[omni-media:";
const CONTEXT =
  /UserPromptExpansion hook additional context: \[\[omni-media:v1 count=([12]) selection=([0-9a-f-]{36})\]\]/;
function unbound(): never {
  throw new MediaError(
    "unavailable",
    "No complete media selection accompanies this command. Run /omni-media again.",
    404
  );
}
function textBlocks(message: Message) {
  if (typeof message.content === "string") return [message.content];
  return Array.isArray(message.content)
    ? message.content.map((block) =>
        block?.type === "text" && typeof block?.text === "string" ? block.text : ""
      )
    : [];
}
function marker(text: string) {
  return (
    text.includes(MARK) ||
    text.includes("<command-name>/omni-media</command-name>") ||
    text.startsWith("<command-message>omni-media</command-message>")
  );
}
function continuation(intent: MediaIntent | null, message: Message, assistantReplied: boolean) {
  if (!intent) return null;
  if (!assistantReplied) unbound();
  if (!Array.isArray(message.content)) return null;
  const results = message.content.filter((block) => block?.type === "tool_result");
  if (!results.length) return null;
  if (results.length !== message.content.length) unbound();
  return { ...intent, continuation: true };
}

function selectionContext(system: Message) {
  if (system?.role !== "system") unbound();
  const context = textBlocks(system).filter(marker);
  const match = CONTEXT.exec(context[0] ?? "");
  if (context.length !== 1 || !match || context[0].split(MARK).length !== 2) unbound();
  return { count: Number(match[1]), selectionId: match[2] };
}

function parseCommand(blocks: string[], system: Message, index: number): MediaIntent {
  if (blocks.length !== 2 || !blocks[0].endsWith(END)) unbound();
  const args = blocks[0].slice(COMMAND.length, -END.length);
  const skill = blocks[1];
  if (
    !skill.startsWith("Base directory for this skill: ") ||
    !skill.endsWith("\n\n" + MARK + "v1]]\n" + args + "\n")
  )
    unbound();
  const context = selectionContext(system);
  try {
    const parsed = parseOmniMediaArgs(args);
    if (parsed.paths.length !== context.count) unbound();
    return { ...context, question: parsed.question, index, continuation: false };
  } catch {
    unbound();
  }
}

/** Claude Code 2.1.346 sends a two-block user command followed by the hook's system context. */
export function readMediaTurn(body: Record<string, unknown>) {
  if (!Array.isArray(body?.messages)) return null;
  const messages: Message[] = [];
  let intent: MediaIntent | null = null;
  let marked = false;
  let assistantReplied = false;
  for (let i = 0; i < body.messages.length; i++) {
    const message = body.messages[i];
    const role = message?.role;
    const blocks = textBlocks(message ?? {});
    if (role === "assistant") assistantReplied = true;
    if (role === "user") {
      intent = continuation(intent, message, assistantReplied);
      assistantReplied = false;
      if (blocks[0]?.startsWith(COMMAND)) {
        intent = parseCommand(blocks, body.messages[++i], messages.length);
        messages.push({ role: "user", content: intent.question });
        marked = true;
        continue;
      }
    }
    if (["user", "system"].includes(role) && blocks.some(marker)) unbound();
    messages.push(message);
  }
  return finishTurn(body, messages, marked, intent);
}
function finishTurn(
  body: Record<string, unknown>,
  messages: Message[],
  marked: boolean,
  intent: MediaIntent | null
) {
  if (!marked) return null;
  if (intent && messages.at(-1)?.role !== "user") unbound();
  return { intent, body: { ...body, messages } };
}

export function requireMain(request: Request) {
  const sessionId = request.headers.get("x-claude-code-session-id");
  const promptId = request.headers.get("x-claude-code-prompt-id");
  if (
    !sessionId ||
    !promptId ||
    request.headers.get("x-claude-code-request-class") !== "main" ||
    request.headers.has("x-claude-code-agent-id") ||
    request.headers.has("x-claude-code-agent-type")
  ) {
    throw new MediaError(
      "client_incompatible",
      "Use a compatible Claude Code profile with main-turn gateway hint headers."
    );
  }
  return { sessionId, promptId };
}

// Out of band: JSON fields, copied bodies and auxiliary requests cannot opt themselves in.
export const mediaIntents = new WeakMap<
  Request,
  MediaIntent & { cancelIfIdle?: () => Promise<void> }
>();
