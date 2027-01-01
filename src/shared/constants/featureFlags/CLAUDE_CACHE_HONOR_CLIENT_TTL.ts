import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CLAUDE_CACHE_HONOR_CLIENT_TTL",
  label: "Claude Cache: Honor Client TTL",
  description:
    "When the client's own cache marker asks for the default 5m tier (a marker with no ttl, or ttl 5m), OmniRoute's own cache markers for that request (system, tools, conversation tail) carry no ttl either, instead of 1h. On the native Claude route, markers without a ttl also stay without one; an explicit client 1h still lifts the earlier markers (Anthropic needs 1h before 5m). A 5m write costs 1.25x the input price instead of 2x, but the cache lasts 5 minutes. A client 1h marker, no client marker and Vertex are unchanged. Off by default: system and tools keep 1h as before.",
  descriptionI18nKey: "featureFlags.definitions.CLAUDE_CACHE_HONOR_CLIENT_TTL.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
