// Large compressed request bodies are decoded a few at a time; the others wait for their turn.
import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import zlib from "node:zlib";

const first = await import("../../src/shared/middleware/chatBodyAdmission.ts");
// A distinct module URL models a separate server bundle copy.
const second = (await import(
  new URL("../../src/shared/middleware/chatBodyAdmission.ts?duplicate=decode", import.meta.url).href
)) as typeof first;
const { getProcessStore } = await import("../../src/shared/utils/processSingleton.ts");

type Controller = InstanceType<typeof first.ChatAdmissionController>;

// The 4 decode turns of the process. A test takes them itself instead of replacing zlib,
// which would reach every test file that shares the process.
const turns = getProcessStore<Controller>("chatAdmission.decodeTurns", () => {
  throw new Error("the admission module made no decode turns");
});

const KiB = 1024;
const MiB = 1024 * KiB;
const sized = (bytes: number) => JSON.stringify({ model: "m", input: "a".repeat(bytes) });
const SMALL = sized(16);
const LARGE = sized(512 * KiB);
const SMALL_GZ = zlib.gzipSync(SMALL);
const LARGE_GZ = zlib.gzipSync(LARGE);

function admit(
  wire: Buffer | string,
  {
    copy = first,
    controller = new first.ChatAdmissionController(8),
    signal,
    encoding = "gzip",
    queueMs = 5000,
    sessionId,
    largeBodyBytes,
  }: {
    copy?: typeof first;
    controller?: Controller;
    signal?: AbortSignal;
    encoding?: string;
    queueMs?: number;
    sessionId?: string;
    largeBodyBytes?: number;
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
    sessionId,
    largeBodyBytes,
    hardMaxBytes: 16 * MiB,
    queueMs,
    heapPressureCheck: () => false,
  });
}

/** Takes all 4 turns. They are given back when the test ends. */
function takeAll(t: TestContext) {
  const leases = Array.from({ length: 4 }, () => turns.tryAcquireHeavy());
  t.after(() => leases.forEach((lease) => lease?.release()));
  assert.ok(leases.every(Boolean), "a turn is still taken");
  assert.equal(turns.tryAcquireHeavy(), null, "more than 4 turns");
  return leases as Array<{ release(): void }>;
}

/** Waits until `count` requests stand in line for a turn. */
async function inLine(count: number) {
  for (let i = 0; i < 400 && turns.waitingCount !== count; i++) {
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
  assert.equal(turns.waitingCount, count, "requests in line");
}

/** The answer of `pending`, or a failure when there is none after 2 s. */
function within<T>(pending: Promise<T>, what: string): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  const late = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(what)), 2000);
  });
  return Promise.race([pending, late]).finally(() => clearTimeout(timer));
}

const status = (result: Awaited<ReturnType<typeof admit>>) =>
  result.admit === true ? 200 : result.response.status;

test("a small compressed body does not wait; a large one does, over all module copies", async (t) => {
  const leases = takeAll(t);
  const small = await within(admit(SMALL_GZ, { copy: second }), "the small body waited");
  assert.equal(small.admit, true);
  if (small.admit === true) assert.equal(await small.request.text(), SMALL);

  const large = [
    admit(LARGE_GZ, { copy: second }),
    admit(zlib.brotliCompressSync(LARGE), { encoding: "br" }),
    admit(zlib.deflateSync(LARGE), { encoding: "deflate" }),
    admit(zlib.zstdCompressSync(LARGE), { encoding: "zstd" }),
  ];
  await inLine(4);
  leases[0].release();
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(turns.waitingCount, 3, "the turn is held while its body is decoded");
  for (const result of await within(Promise.all(large), "a large body never got its turn")) {
    assert.equal(result.admit, true);
    if (result.admit === true) assert.equal(await result.request.text(), LARGE);
  }
});

