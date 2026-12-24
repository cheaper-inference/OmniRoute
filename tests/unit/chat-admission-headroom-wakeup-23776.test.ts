// #23776: healthyHeadroom wakeup, fairness, heap-pressure invariants, Retry-After, and shed fields.
import test from "node:test";
import assert from "node:assert/strict";
import {
  ChatAdmissionController,
  admitChatRequest,
  admitChatStructure,
  type ChatAdmissionLease,
  type ChatAdmissionShedEvent,
} from "../../src/shared/middleware/chatBodyAdmission.ts";
import { withChatAdmission } from "../../src/shared/middleware/withChatAdmission.ts";
import * as core from "../../src/lib/db/core.ts";
import * as callLogs from "../../src/lib/usage/callLogs.ts";

test.after(async () => {
  await callLogs.closeCallLogSaves();
  core.resetDbInstance();
});

const silent = () => {};
const heavyBody = () => ({
  messages: Array.from({ length: 200 }, () => ({ role: "user", content: "x".repeat(40) })),
});
const byteBody = JSON.stringify({ messages: [{ role: "user", content: "x".repeat(64) }] });
const jsonReq = (url: string) =>
  new Request(url, {
    method: "POST",
    headers: { "content-type": "application/json", "content-length": String(byteBody.length) },
    body: byteBody,
  });
const tick = async () => {
  for (let i = 0; i < 6; i++) await Promise.resolve();
};
function fillSlots(controller: ChatAdmissionController, primary: number, headroom: number) {
  const primaries = Array.from({ length: primary }, () => {
    const l = controller.tryAcquireHeavy();
    assert.ok(l);
    return l;
  });
  const headrooms = Array.from({ length: headroom }, () => {
    const l = controller.tryAcquireHealthyHeadroom();
    assert.ok(l);
    return l;
  });
  const releaseAll = (...extra: Array<ChatAdmissionLease | null | undefined>) => {
    for (const l of [...extra, ...headrooms, ...primaries]) l?.release();
    assert.equal(
      controller.activeHeavy + controller.activeHealthyHeadroom,
      0,
      "releaseAll must return every primary and headroom slot"
    );
  };
  return { primaries, headrooms, releaseAll };
}

test("#23776: headroom release wakes parked structural and byte-stage waiters", async () => {
  for (const mode of ["structure", "byte"] as const) {
    const controller = new ChatAdmissionController(2, undefined, 2, silent);
    const { headrooms, releaseAll } = fillSlots(controller, 2, 2);
    const pending =
      mode === "structure"
        ? admitChatStructure(heavyBody(), null, {
            controller,
            queueMs: 500,
            sessionId: "lane-a",
            heapPressureCheck: () => false,
          })
        : admitChatRequest(jsonReq("http://x/v1/responses"), {
            controller,
            largeBodyBytes: 32,
            hardMaxBytes: 1024,
            queueMs: 500,
            sessionId: "lane-a",
            heapPressureCheck: () => false,
          });
    await tick();
    assert.equal(controller.waitingCount, 1);

    setTimeout(() => headrooms[0].release(), 25);
    const res = await pending;
    assert.equal(res.admit, true, `${mode} waiter must wake on headroom release`);
    assert.equal(controller.activeHeavy, 2);
    assert.equal(controller.activeHealthyHeadroom, 2);
    assert.equal(controller.shedTotal, 0);
    releaseAll(res.admit ? res.lease : null);
    assert.equal(controller.activeHeavy + controller.activeHealthyHeadroom, 0);
  }
});

test("#23776: withChatAdmission forwards heapPressureCheck to byte stage and wakes on headroom", async () => {
  const pressuredCtrl = new ChatAdmissionController(1, undefined, 1, silent);
  const p = pressuredCtrl.tryAcquireHeavy();
  assert.ok(p);
  let called = false;
  const res503 = await withChatAdmission(
    async () => {
      called = true;
      return new Response("ok");
    },
    {
      controller: pressuredCtrl,
      largeBodyBytes: 32,
      hardMaxBytes: 1024,
      queueMs: 0,
      heapPressureCheck: () => true,
    }
  )(jsonReq("http://x/v1/messages"));
  assert.equal(called, false);
  assert.equal(res503.status, 503);
  assert.equal(pressuredCtrl.activeHealthyHeadroom, 0);
  p.release();

  const healthyCtrl = new ChatAdmissionController(1, undefined, 1, silent);
  const slots = fillSlots(healthyCtrl, 1, 1);
  const pending = withChatAdmission(async () => new Response("ok"), {
    controller: healthyCtrl,
    largeBodyBytes: 32,
    hardMaxBytes: 1024,
    queueMs: 500,
    heapPressureCheck: () => false,
  })(jsonReq("http://x/v1/messages"));
  await tick();
  assert.equal(healthyCtrl.waitingCount, 1);
  setTimeout(() => slots.headrooms[0].release(), 25);
  const ok = await pending;
  assert.equal(ok.status, 200);
  await ok.text();
  slots.releaseAll();
});

