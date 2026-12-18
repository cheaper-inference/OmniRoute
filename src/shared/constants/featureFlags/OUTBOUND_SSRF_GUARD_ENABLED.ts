import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OUTBOUND_SSRF_GUARD_ENABLED",
  label: "SSRF Guard",
  description:
    "Legacy alias: a value saved on this flag's dashboard toggle is read before the environment; false, 0, no, or off in either turns the outbound URL guard's host checks off like OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS",
  descriptionI18nKey: "featureFlagOutboundSsrfGuardEnabledDescription",
  category: "security",
  defaultValue: "true",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
