import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "GROK_FORWARD_DOOM_LOOP_CHECK_HEADERS_ENABLED",
  label: "Grok: Forward Doom-Loop Check Headers",
  description:
    "Forward the x-grok-doom-loop-check and x-grok-exact-repetition-check request headers a Grok Build client sends to the grok-cli, xai, xai-oauth and xao providers. They select which repetition labels the server reports in the response.doom_loop_check event. A value is forwarded only when it is a plain decimal token count of 1 to 9 digits; any other value is dropped, and no other client header is forwarded. Off by default: neither header is sent upstream.",
  descriptionI18nKey:
    "featureFlags.definitions.GROK_FORWARD_DOOM_LOOP_CHECK_HEADERS_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
