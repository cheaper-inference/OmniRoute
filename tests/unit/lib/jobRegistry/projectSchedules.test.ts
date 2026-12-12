import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve, join } from "node:path";
import test from "node:test";
import {
  scheduleTimes,
  type ProjectPlan,
  type RunnerGrant,
} from "../../../../src/lib/jobRegistry/projectPlan.ts";
import { readSchedules } from "../../../../src/lib/db/projectSchedules.ts";
import { workerGrant } from "../../../../src/lib/jobRegistry/projectWorker.ts";
import { writeRunnerGrant, readGrants } from "../../../../src/lib/jobRegistry/projectInbox.ts";

const data = mkdtempSync(join(tmpdir(), "project-schedules-"));
process.env.DATA_DIR = data;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const { changeSchedule, claimLease, sweepProjects, finishLease } =
  await import("../../../../src/lib/jobRegistry/projectDispatch.ts");
const { getDbInstance, resetDbInstance } = await import("../../../../src/lib/db/core.ts");
const { getJobRegistry } = await import("../../../../src/lib/jobRegistry/index.ts");
const { getRuns } = await import("../../../../src/lib/db/jobRegistryDb.ts");
const db = getDbInstance();
const owner = "a".repeat(32);
const project = "e".repeat(32);
const now = Date.parse("2026-12-12T10:00:00Z");
const grant: RunnerGrant = {
  owner,
  project,
  label: "Sample",
  current: true,
  runner: "git",
  model: null,
  connection: null,
  limit: 0,
  seenAt: now,
};
const plan: ProjectPlan = {
  project,
  task: "Check changes",
  runner: "git",
  workspace: "current",
  model: null,
  connection: null,
  cron: "* * * * *",
  timezone: "UTC",
  deadline: 120,
  credits: 0,
  notify: "changes",
  destination: "inbox",
  missed: "skip",
};
const live = (time: number) => writeRunnerGrant(data, { ...grant, seenAt: time });
const create = (options: Partial<ProjectPlan> = {}) => {
  live(now);
  return changeSchedule(
    db,
    data,
    owner,
    { action: "save", plan: { ...plan, ...options }, approved: true },
    now
  )!;
};
const current = () => readSchedules(db, owner)[0];
test.beforeEach(() => {
  db.prepare("DELETE FROM jobs WHERE id GLOB 'project:*'").run();
});
test.after(() => {
  resetDbInstance();
  rmSync(data, { recursive: true, force: true });
});

test("DST fold, gap and half-hour zones use absolute next instants", () => {
  const times = (timezone: string, cron: string, from: string) =>
    scheduleTimes(cron, timezone, Date.parse(from)).map((t) => new Date(t).toISOString());
  assert.deepEqual(times("America/New_York", "30 1 * * *", "2026-11-01T00:00:00Z").slice(0, 2), [
    "2026-11-01T05:30:00.000Z",
    "2026-11-02T06:30:00.000Z",
  ]);
  assert.equal(
    times("America/New_York", "30 2 * * *", "2026-03-08T00:00:00Z")[0],
    "2026-03-08T07:30:00.000Z"
  );
  assert.equal(
    times("Asia/Kolkata", "0 9 * * *", "2026-12-12T00:00:00Z")[0],
    "2026-12-12T03:30:00.000Z"
  );
  assert.throws(() => scheduleTimes("* * * * * *", "UTC", now));
});

test("authorizations, revisions, ownership and generic job isolation", () => {
  const row = create();
  assert.equal(readSchedules(db, "b".repeat(32)).length, 0);
  assert.ok(
    !getJobRegistry()
      .listJobs()
      .some((job) => job.id.startsWith("project:"))
  );
  assert.throws(() =>
    changeSchedule(db, data, owner, { action: "save", plan, approved: false }, now)
  );
  assert.throws(() =>
    changeSchedule(
      db,
      data,
      owner,
      {
        action: "save",
        plan: {
          ...plan,
          runner: "controller",
          model: "cx/gpt-6.3-astra",
          connection: "other",
          credits: 1,
        },
        approved: true,
      },
      now
    )
  );
  const updated = changeSchedule(
    db,
    data,
    owner,
    {
      action: "save",
      plan: { ...plan, timezone: "Asia/Tehran" },
      id: row.id,
      revision: row.revision,
      approved: true,
    },
    now
  )!;
  assert.equal(updated.revision, 2);
  assert.throws(() =>
    changeSchedule(db, data, owner, { action: "pause", id: row.id, revision: 1 }, now)
  );
  changeSchedule(
    db,
    data,
    owner,
    { action: "remove", id: row.id, revision: 2, approved: true },
    now
  );
  assert.equal(readSchedules(db, owner).length, 0);
});

