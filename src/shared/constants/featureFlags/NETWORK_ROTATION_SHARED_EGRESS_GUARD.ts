import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "NETWORK_ROTATION_SHARED_EGRESS_GUARD",
  label: "Network Rotation Shared-Egress Guard",
  description:
    "On a network exception (timeout, connection refused/reset) for a multi-account rotation executor, when the failing account has no dedicated proxy, apply a short cooldown and skip other proxy-less accounts for the rest of the request instead of retrying each one. On by default (safe: no egress IP change, only reduces latency/cooldown risk on shared-egress accounts). Disable to restore immediate propagation on the first proxy-less throw.",
  descriptionI18nKey: "featureFlagNetworkRotationSharedEgressGuardDescription",
  category: "network",
  defaultValue: "true",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
