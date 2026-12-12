import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "APIKEY_QUOTA_REFRESH_ENABLED",
  label: "API-Key Quota Refresh and Kimi Threshold Inheritance",
  description:
    "Refresh quota in the background for API-key connections whose provider reports quota, such as kimi-coding-apikey, instead of dropping them from the quota cache, and let kimi-coding-apikey inherit the kimi-coding per-window quota thresholds (its own thresholds win). Off by default: only OAuth connections are refreshed and kimi-coding-apikey uses only its own thresholds.",
  descriptionI18nKey: "featureFlagApikeyQuotaRefreshEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
