import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "ARENA_ELO_SYNC_ENABLED",
  label: "Arena ELO Sync",
  description: "Enable periodic Arena AI leaderboard ELO sync for model intelligence rankings.",
  descriptionI18nKey: "featureFlagArenaEloSyncEnabledDescription",
  category: "runtime",
  defaultValue: "true",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
