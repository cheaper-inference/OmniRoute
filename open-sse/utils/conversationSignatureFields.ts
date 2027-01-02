/** Fields outside role/content that change the meaning of a tool conversation. */
const TOOL_FIELDS = [
  "tool_calls",
  "function_call",
  "tool_call_id",
  "call_id",
  "name",
  "arguments",
  "output",
] as const;

type ToolFields = Partial<Record<(typeof TOOL_FIELDS)[number], unknown>>;
type SignatureFields = ToolFields & { type?: string };

function isConversationItem(value: unknown): value is ToolFields & { type?: unknown } {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function conversationSignatureFields(item: unknown): SignatureFields {
  if (!isConversationItem(item)) return {};
  const fields: SignatureFields = {};
  for (const key of TOOL_FIELDS) {
    if (item[key] !== undefined) fields[key] = item[key];
  }
  // Responses message items and plain Chat messages keep their existing keys.
  if (typeof item.type === "string" && item.type !== "message") {
    fields.type = item.type;
  }
  return fields;
}