test("concurrent claims, duplicate ticks, pause before launch, restart before acknowledgement", () => {
  const row = create();
  const actions = { id: row.id, revision: 1 };
  changeSchedule(db, data, owner, { action: "test", ...actions }, now);
  const pending = current();
  changeSchedule(db, data, owner, { action: "pause", ...actions }, now);
  assert.equal(claimLease(db, pending, grant, now), null);
  changeSchedule(db, data, owner, { action: "resume", ...actions, approved: true }, now);
  live(now + 60000);
  sweepProjects(db, data, now + 60000);
  const queued = current();
  const first = claimLease(db, queued, { ...grant, seenAt: now + 60000 }, now + 60000)!;
  assert.ok(first);
  assert.equal(claimLease(db, queued, grant, now + 60000), null);
  sweepProjects(db, data, now + 60010);
  assert.equal(current().lease?.id, first.lease?.id);
  sweepProjects(db, data, now + 300000);
  assert.equal(current().last?.status, "interrupted");
  assert.equal(current().paused, true);
  assert.equal(claimLease(db, queued, grant, now), null);
});

test("offline skip, one catch-up and a successful watch with no changes", () => {
  create({ missed: "once" });
  sweepProjects(db, data, now + 190000);
  assert.equal(current().last?.reason, "offline");
  live(now + 195000);
  sweepProjects(db, data, now + 195000);
  const start = claimLease(db, current(), { ...grant, seenAt: now + 195000 }, now + 195000)!;
  finishLease(
    db,
    start,
    { status: "completed", fingerprint: "a".repeat(64), tests: "passed", changedFiles: 1 },
    now + 196000
  );
  sweepProjects(db, data, now + 196000);
  sweepProjects(db, data, now + 196000);
  assert.equal(current().lease, null);
  live(now + 240000);
  sweepProjects(db, data, now + 240000);
  const second = claimLease(db, current(), { ...grant, seenAt: now + 240000 }, now + 240000)!;
  finishLease(
    db,
    second,
    { status: "completed", fingerprint: "a".repeat(64), tests: "passed", changedFiles: 1 },
    now + 241000
  );
  sweepProjects(db, data, now + 241000);
  assert.equal(current().last?.noChange, true);
  assert.equal(getRuns(current().id).filter((r) => r.status === "success").length, 2);
  const events = JSON.parse(
    readFileSync(join(data, "launch", "activity", owner + ".json"), "utf8")
  ).events;
  assert.equal(
    events.find((e: { runId: string }) => e.runId === current().last?.id).noChange,
    true
  );
});

test("default missed policy skips once and does not run on reconnect", () => {
  create();
  live(now + 192000);
  sweepProjects(db, data, now + 192000);
  assert.equal(current().last?.reason, "missed");
  assert.equal(current().lease, null);
  sweepProjects(db, data, now + 193000);
  assert.equal(current().lease, null);
  assert.equal(getRuns(current().id).length, 1);
});

test("one project cannot run simultaneous writers across schedules", () => {
  const a = create();
  const b = create();
  live(now + 60000);
  sweepProjects(db, data, now + 60000);
  const rows = readSchedules(db, owner);
  assert.ok(
    claimLease(
      db,
      rows.find((r) => r.id === a.id)!,
      { ...grant, seenAt: now + 60000 },
      now + 60000
    )
  );
  assert.equal(
    claimLease(
      db,
      rows.find((r) => r.id === b.id)!,
      { ...grant, seenAt: now + 60000 },
      now + 60000
    ),
    null
  );
});

