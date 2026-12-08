import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OPENCODE_PARK_AND_RESUME",
  label: "OpenCode 429 Park And Resume",
  description:
    "For the OpenCode multi-account rotation, park the request after repeated transient 429s (or a fresh pool-strain marker) with a heartbeat, then replay one capped leg of up to 3 sequential accounts instead of fanning out the whole fleet. Off by default: every 429 rotates to the next account exactly as before.",
  descriptionI18nKey: "featureFlagOpencodeParkAndResumeDescription",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
