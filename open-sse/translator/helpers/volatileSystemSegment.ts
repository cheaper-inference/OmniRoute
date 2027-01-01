import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";

export const CLAUDE_SYSTEM_SEGMENT_SPLIT_CACHE_FLAG = "CLAUDE_SYSTEM_SEGMENT_SPLIT_CACHE";

// Leading tags of per-session or per-turn system segments (recalled memories, working-directory
// context). They sit after the static system text, and their bytes change between sessions.
const VOLATILE_SYSTEM_SEGMENT_MARKERS = ["<memories>", "<project-context>"];

function isVolatileSystemText(text: unknown): boolean {
  return (
    typeof text === "string" && VOLATILE_SYSTEM_SEGMENT_MARKERS.some((tag) => text.startsWith(tag))
  );
}

/**
 * Opt-in (CLAUDE_SYSTEM_SEGMENT_SPLIT_CACHE): index of the first volatile segment that follows at
 * least one stable one, or -1. The system cache marker then goes on the block before it, so a
 * changed recall does not rewrite the cached system entry. -1 (flag off, no volatile segment, or
 * a volatile segment first) leaves the marker on the last block, as before.
 */
export function volatileSystemSegmentStart(blocks: ReadonlyArray<object>): number {
  if (!isRegisteredFeatureFlagEnabled(CLAUDE_SYSTEM_SEGMENT_SPLIT_CACHE_FLAG)) return -1;
  const start = blocks.findIndex((block) =>
    isVolatileSystemText((block as { text?: unknown }).text)
  );
  return start > 0 ? start : -1;
}
