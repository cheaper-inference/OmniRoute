import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "RESPONSES_TRANSPORT_KEEPALIVE_ENABLED",
  label: "Responses: Transport-Only Keepalive",
  description:
    "Send Responses keepalives as a blank line instead of a response.in_progress event, so a synthetic snapshot can never replace the real response in the official SDK. A blank line dispatches no SSE event, so a client watchdog that resets only on events would not be reset during a long silent phase. Off by default: timers send the spec-valid response.in_progress event.",
  descriptionI18nKey: "featureFlagResponsesTransportKeepaliveEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
