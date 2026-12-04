import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OPENCODE_RATE_LIMITED_429_EARLY_STOP",
  label: "OpenCode Rate-Limited 429 Early Stop",
  description:
    "For the OpenCode multi-account rotation, stop the account wave at the first 429 classified as a real rate limit (a parseable Retry-After header, or a body naming a rate/usage limit) and return that upstream 429 unchanged (status, body, Retry-After and quota headers), instead of trying every remaining account. Unclassified 429s keep rotating. Off by default: the free tier is limited per egress IP (#9611), so every 429 rotates to the next account, and an exhausted wave returns the last upstream 429.",
  descriptionI18nKey: "featureFlagOpencodeRateLimited429EarlyStopDescription",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
