import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "PRICING_SYNC_ENABLED",
  envOnly: true,
  label: "Pricing Sync",
  description:
    "Enable automatic pricing data synchronization (requires the PRICING_SYNC_ENABLED environment variable to be set to true)",
  descriptionI18nKey: "featureFlagPricingSyncEnabledDescription",
  category: "cli",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
