/**
 * Carries an SSE `event:` line to the data line it names.
 *
 * The translate loop in `stream.ts` parses only `data:` lines, so the event name is
 * lost. Most upstreams repeat it inside the JSON (`type`), but CLOVA Studio v3 does
 * not: its frames are `event: token` / `event: result` followed by a bare payload.
 * The tracker remembers the last `event:` line and tags the next parsed payload with
 * `_eventType`, the field the CLOVA translator already reads.
 *
 * As in the SSE spec, the name belongs to one event only: a blank line (the event
 * boundary) or the event's `data:` line clears it, even when that data does not
 * parse, so it never leaks onto a later event. `id:`, `retry:` and comment lines
 * leave it in place.
 */
export type SseEventNameTracker = {
  /** True when the line is an `event:` line or a blank line; both are fully handled here. */
  consume(line: string): boolean;
  /** Tags a parsed payload with the pending name; any `data:` line clears the name. */
  tag(line: string, payload: unknown): void;
};

const isDataLine = (line: string) => /^data:/i.test(line);

export function createSseEventNameTracker(): SseEventNameTracker {
  let pending = "";
  return {
    consume(line) {
      if (!line) {
        pending = "";
        return true;
      }
      if (!/^event:/i.test(line)) return false;
      pending = line.slice("event:".length).trim();
      return true;
    },
    tag(line, payload) {
      const name = pending;
      if (isDataLine(line)) pending = "";
      if (!name || !payload || typeof payload !== "object" || Array.isArray(payload)) return;
      const record = payload as Record<string, unknown>;
      if (record._eventType === undefined) record._eventType = name;
    },
  };
}
