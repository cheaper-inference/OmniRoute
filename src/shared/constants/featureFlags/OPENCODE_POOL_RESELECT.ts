import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OPENCODE_POOL_RESELECT",
  label: "OpenCode 429 Pool Reselect",
  description:
    "For the OpenCode multi-account rotation, after a 429 from an egress-bucketed provider on a proxy-less account under an ambient pool context, ask the connection pool for another member for the next attempt instead of retrying the same egress address. Orders, never excludes: an exhausted pool keeps the current behavior. Off by default: every 429 rotates to the next account exactly as before.",
  descriptionI18nKey: "featureFlagOpencodePoolReselectDescription",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
