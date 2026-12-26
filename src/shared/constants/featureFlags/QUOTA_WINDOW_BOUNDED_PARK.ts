import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "QUOTA_WINDOW_BOUNDED_PARK",
  label: "Quota Window: Honour Bounded Park",
  description:
    "Let the per-window quota policy (session/weekly thresholds used by account selection) honour the bounded exhaustion park: once the capped park deadline has passed, or the cached quota observation is older than the park cap, the window stops excluding the account until a fresh quota fetch. Off by default: a cached window keeps blocking on its last reported percentage until its own reset time.",
  descriptionI18nKey: "featureFlagQuotaWindowBoundedParkDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
