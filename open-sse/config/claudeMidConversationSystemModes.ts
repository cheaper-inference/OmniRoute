export type ClaudeMidConversationSystemMode = "demote" | "keep" | "hoist";

export function isClaudeMidConversationSystemMode(
  value: unknown
): value is ClaudeMidConversationSystemMode {
  return value === "demote" || value === "keep" || value === "hoist";
}
