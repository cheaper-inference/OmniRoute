import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "AUTH_LOG_INCLUDE_ACCOUNT_ID",
  label: "Log Account IDs",
  description:
    'Include account prefix in AUTH log lines (e.g. "Using <provider> account: abc12345..."). Disabled by default so account identifiers are redacted from shared/multi-tenant process logs. Independent from Debug Mode; flipping Debug Mode does not reveal this.',
  descriptionI18nKey: "featureFlagAuthLogIncludeAccountIdDescription",
  category: "security",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
