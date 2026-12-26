import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OMNIROUTE_CODEX_WS_ENABLED",
  label: "Codex Responses WebSocket",
  description:
    "Allow Codex to use the Responses-over-WebSocket transport (the codex CLI WS endpoint and codexTransport=websocket). When off, Codex falls back to HTTP Responses.",
  descriptionI18nKey: "featureFlagOmnirouteCodexWsEnabledDescription",
  category: "runtime",
  defaultValue: "true",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
