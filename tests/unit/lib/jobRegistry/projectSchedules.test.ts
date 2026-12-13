import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve, join } from "node:path";
import test from "node:test";
import {
  scheduleTimes,
  type ProjectPlan,
  type RunnerGrant,
} from "../../../../src/lib/jobRegistry/projectPlan.ts";
import { pendingDeliveries, readSchedules } from "../../../../src/lib/db/projectSchedules.ts";
import { installController } from "../../../helpers/scheduledClaude.ts";
import { workerGrant } from "../../../../src/lib/jobRegistry/projectWorker.ts";
import {
  publishReport,
  writeRunnerGrant,
  readGrants,
} from "../../../../src/lib/jobRegistry/projectInbox.ts";
import { checklistRows, pausedReview, seedActivityInbox } from "../../../fixtures/activityInbox.ts";

if (!process.execArgv.includes("--test-isolation=none")) {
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
    db.prepare("DELETE FROM key_value WHERE namespace = 'projectDeliveries'").run();
    rmSync(join(data, "launch"), { recursive: true, force: true });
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
    const fresh = { ...grant, seenAt: now + 60000 };
    const first = claimLease(db, queued, fresh, now + 60000)!;
    assert.ok(first);
    assert.equal(claimLease(db, queued, fresh, now + 60000), null);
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

  test("the worker starts an installed adapter without loader flags and stops at the next charge", async () => {
    const { workerTick } = await import("../../../../src/lib/jobRegistry/projectWorker.ts");
    const repo = join(data, "Local پروژه");
    mkdirSync(repo);
    assert.equal(spawnSync("git", ["init", "-q"], { cwd: repo }).status, 0);
    const options = {
      controller: await installController(join(data, "Approved launcher فارسی")),
      allowCurrent: true,
      model: "cx/example",
      connection: "fixture",
      creditLimit: 1,
    };
    const at = Date.now();
    const grant = workerGrant(repo, owner, options, at);
    writeRunnerGrant(data, grant);
    const row = changeSchedule(
      db,
      data,
      owner,
      {
        action: "save",
        approved: true,
        plan: {
          ...plan,
          project: grant.project,
          runner: "controller",
          model: options.model,
          connection: options.connection,
          credits: options.creditLimit,
          task: "local check",
        },
      },
      at
    )!;
    writeRunnerGrant(data, { ...grant, seenAt: row.next });
    sweepProjects(db, data, row.next);
    assert.equal(await workerTick(db, data, repo, grant, options), 1);
    const result = current();
    assert.equal(result.lease, null);
    assert.equal(result.last?.status, "blocked");
    assert.equal(result.last?.reason, "budget");
    assert.equal(result.last?.credits, 0.6);
    assert.equal(result.last?.tokens, 3);
    assert.equal(readFileSync(join(repo, "events"), "utf8"), "reserve 0.7\nstep\nsettled 0.6\n");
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
    for (const [model, remaining, reason, spent, invalid] of [
      ["cx/other", 3, "permission"],
      ["cx/example", 0, "budget"],
      ["cx/example", 3, "review", 1, false],
      ["cx/example", 3, "review", 2, false],
      ["cx/example", 3, "review", 2, true],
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
          'const report={status:"waiting_approval",reason:"review",model:request.model,connection:request.connection,credits:' +
            String(spent ?? 1) +
            ",tokens:" +
            String(invalid ? -1 : 3) +
            "};",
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
      assert.equal(await workerTick(db, data, repo, g, options), 1);
      assert.equal(current().last?.reason, reason);
      assert.equal(current().last?.noChange, false);
      if (reason === "review") {
        assert.equal(current().paused, true);
        assert.equal(current().last?.tokens, invalid ? undefined : 3);
        assert.equal(current().last?.credits, invalid ? undefined : spent);
        if (spent === 2) assert.equal(current().last?.status, "interrupted");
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
        {
          status,
          tests: status === "completed" ? "passed" : "failed",
          fingerprint: "a".repeat(64),
        },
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
    assert.equal(getRuns("project:clock").length, 0);
    for (let tick = 0; tick < 6; tick++) {
      live(Date.now());
      t.mock.timers.tick(10000);
      await settle();
    }
    assert.equal(getRuns("project:clock").length, 1);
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
    assert.ok(stopped.mock.calls.some((c) => c.arguments[0] === "project:clock"));
    const count = getRuns("project:clock").length;
    t.mock.timers.tick(10000);
    await settle();
    assert.equal(getRuns("project:clock").length, count);
  });

  function finishReport(status: "completed" | "waiting_approval", projectId = project) {
    const runner = { ...grant, project: projectId };
    writeRunnerGrant(data, runner);
    const { id, revision } = create({ project: projectId });
    const queued = changeSchedule(db, data, owner, { action: "test", id, revision }, now)!;
    const running = claimLease(db, queued, runner, now)!;
    const finished = finishLease(db, running, { status }, now + 1)!;
    sweepProjects(db, data, now + 2);
    return finished;
  }

  const held = (id: string) =>
    existsSync(join(data, "desktop-activity", "schedule-" + owner + "-" + id));

  for (const paused of [1, 256]) {
    test(`a completed report replaces the oldest of ${paused} paused checklists once`, () => {
      const events = checklistRows(paused);
      const file = seedActivityInbox(data, owner, events);
      const report = finishReport("completed");
      const id = report.last!.id;
      assert.deepEqual(pendingDeliveries(db), []);
      assert.equal(held(id), false);
      publishReport(data, report);
      const saved = JSON.parse(readFileSync(file, "utf8"));
      assert.equal(saved.generation, 257);
      assert.equal(saved.events[0].runId, id);
      assert.deepEqual(saved.events.slice(1), events.toSpliced(paused - 1, 1));
    });
  }

  test("a full inbox keeps the report and desktop hold until a verified resolution frees space", () => {
    const waiting = [pausedReview, ...checklistRows(0).slice(2)];
    const file = seedActivityInbox(data, owner, waiting);
    const review = finishReport("waiting_approval");
    const before = readFileSync(file, "utf8");
    const report = finishReport("completed", "f".repeat(32));
    const id = report.last!.id;
    sweepProjects(db, data, now + 3);
    assert.equal(readFileSync(file, "utf8"), before);
    assert.deepEqual(
      pendingDeliveries(db).map((entry) => entry.key),
      [owner + ":" + id]
    );
    assert.ok(held(id));

    changeSchedule(
      db,
      data,
      owner,
      {
        action: "resume",
        approved: true,
        id: review.id,
        revision: review.revision,
        reviewId: review.last!.id,
      },
      now + 4
    );
    sweepProjects(db, data, now + 5);
    sweepProjects(db, data, now + 6);
    const saved = JSON.parse(readFileSync(file, "utf8"));
    assert.equal(saved.generation, 258);
    assert.equal(saved.events[0].runId, id);
    assert.deepEqual(saved.events.slice(1), waiting);
    assert.deepEqual(pendingDeliveries(db), []);
    assert.equal(held(id), false);
    assert.equal(held(review.last!.id), false);
  });

  test("a stale inbox claim is recovered after restart without replacing a live claim", async () => {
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
  test("hashed preview is repeatable and a fresh parse in a fold skips the late occurrence", () => {
    const hashed = scheduleTimes("H * * * *", "UTC", now);
    assert.deepEqual(scheduleTimes("H * * * *", "UTC", now), hashed);
    assert.equal(create({ cron: "H * * * *" }).next, hashed[0]);
    assert.equal(
      scheduleTimes("30 1 * * *", "America/New_York", Date.parse("2026-11-01T06:00Z"))[0],
      Date.parse("2026-11-02T06:30Z")
    );
    assert.equal(
      scheduleTimes("30 1 * * *", "America/New_York", Date.parse("2026-11-01T05:00Z"))[0],
      Date.parse("2026-11-01T05:30Z")
    );
  });

  test("stale and unreadable files cannot hide valid grants or prevent dispatch", () => {
    const row = create();
    const dir = join(data, "launch", "project-runners", owner);
    for (let i = 0; i < 130; i++)
      writeRunnerGrant(data, { ...grant, project: i.toString(16).padStart(32, "0"), seenAt: now });
    live(row.next);
    assert.deepEqual(
      readGrants(data, owner, row.next).map((g) => g.project),
      [project]
    );
    writeFileSync(join(dir, "0".repeat(32) + ".json"), "broken content", { mode: 0o600 });
    assert.deepEqual(
      readGrants(data, owner, row.next).map((g) => g.project),
      [project]
    );
    sweepProjects(db, data, row.next);
    assert.equal(current().lease?.phase, "pending");
  });
  test("a missing grant directory cannot prevent pause or removal", () => {
    const row = create();
    const id = { id: row.id, revision: 1 };
    changeSchedule(db, data, owner, { ...id, action: "test" }, now);
    const dir = join(data, "launch", "project-runners");
    rmSync(dir, { recursive: true });
    writeFileSync(dir, "unavailable");
    changeSchedule(db, data, owner, { ...id, action: "pause" }, now);
    assert.equal(current().lease, null);
    assert.throws(() =>
      changeSchedule(db, data, owner, { ...id, action: "resume", approved: true }, now)
    );
    changeSchedule(db, data, owner, { ...id, action: "remove", approved: true }, now);
    assert.equal(readSchedules(db).length, 0);
  });
  test("a deferred occurrence remains eligible after unclaimed expiry but never after a claim", () => {
    const row = create({ missed: "once", deadline: 10, cron: "0 * * * *" });
    const due = row.next;
    sweepProjects(db, data, due);
    live(due + 5000);
    sweepProjects(db, data, due + 5000);
    assert.equal(current().lease?.at, due);
    sweepProjects(db, data, due + 21000);
    assert.equal(current().catchup, true);
    live(due + 22000);
    sweepProjects(db, data, due + 22000);
    assert.equal(current().lease?.at, due);
    const fresh = { ...grant, seenAt: due + 22000 };
    const run = claimLease(db, current(), fresh, due + 22000)!;
    assert.equal(run.catchup, false);
    finishLease(db, run, { status: "completed" }, due + 23000);
    sweepProjects(db, data, due + 24000);
    assert.equal(current().lease, null);
    assert.equal(current().catchup, false);
    assert.equal(current().next, due + 3600000);
  });
  test("expired running work blocks all writers until the holder stops and review is approved", () => {
    const row = create();
    const other = create();
    live(row.next);
    sweepProjects(db, data, row.next);
    const rows = readSchedules(db);
    const first = rows.find((r) => r.id === row.id)!;
    const fresh = { ...grant, seenAt: row.next };
    const running = claimLease(db, first, fresh, row.next)!;
    const later = row.next + 130000;
    sweepProjects(db, data, later);
    const held = readSchedules(db).find((r) => r.id === row.id)!;
    assert.ok(held.review);
    assert.equal(held.paused, true);
    live(later);
    sweepProjects(db, data, later);
    const pending = changeSchedule(
      db,
      data,
      owner,
      { action: "test", id: other.id, revision: 1 },
      later
    )!;
    assert.equal(pending.lease?.phase, "pending");
    assert.equal(claimLease(db, pending, { ...grant, seenAt: later }, later), null);
    const id = { id: row.id, revision: 1 };
    for (const action of ["resume", "remove", "save"])
      assert.throws(() =>
        changeSchedule(
          db,
          data,
          owner,
          {
            ...id,
            action,
            approved: true,
            ...(action === "save" ? { plan } : { reviewId: held.last!.id }),
          },
          later
        )
      );
    assert.equal(finishLease(db, running, { status: "completed" }, later), null);
  });

  test("a full inbox keeps pending evidence without blocking dispatch or pause", () => {
    const row = create();
    const activity = join(data, "launch", "activity");
    mkdirSync(activity, { recursive: true });
    const file = join(activity, owner + ".json");
    const events = Array.from({ length: 256 }, (_, i) => ({
      runId: "held" + i,
      revision: 3,
      status: "waiting_approval",
    }));
    const store = () =>
      writeFileSync(file, JSON.stringify({ version: 1, owner, events }), { mode: 0o600 });
    store();
    live(row.next);
    sweepProjects(db, data, row.next);
    const run = claimLease(db, current(), { ...grant, seenAt: row.next }, row.next)!;
    finishLease(db, run, { status: "completed", credits: 1, tokens: 2 }, row.next + 100);
    sweepProjects(db, data, row.next + 100);
    assert.equal(getRuns(row.id).length, 1);
    const start = current().next;
    live(start);
    sweepProjects(db, data, start);
    assert.equal(current().lease?.phase, "pending");
    changeSchedule(db, data, owner, { action: "pause", id: row.id, revision: 1 }, start);
    assert.equal(current().paused, true);
    assert.equal(current().history[0].tokens, 2);
    assert.equal(JSON.parse(readFileSync(file, "utf8")).events.length, 256);
    events.pop();
    store();
    sweepProjects(db, data, start + 5000);
    const saved = JSON.parse(readFileSync(file, "utf8"));
    assert.equal(saved.events[0].runId, run.lease!.id);
    assert.equal(getRuns(row.id).length, 1);
  });

  test("approved review supersedes the unresolved inbox summary and keeps schedule evidence", () => {
    const row = create();
    live(row.next);
    sweepProjects(db, data, row.next);
    const run = claimLease(db, current(), { ...grant, seenAt: row.next }, row.next)!;
    finishLease(db, run, { status: "blocked", reason: "budget" }, row.next + 50);
    sweepProjects(db, data, row.next + 100);
    const events = () =>
      JSON.parse(readFileSync(join(data, "launch", "activity", owner + ".json"), "utf8")).events;
    assert.equal(events().length, 1);
    assert.equal(current().paused, true);
    assert.ok(current().review);
    const id = { id: row.id, revision: 1 };
    assert.throws(() =>
      changeSchedule(
        db,
        data,
        owner,
        { ...id, action: "save", approved: true, plan },
        row.next + 100
      )
    );
    for (const reviewId of [undefined, "d".repeat(32)])
      assert.throws(() =>
        changeSchedule(
          db,
          data,
          owner,
          { ...id, action: "resume", approved: true, reviewId },
          row.next + 100
        )
      );
    changeSchedule(
      db,
      data,
      owner,
      { ...id, action: "resume", approved: true, reviewId: run.lease!.id },
      row.next + 100
    );
    sweepProjects(db, data, row.next + 200);
    assert.equal(events().length, 1);
    assert.equal(events()[0].revision, 4);
    assert.equal(events()[0].resolved, true);
    assert.equal(current().history[0].reason, "budget");
    assert.equal(current().review, null);
  });

  test("a busy local controller keeps grants fresh for the next claim", async (t) => {
    const { workerTick } = await import("../../../../src/lib/jobRegistry/projectWorker.ts");
    const { existsSync } = await import("node:fs");
    const { setTimeout: wait } = await import("node:timers/promises");
    const repo = join(data, "heartbeat");
    mkdirSync(repo);
    assert.equal(spawnSync("git", ["init", "-q"], { cwd: repo }).status, 0);
    const controller = join(data, "heartbeat.mjs");
    writeFileSync(
      controller,
      [
        'import {readFileSync,writeFileSync,existsSync} from "node:fs";',
        'import {setTimeout as wait} from "node:timers/promises";',
        'const {model,connection,kind}=JSON.parse(readFileSync(0,"utf8"));',
        'if(kind==="run"){writeFileSync("started","x",{flag:"a"});for(let i=0;i<1000&&!existsSync("release");i++)await wait(10);}',
        "const proof={version:1,approved:true,model,connection,remainingCredits:2,enforcesCap:true,holdsExternalActions:true,local:true};",
        'console.log(JSON.stringify(kind==="preflight"?proof:{status:"completed",model,connection,credits:1,tokens:3}));',
      ].join("\n"),
      "utf8"
    );
    const options = {
      controller,
      allowCurrent: true,
      model: "cx/example",
      connection: "local",
      creditLimit: 1,
    };
    const grant = workerGrant(repo, owner, options, now);
    writeRunnerGrant(data, grant);
    const config = {
      ...plan,
      runner: "controller",
      model: grant.model,
      connection: grant.connection,
      credits: 1,
      project: grant.project,
    };
    for (let i = 0; i < 2; i++)
      changeSchedule(db, data, owner, { action: "save", approved: true, plan: config }, now);
    const due = now + 60000;
    t.mock.timers.enable({ apis: ["Date", "setInterval"], now: due });
    writeRunnerGrant(data, { ...grant, seenAt: due });
    sweepProjects(db, data, due);
    let contention = 0;
    const prepare = db.prepare.bind(db);
    t.mock.method(db, "prepare", (sql: string) => {
      const statement = prepare(sql);
      if (!sql.startsWith("UPDATE jobs SET cron=")) return statement;
      return {
        ...statement,
        run(...args: unknown[]) {
          const next = JSON.parse(String(args[2]));
          if (next.last && contention++ === 0)
            throw Object.assign(new Error("database busy"), { code: "SQLITE_BUSY" });
          return statement.run(...args);
        },
      };
    });
    const tick = workerTick(db, data, repo, grant, options);
    try {
      for (let i = 0; i < 500 && !existsSync(join(repo, "started")); i++) await wait(10);
      assert.ok(existsSync(join(repo, "started")));
      const active = readSchedules(db).find((row) => row.lease?.phase === "running");
      assert.ok(active?.lease?.controller);
      for (let i = 0; i < 6; i++) t.mock.timers.tick(5000);
      assert.equal(readGrants(data, owner, Date.now())[0]?.seenAt, Date.now());
    } finally {
      writeFileSync(join(repo, "release"), "");
      await tick;
    }
    assert.equal(await tick, 2);
    assert.equal(contention, 3);
    assert.equal(readFileSync(join(repo, "started"), "utf8"), "xx");
    assert.ok(readSchedules(db).every((row) => row.last?.credits === 1));
  });

  test("a transient lookup at startup retries once and an idle tick records only failures", async (t) => {
    const { registerProjectClock } = await import("../../../../src/lib/jobs/projectClock.ts");
    const registry = getJobRegistry();
    const prior = process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES;
    delete process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES;
    t.after(() => {
      registry.stopAll();
      if (prior !== undefined) process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES = prior;
    });
    t.mock.timers.enable({ apis: ["setTimeout", "setInterval", "Date"], now });
    const prepare = db.prepare.bind(db);
    let fail = true;
    t.mock.method(db, "prepare", (sql: string) => {
      if (fail && sql.startsWith("SELECT id,config FROM jobs")) throw new Error("Transient lookup");
      return prepare(sql);
    });
    fail = false;
    const row = create();
    const base = getRuns("project:clock").length;
    const starts = t.mock.method(registry, "start");
    fail = true;
    registerProjectClock(registry);
    registerProjectClock(registry);
    fail = false;
    t.mock.timers.tick(10000);
    await new Promise<void>((resolve) => setImmediate(resolve));
    assert.equal(starts.mock.calls.length, 1);
    assert.equal(getRuns("project:clock").length, base);
    fail = true;
    t.mock.timers.tick(10000);
    await new Promise<void>((resolve) => setImmediate(resolve));
    assert.equal(getRuns("project:clock").length, base + 1);
    assert.equal(getRuns("project:clock")[0].status, "failure");
    fail = false;
    live(row.next);
    t.mock.timers.tick(40000);
    await new Promise<void>((resolve) => setImmediate(resolve));
    assert.equal(current().lease?.phase, "pending");
  });

  test("worktree inspection failure retains all validated evidence", async () => {
    const { finalizeWorktree } = await import("../../../../src/lib/jobRegistry/projectWorker.ts");
    const report = {
      status: "completed",
      credits: 1,
      tokens: 17,
      tests: "passed",
      changedFiles: 2,
    } as const;
    const result = await finalizeWorktree(
      data,
      join(data, "missing-worktree"),
      "b".repeat(40),
      Date.now() + 10000,
      report
    );
    assert.deepEqual(result, {
      ...report,
      status: "interrupted",
      reason: "review",
      retained: true,
    });
    const timeout = await finalizeWorktree(
      data,
      join(data, "missing-worktree"),
      "b".repeat(40),
      Date.now() - 1,
      report
    );
    assert.deepEqual(timeout, {
      ...report,
      status: "interrupted",
      reason: "timeout",
      retained: true,
    });
  });

  test("an orphaned controller keeps its checkout until it exits and the exact result is reviewed", async () => {
    const { spawn } = await import("node:child_process");
    const { once } = await import("node:events");
    const { saveSchedule } = await import("../../../../src/lib/db/projectSchedules.ts");
    const row = create({ deadline: 10 });
    const at = row.next;
    live(at);
    sweepProjects(db, data, at);
    const running = claimLease(db, current(), { ...grant, seenAt: at }, at)!;
    const stopped = spawnSync(process.execPath, ["-e", "process.exit(0)"]);
    const child = spawn(process.execPath, ["-e", "setTimeout(()=>{},30000)"], {
      detached: process.platform !== "win32",
      stdio: "ignore",
    });
    await once(child, "spawn");
    const exit = once(child, "exit");
    const later = at + 16000;
    const resume = {
      action: "resume",
      approved: true,
      id: row.id,
      revision: 1,
      reviewId: running.lease!.id,
    };
    try {
      assert.ok(
        saveSchedule(db, running, {
          ...running,
          lease: { ...running.lease!, worker: stopped.pid, controller: child.pid },
        })
      );
      live(later);
      sweepProjects(db, data, later);
      assert.ok(current().review);
      assert.throws(() => changeSchedule(db, data, owner, resume, later), /still active/);
      assert.throws(
        () => changeSchedule(db, data, owner, { ...resume, action: "remove" }, later),
        /still active/
      );
    } finally {
      child.kill();
      await exit;
    }
    assert.ok(current().review);
    changeSchedule(db, data, owner, resume, later);
    assert.equal(current().review, null);
    assert.equal(current().lease, null);
    assert.ok(current().next > later);
  });

  test("Remove publishes a durable quiet resolution even if the first delivery fails", () => {
    const row = create({ notify: "quiet" });
    live(row.next);
    sweepProjects(db, data, row.next);
    const run = claimLease(db, current(), { ...grant, seenAt: row.next }, row.next)!;
    finishLease(
      db,
      run,
      { status: "waiting_approval", reason: "review", tokens: 14 },
      row.next + 1
    );
    sweepProjects(db, data, row.next + 2);
    const file = join(data, "launch", "activity", owner + ".json");
    const read = () => JSON.parse(readFileSync(file, "utf8"));
    const saved = read();
    mkdirSync(file + ".lock");
    writeFileSync(join(file + ".lock", process.pid + "-" + crypto.randomUUID()), "");
    changeSchedule(
      db,
      data,
      owner,
      {
        id: row.id,
        action: "remove",
        revision: row.revision,
        approved: true,
        reviewId: run.lease!.id,
      },
      row.next + 3
    );
    assert.deepEqual(read(), saved);
    rmSync(file + ".lock", { recursive: true, force: true });
    sweepProjects(db, data, row.next + 4);
    const fresh = read();
    assert.equal(fresh.events.length, 1);
    assert.equal(fresh.generation, saved.generation + 1);
    assert.deepEqual(fresh.events[0], { ...saved.events[0], resolved: true, revision: 4 });
    assert.equal(fresh.events[0].result.tokens, 14);
    assert.equal(fresh.events[0].quiet, true);
    assert.equal(readSchedules(db, owner).length, 0);
  });

  test("a pending launch and subsequent review hold the desktop without an open page", async () => {
    const { existsSync } = await import("node:fs");
    const row = create();
    const marker = (id: string) => join(data, "desktop-activity", "schedule-" + owner + "-" + id);
    const restart = join(data, "desktop-restart");
    mkdirSync(restart, { recursive: true });
    const pending = join(restart, process.pid + "-" + crypto.randomUUID());
    writeFileSync(pending, "");
    live(row.next);
    sweepProjects(db, data, row.next);
    assert.equal(current().lease, null);
    rmSync(pending);
    sweepProjects(db, data, row.next + 1);
    const id = current().lease!.id;
    assert.ok(existsSync(marker(id)));
    const running = claimLease(db, current(), { ...grant, seenAt: row.next }, row.next + 1)!;
    finishLease(db, running, { status: "waiting_approval", reason: "review" }, row.next + 2);
    sweepProjects(db, data, row.next + 3);
    assert.ok(existsSync(marker(id)));
    changeSchedule(
      db,
      data,
      owner,
      { id: row.id, revision: row.revision, action: "resume", approved: true, reviewId: id },
      row.next + 4
    );
    assert.ok(!existsSync(marker(id)));
    const dry = changeSchedule(
      db,
      data,
      owner,
      { id: row.id, revision: row.revision, action: "test" },
      row.next + 5
    )!;
    assert.ok(existsSync(marker(dry.lease!.id)));
    changeSchedule(
      db,
      data,
      owner,
      { id: row.id, revision: row.revision, action: "pause" },
      row.next + 6
    );
    assert.ok(!existsSync(marker(dry.lease!.id)));
  });

  test("a live restore starts the clock when the restored backup contains schedules", async (t) => {
    const { POST } = await import("../../../../src/app/api/db-backups/route.ts");
    const { updateSettings } = await import("../../../../src/lib/db/settings.ts");
    const { NextRequest } = await import("next/server");
    const registry = getJobRegistry();
    const prior = process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES;
    delete process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES;
    t.after(() => {
      registry.stopAll();
      if (prior !== undefined) process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES = prior;
    });
    const dir = join(data, "db_backups");
    mkdirSync(dir, { recursive: true });
    const file = "db_fixture_projects.sqlite";
    const time = Date.now();
    live(time);
    const saved = changeSchedule(db, data, owner, { action: "save", plan, approved: true }, time)!;
    db.prepare("UPDATE jobs SET config=json_set(config,'$.next',?) WHERE id=?").run(time, saved.id);
    await db.backup(join(dir, file));
    db.prepare("DELETE FROM jobs WHERE id=?").run(saved.id);
    assert.equal(readSchedules(db).length, 0);
    await updateSettings({ requireLogin: false });
    const response = await POST(
      new NextRequest("http://localhost/api/db-backups", {
        method: "POST",
        body: JSON.stringify({ backupId: file }),
      })
    );
    assert.equal(response.status, 200, await response.text());
    const restored = readSchedules(getDbInstance(), owner)[0];
    assert.equal(restored.id, saved.id);
    assert.equal(restored.lease?.phase, "pending");
  });
} else {
  // The fast runner has already loaded the database singleton for other
  // suites. Give this test and its CLI child one private on-disk database.
  test("project schedules run with their own DATA_DIR under shared test isolation", () => {
    const env = { ...process.env };
    delete env.NODE_TEST_CONTEXT;
    const child = spawnSync(
      process.execPath,
      [
        "--import",
        "tsx/esm",
        "--import",
        "./tests/_setup/isolateDataDir.ts",
        "--test",
        "--test-force-exit",
        import.meta.filename,
      ],
      { env, encoding: "utf8", timeout: 90000 }
    );
    assert.equal(child.status, 0, child.stderr + child.stdout);
  });
}
