export const HIDEABLE_SIDEBAR_GROUP_IDS = [
  "compression-context",
  "tools",
  "integrations",
  "logs",
  "audit",
  "system",
  "gamification",
  "batch",
] as const;

export type HideableSidebarGroupId = (typeof HIDEABLE_SIDEBAR_GROUP_IDS)[number];

export const HIDDEN_SIDEBAR_GROUP_LABELS_SETTING_KEY = "hiddenSidebarGroupLabels";

export function normalizeHiddenSidebarGroupLabels(value: unknown): HideableSidebarGroupId[] {
  if (!Array.isArray(value)) return [];

  const stored: readonly unknown[] = value;
  return HIDEABLE_SIDEBAR_GROUP_IDS.filter((id) => stored.includes(id));
}
