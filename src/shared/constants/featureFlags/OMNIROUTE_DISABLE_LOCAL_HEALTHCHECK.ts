import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OMNIROUTE_DISABLE_LOCAL_HEALTHCHECK",
  envOnly: true,
  label: "Disable Local Health Check",
  description: "Disable the local instance health check endpoint",
  descriptionI18nKey: "featureFlagOmnirouteDisableLocalHealthcheckDescription",
  category: "health",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
