import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "TAG_WARM_REQUESTS",
  label: "Tag Cache-Warm Requests",
  description:
    "Store request type cache_warm in the call log for a request that caps its output at 1 token (max_tokens, max_completion_tokens or max_output_tokens) and names a client session, the shape of a prompt-cache warm replay, so warm traffic can be told apart from user turns. A log tag only: routing, quota and usage counters are unchanged. Off by default: those rows keep an empty request type, as before.",
  descriptionI18nKey: "featureFlags.definitions.TAG_WARM_REQUESTS.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
