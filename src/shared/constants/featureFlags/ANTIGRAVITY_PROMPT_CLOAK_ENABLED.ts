import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "ANTIGRAVITY_PROMPT_CLOAK_ENABLED",
  label: "Antigravity: Prompt Cloak",
  description:
    "Enable opt-in Antigravity prompt cloaking (antigravityPromptCloak) to rewrite competitive-agent signatures and strip invisible characters from system and user prompts before upstream dispatch. Off by default.",
  descriptionI18nKey: "featureFlags.definitions.ANTIGRAVITY_PROMPT_CLOAK_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
