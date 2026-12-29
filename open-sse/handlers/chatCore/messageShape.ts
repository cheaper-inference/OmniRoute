// Index of the first message whose content[] holds a null entry, or -1. The translators read
// `part.type` off every entry, so a null one throws a TypeError that surfaces as a 500.
export function indexOfMessageWithNullContentPart(body: unknown): number {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages)) return -1;
  return messages.findIndex(
    (message) =>
      Array.isArray(message?.content) &&
      message.content.some((part: unknown) => part === null || part === undefined)
  );
}

// Path of the first assistant tool_call whose function.name is present but not a string, or null.
// The translators call string methods on the name, so a number or object throws a TypeError that
// surfaces as a 500. A missing or null name keeps its old handling (the translators skip it).
export function findNonStringToolCallName(body: unknown): string | null {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages)) return null;
  for (let m = 0; m < messages.length; m++) {
    const toolCalls = messages[m]?.tool_calls;
    if (!Array.isArray(toolCalls)) continue;
    for (let t = 0; t < toolCalls.length; t++) {
      const name = toolCalls[t]?.function?.name;
      if (name != null && typeof name !== "string") {
        return `messages[${m}].tool_calls[${t}].function.name`;
      }
    }
  }
  return null;
}
