type ClaudeBlock = { type?: unknown; content?: unknown };
type ClaudeMessage = { role?: unknown; content?: unknown };

/** False for a block whose `content` is null or empty: the provider wrote no summary. */
export const hasCompactionSummary = (block: ClaudeBlock | null | undefined): boolean =>
  block?.type === "compaction" && typeof block.content === "string" && block.content !== "";

// A compaction block holds the summary of the history it replaced. OpenAI and Gemini have no such
// block, so the summary goes out as a user turn, ahead of the rest of its own turn.
export function liftCompactionSummaries(messages: ClaudeMessage[]): ClaudeMessage[] {
  return messages.flatMap((msg): ClaudeMessage[] => {
    if (!Array.isArray(msg?.content) || !msg.content.some(hasCompactionSummary)) return [msg];
    const summaries = msg.content.filter(hasCompactionSummary);
    const turn = {
      role: "user",
      content: summaries.map((block: ClaudeBlock) => ({ type: "text", text: block.content })),
    };
    const rest = msg.content.filter((block: ClaudeBlock) => !hasCompactionSummary(block));
    return rest.length > 0 ? [turn, { ...msg, content: rest }] : [turn];
  });
}
