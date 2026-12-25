// Compressed request bodies are decoded a few at a time; the others wait in order.
import assert from "node:assert/strict";
import test from "node:test";
import zlib from "node:zlib";

// A held decoder: every gunzip call stays open until the test lets it run.
const realGunzip = zlib.gunzip;
const held: Array<() => Promise<void>> = [];
const outputLimits: number[] = [];
let open = 0;
let peak = 0;
zlib.gunzip = ((
  input: zlib.InputType,
  options: zlib.ZlibOptions,
  callback: zlib.CompressCallback
) => {
  open++;
  peak = Math.max(peak, open);
  outputLimits.push(options.maxOutputLength as number);
  // Resolves when zlib has answered: its thread pool needs real time, more on a busy machine.
  held.push(
    () =>
      new Promise((resolve) => {
        realGunzip(input, options, (error, result) => {
          open--;
          callback(error, result);
          resolve();
        });
      })
  );
}) as typeof zlib.gunzip;

// Imported after the fake: the decoder is bound when the module loads.
const first = await import("../../src/shared/middleware/chatBodyAdmission.ts");
// A distinct module URL models a separate server bundle copy.
const second = (await import(
  new URL("../../src/shared/middleware/chatBodyAdmission.ts?duplicate=decode", import.meta.url).href
)) as typeof first;

const MiB = 1024 * 1024;
const BODY = JSON.stringify({ model: "m", input: "hello" });
const GOOD = zlib.gzipSync(BODY);

function admit(
  wire: Buffer | string,
  {
    copy = first,
    controller = new first.ChatAdmissionController(8),
    signal,
    encoding = "gzip",
  }: {
    copy?: typeof first;
    controller?: InstanceType<typeof first.ChatAdmissionController>;
    signal?: AbortSignal;
    encoding?: string;
  } = {}
) {
  const request = new Request("http://localhost/v1/chat/completions", {
    method: "POST",
    headers: { "content-type": "application/json", "content-encoding": encoding },
    body: wire,
    signal,
  });
  return copy.admitChatRequest(request, {
    controller,
    hardMaxBytes: 16 * MiB,
    queueMs: 0,
    heapPressureCheck: () => false,
  });
}

/** Lets every request that can reach the decoder reach it. */
async function settle() {
  for (let turn = 0; turn < 50; turn++) await new Promise((resolve) => setImmediate(resolve));
}

/** Finishes the held decodes one by one until all of `pending` is answered. */
async function drain<T>(pending: Array<Promise<T>>): Promise<T[]> {
  let done = false;
  const all = Promise.all(pending).finally(() => {
    done = true;
  });
  for (let step = 0; step < 100 && !done; step++) {
    await settle();
    await held.shift()?.();
  }
  assert.ok(done, "a request never got a decode slot");
  return all;
}

function reset() {
  assert.equal(open, 0, "a decode is still open");
  peak = 0;
  outputLimits.length = 0;
}

test("at most 4 bodies are decoded at once, over all module copies, and none is refused", async () => {
  reset();
  const results = await drain(
    Array.from({ length: 20 }, (_, i) => admit(GOOD, { copy: i % 2 ? second : first }))
  );
  assert.equal(peak, 4);
  assert.equal(outputLimits.length, 20);
  for (const result of results) {
    assert.equal(result.admit, true);
    if (result.admit !== true) continue;
    assert.equal(await result.request.text(), BODY);
    result.lease?.release();
  }
});

test("invalid and over-limit bodies answer as before and free their slot", async () => {
  reset();
  const tooLarge = zlib.gzipSync(Buffer.alloc(16 * MiB + 1, "a"));
  const results = await drain([
    ...Array.from({ length: 4 }, () => admit("not gzip")),
    ...Array.from({ length: 4 }, () => admit(tooLarge)),
    ...Array.from({ length: 4 }, () => admit(GOOD)),
  ]);
  assert.deepEqual(
    results.map((r) => (r.admit ? 200 : r.response.status)),
    [400, 400, 400, 400, 413, 413, 413, 413, 200, 200, 200, 200]
  );
});

test("a client that leaves while it waits is not decoded", async () => {
  reset();
  const running = Array.from({ length: 4 }, () => admit(GOOD));
  await settle();
  const client = new AbortController();
  const gone = admit(GOOD, { signal: client.signal });
  await settle();
  const next = admit(GOOD);
  await settle();
  client.abort();
  const results = await drain([...running, gone, next]);
  assert.equal(outputLimits.length, 5, "4 running and the one behind the client that left");
  assert.equal(results[4].admit, false);
  if (results[4].admit === false) assert.equal(results[4].response.status, 499);
  assert.equal(results[5].admit, true);
});

function budgetController() {
  return new first.ChatAdmissionController(8, undefined, 0, () => {}, {
    maxInflightBytes: 8 * MiB,
  });
}

test("room that becomes free while a request waits is used for its decode", async () => {
  reset();
  const controller = budgetController();
  const other = controller.tryAcquireBudget(6 * MiB);
  assert.ok(other);
  const running = Array.from({ length: 4 }, () => admit(GOOD, { controller }));
  await settle();
  const waiting = admit(GOOD, { controller });
  await settle();
  other.release();
  const results = await drain([...running, waiting]);
  assert.equal(outputLimits[0], 2 * MiB);
  assert.equal(outputLimits[4], 8 * MiB);
  assert.ok(results.every((r) => r.admit));
});

test("the wait does not lower the limit that a request had on arrival", async () => {
  reset();
  const controller = budgetController();
  const running = Array.from({ length: 4 }, () => admit(GOOD, { controller }));
  await settle();
  const waiting = admit(zlib.gzipSync("a".repeat(3 * MiB)), { controller });
  await settle();
  const other = controller.tryAcquireBudget(6 * MiB);
  assert.ok(other);
  await held.shift()?.();
  await settle();
  assert.equal(outputLimits[4], 8 * MiB);
  other.release();
  const results = await drain([...running, waiting]);
  assert.ok(results.every((r) => r.admit));
  for (const r of results) if (r.admit) r.lease?.release();
});

test("an uncompressed body does not wait for a decode slot", async () => {
  reset();
  const running = Array.from({ length: 4 }, () => admit(GOOD));
  await settle();
  const plain = await admit(BODY, { encoding: "identity" });
  assert.equal(plain.admit, true);
  assert.equal(open, 4);
  await drain(running);
});
