import type { FeatureFlagDefinition } from "../featureFlagTypes";

// Notes carried over from the module that defined this flag,
// src/shared/constants/piiVaultFeatureFlag.ts:
// PII flags kept out of featureFlagDefinitions.ts so that catalog stays under the file-size cap;
// both are listed there right after the other PII flags. The two data-mutating PII flags
// (Hard Rule 20) stay in the catalog itself; the vault flag also defaults to "false", guarded by
// tests/unit/pii-opt-in-default.test.ts.
export default {
  key: "PII_RESPONSE_SANITIZATION_MODE",
  label: "PII Response Sanitization Mode",
  description:
    "Mode for PII response sanitization: redact (replace PII), warn (log only), block (reject), off (disable)",
  descriptionI18nKey: "featureFlagPiiResponseSanitizationModeDescription",
  category: "security",
  defaultValue: "redact",
  type: "enum",
  enumValues: ["redact", "warn", "block", "off"],
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
