import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "QODER_REASONING_PASSTHROUGH",
  label: "Qoder: Reasoning History Passthrough",
  description:
    "Keep the reasoning_content a client sent on assistant turns in the history sent to Qoder's HTTP (DashScope-compatible) route, so a thinking model sees its earlier reasoning. The reasoning parameters (reasoning_effort, enable_thinking, reasoning_budget_tokens) are always forwarded. Off by default: Qoder requests drop assistant reasoning_content exactly as before. The PAT / qodercli route is not changed.",
  descriptionI18nKey: "featureFlags.definitions.QODER_REASONING_PASSTHROUGH.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
