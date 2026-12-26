import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "SYSTEMONE_GEMINI_BACKEND_ENABLED",
  label: "System One: Google Gemini Decisions Backend",
  description:
    "Let POST /v1/systemone and GET /v1/systemone/models serve Google Gemini Decisions models (gemini/gemini-decision-1, gemini/gemini-decision-2) through stored active gemini API-key connections (x-goog-api-key only; no OAuth or ambient env-var fallback). Off by default: those model ids are omitted from the catalog and refused with a 400 and no upstream call.",
  descriptionI18nKey: "featureFlagSystemOneGeminiBackendEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
