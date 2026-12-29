import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "MODELS_CATALOG_PREFIX_MODE",
  label: "Models Catalog Prefix Mode",
  description:
    "Controls how model IDs are prefixed in /v1/models. 'dual' (default) emits both alias and canonical provider-id prefixes for backward compatibility. 'alias' emits only the short alias prefix (e.g. ds-web/model, not deepseek-web/model). 'canonical' emits only the full provider-id prefix.",
  descriptionI18nKey: "featureFlagModelsCatalogPrefixModeDescription",
  category: "runtime",
  defaultValue: "dual",
  type: "enum",
  enumValues: ["dual", "alias", "canonical"],
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
