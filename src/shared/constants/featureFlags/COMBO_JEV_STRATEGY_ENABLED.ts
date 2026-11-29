import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "COMBO_JEV_STRATEGY_ENABLED",
  label: "Combo: Jev Strategy Calls TypeSafe",
  description:
    "Let combos that use the jev strategy ask TypeSafe System One (Jev) which of their models should answer each request (#15279). Every routed request then sends a bounded excerpt of the conversation to api.typesafe.ai and draws paid TypeSafe usage on the configured typesafe connection; a stored TypeSafe key alone never turns it on. Off by default: jev combos make no TypeSafe call and keep the operator's preference order.",
  descriptionI18nKey: "featureFlagComboJevStrategyEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
