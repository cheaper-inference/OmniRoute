import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "FREE_BADGE_REQUIRES_PROVIDER_FREE_TIER",
  label: "Strict Free Badge",
  description:
    "Dashboard provider pages: show the Free badge only on signals the provider honors — drops the display-name heuristic, non-boolean free fields and :free suffixes on registered providers without a documented free tier. Off keeps the historical badge rule.",
  descriptionI18nKey: "featureFlagFreeBadgeRequiresProviderFreeTierDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
