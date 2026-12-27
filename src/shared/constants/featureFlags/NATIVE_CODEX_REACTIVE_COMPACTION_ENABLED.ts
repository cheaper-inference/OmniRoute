import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "NATIVE_CODEX_REACTIVE_COMPACTION_ENABLED",
  label: "Native Codex Reactive Compaction",
  description:
    "Allow reactive and last-resort compaction to rewrite native Codex history. This enables gateway context checks even when Native Codex Transparent Context is on. Compaction requires global compression to be on and the model to be eligible.",
  descriptionI18nKey: "featureFlagNativeCodexReactiveCompactionEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
