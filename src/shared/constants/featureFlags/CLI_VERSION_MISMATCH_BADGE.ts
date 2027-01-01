import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CLI_VERSION_MISMATCH_BADGE",
  label: "CLI Card: Version Mismatch Warning",
  description:
    "When two OpenCode copies are installed (the one the PATH or a known path resolves, and ~/.opencode/bin/opencode), list both with their versions in the CLI runtime status and warn on the OpenCode card when the versions differ. OpenCode's own updater only updates the copy it runs from, so the other copy goes stale. Off by default: the runtime status and the card show only the one resolved copy, as before.",
  descriptionI18nKey: "featureFlags.definitions.CLI_VERSION_MISMATCH_BADGE.description",
  category: "cli",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
