import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "EXPOSE_CC_DISCOVERY_ALIASES",
  label: "Claude Code Discovery Aliases",
  description:
    "Advertise claude/<provider>/<model> mirror ids on /v1/models so Claude Code gateway model discovery lists non-Claude models. Warning: doubles catalog entries for all clients when enabled globally.",
  descriptionI18nKey: "featureFlagExposeCcDiscoveryAliasesDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
