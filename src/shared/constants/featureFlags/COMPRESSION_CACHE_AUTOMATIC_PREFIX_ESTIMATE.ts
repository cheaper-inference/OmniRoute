import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "COMPRESSION_CACHE_AUTOMATIC_PREFIX_ESTIMATE",
  label: "Compression Cache Stats: Automatic-Prefix Eligibility",
  description:
    "In the compression cache stats, count a compressed request to an automatic-prefix-caching provider (OpenAI, Codex, Azure, or a custom connection that declares prompt caching with marker stripping) as an estimated cache hit even without cache_control markers. The estimate is a cache-eligibility signal, not an observed hit, so the reported hit rate for those providers trends toward 100%. Off by default: only a request carrying cache_control markers to a caching provider counts as an estimated hit, so automatic-prefix providers keep reporting 0.",
  descriptionI18nKey: "featureFlagCompressionCacheAutomaticPrefixEstimateDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
