import assert from "node:assert/strict";
import { fork } from "node:child_process";
import { once } from "node:events";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import test, { type TestContext } from "node:test";
import { fileURLToPath } from "node:url";
import { OrchestrationLimitError } from "../../../open-sse/services/orchestrationLimitError.ts";
import {
  SHARED_ORCHESTRATION_LEASE_MS,
  SharedOrchestrationLimitError,
  type SharedOrchestrationPolicy,
} from "../../../open-sse/services/orchestrationTaskBudget.ts";
import { createNodeSqliteAdapterFromDatabase } from "../../../src/lib/db/adapters/nodeSqliteShared.ts";
import {
  cancelOwnedOrchestrationTask,
  createSharedOrchestrationAdmission,
  readOwnedOrchestrationTaskBudget,
  supportsSharedOrchestrationDatabase,
} from "../../../src/lib/db/orchestrationTasks.ts";
import type { WorkerInput } from "../../_helpers/orchestration-budget-worker.ts";

const OWNER = "key-a";
const BINDING = "prompt-a";
const POLICY: SharedOrchestrationPolicy = { mode: "native-prompt-enforcement" };
const WORKER = fileURLToPath(
  new URL("../../_helpers/orchestration-budget-worker.ts", import.meta.url)
);
const MIGRATIONS = new URL("../../../src/lib/db/migrations/", import.meta.url);

function openDb(filename: string) {
  const db = new DatabaseSync(filename);
  db.exec("PRAGMA busy_timeout = 5000; PRAGMA foreign_keys = ON;");
  return createNodeSqliteAdapterFromDatabase(db, filename);
}

function fixture(context: TestContext) {
  const folder = mkdtempSync(join(tmpdir(), "omniroute-orchestration-budget-"));
  const filename = join(folder, "test.sqlite");
  const db = openDb(filename);
  context.after(() => {
    if (db.open) db.close();
    rmSync(folder, { force: true, recursive: true });
  });
  const boundAt = new Date().toISOString();
  db.exec("PRAGMA journal_mode = WAL;");
  for (const migration of [
    "20261209211701_orchestration_profiles.sql",
    "20261209211702_orchestration_task_budget.sql",
  ]) {
    db.exec(readFileSync(new URL(migration, MIGRATIONS), "utf8"));
  }
  db.prepare("INSERT INTO orchestration_profiles VALUES (?, 'profile', 1)").run(OWNER);
  db.prepare("INSERT INTO orchestration_profile_revisions VALUES (?, 'profile', 1, '{}')").run(
    OWNER
  );
  db.prepare(
    "INSERT INTO orchestration_prompt_bindings VALUES (?, '', 'session', 'prompt', ?, 'profile', 1, ?)"
  ).run(OWNER, BINDING, boundAt);
  let time = Date.parse(boundAt);
  const options = { database: () => db, now: () => time };
  return {
    db,
    filename,
    boundAt,
    options,
    advance: (ms: number) => (time += ms),
    input: (budgetPolicy: SharedOrchestrationPolicy = POLICY) => ({
      bindingId: BINDING,
      ownerId: OWNER,
      boundAt,
      budgetPolicy,
    }),
    summary: () => readOwnedOrchestrationTaskBudget(OWNER, BINDING, options),
  };
}

function attempt(id: string, cost: number | null = null) {
  return { id, requestId: id, provider: "fixture", model: "fixture-model", estimatedCostUsd: cost };
}

function failsWith(code: string) {
  return (error: unknown) =>
    error instanceof SharedOrchestrationLimitError &&
    error instanceof OrchestrationLimitError &&
    error.code === `shared_orchestration_${code}`;
}

