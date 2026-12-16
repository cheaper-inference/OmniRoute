import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "SEARCH_STATS_HIDE_DELETED_CONNECTIONS",
  label: "Hide Deleted Search Connections",
  description:
    "Search stats and recent searches only count providers that still have a live connection (keyless providers such as duckduckgo-free always count). Off keeps every retained search row with a provider id.",
  descriptionI18nKey: "featureFlagSearchStatsHideDeletedConnectionsDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