test("#23776: fresh arrivals cannot jump parked waiters on headroom release or heap recovery", async () => {
  // 1) Atomic handoff on headroom release blocks same-turn jumpers.
  const c1 = new ChatAdmissionController(1, undefined, 1, silent);
  const s1 = fillSlots(c1, 1, 1);
  const parked = admitChatStructure(heavyBody(), null, {
    controller: c1,
    queueMs: 500,
    sessionId: "a",
    heapPressureCheck: () => false,
  });
  await tick();
  s1.headrooms[0].release();
  assert.equal(c1.tryAcquireHealthyHeadroom(), null);
  const jumper = await admitChatRequest(jsonReq("http://x/v1/chat/completions"), {
    controller: c1,
    largeBodyBytes: 32,
    hardMaxBytes: 1024,
    queueMs: 0,
    sessionId: "b",
    heapPressureCheck: () => false,
  });
  assert.equal(jumper.admit, false);
  const parkedRes = await parked;
  assert.equal(parkedRes.admit, true);
  s1.releaseAll(parkedRes.admit ? parkedRes.lease : null);

  // 2) Heap recovers while waiter is parked -> parked waiter claims headroom first.
  let pressured = true;
  const c2 = new ChatAdmissionController(1, undefined, 1, silent);
  const s2 = fillSlots(c2, 1, 0);
  const waiterA = admitChatStructure(heavyBody(), null, {
    controller: c2,
    queueMs: 500,
    sessionId: "a",
    heapPressureCheck: () => pressured,
  });
  await tick();
  pressured = false;
  const arrivalB = await admitChatStructure(heavyBody(), null, {
    controller: c2,
    queueMs: 0,
    sessionId: "b",
    heapPressureCheck: () => pressured,
  });
  assert.equal(arrivalB.admit, false);
  const resA = await waiterA;
  assert.equal(resA.admit, true);
  s2.releaseAll(resA.admit ? resA.lease : null);
});

test("#23776: heap pressure blocks headroom wakeup and skips pressured waiters to wake healthy ones", async () => {
  const controller = new ChatAdmissionController(1, undefined, 1, silent);
  const slots = fillSlots(controller, 1, 1);
  let dynPressured = false;
  const becamePressured = admitChatStructure(heavyBody(), null, {
    controller,
    queueMs: 500,
    sessionId: "p",
    heapPressureCheck: () => dynPressured,
  });
  const staysHealthy = admitChatStructure(heavyBody(), null, {
    controller,
    queueMs: 500,
    sessionId: "h",
    heapPressureCheck: () => false,
  });
  await tick();

  dynPressured = true;
  slots.headrooms[0].release();
  const healthyRes = await staysHealthy;
  assert.equal(healthyRes.admit, true);
  assert.equal(controller.waitingCount, 1, "pressured waiter stays parked for primary");

  // Releasing headroom while only pressured waiter remains leaves headroom at 0.
  if (healthyRes.admit) healthyRes.lease?.release();
  await tick();
  assert.equal(controller.activeHealthyHeadroom, 0);
  assert.equal(controller.waitingCount, 1);

  slots.primaries[0].release();
  const pressuredRes = await becamePressured;
  assert.equal(pressuredRes.admit, true);
  assert.equal(controller.activeHeavy, 1);
  slots.releaseAll(pressuredRes.admit ? pressuredRes.lease : null);
});

