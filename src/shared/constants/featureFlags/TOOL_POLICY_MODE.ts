import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "TOOL_POLICY_MODE",
  envOnly: true,
  label: "Tool Policy Mode",
  description: "Set the tool use policy enforcement mode",
  descriptionI18nKey: "featureFlagToolPolicyModeDescription",
  category: "policies",
  defaultValue: "disabled",
  type: "enum",
  enumValues: ["disabled", "warn", "block"],
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
