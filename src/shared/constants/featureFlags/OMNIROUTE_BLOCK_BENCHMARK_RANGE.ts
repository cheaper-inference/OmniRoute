import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "OMNIROUTE_BLOCK_BENCHMARK_RANGE",
  label: "Antigravity sidecar: block benchmark IP range",
  description:
    "Let the Go crypto/tls sidecar refuse the Google benchmark address range in its connect guard. Off by default; only applies when the sidecar transport is enabled.",
  descriptionI18nKey: "featureFlags.definitions.OMNIROUTE_BLOCK_BENCHMARK_RANGE.description",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