test("#23776: headroom releases keep round-robin fairness, abort handback, and primary-only default", async () => {
  // Round-robin across contending lanes
  const rr = new ChatAdmissionController(1, undefined, 1, silent);
  const rrSlots = fillSlots(rr, 1, 1);
  const mk = (sessionId: string) =>
    admitChatStructure(heavyBody(), null, {
      controller: rr,
      queueMs: 1_000,
      sessionId,
      heapPressureCheck: () => false,
    });
  const [a1, a2, b1] = [mk("A"), mk("A"), mk("B")];
  await tick();
  const order: string[] = [];
  for (const [label, p] of [
    ["a1", a1],
    ["a2", a2],
    ["b1", b1],
  ] as const) {
    void p.then((r) => {
      if (r.admit) {
        order.push(label);
        r.lease?.release();
      }
    });
  }
  rrSlots.headrooms[0].release();
  await Promise.all([a1, a2, b1]);
  assert.deepEqual(order, ["a1", "b1", "a2"]);
  rrSlots.releaseAll();

  // Abort after headroom handoff returns slot to next waiter
  const ab = new ChatAdmissionController(1, undefined, 1, silent);
  const abSlots = fillSlots(ab, 1, 1);
  const ac = new AbortController();
  const w1 = ab.acquireHeavyWithin(1_000, ac.signal, 512, "a", { heapPressureCheck: () => false });
  const w2 = ab.acquireHeavyWithin(1_000, undefined, 512, "b", { heapPressureCheck: () => false });
  abSlots.headrooms[0].release();
  ac.abort();
  assert.equal(await w1, null);
  const l2 = await w2;
  assert.ok(l2);
  assert.equal(ab.shedTotal + ab.queuedBytes, 0);
  abSlots.releaseAll(l2);

  // Direct acquireHeavyWithin without heapPressureCheck stays primary-only
  const po = new ChatAdmissionController(1, undefined, 1, silent);
  const poSlots = fillSlots(po, 1, 1);
  const primaryOnly = po.acquireHeavyWithin(60, undefined, 0, "po");
  await tick();
  poSlots.headrooms[0].release();
  assert.equal(await primaryOnly, null);
  assert.equal(po.activeHealthyHeadroom, 0);
  poSlots.releaseAll();
});

test("#23776: retryAfterSeconds reflects headroom turnover for healthy sheds and primary-only under pressure", async (t) => {
  t.mock.timers.enable({ apis: ["Date", "setTimeout"] });
  const controller = new ChatAdmissionController(1, undefined, 1, silent);
  const p1 = controller.tryAcquireHeavy();
  assert.ok(p1);
  t.mock.timers.tick(40_000);
  const h1 = controller.tryAcquireHealthyHeadroom();
  assert.ok(h1);
  t.mock.timers.tick(7_000);

  for (const [pressured, expected] of [
    [false, "7"],
    [true, "47"],
  ] as const) {
    const struct = await admitChatStructure(heavyBody(), null, {
      controller,
      queueMs: 0,
      heapPressureCheck: () => pressured,
    });
    assert.equal(struct.admit, false);
    if (!struct.admit) assert.equal(struct.response.headers.get("Retry-After"), expected);

    const byte = await admitChatRequest(jsonReq("http://x/v1/responses"), {
      controller,
      largeBodyBytes: 32,
      hardMaxBytes: 1024,
      queueMs: 0,
      heapPressureCheck: () => pressured,
    });
    assert.equal(byte.admit, false);
    if (!byte.admit) assert.equal(byte.response.headers.get("Retry-After"), expected);
  }

  p1.release();
  assert.equal(controller.retryAfterSeconds(0), 7);
  h1.release();
});

test("#23776: primary release drains idle headroom after heap recovery, and deadline re-checks idle headroom", async () => {
  // 1) Release drains every free eligible slot (primary + still-idle headroom).
  let pressured = true;
  const c1 = new ChatAdmissionController(1, undefined, 1, silent);
  const s1 = fillSlots(c1, 1, 1);
  const opts = (sessionId: string) => ({
    controller: c1,
    queueMs: 500,
    sessionId,
    heapPressureCheck: () => pressured,
  });
  const wA = admitChatStructure(heavyBody(), null, opts("lane-a"));
  const wB = admitChatStructure(heavyBody(), null, opts("lane-b"));
  await tick();
  s1.headrooms[0].release();
  await tick();
  assert.equal(c1.activeHealthyHeadroom, 0);
  assert.equal(c1.waitingCount, 2);

  pressured = false;
  s1.primaries[0].release();
  const [resA, resB] = await Promise.all([wA, wB]);
  assert.equal(resA.admit, true);
  assert.equal(resB.admit, true);
  assert.equal(c1.shedTotal, 0);
  s1.releaseAll(resA.admit ? resA.lease : null, resB.admit ? resB.lease : null);

  // 2) Heap recovers with no release/arrival -> deadline re-check claims idle headroom.
  let latePressured = true;
  const c2 = new ChatAdmissionController(1, undefined, 1, silent);
  const s2 = fillSlots(c2, 1, 0);
  const parked = admitChatStructure(heavyBody(), null, {
    controller: c2,
    queueMs: 60,
    sessionId: "late",
    heapPressureCheck: () => latePressured,
  });
  await tick();
  latePressured = false;
  const lateRes = await parked;
  assert.equal(lateRes.admit, true, "deadline re-check must claim idle headroom");
  assert.equal(c2.shedTotal, 0);
  s2.releaseAll(lateRes.admit ? lateRes.lease : null);
});

