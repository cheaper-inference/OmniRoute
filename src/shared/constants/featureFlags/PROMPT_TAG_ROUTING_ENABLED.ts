import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "PROMPT_TAG_ROUTING_ENABLED",
  label: "Prompt Tag Routing",
  description:
    "Let a [tag] at the start of a user message name the combo that answers. The newest tag holds for the rest of the conversation. It works only when the client asked for a combo or an auto route, names only active combos the API key may use, and never replaces a pinned model, X-Route-Model or another routing rule. When off, tags stay in the prompt and change nothing.",
  descriptionI18nKey: "featureFlagPromptTagRoutingEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
