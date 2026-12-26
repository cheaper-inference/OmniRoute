import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "NATIVE_CODEX_TRANSPARENT_CONTEXT_ENABLED",
  label: "Native Codex Transparent Context",
  description:
    "Let the upstream enforce its model window for native Codex Responses turns. Enable only for trusted clients. Turn metadata identifies the request format and does not prove ownership. Explicit context limits apply when local checks are enabled. DISABLE_CONTEXT_WINDOW_CHECKS bypasses those checks. An unreadable flag is treated as off. Native Codex Reactive Compaction takes precedence.",
  descriptionI18nKey:
    "featureFlags.definitions.NATIVE_CODEX_TRANSPARENT_CONTEXT_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
