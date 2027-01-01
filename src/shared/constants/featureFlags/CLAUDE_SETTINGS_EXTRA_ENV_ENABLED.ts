import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CLAUDE_SETTINGS_EXTRA_ENV_ENABLED",
  label: "Claude Settings: Disable Non-Essential Traffic",
  description:
    "When the Claude Code card writes settings.json, also set CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1 (private launch mode already sets it). It also stops Claude Code auto-updates, telemetry and error reporting. Reset removes it. A value in the request or already in the file wins. ENABLE_PROMPT_CACHING_1H is never written (cache cost). Off by default: the card writes only the keys it is given.",
  descriptionI18nKey: "featureFlags.definitions.CLAUDE_SETTINGS_EXTRA_ENV_ENABLED.description",
  category: "cli",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
