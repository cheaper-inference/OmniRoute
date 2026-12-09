import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CODEX_APP_SERVER_RESET_RELEASES_COOLDOWN",
  label: "Codex App Server reset releases cooldown",
  description:
    "Let a confirmed Codex App Server reset-credit redemption clear the connection's local Codex quota cooldown and its quota-family model lock early, once a fresh reading from the same daemon and account says ordinary usage is allowed again. Off: the usage display and the redemption still work, and the cooldown expires on its own.",
  descriptionI18nKey: "featureFlagCodexAppServerResetReleasesCooldownDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
