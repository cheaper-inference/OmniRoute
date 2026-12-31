import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "KIRO_REPLAY_SENT_TURNS",
  label: "Kiro: Replay Sent Turns",
  description:
    "Keep earlier turns of a Kiro conversation byte-identical between calls. OmniRoute adds a clock line and, for adaptive-thinking models, a thinking directive to the newest user turn, and the client never resends them, so the next call rebuilds that turn without them. With the flag on, OmniRoute remembers those lines in memory only (200 conversations, one hour, least recently used first; lost on restart) and puts them back when the turn returns as history. It keeps the lines and a digest of the turn, not its text. Off by default: history is rebuilt without them.",
  descriptionI18nKey: "featureFlags.definitions.KIRO_REPLAY_SENT_TURNS.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
