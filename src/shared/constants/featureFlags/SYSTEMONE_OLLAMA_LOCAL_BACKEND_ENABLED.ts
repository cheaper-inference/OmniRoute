import type { FeatureFlagDefinition } from "../featureFlagTypes";

// Notes carried over from the module that defined this flag,
// src/shared/constants/featureFlagDefinitionsSystemOne.ts:
/**
 * Default-off flags for the System One decisions backends, the jev combo strategy and the
 * `decision` auto-router (#16676, #14667, #15279). Spread at the end of FEATURE_FLAG_DEFINITIONS;
 * kept apart only because featureFlagDefinitions.ts is at its file-size cap.
 */
export default {
  key: "SYSTEMONE_OLLAMA_LOCAL_BACKEND_ENABLED",
  label: "System One: Local Ollama Backend",
  description:
    "Let POST /v1/systemone serve ollama-local/<model> decisions models on the local Ollama configured in the existing ollama-local connection (its base URL, default http://localhost:11434/v1, never a request field) (#14667). Ollama's own limits apply before any upstream call: 2-26 candidates per choice/score question, at most 64 questions, no chat sampling fields, raw base64 images only. Off by default: ollama-local/* model ids are refused with a 400 and no upstream call.",
  descriptionI18nKey: "featureFlagSystemOneOllamaLocalBackendEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
