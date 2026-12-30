import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "MODEL_CATALOG_INCLUDE_NAMES",
  label: "Model Catalog Names",
  description:
    "Include display-friendly name fields in /v1/models responses. Disable for clients that expect model IDs only.",
  descriptionI18nKey: "settings.featureFlags.modelCatalogIncludeNames",
  category: "runtime",
  defaultValue: "true",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
