import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "PROMPT_TAG_ROUTING_ENABLED",
  label: "Prompt Tag Routing",
  description:
    "Let a leading [tag] on the newest user message that carries one select the routing combo for the request. The tag applies only to combo-scoped requests, never widens an API key's allowed combos, and an explicit model id wins. Off by default: tags are left untouched and routing behaves exactly as before.",
  descriptionI18nKey: "featureFlagPromptTagRoutingEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
