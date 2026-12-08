import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "UNPRICED_USAGE_BUDGET_POLICY",
  label: "Unpriced Usage Budget Policy",
  description:
    "How per-key USD limits and shared Team budgets treat successful usage without a known cost. 'fail_closed' (default) blocks unpriced usage. 'count_as_zero' continues inference with an incomplete-cost warning while enforcing known spend; unknown costs may exceed the nominal cap. Known overages and fallback pricing failures still block.",
  descriptionI18nKey: "featureFlags.definitions.UNPRICED_USAGE_BUDGET_POLICY.description",
  category: "policies",
  defaultValue: "fail_closed",
  type: "enum",
  enumValues: ["fail_closed", "count_as_zero"],
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
