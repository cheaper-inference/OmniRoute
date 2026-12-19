/**
 * Carries an SSE `event:` line to the data line it names.
 *
 * The translate loop in `stream.ts` parses only `data:` lines, so the event name is
 * lost. Most upstreams repeat it inside the JSON (`type`), but CLOVA Studio v3 does
 * not: its frames are `event: token` / `event: result` followed by a bare payload.
 * The tracker remembers the last `event:` line and tags the next parsed payload with
 * `_eventType`, the field the CLOVA translator already reads.
 */
export type SseEventNameTracker = {
  /** True when the line is an `event:` line; the name is kept for the next payload. */
  consume(line: string): boolean;
  /** Tags the payload with the pending event name (once) and clears it. */
  tag(payload: unknown): void;
};

export function createSseEventNameTracker(): SseEventNameTracker {
  let pending = "";
  return {
    consume(line) {
      if (!/^event:/i.test(line)) return false;
      pending = line.slice("event:".length).trim();
      return true;
    },
    tag(payload) {
      const name = pending;
      pending = "";
      if (!name || !payload || typeof payload !== "object" || Array.isArray(payload)) return;
      const record = payload as Record<string, unknown>;
      if (record._eventType === undefined) record._eventType = name;
    },
  };
}