async function receiver(context: TestContext) {
  let hits = 0;
  const server = createServer((request, response) => {
    assert.equal(request.method, "POST");
    hits++;
    response.writeHead(204).end();
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  context.after(() => {
    server.closeAllConnections();
    return new Promise<void>((resolve) => server.close(() => resolve()));
  });
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  return { endpoint: `http://127.0.0.1:${address.port}/`, count: () => hits };
}

type WorkerResult = { type: "allowed" } | { type: "denied"; code: string };

function worker(context: TestContext, input: WorkerInput) {
  const child = fork(WORKER, [JSON.stringify(input)], {
    execArgv: ["--import", "tsx/esm"],
    stdio: ["ignore", "ignore", "pipe", "ipc"],
  });
  let errors = "";
  child.stderr?.setEncoding("utf8").on("data", (chunk: string) => {
    errors += chunk;
  });
  let result: WorkerResult | undefined;
  const ready = once(child, "message").then(([message]) => {
    assert.deepEqual(message, { type: "ready" });
  });
  child.on("message", (message: { type: string }) => {
    if (message.type === "denied" || message.type === "allowed") result = message as WorkerResult;
  });
  // Race readiness against exit, so a failed import does not hide behind the test timeout.
  const exited = once(child, "close").then(([code, signal]) => ({ code, signal }));
  context.after(async () => {
    if (child.exitCode === null && child.signalCode === null) child.kill();
    await exited;
  });
  return {
    ready: Promise.race([
      ready,
      exited.then(({ code, signal }) =>
        assert.fail(`Worker exited before readiness (${code ?? signal})\n${errors}`)
      ),
    ]),
    start: () => child.send("start"),
    finish: async () => {
      const { code, signal } = await exited;
      assert.equal(code, 0, `Worker exited with ${code ?? signal}\n${errors}`);
      return result;
    },
  };
}

for (const { name, policy, rejection } of [
  { name: "attempt", policy: { ...POLICY, maxUpstreamCalls: 1 }, rejection: "call_limit" },
  { name: "cost", policy: { ...POLICY, maxEstimatedCostUsd: 1 }, rejection: "cost_limit" },
] as const) {
  test(
    `two independent processes send once against one ${name} allowance`,
    { timeout: 20_000 },
    async (t) => {
      const store = fixture(t);
      const upstream = await receiver(t);
      const workers = ["worker-a", "worker-b"].map((attemptId) =>
        worker(t, {
          ...store.input(policy),
          filename: store.filename,
          attemptId,
          estimatedCost: 0.6,
          endpoint: upstream.endpoint,
          action: "race",
        })
      );
      await Promise.all(workers.map((entry) => entry.ready));
      workers.forEach((entry) => entry.start());
      const observed = await Promise.all(workers.map((entry) => entry.finish()));
      assert.deepEqual(
        observed.find((entry) => entry?.type === "denied"),
        {
          type: "denied",
          code: `shared_orchestration_${rejection}`,
        }
      );
      assert.equal(observed.filter((entry) => entry?.type === "allowed").length, 1);
      assert.equal(upstream.count(), 1);
      assert.equal(store.summary()?.attemptsConsumed, 1);
      assert.equal(store.summary()?.activeLeases, 0);
      assert.equal(store.summary()?.outstandingEstimateUsd, 0.6);
    }
  );
}

test(
  "a process crash releases a never-sent attempt but retains possibly billed work",
  { timeout: 25_000 },
  async (t) => {
    const store = fixture(t);
    const upstream = await receiver(t);
    const input = store.input({
      ...POLICY,
      maxUpstreamCalls: 2,
      maxConcurrentAttempts: 1,
      maxEstimatedCostUsd: 1,
    });
    const child = (attemptId: string, action: WorkerInput["action"]) =>
      worker(t, {
        ...input,
        filename: store.filename,
        attemptId,
        action,
        endpoint: upstream.endpoint,
        estimatedCost: 0.6,
        clock: store.options.now(),
      });
    const before = child("before", "crash-before-send");
    await before.ready;
    before.start();
    assert.equal(await before.finish(), undefined);
    assert.equal(store.summary()?.attemptsReserved, 1);
    assert.equal(upstream.count(), 0);
    // Expire the actual pre-send reservation transactionally without waiting in real time.
    const admission = createSharedOrchestrationAdmission(input, store.options);
    assert.ok(admission);
    store.advance(SHARED_ORCHESTRATION_LEASE_MS + 1_000);
    const recovery = admission.reserve(attempt("recovered", 0.6));
    admission.finish(recovery, { outcome: "failed", definitelyUnsent: true });
    assert.equal(store.summary()?.attemptsConsumed, 0);
    assert.equal(store.summary()?.outstandingEstimateUsd, 0);

    const after = child("after", "crash-after-send");
    await after.ready;
    after.start();
    assert.equal(await after.finish(), undefined);
    assert.equal(upstream.count(), 1);
    store.advance(SHARED_ORCHESTRATION_LEASE_MS + 1_000);
    const restartedDb = openDb(store.filename);
    t.after(() => {
      if (restartedDb.open) restartedDb.close();
    });
    const restarted = createSharedOrchestrationAdmission(input, {
      ...store.options,
      database: () => restartedDb,
    });
    assert.ok(restarted);
    assert.throws(() => restarted.reserve(attempt("too-much", 0.5)), failsWith("cost_limit"));
    const next = restarted.reserve(attempt("fits", 0.4));
    restarted.beginSend(next);
    restarted.finish(next, { outcome: "completed" });
    assert.equal(store.summary()?.activeLeases, 0);
    assert.equal(store.summary()?.attemptsConsumed, 2);
    assert.equal(store.summary()?.unknownCostAttempts, 2);
    assert.equal(store.summary()?.outstandingEstimateUsd, 1);
    assert.throws(() => restarted.reserve(attempt("replayed", 0)), failsWith("call_limit"));
  }
);

test("reservation repricing, lease release and cumulative settlement are independent", (t) => {
  const store = fixture(t);
  const shared = createSharedOrchestrationAdmission(
    store.input({
      ...POLICY,
      maxUpstreamCalls: 2,
      maxConcurrentAttempts: 1,
      maxEstimatedCostUsd: 1,
    }),
    store.options
  );
  assert.ok(shared);
  assert.throws(() => shared.reserve(attempt("no-price")), failsWith("price_unavailable"));
  const first = shared.reserve(attempt("first", 0.3));
  shared.beginSend(first);
  shared.beginSend(first);
  shared.reprice(first, 0.4);
  assert.throws(() => shared.reprice(first, 1.1), failsWith("cost_limit"));
  assert.throws(() => shared.reprice(first, null), failsWith("price_unavailable"));
  assert.throws(() => shared.reserve(attempt("busy", 0.1)), failsWith("concurrency_limit"));
  shared.finish(first, { outcome: "completed", definitelyUnsent: true, status: 200 });
  shared.finish(first, { outcome: "failed", definitelyUnsent: true });
  assert.equal(store.summary()?.outstandingEstimateUsd, 0.4);
  shared.reconcile(first, { costUsd: 0.2, sequence: 1 });
  shared.reconcile(first, { costUsd: 0.3, sequence: 2 });
  shared.reconcile(first, { costUsd: 0.9, sequence: 2 });
  shared.reconcile(first, { costUsd: 0.9, sequence: 1 });
  assert.equal(store.summary()?.knownCostUsd, 0.3);
  assert.equal(store.summary()?.activeLeases, 0);
  assert.equal(store.summary()?.attemptsConsumed, 1);
  const second = shared.reserve(attempt("second", 0.7));
  shared.beginSend(second);
  assert.equal(store.summary()?.attemptsConsumed, 2);
  assert.equal(store.summary()?.state, "exhausted");
  assert.throws(() => shared.reserve(attempt("third", 0)), failsWith("call_limit"));
});

test("only a trusted local refusal can release a marked attempt", (t) => {
  const store = fixture(t);
  const shared = createSharedOrchestrationAdmission(
    store.input({ ...POLICY, maxUpstreamCalls: 1, maxEstimatedCostUsd: 0.1 }),
    store.options
  );
  assert.ok(shared);

  const refused = shared.reserve(attempt("local-refusal", 0.04));
  shared.beginSend(refused);
  shared.finish(refused, { outcome: "failed", status: 429, trustedLocalRefusal: true });
  assert.equal(store.summary()?.attemptsConsumed, 0);
  assert.equal(store.summary()?.outstandingEstimateUsd, 0);
  assert.equal(store.summary()?.activeLeases, 0);
  shared.finish(refused, { outcome: "failed" });
  shared.reconcile(refused, { costUsd: 0.09 });
  assert.equal(store.summary()?.knownCostUsd, 0);
  assert.throws(() => shared.beginSend(refused), failsWith("stale_lease"));

  const unproven = shared.reserve(attempt("unproven", 0.04));
  shared.beginSend(unproven);
  shared.finish(unproven, { outcome: "failed", status: 429, definitelyUnsent: true });
  shared.finish(unproven, { outcome: "failed", trustedLocalRefusal: true });
  assert.equal(store.summary()?.attemptsConsumed, 1);
  assert.equal(store.summary()?.outstandingEstimateUsd, 0.04);
  assert.equal(store.summary()?.activeLeases, 0);
  assert.throws(() => shared.reserve(attempt("replay", 0)), failsWith("call_limit"));
});

test("a local refusal cannot refund an attempt with recorded provider cost", (t) => {
  const store = fixture(t);
  const shared = createSharedOrchestrationAdmission(store.input(), store.options);
  assert.ok(shared);
  const billed = shared.reserve(attempt("billed", 0.04));
  shared.beginSend(billed);
  shared.reconcile(billed, { costUsd: 0.05 });
  shared.finish(billed, { outcome: "failed", status: 429, trustedLocalRefusal: true });
  assert.equal(store.summary()?.attemptsConsumed, 1);
  assert.equal(store.summary()?.knownCostUsd, 0.05);
  assert.equal(store.summary()?.activeLeases, 0);
});

for (const alreadyMarked of [false, true]) {
  const checkpoint = alreadyMarked ? "first HTTP observation" : "adapter checkpoint";
  test(`higher settled cost blocks the ${checkpoint}`, (t) => {
    const store = fixture(t);
    const input = store.input({ ...POLICY, maxEstimatedCostUsd: 0.1 });
    const firstWorker = createSharedOrchestrationAdmission(input, store.options);
    const peerDb = openDb(store.filename);
    t.after(() => {
      if (peerDb.open) peerDb.close();
    });
    const secondWorker = createSharedOrchestrationAdmission(input, {
      ...store.options,
      database: () => peerDb,
    });
    assert.ok(firstWorker && secondWorker);

    const first = firstWorker.reserve(attempt("first", 0.02));
    firstWorker.beginSend(first);
    const queued = secondWorker.reserve(attempt("queued", 0.04));
    if (alreadyMarked) secondWorker.beginSend(queued);

    firstWorker.finish(first, { outcome: "completed", status: 200 });
    firstWorker.reconcile(first, { costUsd: 0.07 });
    assert.throws(() => secondWorker.beginSend(queued), failsWith("cost_limit"));
    secondWorker.finish(queued, { outcome: "failed", definitelyUnsent: true });

    assert.equal(store.summary()?.attemptsConsumed, alreadyMarked ? 2 : 1);
    assert.equal(store.summary()?.attemptsReserved, 0);
    assert.equal(store.summary()?.activeLeases, 0);
    assert.equal(store.summary()?.knownCostUsd, 0.07);
    assert.equal(store.summary()?.outstandingEstimateUsd, alreadyMarked ? 0.04 : 0);
    if (alreadyMarked) {
      assert.throws(() => secondWorker.reserve(attempt("next", 0)), failsWith("cost_limit"));
    } else {
      const next = secondWorker.reserve(attempt("next", 0.03));
      secondWorker.beginSend(next);
    }
  });
}

test("owner-scoped cancellation fences another connection and survives reinitialization", (t) => {
  const store = fixture(t);
  const input = store.input();
  const parent = createSharedOrchestrationAdmission(input, store.options);
  assert.ok(parent);
  const running = parent.reserve(attempt("running", 0.2));
  parent.beginSend(running);
  const waiting = parent.reserve(attempt("waiting"));
  assert.equal(store.summary()?.attemptsReserved, 1);
  assert.equal(store.summary()?.unknownCostAttempts, 1);
  const other = openDb(store.filename);
  t.after(() => {
    if (other.open) other.close();
  });
  const second = { ...store.options, database: () => other };
  assert.equal(readOwnedOrchestrationTaskBudget("key-other", BINDING, second), null);
  assert.equal(cancelOwnedOrchestrationTask("key-other", BINDING, second), null);
  assert.equal(cancelOwnedOrchestrationTask(OWNER, BINDING, second)?.fence, 1);
  assert.equal(cancelOwnedOrchestrationTask(OWNER, BINDING, second)?.fence, 1);
  assert.throws(() => parent.checkAndRenew([running]), failsWith("cancelled"));
  assert.throws(() => parent.beginSend(waiting), failsWith("cancelled"));
  parent.finish(waiting, { outcome: "canceled", definitelyUnsent: true });
  parent.finish(running, { outcome: "canceled" });
  assert.equal(store.summary()?.attemptsConsumed, 1);
  const reopened = createSharedOrchestrationAdmission(input, second);
  assert.ok(reopened);
  assert.throws(() => reopened.reserve(attempt("after-cancel")), failsWith("cancelled"));
});

test("an expired binding keeps its original deadline and fence on restart", (t) => {
  const store = fixture(t);
  const input = store.input({ ...POLICY, maxDurationMs: 1_000 });
  const admission = createSharedOrchestrationAdmission(input, store.options);
  assert.ok(admission);
  const lease = admission.reserve(attempt("active"));
  store.advance(1_000);
  assert.throws(() => admission.beginSend(lease), failsWith("deadline"));
  assert.equal(store.summary()?.state, "expired");
  assert.equal(store.summary()?.fence, 1);
  const restarted = createSharedOrchestrationAdmission(
    { ...input, budgetPolicy: POLICY },
    store.options
  );
  assert.ok(restarted);
  assert.equal(restarted.deadlineAt, admission.deadlineAt);
  assert.throws(() => restarted.reserve(attempt("after-expiry")), failsWith("deadline"));
});

test("observe records allowlisted accounting and off skips storage", (t) => {
  const store = fixture(t);
  const off = createSharedOrchestrationAdmission(store.input({ mode: "off" }), {
    database: () => assert.fail("Off must not open shared storage."),
  });
  assert.equal(off, null);
  const observe = createSharedOrchestrationAdmission(
    store.input({ mode: "observe" }),
    store.options
  );
  assert.ok(observe);
  for (let index = 0; index < 5; index++) {
    const lease = observe.reserve({
      ...attempt(`observe-${index}`),
      actorRef: "private-actor-marker",
      parentActorRef: "private-parent-marker",
    });
    observe.beginSend(lease);
  }
  assert.equal(store.summary()?.maxConcurrentAttempts, null);
  assert.equal(store.summary()?.state, "active");
  assert.equal(store.summary()?.activeLeases, 5);
  const rows = store.db.prepare("SELECT * FROM orchestration_task_attempts").all();
  assert.doesNotMatch(
    JSON.stringify(rows),
    /private-actor-marker|private-parent-marker|fixture-model/
  );
});

test("missing bindings, alternate owners and unsupported or unavailable storage fail closed", (t) => {
  const store = fixture(t);
  assert.equal(supportsSharedOrchestrationDatabase(store.db), true);
  const memory = openDb(":memory:");
  t.after(() => {
    if (memory.open) memory.close();
  });
  assert.equal(supportsSharedOrchestrationDatabase(memory), false);
  const input = store.input();
  assert.throws(
    () => createSharedOrchestrationAdmission(input, { database: () => memory }),
    failsWith("unsupported_store")
  );
  assert.throws(
    () =>
      createSharedOrchestrationAdmission(input, {
        database: () => {
          throw new Error("offline");
        },
      }),
    failsWith("unavailable")
  );
  assert.throws(
    () => createSharedOrchestrationAdmission({ ...input, ownerId: "key-other" }, store.options),
    failsWith("forbidden")
  );
  assert.throws(
    () => createSharedOrchestrationAdmission({ ...input, bindingId: "missing" }, store.options),
    failsWith("forbidden")
  );
  assert.throws(
    () =>
      createSharedOrchestrationAdmission(
        { ...input, boundAt: "2020-01-01T00:00:00Z" },
        store.options
      ),
    failsWith("forbidden")
  );
  assert.throws(
    () =>
      createSharedOrchestrationAdmission(
        store.input({ mode: "managed-task-enforcement" }),
        store.options
      ),
    failsWith("managed_unavailable")
  );
});
