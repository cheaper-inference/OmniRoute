import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "RERANK_REMOTE_PROVIDER_NODES",
  label: "Remote Rerank Provider Nodes",
  description:
    "Allow POST /v1/rerank (and the memory engine's rerank step, which calls it over loopback) to use OpenAI-compatible provider nodes hosted outside localhost — a LAN box or Tailscale peer running TEI, Infinity, vLLM, etc. Off by default — routing to a remote host changes egress identity and must be an explicit operator decision. Loopback nodes are always allowed and unaffected. Remote nodes must also pass the provider outbound URL policy.",
  descriptionI18nKey: "settings.featureFlags.rerankRemoteProviderNodes",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "danger",
} satisfies FeatureFlagDefinition;
