import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "SKILLS_SANDBOX_NETWORK_ENABLED",
  envOnly: true,
  label: "Skills Sandbox Network",
  description: "Enable network access in the skills sandbox environment",
  descriptionI18nKey: "featureFlagSkillsSandboxNetworkEnabledDescription",
  category: "health",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
