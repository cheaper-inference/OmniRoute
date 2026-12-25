/**
 * Responses `input` items that the Responses to Chat Completions translation
 * (openaiResponsesToOpenAIRequest) leaves out of the Chat message list. The final input token
 * gate reads the same set, so it does not count what a Chat-family target never receives
 * (#20431).
 *
 * - web_search_call: the web-search fallback's call; function_call_output carries its result.
 * - image_generation_call: an image the model made on an earlier turn (a base64 result the
 *   client replays).
 * - additional_tools: its tools join the Chat tool list (collectResponsesTools); the item itself
 *   is no message.
 * - configuration_update: only its reasoning effort is kept, as the request-level effort.
 *
 * tool_search_call/tool_search_result/tool_search_output are NOT listed: a declared
 * `tool_search` tool is downgraded onto a Chat function (#7532), so its replayed call and
 * result translate into a real assistant tool call + tool message (#24121) — dropping them
 * erased the discovery from history and an unhandled tool_search_output threw.
 *
 * agent_message is not listed: normalizeResponsesInputForChat turns a readable one into a user
 * message before the translation loop, so it reaches the target, and drops the rest
 * (isAgentMessageDroppedForChat).
 */
export const RESPONSES_ITEM_TYPES_DROPPED_FOR_CHAT: ReadonlySet<string> = new Set([
  "web_search_call",
  "image_generation_call",
  "additional_tools",
  "configuration_update",
]);

/** The item type the translation reads: `type`, or "message" for a role-only item (Droid CLI). */
export function responsesInputItemType(item: Record<string, unknown>): string {
  if (typeof item.type === "string" && item.type) return item.type;
  return item.role ? "message" : "";
}
