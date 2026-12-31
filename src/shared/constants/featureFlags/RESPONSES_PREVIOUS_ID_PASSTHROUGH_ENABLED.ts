import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "RESPONSES_PREVIOUS_ID_PASSTHROUGH_ENABLED",
  label: "Responses: Pass unresolved ids upstream",
  description:
    "When a previous_response_id is in no local store, send the request, with the id kept, to an active connection that stores Responses state upstream (openaiStoreEnabled) and that the API key may use. The provider resolves the id for its own account, so OmniRoute cannot tell which API key created that response. The request still fails with previous_response_not_found when no such connection can be selected. Off by default: every id that OmniRoute cannot resolve fails with previous_response_not_found, as before.",
  descriptionI18nKey:
    "featureFlags.definitions.RESPONSES_PREVIOUS_ID_PASSTHROUGH_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
