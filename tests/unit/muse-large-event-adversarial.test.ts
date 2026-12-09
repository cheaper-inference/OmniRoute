import test from "node:test";
import assert from "node:assert/strict";
import { tapMuseSubscriptionUsage } from "../../open-sse/services/museSubscriptionUsage.ts";

const usage =
  '"type":"response.subscription_usage","subscription":{"weekly":{"used_percent":17,"resets_at":4102444800}}';
async function inspect(text: string, size = 16381): Promise<number[]> {
  const bytes = new TextEncoder().encode(text);
  let offset = 0;
  const readings: number[] = [];
  const source = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (offset === bytes.length) return controller.close();
      const end = Math.min(offset + size, bytes.length);
      controller.enqueue(bytes.slice(offset, end));
      offset = end;
    },
  });
  const tapped = tapMuseSubscriptionUsage(
    new Response(source, { headers: { "content-type": "text/event-stream" } }),
    (value) => {
      if (value.weekly) readings.push(value.weekly.usedPercent);
    }
  );
  assert.deepEqual(new Uint8Array(await tapped.arrayBuffer()), bytes);
  return readings;
}
const event = (json: string) => `event: response.subscription_usage\ndata: ${json}\n\n`;

test("large valid metadata survives UTF8, BOM, CRLF and chunk boundaries", async () => {
  const payload = `{${usage},"metadata":"${"é🙂".repeat(400_000)}"}`;
  for (const size of [8191, 65536, 3_000_000]) {
    const text = `\ufeff${event(payload).replace(/\n/g, "\r\n")}`;
    assert.deepEqual(await inspect(text, size), [17]);
  }
});

test("duplicate keys, invalid JSON and wrong event names cannot invent a reading", async () => {
  const pad = '"padding":"' + "x".repeat(1_100_000) + '"';
  for (const json of [
    `{${usage},${pad},"type":"other"}`,
    `{${usage},${pad},"subscription":null}`,
    `{${usage},${pad},"subscription":{"weekly":{"used_percent":99,"used_percent":null,"resets_at":4102444800}}}`,
    `{${usage},${pad},}`,
    `{${usage},${pad}} trailing`,
    `{${usage},${pad},"x":"bad\\q"}`,
    `[{${usage},${pad}}]`,
    `{"outer":{${usage},${pad}}}`,
  ])
    assert.deepEqual(await inspect(event(json)), []);
  assert.deepEqual(await inspect(`event: other\ndata: {${usage},${pad}}\n\n`), []);
});

test("five MiB metadata and an unrelated seventeen MiB frame preserve output", async () => {
  const large = `{${usage},"metadata":"${"x".repeat(5 * 1024 * 1024)}"}`;
  assert.deepEqual(await inspect(event(large)), [17]);
  const other = `event: response.completed\ndata: {"padding":"${"x".repeat(17 * 1024 * 1024)}"}\n\n`;
  assert.deepEqual(await inspect(other + event(`{${usage}}`)), [17]);
});

test("event-name overflow and CRLF split inside a large data line preserve semantics", async () => {
  const pad = '"padding":"' + "x".repeat(1_100_000) + '"';
  const longName = `response.subscription_usage${" ".repeat(5000)}x`;
  assert.deepEqual(await inspect(`event: ${longName}\ndata: {${usage},${pad}}\n\n`), []);
  const multiline = `event: response.subscription_usage\r\ndata: {${usage},${pad},\r\ndata: "extra":true}\r\n\r\n`;
  const bytes = new TextEncoder().encode(multiline);
  const split = multiline.indexOf(",\r\ndata:") + 2;
  let i = 0;
  const chunks = [bytes.slice(0, split), bytes.slice(split)];
  const readings: number[] = [];
  const tapped = tapMuseSubscriptionUsage(
    new Response(
      new ReadableStream({
        pull(controller) {
          if (i === chunks.length) controller.close();
          else controller.enqueue(chunks[i++]);
        },
      }),
      { headers: { "content-type": "text/event-stream" } }
    ),
    (value) => {
      if (value.weekly) readings.push(value.weekly.usedPercent);
    }
  );
  assert.deepEqual(new Uint8Array(await tapped.arrayBuffer()), bytes);
  assert.deepEqual(readings, [17]);
});

test("oversized event names retain valid trailing whitespace without accepting a suffix", async () => {
  const pad = '"padding":"' + "x".repeat(1_100_000) + '"';
  assert.deepEqual(
    await inspect(
      `event: response.subscription_usage${" ".repeat(5000)}\ndata: {${usage},${pad}}\n\n`
    ),
    [17]
  );
});

test("larger-than-threshold whole chunks do not change bytes or quota", async () => {
  const previous = event(`{${usage}}`);
  const tooLarge = event(`{${usage},"metadata":"${"x".repeat(9 * 1024 * 1024)}"}`);
  assert.deepEqual(await inspect(previous + tooLarge, 20 * 1024 * 1024), [17]);
});

test("source errors and downstream cancellation remain owned by the stream", async () => {
  const error = new Error("synthetic upstream failure");
  const failed = new ReadableStream<Uint8Array>({
    pull(controller) {
      controller.error(error);
    },
  });
  const readings: unknown[] = [];
  const tapped = tapMuseSubscriptionUsage(
    new Response(failed, { headers: { "content-type": "text/event-stream" } }),
    (value) => void readings.push(value)
  );
  await assert.rejects(tapped.arrayBuffer(), error);
  let canceled: unknown;
  let notifyCancel!: () => void;
  const cancelObserved = new Promise<void>((resolve) => {
    notifyCancel = resolve;
  });
  const source = new ReadableStream<Uint8Array>({
    pull(controller) {
      controller.enqueue(new TextEncoder().encode("data: partial"));
    },
    cancel(reason) {
      canceled = reason;
      notifyCancel();
    },
  });
  const reader = tapMuseSubscriptionUsage(
    new Response(source, { headers: { "content-type": "text/event-stream" } }),
    (value) => void readings.push(value)
  ).body!.getReader();
  await reader.read();
  await reader.cancel("client left");
  await Promise.race([
    cancelObserved,
    new Promise((_, reject) => setTimeout(() => reject(new Error("cancel timeout")), 1000)),
  ]);
  assert.equal(canceled, "client left");
  assert.deepEqual(readings, []);
});

test("large data ending at EOF preserves native JSON whitespace semantics", async () => {
  const json = `{${usage},"padding":"${"x".repeat(1_100_000)}"}`;
  assert.deepEqual(await inspect(`data: ${json} `), [17]);
  assert.deepEqual(await inspect(`data: ${json}\ufeff`), []);
});

test("very long ignored SSE fields do not evade the input work budget", async () => {
  const prefix = `: ${"x".repeat(9 * 1024 * 1024)}\n`;
  const json = `{${usage},"padding":"${"x".repeat(1_100_000)}"}`;
  // Incremental scanning no longer treats total event bytes as retained memory.
  assert.deepEqual(await inspect(prefix + event(json)), [17]);
});

test("oversized nesting or input is refused without turning its tail into quota", async () => {
  const pad = '"padding":"' + "x".repeat(1_100_000) + '"';
  const nested = `{${usage},${pad},"deep":${"[".repeat(70)}0${"]".repeat(70)}}`;
  assert.deepEqual(await inspect(event(nested)), []);
  const oversize = `{${usage},"padding":"${"x".repeat(9 * 1024 * 1024)}"}`;
  // A valid 9 MiB event is within the streaming contract, not an automatic refusal.
  assert.deepEqual(await inspect(event(oversize)), [17]);
});
