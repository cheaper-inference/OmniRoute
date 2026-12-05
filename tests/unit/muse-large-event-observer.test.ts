import test from "node:test";
import assert from "node:assert/strict";
import { tapMuseSubscriptionUsage } from "../../open-sse/services/museSubscriptionUsage.ts";

test("observes a valid subscription event larger than one MiB without changing bytes", async () => {
  const event = {
    type: "response.subscription_usage",
    padding: "x".repeat(1024 * 1024 + 1),
    subscription: { weekly: { used_percent: 17, resets_at: 4102444800 } },
  };
  const bytes = new TextEncoder().encode(
    `event: response.subscription_usage\ndata: ${JSON.stringify(event)}\n\n`
  );
  let offset = 0;
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (offset === bytes.length) return controller.close();
      const end = Math.min(offset + 16384, bytes.length);
      controller.enqueue(bytes.slice(offset, end));
      offset = end;
    },
  });
  const readings: number[] = [];
  const response = tapMuseSubscriptionUsage(
    new Response(body, { headers: { "content-type": "text/event-stream" } }),
    (usage) => {
      if (usage.weekly) readings.push(usage.weekly.usedPercent);
    }
  );
  assert.deepEqual(new Uint8Array(await response.arrayBuffer()), bytes);
  assert.deepEqual(readings, [17]);
});

// A same-turn producer mutation is visible to both a native Response and the tap.
test("same-turn Buffer mutation matches native passthrough identity", async () => {
  async function run(tapped: boolean) {
    const bytes = Buffer.from("synthetic bytes");
    let controller!: ReadableStreamDefaultController<Uint8Array>;
    const source = new ReadableStream<Uint8Array>({
      start(c) {
        controller = c;
      },
    });
    const original = new Response(source, { headers: { "content-type": "text/event-stream" } });
    const response = tapped ? tapMuseSubscriptionUsage(original, () => {}) : original;
    const reader = response.body!.getReader();
    const pending = reader.read();
    controller.enqueue(bytes);
    bytes.fill(121);
    controller.close();
    const first = await pending;
    assert.equal(first.value, bytes);
    const text = Buffer.from(first.value!).toString();
    assert.equal((await reader.read()).done, true);
    return text;
  }
  assert.equal(await run(true), await run(false));
});

test("cancel settles promptly when source cancellation never settles", async () => {
  let cancelCalled = false;
  let started!: () => void;
  const sourceStarted = new Promise<void>((resolve) => {
    started = resolve;
  });
  const source = new ReadableStream<Uint8Array>({
    pull() {
      started();
      return new Promise<void>(() => {});
    },
    cancel() {
      cancelCalled = true;
      return new Promise<void>(() => {});
    },
  });
  const response = tapMuseSubscriptionUsage(
    new Response(source, { headers: { "content-type": "text/event-stream" } }),
    () => {}
  );
  const reader = response.body!.getReader();
  const pending = reader.read();
  await sourceStarted;
  const cancelled = reader.cancel("test cancellation");
  const timed = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error("cancel did not settle")), 250)
  );
  await Promise.race([cancelled, timed]);
  await pending;
  assert.equal(cancelCalled, true);
  assert.equal(source.locked, false, "source reader must be released");
});

test("producer mutation during observation yields indeterminate and forwards current bytes", async () => {
  const bytes = Buffer.from(
    `data: {"type":"response.subscription_usage","subscription":{"weekly":{"used_percent":17,"resets_at":4102444800}},"padding":"${"x".repeat(2 * 1024 * 1024)}"}\n\n`
  );
  let emitted = false;
  const src = new ReadableStream<Uint8Array>({
    pull(c) {
      if (emitted) c.close();
      else {
        emitted = true;
        c.enqueue(bytes);
      }
    },
  });
  let usage = 0,
    uncertain = 0;
  const res = tapMuseSubscriptionUsage(
    new Response(src, { headers: { "content-type": "text/event-stream" } }),
    () => {
      usage++;
    },
    () => {
      uncertain++;
    }
  );
  const reader = res.body!.getReader();
  const pending = reader.read();
  await new Promise<void>((r) => setImmediate(r));
  bytes.fill(121);
  const first = await pending;
  assert.equal(first.done, false);
  assert.equal(Buffer.compare(Buffer.from(first.value!), bytes), 0);
  assert.equal((await reader.read()).done, true);
  assert.equal(usage, 0);
  assert.equal(uncertain, 1);
});

