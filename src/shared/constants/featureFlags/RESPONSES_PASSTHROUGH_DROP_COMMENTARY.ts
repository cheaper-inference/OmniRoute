import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "RESPONSES_PASSTHROUGH_DROP_COMMENTARY",
  label: "Drop Responses Commentary",
  description:
    "Drop internal commentary-phase output items from Responses API passthrough streams before forwarding to clients. Disable to receive raw upstream commentary.",
  descriptionI18nKey: "featureFlagResponsesPassthroughDropCommentaryDescription",
  category: "runtime",
  defaultValue: "true",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
