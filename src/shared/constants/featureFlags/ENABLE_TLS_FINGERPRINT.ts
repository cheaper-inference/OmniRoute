import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "ENABLE_TLS_FINGERPRINT",
  envOnly: true,
  label: "TLS Fingerprint",
  description: "Enable TLS fingerprint stealth mode",
  descriptionI18nKey: "featureFlagEnableTlsFingerprintDescription",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: true,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
