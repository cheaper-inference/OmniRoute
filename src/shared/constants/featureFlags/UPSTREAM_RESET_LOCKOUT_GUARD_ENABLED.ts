import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "UPSTREAM_RESET_LOCKOUT_GUARD_ENABLED",
  label: "Keep Upstream-Reset Lockouts After Success",
  description:
    "On a successful chat response, keep model lockouts whose cooldown was a verified upstream reset (Retry-After, X-RateLimit-Reset or RetryInfo) until the declared instant, and let internal live-test probes clear no lockout nor mark quota healthy. Off by default: every success clears the model lockout and marks quota healthy, as before.",
  descriptionI18nKey: "featureFlagUpstreamResetLockoutGuardEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
