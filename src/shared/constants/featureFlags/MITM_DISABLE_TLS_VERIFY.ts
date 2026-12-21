import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "MITM_DISABLE_TLS_VERIFY",
  envOnly: true,
  label: "Disable TLS Verify (MITM)",
  description: "Disable TLS certificate verification for MITM proxy",
  descriptionI18nKey: "featureFlagMitmDisableTlsVerifyDescription",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: true,
  warningLevel: "danger",
} satisfies FeatureFlagDefinition;
