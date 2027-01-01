import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "ERROR_RETRY_HINT_HEADERS",
  label: "Errors: Retry Hint Headers",
  description:
    "Add retry hints that retrying clients read to the error responses OmniRoute builds itself (errors, model cooldowns, open provider breakers, all-accounts-unavailable): retry-after-ms next to every Retry-After, and x-should-retry: false on a 400, 401, 403, 404, 413 or 422, so a client such as OpenCode or Pi stops at once instead of retrying a request that cannot succeed. Retry-After, the status and the body are not changed. The raw upstream-error passthrough and stream errors are not touched. Off by default: no hint header is sent.",
  descriptionI18nKey: "featureFlags.definitions.ERROR_RETRY_HINT_HEADERS.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
