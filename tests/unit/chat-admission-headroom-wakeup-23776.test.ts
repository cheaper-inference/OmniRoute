// #23776: healthy-headroom releases must wake parked waiters, preserve round-robin
// fairness without queue-jumping, respect heap-pressure invariants (#10437), keep
// Retry-After consistent across primary+headroom occupancy, and report
// activeHealthyHeadroom/healthyHeadroom on every ChatAdmissionShedEvent.
import test from "node:test";
import assert from "node:assert/strict";
import {
  ChatAdmissionController,
  admitChatRequest,
  admitChatStructure,
  type ChatAdmissionShedEvent,
} from "../../src/shared/middleware/chatBodyAdmission.ts";
import { withChatAdmission } from "../../src/shared/middleware/withChatAdmission.ts";
import * as core from "../../src/lib/db/core.ts";
import * as callLogs from "../../src/lib/usage/callLogs.ts";

test.after(async () => {
  await callLogs.closeCallLogSaves();
  core.resetDbInstance();
});

const silentSink = () => {};

function heavyStructureBody() {
  return {
    messages: Array.from({ length: 200 }, () => ({ role: "user", content: "x".repeat(40) })),
    tools: [] as unknown[],
  };
}

function heavyByteBody(minBytes = 64): string {
  return JSON.stringify({
    messages: [{ role: "user", content: "x".repeat(minBytes) }],
  });
}

function jsonRequest(url: string, body: string, headers: Record<string, string> = {}): Request {
  return new Request(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "content-length": String(body.length),
      ...headers,
    },
    body,
  });
}

async function settleMicrotasks(): Promise<void> {
  for (let i = 0; i < 8; i++) await Promise.resolve();
}

test("#23776: releasing a healthyHeadroom lease wakes a parked structural waiter", async () => {
  const controller = new ChatAdmissionController(2, undefined, 2, silentSink);
  const p1 = controller.tryAcquireHeavy();
  const p2 = controller.tryAcquireHeavy();
  const h1 = controller.tryAcquireHealthyHeadroom();
  const h2 = controller.tryAcquireHealthyHeadroom();
  assert.ok(p1 && p2 && h1 && h2);

  const pending = admitChatStructure(heavyStructureBody(), null, {
    controller,
    queueMs: 500,
    sessionId: "lane-a",
    heapPressureCheck: () => false,
  });
  await settleMicrotasks();
  assert.equal(controller.waitingCount, 1, "5th healthy request must park when 2+2 are busy");

  // Release one headroom slot while both primary slots remain held.
  setTimeout(() => h1.release(), 30);
  const result = await pending;

  assert.equal(result.admit, true, "releasing a headroom lease must wake and admit the waiter");
  assert.equal(controller.activeHeavy, 2, "primary leases remain held");
  assert.equal(controller.activeHealthyHeadroom, 2, "waiter claims the freed headroom slot");
  assert.equal(controller.shedTotal, 0, "woken waiter must not be recorded as a shed");

  if (result.admit) result.lease?.release();
  h2.release();
  p1.release();
  p2.release();
  assert.equal(controller.activeHeavy, 0);
  assert.equal(controller.activeHealthyHeadroom, 0);
});

test("#23776: releasing a healthyHeadroom lease wakes a parked byte-stage waiter", async () => {
  const controller = new ChatAdmissionController(2, undefined, 2, silentSink);
  const p1 = controller.tryAcquireHeavy();
  const p2 = controller.tryAcquireHeavy();
  const h1 = controller.tryAcquireHealthyHeadroom();
  const h2 = controller.tryAcquireHealthyHeadroom();
  assert.ok(p1 && p2 && h1 && h2);

  const body = heavyByteBody();
  const pending = admitChatRequest(jsonRequest("http://x/v1/responses", body), {
    controller,
    largeBodyBytes: 32,
    hardMaxBytes: 1024,
    queueMs: 500,
    sessionId: "lane-byte",
    heapPressureCheck: () => false,
  });
  await settleMicrotasks();
  assert.equal(controller.waitingCount, 1);

  setTimeout(() => h1.release(), 30);
  const result = await pending;

  assert.equal(result.admit, true, "byte-stage waiter must wake on headroom release");
  assert.equal(controller.activeHeavy, 2);
  assert.equal(controller.activeHealthyHeadroom, 2);
  assert.equal(controller.shedTotal, 0);

  if (result.admit) result.lease?.release();
  h2.release();
  p1.release();
  p2.release();
  assert.equal(controller.activeHeavy, 0);
  assert.equal(controller.activeHealthyHeadroom, 0);
});