test("32 cancellations retire observation and release each source", async () => {
  for (let i = 0; i < 32; i++) {
    let start!: () => void;
    const started = new Promise<void>((r) => {
      start = r;
    });
    let notices = 0;
    const source = new ReadableStream<Uint8Array>({
      pull() {
        start();
        return new Promise<void>(() => {});
      },
      cancel() {
        return new Promise<void>(() => {});
      },
    });
    const response = tapMuseSubscriptionUsage(
      new Response(source, { headers: { "content-type": "text/event-stream" } }),
      () => {
        notices++;
      },
      () => {
        notices++;
      }
    );
    const reader = response.body!.getReader();
    const read = reader.read();
    await started;
    await reader.cancel("gone");
    await read;
    assert.equal(source.locked, false);
    await new Promise<void>((r) => setImmediate(r));
    assert.equal(notices, 0);
  }
});

// Hash custody: a chunk larger than the 64 KiB work budget forces an observation yield mid-chunk.
// Mutations scheduled during that yield exercise already-observed vs not-yet-observed slices.
function bigUsageChunk(usedPct: number, padBytes: number): Buffer {
  const head = `data: {"type":"response.subscription_usage","subscription":{"weekly":{"used_percent":${usedPct},"resets_at":4102444800}},"padding":"`;
  return Buffer.from(head + "x".repeat(padBytes) + '"}\n\n');
}

async function runCustody(mutate: (buf: Buffer) => void) {
  const buf = bigUsageChunk(22, 400 * 1024);
  const pristine = Buffer.from(buf);
  let sent = false;
  const src = new ReadableStream<Uint8Array>({
    pull(c) {
      if (sent) return c.close();
      sent = true;
      c.enqueue(buf);
    },
  });
  let reading = -1;
  let uncertain = 0;
  const tapped = tapMuseSubscriptionUsage(
    new Response(src, { headers: { "content-type": "text/event-stream" } }),
    (u) => {
      if (u.weekly) reading = u.weekly.usedPercent;
    },
    () => {
      uncertain++;
    }
  );
  const reader = tapped.body!.getReader();
  const firstRead = reader.read();
  // Mutate after the observer has begun scanning (first slices observed), during its yields.
  await new Promise<void>((resolve) => setImmediate(resolve));
  mutate(buf);
  const first = await firstRead;
  assert.equal((await reader.read()).done, true);
  const { createHash } = await import("node:crypto");
  return {
    reading,
    uncertain,
    pristine,
    forwarded: Buffer.from(first.value!),
    forwardedHash: createHash("sha256").update(Buffer.from(first.value!)).digest("hex"),
  };
}

test("mutating an already-observed prefix then restoring before forward is logically safe", async () => {
  const r = await runCustody((buf) => {
    const original = buf[80];
    buf[80] = original ^ 0xff;
    buf[80] = original; // restored before the synchronous final hash
  });
  // Final bytes equal the observed bytes, so no false detection; the valid reading stands.
  assert.equal(r.uncertain, 0);
  assert.equal(r.reading, 22);
  assert.equal(Buffer.compare(r.forwarded, r.pristine), 0);
});

test("mutating an already-observed byte and leaving it changed is detected as indeterminate", async () => {
  const r = await runCustody((buf) => {
    buf[80] = buf[80] ^ 0xff; // a header byte scanned in the first slice
  });
  assert.equal(r.uncertain, 1, "changed observed bytes must mark indeterminate");
  assert.equal(r.reading, -1, "no quota reading may be recorded from mutated bytes");
  // Baseline passthrough identity: forwarded bytes are the producer's final (mutated) bytes.
  assert.notEqual(Buffer.compare(r.forwarded, r.pristine), 0);
});

