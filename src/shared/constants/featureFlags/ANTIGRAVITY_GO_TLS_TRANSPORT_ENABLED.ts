import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "ANTIGRAVITY_GO_TLS_TRANSPORT_ENABLED",
  label: "Antigravity CLI: Go crypto/tls HTTP/1.1 Transport",
  description:
    "Route Antigravity CLI outbound requests through the optional Go HTTP/1.1 sidecar. The sidecar must be available at startup. Standard fetch is used when the sidecar is unavailable or a retry is safe. Off by default.",
  descriptionI18nKey: "featureFlags.definitions.ANTIGRAVITY_GO_TLS_TRANSPORT_ENABLED.description",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: true,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
