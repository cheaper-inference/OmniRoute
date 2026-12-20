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
