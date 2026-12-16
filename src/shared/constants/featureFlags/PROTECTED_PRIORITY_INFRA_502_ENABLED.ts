import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "PROTECTED_PRIORITY_INFRA_502_ENABLED",
  label: "Protected-Priority Infra Stops as 502",
  description:
    "When a priority combo target marked fallback-only-on-quota-exhaustion stops the combo for a cause that is provably not quota (provider circuit breaker open, predictive latency skip), answer 502 instead of the quota-looking 503. Lockout, cooldown, unavailable, exhaustion and concurrency-cap stops keep 503.",
  descriptionI18nKey: "featureFlagProtectedPriorityInfra502EnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
