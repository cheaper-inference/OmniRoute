export type ClaudeMidConversationSystemMode = "demote" | "keep" | "hoist";

export function isClaudeMidConversationSystemMode(
  value: unknown
): value is ClaudeMidConversationSystemMode {
  return value === "demote" || value === "keep" || value === "hoist";
}

export function resolveConfiguredClaudeMidConversationSystemMode(
  providerSpecificData: unknown
): ClaudeMidConversationSystemMode {
  if (!providerSpecificData || typeof providerSpecificData !== "object") return "hoist";
  const { midConversationSystemMode, keepMidConversationSystem } = providerSpecificData as Record<
    string,
    unknown
  >;
  if (isClaudeMidConversationSystemMode(midConversationSystemMode))
    return midConversationSystemMode;
  return keepMidConversationSystem === true ? "keep" : "hoist";
}
