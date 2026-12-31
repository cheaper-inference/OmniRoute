import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "RESPONSES_CONTINUATION_STORE_ENABLED",
  label: "Responses: Continuation store",
  description:
    "Keep the conversation text of each Responses reply (the request input and the output items, without encrypted reasoning) for 7 days, up to 200 per API key and 1 MiB each, so a later request with previous_response_id can be rebuilt without turning call logging on. It stores conversation text in the database whatever the call-log setting says, without the redaction of call logs. With auto-cleanup off the text stays until Purge Call Logs or key deletion. No-log keys and requests without an API key are not stored. Off by default: nothing is stored and a previous_response_id is resolved from call logs as before.",
  descriptionI18nKey: "featureFlags.definitions.RESPONSES_CONTINUATION_STORE_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