test("strict JSON: duplicate used_percent keys do not fabricate a reading, later valid recovers", async () => {
  const dup = `data: {"type":"response.subscription_usage","subscription":{"weekly":{"used_percent":17,"used_percent":44,"resets_at":4102444800}}}\n\n`;
  const good = `data: {"type":"response.subscription_usage","subscription":{"weekly":{"used_percent":61,"resets_at":4102444800}}}\n\n`;
  const readings: number[] = [];
  const response = tapMuseSubscriptionUsage(
    new Response(dup + good, { headers: { "content-type": "text/event-stream" } }),
    (u) => {
      if (u.weekly) readings.push(u.weekly.usedPercent);
    }
  );
  assert.equal(await response.text(), dup + good);
  // JSON.parse semantics keep the last duplicate (44); the standard parser governs both paths.
  assert.deepEqual(readings, [61]);
});

test("overflow/malformed then a later valid frame recovers a fresh reading", async () => {
  const malformed = `data: {"type":"response.subscription_usage",BROKEN}\n\n`;
  const good = `data: {"type":"response.subscription_usage","subscription":{"weekly":{"used_percent":73,"resets_at":4102444800}}}\n\n`;
  let reading = -1;
  let uncertain = 0;
  const response = tapMuseSubscriptionUsage(
    new Response(malformed + good, { headers: { "content-type": "text/event-stream" } }),
    (u) => {
      if (u.weekly) reading = u.weekly.usedPercent;
    },
    () => {
      uncertain++;
    }
  );
  assert.equal(await response.text(), malformed + good);
  assert.equal(reading, 73, "a later valid frame must recover a fresh reading");
  assert.equal(uncertain, 0, "recovery clears the earlier uncertainty");
});

test("future-slice mutation seen by observer matches forwarded final bytes", async () => {
  const result = await runCustody((buf) => {
    buf[buf.length - 100] = 121;
  });
  assert.equal(result.uncertain, 0);
  assert.equal(result.reading, 22);
  assert.notEqual(Buffer.compare(result.forwarded, result.pristine), 0);
});

test("post-enqueue mutation is visible through native and tapped Response", async () => {
  async function run(tapped: boolean) {
    const buffer = Buffer.from("before");
    let controller!: ReadableStreamDefaultController<Uint8Array>;
    const source = new ReadableStream<Uint8Array>({
      start(c) {
        controller = c;
      },
    });
    const input = new Response(source, { headers: { "content-type": "text/event-stream" } });
    const reader = (tapped ? tapMuseSubscriptionUsage(input, () => {}) : input).body!.getReader();
    const read = reader.read();
    controller.enqueue(buffer);
    const value = (await read).value!;
    buffer.fill(121);
    assert.equal(value, buffer);
    controller.close();
    await reader.read();
    return Buffer.from(value).toString();
  }
  assert.equal(await run(true), await run(false));
});

test(
  "1.2 million one-byte fragments preserve bytes and quota within 40 seconds",
  { timeout: 40000 },
  async () => {
    const prefix = Buffer.from(
      'data: {"type":"response.subscription_usage","subscription":{"weekly":{"used_percent":22,"resets_at":4102444800}},"padding":"'
    );
    const suffix = Buffer.from('"}\n\n');
    const bytes = Buffer.alloc(1_200_000, 120);
    prefix.copy(bytes);
    suffix.copy(bytes, bytes.length - suffix.length);
    let index = 0,
      calls = 0,
      seen = -1;
    const source = new ReadableStream<Uint8Array>({
      pull(c) {
        if (index === bytes.length) c.close();
        else c.enqueue(bytes.subarray(index, ++index));
      },
    });
    const response = tapMuseSubscriptionUsage(
      new Response(source, { headers: { "content-type": "text/event-stream" } }),
      (u) => {
        calls++;
        seen = u.weekly?.usedPercent ?? -1;
      }
    );
    const { createHash } = await import("node:crypto");
    const hash = createHash("sha256");
    const reader = response.body!.getReader();
    let count = 0;
    for (;;) {
      const value = await reader.read();
      if (value.done) break;
      hash.update(value.value);
      count++;
    }
    assert.equal(count, bytes.length);
    assert.equal(hash.digest("hex"), createHash("sha256").update(bytes).digest("hex"));
    assert.equal(calls, 1);
    assert.equal(seen, 22);
  }
);