test("#23776: withChatAdmission forwards heapPressureCheck to byte stage and wakes on headroom release", async () => {
  // 1) heapPressureCheck: () => true must apply to byte-heavy bodies too, not only structure.
  const pressuredController = new ChatAdmissionController(1, undefined, 1, silentSink);
  const primary = pressuredController.tryAcquireHeavy();
  assert.ok(primary);

  let called = false;
  const pressuredWrapped = withChatAdmission(
    async () => {
      called = true;
      return new Response("ok");
    },
    {
      controller: pressuredController,
      largeBodyBytes: 32,
      hardMaxBytes: 1024,
      queueMs: 0,
      heapPressureCheck: () => true,
    }
  );
  const pressuredRes = await pressuredWrapped(jsonRequest("http://x/v1/messages", heavyByteBody()));
  assert.equal(called, false, "pressured byte-heavy request must not bypass via headroom");
  assert.equal(pressuredRes.status, 503);
  assert.equal(pressuredController.activeHealthyHeadroom, 0);
  primary.release();

  // 2) Healthy byte-heavy request wrapped by withChatAdmission wakes when headroom frees.
  const healthyController = new ChatAdmissionController(1, undefined, 1, silentSink);
  const p = healthyController.tryAcquireHeavy();
  const h = healthyController.tryAcquireHealthyHeadroom();
  assert.ok(p && h);

  const healthyWrapped = withChatAdmission(async () => new Response("ok"), {
    controller: healthyController,
    largeBodyBytes: 32,
    hardMaxBytes: 1024,
    queueMs: 500,
    heapPressureCheck: () => false,
  });
  const pending = healthyWrapped(jsonRequest("http://x/v1/messages", heavyByteBody()));
  await settleMicrotasks();
  assert.equal(healthyController.waitingCount, 1);

  setTimeout(() => h.release(), 30);
  const res = await pending;
  assert.equal(res.status, 200);
  await res.text();
  p.release();
  assert.equal(healthyController.activeHeavy, 0);
  assert.equal(healthyController.activeHealthyHeadroom, 0);
});

test("#23776: fresh arrival cannot jump a parked waiter when a healthyHeadroom slot frees", async () => {
  const controller = new ChatAdmissionController(1, undefined, 1, silentSink);
  const p1 = controller.tryAcquireHeavy();
  const h1 = controller.tryAcquireHealthyHeadroom();
  assert.ok(p1 && h1);

  const parked = admitChatStructure(heavyStructureBody(), null, {
    controller,
    queueMs: 500,
    sessionId: "tenant-a",
    heapPressureCheck: () => false,
  });
  await settleMicrotasks();
  assert.equal(controller.waitingCount, 1);

  // Release headroom; in the very same synchronous turn, the freed headroom slot must
  // already be reserved for the parked waiter so a fresh arrival cannot steal it.
  h1.release();
  assert.equal(
    controller.tryAcquireHealthyHeadroom(),
    null,
    "freed headroom slot must be handed off atomically to the parked waiter"
  );

  const jumper = await admitChatRequest(
    jsonRequest("http://x/v1/chat/completions", heavyByteBody()),
    {
      controller,
      largeBodyBytes: 32,
      hardMaxBytes: 1024,
      queueMs: 0,
      sessionId: "tenant-b",
      heapPressureCheck: () => false,
    }
  );
  assert.equal(jumper.admit, false, "new arrival must not jump ahead of the parked waiter");

  const parkedResult = await parked;
  assert.equal(parkedResult.admit, true, "parked waiter must receive the freed headroom slot");
  if (parkedResult.admit) parkedResult.lease?.release();
  p1.release();
  assert.equal(controller.activeHeavy, 0);
  assert.equal(controller.activeHealthyHeadroom, 0);
});

