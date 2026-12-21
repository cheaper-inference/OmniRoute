import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OMNIROUTE_RTK_TRUST_PROJECT_FILTERS",
  envOnly: true,
  label: "RTK Trust Project Filters",
  description: "Trust project-level filters from RTK without validation",
  descriptionI18nKey: "featureFlagOmnirouteRtkTrustProjectFiltersDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