test("sessions take turns", async (t) => {
  const leases = takeAll(t);
  const order: string[] = [];
  const line: Array<Promise<void>> = [];
  for (const name of ["a1", "a2", "a3", "b1"]) {
    line.push(
      admit(LARGE_GZ, { sessionId: name[0] }).then((result) => {
        order.push(name);
        assert.equal(result.admit, true);
      })
    );
    await inLine(line.length);
  }
  leases[0].release();
  await within(Promise.all(line), "the line did not move");
  assert.deepEqual(order, ["a1", "b1", "a2", "a3"]);
});

test("a wait longer than queueMs ends with the 503 of the other queues", async (t) => {
  takeAll(t);
  const controller = new first.ChatAdmissionController(8, undefined, 0, () => {});
  const result = await within(admit(LARGE_GZ, { controller, queueMs: 50 }), "still waiting");
  assert.equal(status(result), 503);
  if (result.admit === false) {
    assert.equal(result.response.headers.get("retry-after"), "2");
    assert.match(await result.response.text(), /chat_admission_busy/);
  }
  assert.equal(controller.shedsByReason.queue_timeout, 1);
  await inLine(0);
});

test("a client that leaves while it waits is out of the line and frees its reservation", async (t) => {
  takeAll(t);
  const controller = new first.ChatAdmissionController(8, undefined, 0, () => {});
  const client = new AbortController();
  const gone = admit(LARGE_GZ, { controller, signal: client.signal, largeBodyBytes: 256 });
  await inLine(1);
  assert.equal(controller.inflightBytes, LARGE_GZ.length);
  client.abort();
  assert.equal(status(await within(gone, "it stayed in line")), 499);
  assert.equal(controller.inflightBytes, 0);
  await inLine(0);
});

test("invalid and over-limit bodies answer as before and free their turn", async () => {
  const tooLarge = zlib.gzipSync(Buffer.alloc(16 * MiB + 1, "a"));
  const results = await Promise.all([
    ...Array.from({ length: 4 }, () => admit("not gzip")),
    ...Array.from({ length: 8 }, () => admit(tooLarge)),
    ...Array.from({ length: 4 }, () => admit(LARGE_GZ)),
  ]);
  assert.deepEqual(results.map(status), [
    ...Array(4).fill(400),
    ...Array(8).fill(413),
    ...Array(4).fill(200),
  ]);
  assert.equal(turns.activeHeavy, 0);
});

function budgetController() {
  return new first.ChatAdmissionController(8, undefined, 0, () => {}, {
    maxInflightBytes: 8 * MiB,
  });
}

test("room that becomes free while a request waits is used for its decode", async (t) => {
  const leases = takeAll(t);
  const controller = budgetController();
  const other = controller.tryAcquireBudget(6 * MiB);
  assert.ok(other);
  const waiting = admit(zlib.gzipSync(sized(3 * MiB)), { controller });
  await inLine(1);
  other.release();
  leases[0].release();
  assert.equal(status(await within(waiting, "no answer")), 200);
});

test("the wait does not lower the limit that a request had on arrival", async (t) => {
  const leases = takeAll(t);
  const controller = budgetController();
  const waiting = admit(zlib.gzipSync(sized(3 * MiB)), { controller });
  await inLine(1);
  const other = controller.tryAcquireBudget(6 * MiB);
  assert.ok(other);
  leases[0].release();
  // The request reads its limit before this resolves; its decode is still running after it.
  await new Promise((resolve) => setImmediate(resolve));
  other.release();
  assert.equal(status(await within(waiting, "no answer")), 200);
});

test("a large body is not expanded past the room in the ingest budget", async (t) => {
  // A wrong checksum at the end: only a decode that runs to the end sees it, and answers 400.
  const wire = zlib.gzipSync(sized(3 * MiB));
  wire[wire.length - 8] ^= 0xff;
  assert.equal(status(await admit(wire, { controller: budgetController() })), 400);
  const controller = budgetController();
  const other = controller.tryAcquireBudget(6 * MiB);
  assert.ok(other);
  t.after(() => other.release());
  assert.equal(status(await admit(wire, { controller })), 503);
});

test("an uncompressed body does not wait for a turn", async (t) => {
  takeAll(t);
  const plain = await within(admit(LARGE, { encoding: "identity" }), "the plain body waited");
  assert.equal(plain.admit, true);
});
