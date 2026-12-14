import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "DISABLE_CONTEXT_WINDOW_CHECKS",
  label: "Disable Context Window Checks",
  description:
    "Skip OmniRoute's local context-window and max-input-token check for direct single-model requests. Upstream providers remain responsible for enforcing their actual limits. Off by default.",
  descriptionI18nKey: "featureFlagDisableContextWindowChecksDescription",
  category: "policies",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "danger",
} satisfies FeatureFlagDefinition;
