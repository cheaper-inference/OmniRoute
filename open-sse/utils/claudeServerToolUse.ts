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

/** An error may be delivered to the client but should not be replayed as an answer. */
export function isClaudeWebToolErrorOnly(response: unknown): boolean {
  if (response === null || typeof response !== "object") return false;
  const message = response as Record<string, unknown>;
  if (message.type !== "message" || !Array.isArray(message.content)) return false;

  const failedCalls = new Map<string, string>();
  const serverCalls: { id: string; name: string }[] = [];
  for (const block of message.content as unknown[]) {
    if (block === null || typeof block !== "object") continue;
    const candidate = block as Record<string, unknown>;
    if (candidate.type === "text") {
      const text = typeof candidate.text === "string" ? candidate.text.trim() : "";
      if (text && text !== "(empty response)") return false;
      continue;
    }
    if (candidate.type === "thinking" || candidate.type === "redacted_thinking") continue;
    if (candidate.type === "server_tool_use") {
      const call = claudeServerToolUseSchema.safeParse(candidate);
      if (!call.success || !["web_search", "web_fetch"].includes(call.data.name)) return false;
      serverCalls.push(call.data);
      continue;
    }
    if (candidate.type !== "web_search_tool_result" && candidate.type !== "web_fetch_tool_result") {
      // Preserve the existing cache policy for other substantive block types.
      if (typeof candidate.type === "string") return false;
      continue;
    }

    const result = claudeWebToolResultSchema.safeParse(candidate);
    if (!result.success) continue;
    const content = result.data.content;
    if (Array.isArray(content) || content.type === "web_fetch_result") return false;
    const tool = result.data.type === "web_search_tool_result" ? "web_search" : "web_fetch";
    failedCalls.set(result.data.tool_use_id, tool);
  }
  return failedCalls.size > 0 && serverCalls.every(({ id, name }) => failedCalls.get(id) === name);
}
