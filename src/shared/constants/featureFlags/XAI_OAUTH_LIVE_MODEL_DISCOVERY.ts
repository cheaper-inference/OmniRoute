import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "XAI_OAUTH_LIVE_MODEL_DISCOVERY",
  label: "xAI OAuth Live Model Discovery",
  description:
    "Fetch the live xAI model catalog for xai-oauth connections from https://api.x.ai/v1/models using the OAuth bearer token, instead of the frozen static seed. On by default. Set the flag to false to keep serving the static seed. HTTP failures fall back to the seed in the discovery route; the flag getter itself does not issue HTTP.",
  descriptionI18nKey: "featureFlagXaiOauthLiveModelDiscoveryDescription",
  category: "runtime",
  defaultValue: "true",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
