import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "NATIVE_CODEX_REACTIVE_COMPACTION_ENABLED",
  label: "Native Codex Reactive Compaction",
  description:
    "Enable gateway context checks and reactive compaction for native Codex turns. By default, Codex manages history for verified turns and the upstream enforces the model window. Explicit operator limits still apply. Compaction requires global compression to be on and the model to be eligible.",
  descriptionI18nKey: "featureFlagNativeCodexReactiveCompactionEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
