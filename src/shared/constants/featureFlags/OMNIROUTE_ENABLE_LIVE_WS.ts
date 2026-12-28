import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OMNIROUTE_ENABLE_LIVE_WS",
  envOnly: true,
  label: "Live Dashboard WebSocket",
  description:
    "Start the real-time dashboard WebSocket server on import (port 20132, loopback-bound by default). Default: enabled. Set to '0' or 'false' to disable. LAN exposure requires LIVE_WS_HOST=0.0.0.0 + LIVE_WS_ALLOWED_ORIGINS.",
  descriptionI18nKey: "featureFlagOmnirouteEnableLiveWsDescription",
  category: "runtime",
  defaultValue: "true",
  type: "boolean",
  requiresRestart: true,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
