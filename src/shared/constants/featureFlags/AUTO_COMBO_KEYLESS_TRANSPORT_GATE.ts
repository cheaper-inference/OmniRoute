import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "AUTO_COMBO_KEYLESS_TRANSPORT_GATE",
  label: "Auto-Combo: Keyless Transport Gate",
  description:
    "Hold keyless (no-auth) providers whose transport needs a local browser (browserBacked) or a locally installed CLI (isLocalCli) out of the auto/* candidate pool, so a hung member cannot stall an auto request until the per-target timeout (#17036). Off by default: every no-auth provider with emulated tool calling stays in the pool exactly as before. Direct <alias>/<model> calls work either way.",
  descriptionI18nKey: "featureFlagAutoComboKeylessTransportGateDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
