import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CLAUDE_CACHE_TAIL_TTL_1H",
  label: "Claude Cache Tail 1h TTL",
  description:
    "Mark the conversation tail OmniRoute anchors for Claude prompt caching (the second-to-last user turn and the last assistant turn) with the same 1h TTL already used for system and tools, so a pause longer than five minutes does not rewrite the cached prefix. Vertex keeps the 5m TTL. Off by default: the tail keeps the 5m TTL exactly as before. A 1h cache write costs 2x the input price instead of 1.25x, so fast agent loops that never idle past five minutes pay more with this on. Client-managed (passthrough) cache markers are never changed.",
  descriptionI18nKey: "featureFlagClaudeCacheTailTtl1hDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
