import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "PII_REVERSIBLE_VAULT_ENABLED",
  label: "Reversible PII Token Vault",
  description:
    "With PII redaction on, replace detected PII in the request with per-request surrogate tokens instead of irreversible placeholders, and restore the original values in the 2xx response sent back to the client (streaming and JSON). The provider, logs and caches only see tokens. No effect while PII redaction is off.",
  descriptionI18nKey: "featureFlagPiiReversibleVaultEnabledDescription",
  category: "security",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