test("#23776: fresh arrival cannot jump a parked waiter when heap recovers from pressure", async () => {
  let pressured = true;
  const controller = new ChatAdmissionController(1, undefined, 1, silentSink);
  const p1 = controller.tryAcquireHeavy();
  assert.ok(p1);

  // Waiter A arrives while heap is pressured and parks (headroom is 0/1).
  const waiterA = admitChatStructure(heavyStructureBody(), null, {
    controller,
    queueMs: 500,
    sessionId: "tenant-a",
    heapPressureCheck: () => pressured,
  });
  await settleMicrotasks();
  assert.equal(controller.waitingCount, 1);
  assert.equal(controller.activeHealthyHeadroom, 0);

  // Heap recovers while Waiter A is still parked.
  pressured = false;

  // Fresh Request B arrives with queueMs=0 — Waiter A must claim the headroom slot first.
  const arrivalB = await admitChatStructure(heavyStructureBody(), null, {
    controller,
    queueMs: 0,
    sessionId: "tenant-b",
    heapPressureCheck: () => pressured,
  });
  assert.equal(arrivalB.admit, false, "Request B must not jump ahead of already-parked Waiter A");

  const resultA = await waiterA;
  assert.equal(
    resultA.admit,
    true,
    "parked Waiter A must be promoted to headroom before Request B"
  );
  assert.equal(controller.activeHealthyHeadroom, 1);

  if (resultA.admit) resultA.lease?.release();
  p1.release();
  assert.equal(controller.activeHeavy, 0);
  assert.equal(controller.activeHealthyHeadroom, 0);
});

test("#23776: heap pressure prevents waking parked waiters into headroom (#10437 invariant)", async () => {
  let pressured = false;
  const controller = new ChatAdmissionController(1, undefined, 1, silentSink);
  const p1 = controller.tryAcquireHeavy();
  const h1 = controller.tryAcquireHealthyHeadroom();
  assert.ok(p1 && h1);

  const waiter = admitChatStructure(heavyStructureBody(), null, {
    controller,
    queueMs: 500,
    sessionId: "tenant-a",
    heapPressureCheck: () => pressured,
  });
  await settleMicrotasks();
  assert.equal(controller.waitingCount, 1);

  // Heap becomes pressured before the headroom lease is released.
  pressured = true;
  h1.release();
  await settleMicrotasks();

  assert.equal(
    controller.activeHealthyHeadroom,
    0,
    "pressured waiter must NOT claim a freed headroom slot"
  );
  assert.equal(controller.waitingCount, 1, "pressured waiter must stay parked for a primary slot");

  // Releasing the primary lease wakes the pressured waiter.
  p1.release();
  const result = await waiter;
  assert.equal(result.admit, true, "primary release must still wake the pressured waiter");
  assert.equal(controller.activeHeavy, 1);
  assert.equal(controller.activeHealthyHeadroom, 0);

  if (result.admit) result.lease?.release();
  assert.equal(controller.activeHeavy, 0);
});

test("#23776: headroom release skips a pressured waiter and wakes the next healthy waiter", async () => {
  const controller = new ChatAdmissionController(1, undefined, 1, silentSink);
  const p1 = controller.tryAcquireHeavy();
  const h1 = controller.tryAcquireHealthyHeadroom();
  assert.ok(p1 && h1);

  const pressuredWaiter = admitChatStructure(heavyStructureBody(), null, {
    controller,
    queueMs: 500,
    sessionId: "lane-pressured",
    heapPressureCheck: () => true,
  });
  const healthyWaiter = admitChatStructure(heavyStructureBody(), null, {
    controller,
    queueMs: 500,
    sessionId: "lane-healthy",
    heapPressureCheck: () => false,
  });
  await settleMicrotasks();
  assert.equal(controller.waitingCount, 2);

  // Headroom frees: must skip pressured waiter and wake the healthy waiter.
  h1.release();
  const healthyRes = await healthyWaiter;
  assert.equal(healthyRes.admit, true);
  assert.equal(controller.activeHealthyHeadroom, 1);
  assert.equal(controller.waitingCount, 1, "pressured waiter remains parked for primary");

  // Primary frees: wakes the pressured waiter.
  p1.release();
  const pressuredRes = await pressuredWaiter;
  assert.equal(pressuredRes.admit, true);
  assert.equal(controller.activeHeavy, 1);

  if (healthyRes.admit) healthyRes.lease?.release();
  if (pressuredRes.admit) pressuredRes.lease?.release();
  assert.equal(controller.activeHeavy, 0);
  assert.equal(controller.activeHealthyHeadroom, 0);
});