test("standalone worker runs a real local Git check in a temporary project without inference", () => {
  const repo = join(data, "نمونه project");
  mkdirSync(repo);
  function git(...args: string[]) {
    const run = spawnSync("git", args, { cwd: repo, encoding: "utf8" });
    assert.equal(run.status, 0, run.stderr);
  }
  git("init", "-q");
  writeFileSync(join(repo, "note.txt"), "hello", "utf8");
  const time = Date.now();
  const g = workerGrant(repo, owner, { allowCurrent: true }, time);
  writeRunnerGrant(data, g);
  assert.ok(readGrants(data, owner, time).some((row) => row.project === g.project));
  const row = changeSchedule(
    db,
    data,
    owner,
    { action: "save", plan: { ...plan, project: g.project }, approved: true },
    time
  )!;
  changeSchedule(db, data, owner, { action: "test", id: row.id, revision: 1 }, time);
  const run = spawnSync(
    process.execPath,
    [
      resolve("bin/omniroute.mjs"),
      "schedules",
      "run",
      "--owner",
      owner,
      "--allow-current",
      "--once",
      "--output",
      "json",
    ],
    {
      cwd: repo,
      env: { ...process.env, DATA_DIR: data, HOME: data, OMNIROUTE_NO_UPDATE_CHECK: "1" },
      encoding: "utf8",
      timeout: 25000,
    }
  );
  assert.equal(run.status, 0, run.stderr);
  assert.doesNotMatch(run.stderr, /hello|note\.txt/);
  sweepProjects(db, data, Date.now());
  assert.equal(current().last?.status, "completed");
  assert.equal(current().last?.tests, "passed");
  assert.equal(current().last?.changedFiles, 1);
});

test("controller preflight blocks other accounts and exhausted budgets and holds external work", async () => {
  const { workerTick } = await import("../../../../src/lib/jobRegistry/projectWorker.ts");
  const repo = join(data, "controller");
  mkdirSync(repo);
  assert.equal(spawnSync("git", ["init", "-q"], { cwd: repo }).status, 0);
  const controller = join(data, "worker.mjs");
  const options = {
    controller,
    allowCurrent: true,
    connection: "fixture",
    model: "cx/example",
    creditLimit: 2,
  };
  for (const [model, remaining, reason] of [
    ["cx/other", 3, "permission"],
    ["cx/example", 0, "budget"],
    ["cx/example", 3, "review"],
  ] as const) {
    db.prepare("DELETE FROM jobs WHERE id GLOB 'project:*'").run();
    writeFileSync(
      controller,
      [
        'import {readFileSync} from "node:fs";',
        'const request=JSON.parse(readFileSync(0,"utf8"));',
        'if(request.kind==="preflight"&&"task" in request) process.exit(1);',
        "const proof=" +
          JSON.stringify({
            version: 1,
            approved: true,
            model,
            connection: "fixture",
            remainingCredits: remaining,
            enforcesCap: true,
            holdsExternalActions: true,
            local: true,
          }) +
          ";",
        'const report={status:"waiting_approval",reason:"review",model:request.model,connection:request.connection,credits:1,tokens:3};',
        'console.log(JSON.stringify(request.kind==="preflight"?proof:report));',
      ].join("\n"),
      "utf8"
    );
    const time = Date.now();
    const g = workerGrant(repo, owner, options, time);
    writeRunnerGrant(data, g);
    const row = changeSchedule(
      db,
      data,
      owner,
      {
        action: "save",
        plan: {
          ...plan,
          project: g.project,
          runner: g.runner,
          model: g.model,
          connection: g.connection,
          credits: 1,
        },
        approved: true,
      },
      time
    )!;
    const fresh = { ...g, seenAt: row.next };
    writeRunnerGrant(data, fresh);
    sweepProjects(db, data, row.next);
    assert.equal(workerTick(db, data, repo, g, options), 1);
    assert.equal(current().last?.reason, reason);
    assert.equal(current().last?.noChange, false);
    if (reason === "review") {
      assert.equal(current().paused, true);
      assert.equal(current().last?.tokens, 3);
    }
  }
});

