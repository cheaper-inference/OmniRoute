import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "COMBO_DECISION_ROUTER_ENABLED",
  label: "Combo: Decision Router Calls Its Decider",
  description:
    "Let auto combos that use the decision router strategy ask their configured decider which model should answer each request: TypeSafe System One, an operator decision URL (System One or OpenAI chat wire), or one of the combo's own models in process. Every routed request then sends the last user message (at most 8000 characters) and the model menu to that decider, which may be a paid third-party call; a stored key alone never turns it on. Off by default: decision combos read no credential, make no call and route with the rules strategy.",
  descriptionI18nKey: "featureFlagComboDecisionRouterEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
