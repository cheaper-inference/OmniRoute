import { createHash } from "node:crypto";

/**
 * OpenAI rejects tool-call IDs over a per-endpoint cap: 64 characters on Responses
 * (`OPENAI_TOOL_CALL_ID_MAX_LENGTH`), 40 on Chat Completions
 * (`OPENAI_CHAT_TOOL_CALL_ID_MAX_LENGTH`; `Invalid 'messages[N].tool_calls[0].id': string too long`).
 * Clients such as Cursor replay IDs minted elsewhere that exceed those caps.
 *
 * Every distinct overlong ID is rewritten once per request to
 * `<sanitized prefix>_<sha256 base64url>` (exactly the cap, `[A-Za-z0-9_-]`),
 * so `assistant.tool_calls[].id` and `tool.tool_call_id` stay linked regardless of
 * encounter order. The digest covers the full ID, so IDs that only differ past the
 * retained prefix never collide, and the mapping is deterministic across turns.
 * IDs within the cap of their endpoint are left untouched.
 */
export const OPENAI_TOOL_CALL_ID_MAX_LENGTH = 64;
const OPENAI_TOOL_CALL_ID_PREFIX_LENGTH = 20;
// OpenAI Chat Completions answers `string too long. Expected a string with maximum length 40`
// (OpenAI community thread 1341548, 43 characters on api.openai.com); Responses allows 64.
export const OPENAI_CHAT_TOOL_CALL_ID_MAX_LENGTH = 40;
// Azure OpenAI answers `string too long. Expected a string with maximum length 40` (Azure resource
// endpoints, litellm#11392). A shorter cap keeps a 7-character prefix and a 32-character digest.
export const AZURE_OPENAI_TOOL_CALL_ID_MAX_LENGTH = 40;

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

export function normalizeOpenAIToolCallId(
  id: string,
  maxLength = OPENAI_TOOL_CALL_ID_MAX_LENGTH
): string {
  if (id.length <= maxLength) return id;
  // 64 -> 20-char prefix + 43-char digest (the full sha256 base64url); 40 -> 7 + 32.
  const prefixLength = Math.min(OPENAI_TOOL_CALL_ID_PREFIX_LENGTH, maxLength - 33);
  const prefix = id.replace(/[^A-Za-z0-9_-]/g, "").slice(0, prefixLength) || "call";
  const digest = createHash("sha256")
    .update(id)
    .digest("base64url")
    .slice(0, maxLength - prefixLength - 1);
  return `${prefix}_${digest}`;
}

/**
 * Copy-on-write: returns the original body when nothing needs rewriting; otherwise a
 * shallow copy whose touched messages / tool calls are fresh objects, so the caller's
 * body (shared with logging, replay and combo fallback paths) is never mutated.
 */
export function normalizeOpenAIToolCallIds<T>(
  body: T,
  maxLength = OPENAI_TOOL_CALL_ID_MAX_LENGTH
): T {
  if (!isRecord(body) || !Array.isArray(body.messages)) return body;
  const isOverlongId = (id: unknown): id is string =>
    typeof id === "string" && id.length > maxLength;

  const cache = new Map<string, string>();
  const normalize = (id: string): string => {
    let normalized = cache.get(id);
    if (normalized === undefined) {
      normalized = normalizeOpenAIToolCallId(id, maxLength);
      cache.set(id, normalized);
    }
    return normalized;
  };

  let changed = false;
  const messages = body.messages.map((message: unknown) => {
    if (!isRecord(message)) return message;
    let next: JsonRecord | null = null;

    if (message.role === "assistant" && Array.isArray(message.tool_calls)) {
      let callsChanged = false;
      const toolCalls = message.tool_calls.map((toolCall: unknown) => {
        if (!isRecord(toolCall) || !isOverlongId(toolCall.id)) return toolCall;
        callsChanged = true;
        return { ...toolCall, id: normalize(toolCall.id) };
      });
      if (callsChanged) next = { ...message, tool_calls: toolCalls };
    }

    if (message.role === "tool" && isOverlongId(message.tool_call_id)) {
      next = { ...(next ?? message), tool_call_id: normalize(message.tool_call_id) };
    }

    if (!next) return message;
    changed = true;
    return next;
  });

  return changed ? ({ ...body, messages } as T) : body;
}
