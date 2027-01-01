import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "FORWARD_CLIENT_EXTRA_BODY",
  label: "Forward Client extra_body To Claude Targets",
  description:
    "When a request translated to the Claude Messages format carries an `extra_body` object, copy its keys onto the upstream body as top-level fields, as the OpenAI SDK does when it merges `extra_body`. Fields OmniRoute builds itself (model, messages, system, tools, tool_choice, max_tokens, stream, temperature, top_p, stop_sequences, thinking, output_config, metadata) and keys that start with an underscore are never replaced or taken. Off by default: `extra_body` is dropped, as before. A strict upstream answers 400 to a field it does not know, so enable this only for keys the target accepts.",
  descriptionI18nKey: "featureFlags.definitions.FORWARD_CLIENT_EXTRA_BODY.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