test("#23776: byte waiter woken on headroom uses remaining queueMs for byte budget under normal pressure", async () => {
  const controller = new ChatAdmissionController(1, undefined, 1, silent, {
    maxInflightBytes: byteBody.length,
    checkPressureSeverity: () => "normal",
  });
  const primary = controller.tryAcquireHeavy();
  const budget = controller.tryAcquireBudget(byteBody.length);
  const headroom = controller.tryAcquireHealthyHeadroom();
  assert.ok(primary && budget && headroom);

  const pending = admitChatRequest(jsonReq("http://x/v1/responses"), {
    controller,
    largeBodyBytes: 32,
    hardMaxBytes: 1024,
    queueMs: 800,
    sessionId: "byte-waiter",
    heapPressureCheck: () => false,
  });
  await tick();
  assert.equal(controller.waitingCount, 1);

  // Headroom frees first, but primary bytes free 350ms later (> 250ms normal cap).
  headroom.release();
  setTimeout(() => {
    budget.release();
    primary.release();
  }, 350);

  const res = await pending;
  assert.equal(res.admit, true, "waiter must keep remaining queueMs for byte budget after waking");
  if (res.admit) res.lease?.release();
  assert.equal(controller.activeHeavy + controller.activeHealthyHeadroom, 0);
});

test("#23776: headroom dispatch skips do not starve a primary-only lane on the next primary release", async () => {
  const controller = new ChatAdmissionController(1, undefined, 1, silent);
  const slots = fillSlots(controller, 1, 1);
  const healthy = { heapPressureCheck: () => false };
  const a1 = controller.acquireHeavyWithin(1_000, undefined, 0, "A", healthy);
  const a2 = controller.acquireHeavyWithin(1_000, undefined, 0, "A", healthy);
  const a3 = controller.acquireHeavyWithin(1_000, undefined, 0, "A", healthy);
  const b1 = controller.acquireHeavyWithin(1_000, undefined, 0, "B"); // primary-only
  const c1 = controller.acquireHeavyWithin(1_000, undefined, 0, "C", healthy);
  await tick();

  // Primary release #1 -> A gets primary (primary cursor advances to B).
  slots.primaries[0].release();
  const leaseA1 = await a1;
  assert.ok(leaseA1);

  // Headroom releases -> serve A then skip B to serve C, leaving A still backlogged (a3).
  slots.headrooms[0].release();
  const leaseA2 = await a2;
  assert.ok(leaseA2);
  leaseA2.release();
  const leaseC1 = await c1;
  assert.ok(leaseC1);

  // Next primary release must go to B (primary-only), NOT back to A (a3).
  let winner = "";
  void b1.then((l) => {
    if (l && !winner) winner = "B";
  });
  void a3.then((l) => {
    if (l && !winner) winner = "A";
  });
  leaseA1.release();
  const leaseB1 = await b1;
  assert.ok(leaseB1);
  assert.equal(winner, "B", "primary-only lane B must keep its primary turn ahead of A");
  leaseC1.release();
  const leaseA3 = await a3;
  assert.ok(leaseA3);
  slots.releaseAll(leaseB1, leaseA3);
});

test("#23776: ChatAdmissionShedEvent and recordShed include activeHealthyHeadroom and healthyHeadroom", async () => {
  const events: ChatAdmissionShedEvent[] = [];
  const controller = new ChatAdmissionController(2, 1024, 2, (event) => events.push(event));
  const slots = fillSlots(controller, 2, 2);

  await admitChatStructure(heavyBody(), null, {
    controller,
    queueMs: 0,
    heapPressureCheck: () => false,
  });
  await controller.acquireHeavyWithin(500, undefined, 2048, "lane-bytes", {
    heapPressureCheck: () => false,
  });
  slots.headrooms[0].release();
  controller.recordShed("resource_pressure", "lane-direct");

  assert.deepEqual(
    events.map((e) => [
      e.reason,
      e.activeHeavy,
      e.maxHeavyInFlight,
      e.activeHealthyHeadroom,
      e.healthyHeadroom,
    ]),
    [
      ["queue_timeout", 2, 2, 2, 2],
      ["queued_bytes_budget", 2, 2, 2, 2],
      ["resource_pressure", 2, 2, 1, 2],
    ]
  );
  slots.releaseAll();
});
