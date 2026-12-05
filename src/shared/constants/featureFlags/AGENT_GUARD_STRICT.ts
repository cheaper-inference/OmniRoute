import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "AGENT_GUARD_STRICT",
  label: "Agent Guard Strict",
  description:
    "With AGENT_GUARD_MODE=block, also refuse clients that cannot be identified, which includes browser-based clients and the dashboard playground. No effect in other modes.",
  descriptionI18nKey: "featureFlagAgentGuardStrictDescription",
  category: "security",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
