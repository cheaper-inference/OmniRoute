import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "NATIVE_CODEX_REACTIVE_COMPACTION_ENABLED",
  label: "Native Codex Reactive Compaction",
  description:
    "Let the reactive (threshold) and last-resort context compaction passes also rewrite native Codex passthrough histories (POST /v1/responses to the codex provider) when they exceed the context budget, using the Responses input[] adapter. Off by default: native Codex histories are owned by the Codex client and are never rewritten by compaction; oversized requests keep failing the context budget check exactly as before. Requires global compression to be on and the model not to be excluded.",
  descriptionI18nKey: "featureFlagNativeCodexReactiveCompactionEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
