import test from "node:test";
import assert from "node:assert/strict";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

// A one-data-line event is forwarded with the provider's own text; the shared
// normalizer reserializes `data:` payloads only for multi-line events. It does
// not promise byte-identical passthrough of `event:`/`id:`/comment lines (that
// is inherited behaviour at the base commit too). What must never happen is
// silent loss of the provider's nonterminal payload content or reordering of
// the terminal. The check reads each `data:` line as JSON, so it does not
// depend on how the provider spaces its JSON.
test("Claude passthrough preserves nonterminal payload content and order", async () => {
  const start =
    'event: message_start\ndata: {"type":"message_start","message":{"id":"m","model":"m"}}\n\n';
  const raw =
    'event: content_block_delta\nid: abc\ndata: { "type": "content_block_delta", "index": 0, "delta": { "type": "text_delta", "text": "éX" } }\n\n';
  const stop = 'event: message_stop\ndata: {"type":"message_stop"}\n\n';
  const input = new ReadableStream<Uint8Array>({
    start(c) {
      for (const b of new TextEncoder().encode(start + raw + stop)) c.enqueue(Uint8Array.of(b));
      c.close();
    },
  });
  const reader = input
    .pipeThrough(
      createSSEStream({
        mode: "passthrough",
        clientResponseFormat: FORMATS.CLAUDE,
        pendingRequestId: false,
        onFailure: () => true,
      })
    )
    .getReader();
  const chunks: Uint8Array[] = [];
  for (;;) {
    const r = await reader.read();
    if (r.done) break;
    chunks.push(r.value);
  }
  const wire = Buffer.concat(chunks.map((x) => Buffer.from(x))).toString("utf8");
  const events = wire
    .split("\n")
    .filter((line) => line.startsWith("data:") && !line.includes("[DONE]"))
    .map(
      (line) =>
        JSON.parse(line.slice("data:".length)) as { type?: string; delta?: { text?: string } }
    );
  const types = events.map((event) => event.type);
  const startAt = types.indexOf("message_start");
  const deltaAt = events.findIndex((event) => event.delta?.text === "éX");
  const stopAt = types.indexOf("message_stop");
  assert.notEqual(deltaAt, -1, wire);
  assert.notEqual(startAt, -1, wire);
  assert.notEqual(stopAt, -1, wire);
  assert.ok(startAt < deltaAt && deltaAt < stopAt, wire);
  assert.doesNotMatch(wire, /data: \[DONE\]/);
});
