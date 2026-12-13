import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "NEWAPI_AGGREGATOR_BALANCE",
  label: "New-API Aggregator Balance",
  description:
    "Enable balance detection for New-API / One-API / Sub2API aggregator compatible nodes. When enabled, compatible nodes with the aggregator flag set will report their balance in the dashboard and quota-preflight routing.",
  descriptionI18nKey: "featureFlagNewApiAggregatorBalanceDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
