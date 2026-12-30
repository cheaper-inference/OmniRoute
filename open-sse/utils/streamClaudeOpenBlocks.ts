/**
 * Tracks which Claude content blocks of a client-facing SSE stream are still open
 * (`content_block_start` seen, `content_block_stop` not yet). When the upstream drops
 * mid-block, the gateway closes the stream itself and must stop these blocks first:
 * Anthropic's event order has a `content_block_stop` before `message_delta`.
 * `enabled: false` (a non-Claude client) makes it a no-op.
 *
 * Only safe non-negative integer indexes are tracked. At most MAX_TRACKED_OPEN_BLOCKS
 * stay open: a further `content_block_start` is ignored until a tracked
 * `content_block_stop` frees a slot. Stopping an index that was never tracked does
 * not free a slot. `openIndexes()` is ascending, the order of the truncation stops.
 */
const MAX_PENDING_CHARS = 64 * 1024;
const MAX_TRACKED_OPEN_BLOCKS = 64;

function isTrackableBlockIndex(index: unknown): index is number {
  return typeof index === "number" && Number.isSafeInteger(index) && index >= 0;
}

export function createClaudeOpenBlockTracker(enabled = true) {
  const open = new Set<number>();
  let pending = "";

  const inspect = (frame: string): void => {
    for (const line of frame.split(/\r?\n/)) {
      if (!line.startsWith("data:")) continue;
      let data: { type?: unknown; index?: unknown } | null = null;
      try {
        data = JSON.parse(line.slice(5));
      } catch {
        continue; // not a JSON frame
      }
      const index = data?.index;
      if (!isTrackableBlockIndex(index)) continue;
      if (data?.type === "content_block_stop") {
        open.delete(index);
        continue;
      }
      if (data?.type !== "content_block_start") continue;
      if (!open.has(index) && open.size >= MAX_TRACKED_OPEN_BLOCKS) continue;
      open.add(index);
    }
  };

  return {
    /** Feed a decoded slice of the stream; partial frames are buffered up to a bound. */
    note(text: string): void {
      if (!enabled) return;
      pending += text;
      for (;;) {
        const boundary = /\r?\n\r?\n/.exec(pending);
        if (!boundary) break;
        inspect(pending.slice(0, boundary.index));
        pending = pending.slice(boundary.index + boundary[0].length);
      }
      if (pending.length > MAX_PENDING_CHARS) pending = "";
    },
    /** Indexes of the blocks that are still open, in ascending order. */
    openIndexes: (): number[] => [...open].sort((a, b) => a - b),
  };
}
