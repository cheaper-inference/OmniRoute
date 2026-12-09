import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OMNIROUTE_AUTO_SYNC_CLAUDE_PROFILES",
  label: "Auto-Sync Claude Code Profiles",
  description:
    "After a provider model sync, automatically (re)write ~/.claude/profiles/'<name>'/settings.json Claude Code profiles from the live catalog. Never changes the active/default Claude config. Off by default.",
  descriptionI18nKey: "featureFlagOmnirouteAutoSyncClaudeProfilesDescription",
  category: "cli",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
