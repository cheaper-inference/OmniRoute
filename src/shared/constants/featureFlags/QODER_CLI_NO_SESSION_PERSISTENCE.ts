import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "QODER_CLI_NO_SESSION_PERSISTENCE",
  label: "Qoder CLI: No Session Persistence",
  description:
    "Start the qodercli print runs that serve Qoder (PAT) chat requests with --no-session-persistence, so a proxied call leaves no session on disk under the Qoder CLI config directory. Needs a qodercli that knows the option (1.1.106 does); an older CLI may reject it and fail the request. The ACP transport and the model listing are not changed. Off by default: the print call keeps its arguments exactly as before.",
  descriptionI18nKey: "featureFlags.definitions.QODER_CLI_NO_SESSION_PERSISTENCE.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
