import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "PROXY_AUTO_SELECT_ENABLED",
  label: "Proxy Auto-Selection Fallback",
  description:
    "When no proxy is assigned to a connection, auto-select the first working proxy from the registry. Off by default — otherwise any single registry proxy becomes a global fallback for all traffic (#3332).",
  descriptionI18nKey: "settings.featureFlags.proxyAutoSelectEnabled",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
