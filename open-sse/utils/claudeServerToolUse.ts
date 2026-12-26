import { z } from "zod";

export const claudeServerToolUseSchema = z.object({
  type: z.literal("server_tool_use"),
  id: z.string().trim().min(1),
  name: z.string().trim().min(1),
  input: z.record(z.string(), z.unknown()),
});

// Anthropic can deliver a deferred result in a continuation without repeating
// the matching server_tool_use block. Validate the result envelope on its own.
const serverToolUseId = z.string().trim().min(1);
const webSearchHit = z.object({
  type: z.literal("web_search_result"),
  url: z.string().trim().min(1),
  title: z.string(),
  encrypted_content: z.string(),
});
const webFetchDocument = z.object({
  type: z.literal("web_fetch_result"),
  url: z.string().trim().min(1),
  content: z.object({
    type: z.literal("document"),
    source: z.discriminatedUnion("type", [
      z.object({ type: z.literal("text"), media_type: z.literal("text/plain"), data: z.string() }),
      z.object({
        type: z.literal("base64"),
        media_type: z.literal("application/pdf"),
        data: z.string(),
      }),
    ]),
  }),
});

export const claudeWebToolResultSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("web_search_tool_result"),
    tool_use_id: serverToolUseId,
    content: z.union([
      z.array(webSearchHit),
      z.object({
        type: z.literal("web_search_tool_result_error"),
        error_code: z.enum([
          "invalid_tool_input",
          "unavailable",
          "max_uses_exceeded",
          "too_many_requests",
          "query_too_long",
          "request_too_large",
        ]),
      }),
    ]),
  }),
  z.object({
    type: z.literal("web_fetch_tool_result"),
    tool_use_id: serverToolUseId,
    content: z.union([
      webFetchDocument,
      z.object({
        type: z.literal("web_fetch_tool_result_error"),
        error_code: z.enum([
          "invalid_tool_input",
          "url_too_long",
          "url_not_allowed",
          "url_not_in_prior_context",
          "url_not_accessible",
          "unsupported_content_type",
          "too_many_requests",
          "max_uses_exceeded",
          "unavailable",
          "content_too_large",
        ]),
      }),
    ]),
  }),
]);

type CacheBlock =
  | { kind: "ignored" }
  | { kind: "output" }
  | { kind: "call"; id: string; name: string }
  | { kind: "error"; id: string; name: string };

function classifyServerCall(block: Record<string, unknown>): CacheBlock {
  const call = claudeServerToolUseSchema.safeParse(block);
  if (!call.success || !["web_search", "web_fetch"].includes(call.data.name)) {
    return { kind: "output" };
  }
  return { kind: "call", id: call.data.id, name: call.data.name };
}

function classifyWebResult(block: Record<string, unknown>): CacheBlock {
  const result = claudeWebToolResultSchema.safeParse(block);
  if (!result.success) return { kind: "ignored" };
  const { type, content, tool_use_id } = result.data;
  if (Array.isArray(content) || content.type === "web_fetch_result") return { kind: "output" };
  const name = type === "web_search_tool_result" ? "web_search" : "web_fetch";
  return { kind: "error", id: tool_use_id, name };
}

function classifyClaudeCacheBlock(value: unknown): CacheBlock {
  if (value === null || typeof value !== "object") return { kind: "ignored" };
  const block = value as Record<string, unknown>;
  switch (block.type) {
    case "text": {
      const text = typeof block.text === "string" ? block.text.trim() : "";
      return { kind: text && text !== "(empty response)" ? "output" : "ignored" };
    }
    case "thinking":
    case "redacted_thinking":
      return { kind: "ignored" };
    case "server_tool_use":
      return classifyServerCall(block);
    case "web_search_tool_result":
    case "web_fetch_tool_result":
      return classifyWebResult(block);
    default:
      // Preserve the existing cache policy for other substantive block types.
      return { kind: typeof block.type === "string" ? "output" : "ignored" };
  }
}

/** An error may be delivered to the client but should not be replayed as an answer. */
export function isClaudeWebToolErrorOnly(response: unknown): boolean {
  if (response === null || typeof response !== "object") return false;
  const message = response as Record<string, unknown>;
  if (message.type !== "message" || !Array.isArray(message.content)) return false;

  const failedCalls = new Map<string, string>();
  const serverCalls: { id: string; name: string }[] = [];
  for (const block of message.content as unknown[]) {
    const candidate = classifyClaudeCacheBlock(block);
    if (candidate.kind === "output") return false;
    if (candidate.kind === "call") serverCalls.push(candidate);
    if (candidate.kind === "error") failedCalls.set(candidate.id, candidate.name);
  }
  return failedCalls.size > 0 && serverCalls.every(({ id, name }) => failedCalls.get(id) === name);
}
