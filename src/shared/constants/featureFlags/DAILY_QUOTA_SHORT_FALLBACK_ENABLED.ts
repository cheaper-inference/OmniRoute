import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "DAILY_QUOTA_SHORT_FALLBACK_ENABLED",
  label: "Daily Quota: Short Fallback Without Reset Clock",
  description:
    "When a 429 reports daily-quota exhaustion and the provider node has no usable reset time (no daily-reset clock and no upstream Retry-After / X-RateLimit-Reset header), cool the connection with the short 429 backoff instead of estimating host-local midnight. A configured daily-reset clock or an upstream reset header still sets the cooldown (chat requests read the header, up to 24 hours ahead; a provider that locks one model at a time may stop earlier, at its model lockout maximum; embeddings, search and Muse Code requests may still take the short backoff), and non-429 daily-quota errors keep the midnight estimate. Off by default: the unconfigured daily-quota 429 keeps locking the connection until host midnight, exactly as before. Enabling it trades fewer wasted locked hours for more probes of an exhausted key before its daily window resets.",
  descriptionI18nKey: "featureFlagDailyQuotaShortFallbackEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
