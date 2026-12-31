import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "RESPONSES_PROMPT_CACHE_KEY",
  label: "Responses: Derived Prompt Cache Key",
  description:
    "Add a derived prompt_cache_key (omni- followed by a hash of the instructions and the leading system and developer items) to /v1/responses requests that go to the openai provider, as OmniRoute already does for Chat Completions and for Mistral Responses. The key stays the same while turns are appended, so related requests are routed to the same upstream cache. A key the client sent is forwarded unchanged, and a request with no instructions and no leading system or developer item gets none. Other providers are not affected. Off by default: Responses requests to openai go out without a key unless the client sent one.",
  descriptionI18nKey: "featureFlags.definitions.RESPONSES_PROMPT_CACHE_KEY.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