test("only an unchanged detached worktree with no files is disposable", async () => {
  const { disposableWorktree } = await import("../../../../src/lib/jobRegistry/projectWorker.ts");
  const head = "a".repeat(40);
  assert.equal(disposableWorktree(head, head, ""), true);
  assert.equal(disposableWorktree(head, "b".repeat(40), ""), false);
  assert.equal(disposableWorktree(head, head, "!! output.log\0"), false);
  assert.equal(disposableWorktree(head, head, "?? draft.txt\0"), false);
  assert.equal(disposableWorktree("", "", ""), false);
});

test("failed checks are visible even with an unchanged fingerprint", () => {
  create();
  for (const [minutes, status] of [
    [1, "completed"],
    [2, "failed"],
  ] as const) {
    const when = now + minutes * 60000;
    live(when);
    sweepProjects(db, data, when);
    const row = claimLease(db, current(), { ...grant, seenAt: when }, when)!;
    finishLease(
      db,
      row,
      { status, tests: status === "completed" ? "passed" : "failed", fingerprint: "a".repeat(64) },
      when + 100
    );
    sweepProjects(db, data, when + 101);
  }
  assert.equal(current().last?.noChange, false);
});

test("the project registry clock starts once, issues a lease and stops after removal", async (t) => {
  const { registerProjectClock } = await import("../../../../src/lib/jobs/projectClock.ts");
  const prior = process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES;
  const registry = getJobRegistry();
  t.after(() => {
    registry.stopAll();
    if (prior === undefined) delete process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES;
    else process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES = prior;
  });
  t.mock.timers.enable({ apis: ["setInterval", "Date"], now });
  const stopped = t.mock.method(registry, "stop");
  const settle = () => new Promise<void>((resolve) => setImmediate(resolve));
  delete process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES;
  registerProjectClock(registry, true);
  assert.equal(getRuns("project:clock").length, 0);
  const row = create();
  process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES = "true";
  registerProjectClock(registry, true);
  assert.equal(getRuns("project:clock").length, 0);
  delete process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES;
  registerProjectClock(registry, true);
  registerProjectClock(registry, true);
  await settle();
  assert.equal(getRuns("project:clock").length, 1);
  for (let tick = 0; tick < 6; tick++) {
    live(Date.now());
    t.mock.timers.tick(10000);
    await settle();
  }
  assert.equal(getRuns("project:clock").length, 7);
  assert.equal(current().lease?.phase, "pending");
  changeSchedule(
    db,
    data,
    owner,
    { action: "pause", id: row.id, revision: row.revision },
    Date.now()
  );
  changeSchedule(
    db,
    data,
    owner,
    { action: "remove", id: row.id, revision: row.revision, approved: true },
    Date.now()
  );
  t.mock.timers.tick(10000);
  await settle();
  assert.equal(stopped.mock.calls[0]?.arguments[0], "project:clock");
  const count = getRuns("project:clock").length;
  t.mock.timers.tick(10000);
  await settle();
  assert.equal(getRuns("project:clock").length, count);
});

test("a stale inbox claim is recovered after restart without replacing a live claim", async () => {
  const { existsSync } = await import("node:fs");
  const { publishReport } = await import("../../../../src/lib/jobRegistry/projectInbox.ts");
  create();
  sweepProjects(db, data, now + 61000);
  const row = current();
  assert.equal(row.last?.reason, "offline");
  const lock = join(data, "launch", "activity", owner + ".json.lock");
  const claim = (pid: number) => {
    mkdirSync(lock, { mode: 0o700 });
    const file = join(lock, pid + "-" + crypto.randomUUID());
    writeFileSync(file, "", { mode: 0o600 });
    return file;
  };
  const active = claim(process.pid);
  assert.throws(() => publishReport(data, row));
  assert.ok(existsSync(active));
  rmSync(lock, { recursive: true });
  const child = spawnSync(process.execPath, ["-e", "process.exit(0)"]);
  assert.equal(child.status, 0);
  claim(child.pid);
  publishReport(data, row);
  assert.equal(existsSync(lock), false);
});
