import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CLAUDE_SYSTEM_SEGMENT_SPLIT_CACHE",
  label: "Claude System Cache: Split Volatile Segments",
  description:
    "For requests sent in the Claude Messages format, put the system cache marker on the last system block that does not start with '<memories>' or '<project-context>', so a changed recall or working-directory block after it does not rewrite the cached system entry. Where OmniRoute joins the system messages itself, the stable text stays one marked block and the volatile tail becomes a separate unmarked block. Off by default: the marker sits on the last system block, as before. The number of cache markers does not change. Client-managed (passthrough) markers are never moved.",
  descriptionI18nKey: "featureFlags.definitions.CLAUDE_SYSTEM_SEGMENT_SPLIT_CACHE.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
