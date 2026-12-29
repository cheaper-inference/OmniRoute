import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "INBOUND_TOOL_GUARD_MODE",
  label: "Inbound Tool Guard Mode",
  description:
    "Judge model tool-call arguments (paths, commands, patches) against the request's own workspace policy. Monitor reports matches without changing calls. Block and Neutralize refuse a matching call at the tool stage. These checks do not sandbox tools, and the response-side replacement and server-owned execution wiring that would make a verdict change client-visible output are not connected yet.",
  descriptionI18nKey: "featureFlagInboundToolGuardModeDescription",
  category: "security",
  defaultValue: "off",
  type: "enum",
  enumValues: ["off", "monitor", "block", "neutralize"],
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
