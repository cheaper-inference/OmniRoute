export interface TextBlock {
  type?: string;
  text?: string;
  [key: string]: unknown;
}

export interface ChatMessageLike {
  role: string;
  content?: string | TextBlock[] | unknown[];
  [key: string]: unknown;
}

export function isTextBlock(value: unknown): value is TextBlock {
  return (
    !!value &&
    typeof value === "object" &&
    "text" in value &&
    typeof (value as TextBlock).text === "string" &&
    ((value as TextBlock).type === undefined ||
      (value as TextBlock).type === "text" ||
      (value as TextBlock).type === "input_text")
  );
}

export function isToolResultBlock(value: unknown): boolean {
  return (
    !!value && typeof value === "object" && (value as { type?: unknown }).type === "tool_result"
  );
}

export function extractTextContent(content: unknown): string {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";

  const textParts: string[] = [];
  for (const part of content) {
    if (isTextBlock(part) && part.text) {
      textParts.push(part.text);
    }
  }
  return textParts.join("\n");
}

export function getOutputStylePromptMessages(body: {
  messages?: unknown;
  input?: unknown;
}): readonly unknown[] {
  if (Array.isArray(body.messages) && body.messages.length > 0) return body.messages;
  if (Array.isArray(body.input)) return body.input;
  if (typeof body.input === "string") return [{ role: "user", content: body.input }];
  return [];
}

const SYSTEM_REMINDER_OPEN = "<system-reminder>";
const SYSTEM_REMINDER_CLOSE = "</system-reminder>";

function stripSystemReminders(text: string): string {
  const humanParts: string[] = [];
  let cursor = 0;
  for (;;) {
    const opening = text.indexOf(SYSTEM_REMINDER_OPEN, cursor);
    if (opening === -1) break;
    const closing = text.indexOf(SYSTEM_REMINDER_CLOSE, opening + SYSTEM_REMINDER_OPEN.length);
    if (closing === -1) break;
    humanParts.push(text.slice(cursor, opening));
    cursor = closing + SYSTEM_REMINDER_CLOSE.length;
  }
  if (cursor === 0) return text;
  humanParts.push(text.slice(cursor));
  return humanParts.join(" ");
}

export function findHumanUserText(messages: readonly unknown[], first = false): string {
  for (let offset = 0; offset < messages.length; offset++) {
    const message = messages[first ? offset : messages.length - 1 - offset];
    if (!message || typeof message !== "object") continue;
    const { role, type, content } = message as Record<string, unknown>;
    if (role !== "user") continue;
    if (type === "tool_result" || (typeof type === "string" && type.endsWith("_call_output"))) {
      continue;
    }
    // Sample top-level human text only. Tool results and harness reminders stay in the request.
    const text = stripSystemReminders(extractTextContent(content));
    if (text.trim()) return text;
  }
  return "";
}

export function mapTextContent(
  msg: ChatMessageLike,
  transform: (text: string, index: number) => string
): ChatMessageLike {
  if (typeof msg.content === "string") {
    return { ...msg, content: transform(msg.content, 0) };
  }
  if (!Array.isArray(msg.content)) return msg;

  let textIndex = 0;
  let changed = false;
  const content = msg.content.map((part) => {
    if (!isTextBlock(part)) return part;
    const nextText = transform(part.text ?? "", textIndex);
    textIndex++;
    if (nextText === part.text) return part;
    changed = true;
    return { ...part, text: nextText };
  });

  return changed ? { ...msg, content } : msg;
}

export function replaceTextContent(msg: ChatMessageLike, newText: string): ChatMessageLike {
  if (typeof msg.content === "string" || !Array.isArray(msg.content)) {
    return { ...msg, content: newText };
  }

  // The first text block receives `newText`. Trailing text blocks are normally
  // already subsumed by `newText` (callers build it from the JOIN of all text
  // blocks via extractTextContent), so we drop them to avoid duplicating content.
  // But if a caller's `newText` does NOT contain a trailing block's text, dropping
  // it would silently lose content the model can no longer see (B-AGG-TEXTDROP) —
  // so in that case we keep the trailing block instead of returning [].
  let replaced = false;
  const content = msg.content.flatMap((part) => {
    if (!isTextBlock(part)) return [part];
    if (!replaced) {
      replaced = true;
      return [{ ...part, text: newText }];
    }
    const partText = part.text ?? "";
    if (partText && !newText.includes(partText)) return [part];
    return [];
  });

  if (!replaced) {
    // Anthropic requires every `tool_result` block to sit at the start of the
    // user turn that answers a `tool_use`; a text block in front of them makes
    // upstream reject the whole request with "tool_use ids were found without
    // tool_result blocks immediately after" (#12890). Append the annotation in
    // that case, and keep prepending everywhere else.
    return msg.content.some(isToolResultBlock)
      ? { ...msg, content: [...msg.content, { type: "text", text: newText }] }
      : { ...msg, content: [{ type: "text", text: newText }, ...msg.content] };
  }

  return { ...msg, content };
}

/** Move the cut back one code unit if it would split a UTF-16 surrogate pair. */
export function pairSafeCutIndex(text: string, index: number): number {
  if (index <= 0 || index >= text.length) return index;
  const before = text.charCodeAt(index - 1);
  const after = text.charCodeAt(index);
  return before >= 0xd800 && before <= 0xdbff && after >= 0xdc00 && after <= 0xdfff
    ? index - 1
    : index;
}