test("#23776: headroom releases preserve round-robin fairness across contending lanes", async () => {
  const controller = new ChatAdmissionController(1, undefined, 1, silentSink);
  const p1 = controller.tryAcquireHeavy();
  const h1 = controller.tryAcquireHealthyHeadroom();
  assert.ok(p1 && h1);

  const opts = (sessionId: string) => ({
    controller,
    queueMs: 1_000,
    sessionId,
    heapPressureCheck: () => false,
  });

  const a1 = admitChatStructure(heavyStructureBody(), null, opts("A"));
  const a2 = admitChatStructure(heavyStructureBody(), null, opts("A"));
  const b1 = admitChatStructure(heavyStructureBody(), null, opts("B"));
  await settleMicrotasks();
  assert.equal(controller.waitingCount, 3);

  const order: string[] = [];
  const track = (label: string) => (res: Awaited<ReturnType<typeof admitChatStructure>>) => {
    if (res.admit) {
      order.push(label);
      res.lease?.release();
    }
  };
  void a1.then(track("a1"));
  void a2.then(track("a2"));
  void b1.then(track("b1"));

  // Only headroom cycles; primary stays held the entire time.
  h1.release();
  await Promise.all([a1, a2, b1]);

  assert.deepEqual(
    order,
    ["a1", "b1", "a2"],
    "round-robin must serve B before A's second waiter on headroom releases"
  );
  p1.release();
  assert.equal(controller.activeHeavy, 0);
  assert.equal(controller.activeHealthyHeadroom, 0);
});

test("#23776: aborting after headroom handoff returns the headroom slot to the next waiter", async () => {
  const controller = new ChatAdmissionController(1, undefined, 1, silentSink);
  const p1 = controller.tryAcquireHeavy();
  const h1 = controller.tryAcquireHealthyHeadroom();
  assert.ok(p1 && h1);

  const abort = new AbortController();
  const first = controller.acquireHeavyWithin(1_000, abort.signal, 1024, "tenant-a", {
    heapPressureCheck: () => false,
  });
  const second = controller.acquireHeavyWithin(1_000, undefined, 1024, "tenant-b", {
    heapPressureCheck: () => false,
  });
  assert.equal(controller.waitingCount, 2);

  h1.release();
  abort.abort();

  assert.equal(await first, null, "aborted waiter must not keep the handed-off headroom lease");
  const lease = await second;
  assert.ok(lease, "returned headroom lease must be handed off to the next queued waiter");
  assert.equal(controller.shedTotal, 0);
  assert.equal(controller.queuedBytes, 0);
  assert.equal(controller.activeHealthyHeadroom, 1);

  lease.release();
  p1.release();
  assert.equal(controller.activeHeavy, 0);
  assert.equal(controller.activeHealthyHeadroom, 0);
});

test("#23776: direct acquireHeavyWithin without heapPressureCheck keeps primary-only semantics", async () => {
  const controller = new ChatAdmissionController(1, undefined, 1, silentSink);
  const p1 = controller.tryAcquireHeavy();
  const h1 = controller.tryAcquireHealthyHeadroom();
  assert.ok(p1 && h1);

  const waiting = controller.acquireHeavyWithin(80, undefined, 0, "primary-only");
  await settleMicrotasks();
  h1.release();

  // No heapPressureCheck was supplied, so the waiter only accepts primary slots.
  const lease = await waiting;
  assert.equal(lease, null);
  assert.equal(controller.activeHealthyHeadroom, 0);
  p1.release();
});

