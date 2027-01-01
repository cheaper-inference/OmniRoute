function isList(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

function isObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object";
}

function isTextPart(part: unknown): boolean {
  if (!isObject(part)) return false;
  const type = part.type;
  return (
    (type === "text" || type === "input_text") &&
    typeof part.text === "string" &&
    Object.keys(part).every((key) => key === "type" || key === "text")
  );
}

/** Only embed conversations whose complete input is represented by the text projection. */
export function isCompleteTextProjection(
  conversation: unknown,
  historyDepth: number,
  excludeSystemPrompt: boolean
): boolean {
  if (typeof conversation === "string") return true;
  if (!isList(conversation) || conversation.length === 0) return false;
  if (historyDepth > 0 && conversation.length > historyDepth) return false;
  return conversation.every((message) => {
    if (!isObject(message) || isList(message)) return false;
    if (message.type !== undefined && message.type !== "message") return false;
    if (excludeSystemPrompt && ["system", "developer"].includes(String(message.role))) return false;
    // Unknown item fields can carry a tool call or another input the projection drops.
    if (Object.keys(message).some((key) => !["role", "content", "type"].includes(key)))
      return false;
    if (typeof message.content === "string") return true;
    return isList(message.content) && message.content.every(isTextPart);
  });
}
