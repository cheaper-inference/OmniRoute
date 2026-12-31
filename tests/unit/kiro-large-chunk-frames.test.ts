import assert from "node:assert/strict";
import test from "node:test";

import { KiroExecutor } from "../../open-sse/executors/kiro.ts";
import { crc32 } from "../../open-sse/executors/kiro/eventstream.ts";

const enc = new TextEncoder();

// AWS EventStream frame: prelude (total, headers length, CRC) + headers + payload + message CRC.
function event(type: string, payload: unknown) {
  const name = enc.encode(":event-type");
  const value = enc.encode(type);
  const header = Uint8Array.from([name.length, ...name, 7, 0, value.length, ...value]);
  const body = enc.encode(JSON.stringify(payload));
  const total = 12 + header.length + body.length + 4;
  const out = new Uint8Array(total);
  const view = new DataView(out.buffer);
  view.setUint32(0, total, false);
  view.setUint32(4, header.length, false);
  view.setUint32(8, crc32(out.slice(0, 8)), false);
  out.set(header, 12);
  out.set(body, 12 + header.length);
  view.setUint32(total - 4, crc32(out.slice(0, total - 4)), false);
  return out;
}

async function run(chunks: Uint8Array[]) {
  const upstream = new Response(
    new ReadableStream({
      start(controller) {
        for (const chunk of chunks) controller.enqueue(chunk);
        controller.close();
      },
    })
  );
  const text = await new KiroExecutor().transformEventStreamToSSE(upstream, "kiro-model").text();
  const json = text
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)));
  return {
    done: text.trimEnd().endsWith("data: [DONE]"),
    errors: json.filter((part) => part.error).map((part) => part.error),
    deltas: json.flatMap((part) => part.choices?.[0]?.delta?.content ?? []),
    finishes: json.flatMap((part) => part.choices?.[0]?.finish_reason ?? []),
  };
}

test("more than 1000 frames in one network chunk are all delivered", async () => {
  const frames = Array.from({ length: 2500 }, (_, i) =>
    event("assistantResponseEvent", { content: `${i} ` })
  );
  const out = await run([
    new Uint8Array(Buffer.concat([...frames, event("messageStopEvent", {})])),
  ]);

  assert.equal(out.deltas.length, 2500);
  assert.equal(out.deltas.at(-1), "2499 ");
  assert.deepEqual(out.finishes, ["stop"]);
  assert.equal(out.done, true);
});
