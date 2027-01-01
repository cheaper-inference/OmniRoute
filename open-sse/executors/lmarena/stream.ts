/**
 * Arena/AI-SDK SSE line parsing and OpenAI message → Arena prompt formatting.
 */

export interface ArenaSSEEvent {
  type: "text" | "thinking" | "error" | "done" | "heartbeat";
  content?: string;
}

function parseJsonValue(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}

function isObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object";
}

function pickString(value: unknown, keys: string[]): string {
  if (typeof value === "string") return value;
  if (!isObject(value)) return "";
  for (const key of keys) {
    const candidate = value[key];
    if (typeof candidate === "string") return candidate;
  }
  return JSON.stringify(value);
}

function normalizeArenaSSELine(payload: string): string {
  const participantPrefixed = payload.match(/^[ab]([023dfg]):(.*)$/);
  if (!participantPrefixed) return payload;
  return `${participantPrefixed[1]}:${participantPrefixed[2]}`;
}

export function parseArenaSSE(line: string): ArenaSSEEvent | null {
  const trimmed = line.trim();
  const payload = trimmed.startsWith("data: ") ? trimmed.substring(6).trim() : trimmed;
  if (!payload) return null;

  // Historical Arena platform errors used `ae:`. Current AI SDK `e:` is
  // finish_step and not terminal, so only treat it as an error when it carries
  // an obvious error payload.
  const legacyError = payload.match(/^[ab]e:(.*)$/);
  if (legacyError) {
    const value = parseJsonValue(legacyError[1] ?? "");
    const content = pickString(value, ["error", "message"]);
    return content ? { type: "error", content } : null;
  }

  const normalized = normalizeArenaSSELine(payload);
  const separator = normalized.indexOf(":");
  if (separator < 0) return null;

  const code = normalized.slice(0, separator);
  const rawValue = normalized.slice(separator + 1);
  const value = parseJsonValue(rawValue);

  switch (code) {
    case "0":
      return { type: "text", content: pickString(value, ["text", "textDelta"]) };
    case "g":
      return { type: "thinking", content: pickString(value, ["thinking", "text", "textDelta"]) };
    case "2":
      return { type: "heartbeat" };
    case "3":
      return { type: "error", content: pickString(value, ["error", "message"]) };
    case "d": {
      if (isObject(value) && value.finishReason === "error") {
        return { type: "error", content: "Arena stream finished with an error" };
      }
      return { type: "done" };
    }
    default:
      return null;
  }
}

interface OpenAIMessage {
  role?: string;
  content?: unknown;
}

function contentToText(content: unknown): string {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    const parts: readonly unknown[] = content;
    return parts
      .map((part) => {
        if (typeof part === "string") return part;
        if (!isObject(part)) return "";
        if (typeof part.text === "string") return part.text;
        if (part.type === "image_url") return "[image]";
        return "";
      })
      .filter(Boolean)
      .join("\n");
  }
  if (isObject(content) && typeof content.text === "string") return content.text;
  return content == null ? "" : String(content);
}

export function formatArenaPrompt(messages: OpenAIMessage[]): string {
  const rendered = messages
    .map((message) => {
      const text = contentToText(message.content).trim();
      if (!text) return "";
      const role = typeof message.role === "string" ? message.role : "user";
      const label =
        role === "system"
          ? "System"
          : role === "assistant"
            ? "Assistant"
            : role === "developer"
              ? "Developer"
              : "User";
      return `${label}: ${text}`;
    })
    .filter(Boolean);

  if (rendered.length === 1 && messages[0]?.role === "user") {
    return contentToText(messages[0].content).trim();
  }

  return rendered.join("\n\n");
}
