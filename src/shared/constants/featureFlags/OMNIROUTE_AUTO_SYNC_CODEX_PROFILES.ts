import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OMNIROUTE_AUTO_SYNC_CODEX_PROFILES",
  label: "Auto-Sync Codex Profiles",
  description:
    "After a provider model sync, automatically (re)write ~/.codex/*.config.toml profile files from the live catalog. Never changes the active/default Codex config. Off by default.",
  descriptionI18nKey: "featureFlagOmnirouteAutoSyncCodexProfilesDescription",
  category: "cli",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
