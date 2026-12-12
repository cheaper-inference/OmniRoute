import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "AUDIO_REMOTE_PROVIDER_NODES",
  label: "Remote Audio Provider Nodes",
  description:
    "Allow the /v1/audio/* routes to use OpenAI-compatible provider nodes hosted outside localhost. Off by default — routing audio to a remote host changes egress identity and must be an explicit operator decision. Loopback nodes are always allowed and unaffected.",
  descriptionI18nKey: "settings.featureFlags.audioRemoteProviderNodes",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "danger",
} satisfies FeatureFlagDefinition;