test("#23776: retryAfterSeconds reflects headroom turnover for healthy sheds and primary-only for pressured sheds", async (t) => {
  t.mock.timers.enable({ apis: ["Date", "setTimeout"] });
  const controller = new ChatAdmissionController(1, undefined, 1, silentSink);

  const p1 = controller.tryAcquireHeavy();
  assert.ok(p1);
  t.mock.timers.tick(40_000);
  const h1 = controller.tryAcquireHealthyHeadroom();
  assert.ok(h1);
  t.mock.timers.tick(7_000);

  // Primary is 47s old, headroom is 7s old.
  // Healthy shed can be unblocked by either slot -> youngest is 7s.
  const healthyStruct = await admitChatStructure(heavyStructureBody(), null, {
    controller,
    queueMs: 0,
    heapPressureCheck: () => false,
  });
  assert.equal(healthyStruct.admit, false);
  if (!healthyStruct.admit) {
    assert.equal(healthyStruct.response.headers.get("Retry-After"), "7");
  }

  const healthyByte = await admitChatRequest(
    jsonRequest("http://x/v1/responses", heavyByteBody()),
    {
      controller,
      largeBodyBytes: 32,
      hardMaxBytes: 1024,
      queueMs: 0,
      heapPressureCheck: () => false,
    }
  );
  assert.equal(healthyByte.admit, false);
  if (!healthyByte.admit) {
    assert.equal(healthyByte.response.headers.get("Retry-After"), "7");
  }

  // Pressured shed can ONLY be unblocked by primary -> age is 47s.
  const pressuredStruct = await admitChatStructure(heavyStructureBody(), null, {
    controller,
    queueMs: 0,
    heapPressureCheck: () => true,
  });
  assert.equal(pressuredStruct.admit, false);
  if (!pressuredStruct.admit) {
    assert.equal(pressuredStruct.response.headers.get("Retry-After"), "47");
  }

  const pressuredByte = await admitChatRequest(
    jsonRequest("http://x/v1/responses", heavyByteBody()),
    {
      controller,
      largeBodyBytes: 32,
      hardMaxBytes: 1024,
      queueMs: 0,
      heapPressureCheck: () => true,
    }
  );
  assert.equal(pressuredByte.admit, false);
  if (!pressuredByte.admit) {
    assert.equal(pressuredByte.response.headers.get("Retry-After"), "47");
  }

  // Release primary so only the headroom lease (now 7s old) remains; direct call includes it.
  p1.release();
  assert.equal(controller.retryAfterSeconds(0), 7);
  h1.release();
});

test("#23776: ChatAdmissionShedEvent and recordShed include activeHealthyHeadroom and healthyHeadroom", async () => {
  const events: ChatAdmissionShedEvent[] = [];
  const controller = new ChatAdmissionController(2, 1024, 2, (event) => events.push(event));

  const p1 = controller.tryAcquireHeavy();
  const p2 = controller.tryAcquireHeavy();
  const h1 = controller.tryAcquireHealthyHeadroom();
  const h2 = controller.tryAcquireHealthyHeadroom();
  assert.ok(p1 && p2 && h1 && h2);

  // 1) queue_timeout shed with full primary (2/2) + full headroom (2/2)
  const shedTimeout = await admitChatStructure(heavyStructureBody(), null, {
    controller,
    queueMs: 0,
    sessionId: "lane-timeout",
    heapPressureCheck: () => false,
  });
  assert.equal(shedTimeout.admit, false);
  assert.equal(events.length, 1);
  assert.equal(events[0].reason, "queue_timeout");
  assert.equal(events[0].activeHeavy, 2);
  assert.equal(events[0].maxHeavyInFlight, 2);
  assert.equal(events[0].activeHealthyHeadroom, 2);
  assert.equal(events[0].healthyHeadroom, 2);

  // 2) queued_bytes_budget shed carries live headroom occupancy too
  const shedBytes = await controller.acquireHeavyWithin(1_000, undefined, 2048, "lane-bytes", {
    heapPressureCheck: () => false,
  });
  assert.equal(shedBytes, null);
  assert.equal(events.length, 2);
  assert.equal(events[1].reason, "queued_bytes_budget");
  assert.equal(events[1].activeHealthyHeadroom, 2);
  assert.equal(events[1].healthyHeadroom, 2);

  // 3) After releasing one headroom lease, direct recordShed reflects updated activeHealthyHeadroom
  h1.release();
  controller.recordShed("resource_pressure", "lane-direct");
  assert.equal(events.length, 3);
  assert.equal(events[2].activeHealthyHeadroom, 1);
  assert.equal(events[2].healthyHeadroom, 2);

  h2.release();
  p1.release();
  p2.release();
});
