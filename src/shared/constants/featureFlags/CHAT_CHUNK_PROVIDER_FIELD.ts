import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CHAT_CHUNK_PROVIDER_FIELD",
  label: "Chat Stream: Provider Field",
  description:
    "Add a top-level provider field (the resolved provider id, like OpenRouter's) to every chat.completion.chunk that OmniRoute translates for a Chat Completions client, so a client can tell which upstream served a call and notice a switch between two calls. The field names the upstream that answered, so it shows routing to the caller. Streams passed through untouched, and streams for Claude or Responses clients, are not changed. Off by default: translated chunks carry only id, object, created, model, choices and usage.",
  descriptionI18nKey: "featureFlags.definitions.CHAT_CHUNK_PROVIDER_FIELD.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
