import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "KIRO_REPLAY_SENT_TURNS",
  label: "Kiro: Replay Sent Turns",
  description:
    "Keep the earlier turns of a Kiro conversation byte-identical between calls. OmniRoute puts a clock line and, for adaptive-thinking models, a thinking directive at the start of the newest user turn. The client never resends those lines, so on the next call the same turn is rebuilt without them and the upstream prompt prefix changes at the start of the old turn. With this flag on, OmniRoute remembers the lines it added to each turn, in memory only, for up to 200 conversations (least recently used first) and one hour, and puts them back when the same turn comes back as history. It stores the injected lines and a digest of the turn, not the turn text. The memory is lost on restart and is not shared between replicas; a turn whose content changed is sent as built. Off by default: every call rebuilds the history without the injected lines.",
  descriptionI18nKey: "featureFlags.definitions.KIRO_REPLAY_SENT_TURNS.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
