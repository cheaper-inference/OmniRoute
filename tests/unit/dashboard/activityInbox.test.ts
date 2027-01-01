import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { checklistRows, pausedReview, seedActivityInbox } from "../../fixtures/activityInbox.ts";
import { A2ATaskManager } from "../../../src/lib/a2a/taskManager.ts";
import { on } from "../../../src/lib/events/eventBus.ts";
import {
  publishLauncherActivity,
  readLauncherActivity,
  readLauncherSnapshot,
} from "../../../src/lib/orchestration/launcherActivity.ts";
import {
  activitySchema,
  isOutstanding,
  type Activity,
} from "../../../src/shared/orchestration/activity.ts";
import {
  activityGroups,
  applyActivities,
  blankInbox,
  parseInbox,
  serializeInbox,
  sourceActivities,
} from "../../../src/app/(dashboard)/dashboard/orchestration/model/activityInbox.ts";

const owner = "a".repeat(32);
const other = "b".repeat(32);
const base = {
  runId: "r1",
  revision: 1,
  project: "نمونه پروژه",
  scheduled: false,
  updatedAt: "2026-12-12T20:29:59.000Z",
  status: "running",
} as const;
const event: Activity = { ...base, source: "launcher" };

test("the A2A channel and poll share monotonically increasing revisions even in one tick", () => {
  const manager = new A2ATaskManager(5, {
    upsert: () => {},
    appendEvent: () => {},
    purge: () => 0,
  });
  const seen: number[] = [];
  const off = on("agent.task.updated", (row) => seen.push(row.revision!));
  try {
    const task = manager.createTask(
      { skill: "s", messages: [], metadata: { status: "blocked", reason: "denied" } },
      owner
    );
    manager.updateTask(task.id, "working");
    manager.cancelTask(task.id, owner);
    assert.deepEqual(seen, [1, 2, 3]);
    const rows = sourceActivities({
      cloudAgent: [],
      a2a: manager.listTasks({}, owner),
      conductor: { offline: true, tasks: [], runners: [] },
    });
    assert.equal(rows[0].revision, 3);
    assert.equal(rows[0].status, "cancelled");
    assert.equal(rows[0].reason, undefined);
    assert.throws(() => manager.updateTask(task.id, "completed"), /cancelled/);
  } finally {
    off();
    manager.destroy();
  }
});

test("one entry per source and run, one alert per meaningful change, late packets cannot revive cancellations", () => {
  const start = applyActivities(blankInbox(owner), [event, event]);
  assert.equal(start.items.length, 1);
  assert.equal(start.notices, 0);
  const denied = {
    ...event,
    revision: 2,
    status: "blocked",
    reason: "denied",
    action: "read",
    completedSteps: 2,
  } as const;
  const blocked = applyActivities(start, [denied, denied, { ...denied, revision: 3 }, event]);
  assert.equal(blocked.notices, 1);
  assert.equal(blocked.items[0].revision, 3);
  assert.equal(blocked.items[0].denials, 1);
  const changed = applyActivities(blocked, [{ ...denied, action: "write", revision: 4 }]);
  assert.equal(changed.notices, 1);
  assert.equal(changed.items[0].action, "write");
  assert.equal(changed.items[0].denials, 2);
  assert.equal(changed.items[0].completedSteps, 2);
  const cancel = applyActivities(changed, [
    { ...event, status: "cancel_requested", revision: 5 },
    { ...event, status: "completed", revision: 6 },
  ]);
  assert.equal(cancel.items[0].status, "cancel_requested");
  const done = applyActivities(cancel, [
    { ...event, status: "cancelled", revision: 7 },
    { ...event, status: "completed", revision: 8 },
  ]);
  assert.equal(done.items[0].status, "cancelled");
  assert.equal(done.items[0].revision, 7);
  assert.equal(applyActivities(done, [{ ...event, source: "a2a" }]).items.length, 2);
  assert.doesNotMatch(JSON.stringify(done.audit), /نمونه|r1/);
});

test("day follows the last update in the chosen zone, filters combine without modifying work", () => {
  const before = applyActivities(blankInbox(owner), [event]);
  const after = applyActivities(before, [
    { ...event, revision: 2, updatedAt: "2026-12-12T20:30:00.000Z" },
    { ...event, runId: "next", scheduled: true },
  ]);
  const groups = activityGroups(after.items, {}, "Asia/Tehran");
  assert.deepEqual(
    groups.map((g) => g.day),
    ["2026-12-13", "2026-12-12"]
  );
  assert.equal(activityGroups(after.items, {}, "UTC").length, 1);
  assert.deepEqual(
    activityGroups(
      after.items,
      { project: event.project, source: "launcher", status: "running", schedule: "scheduled" },
      "UTC"
    )[0].projects[0].items.map((i) => i.runId),
    ["next"]
  );
  assert.equal(after.items.length, 2);
});

test("no-change watches stay silent, failures remain visible and quiet mode suppresses notifications", () => {
  const result = { ...event, status: "completed", scheduled: true, noChange: true } as const;
  const clean = applyActivities(blankInbox(owner), [result]);
  assert.equal(clean.notices, 0);
  assert.equal(clean.items[0].unread, false);
  const failed = applyActivities(clean, [{ ...result, runId: "other", status: "failed" }]);
  assert.equal(failed.notices, 1);
  const waiting = applyActivities({ ...failed, quiet: true }, [
    { ...event, runId: "question", status: "waiting_input" },
  ]);
  assert.equal(waiting.notices, 0);
  assert.equal(waiting.items.find((i) => i.runId === "question")?.unread, true);
});

test("owners never share marks even with matching project and run IDs, unknown content is excluded", () => {
  const inbox = applyActivities(blankInbox(owner), [event]);
  inbox.items[0].pinned = true;
  inbox.items[0].unread = false;
  const serialized = JSON.stringify(inbox);
  assert.equal(parseInbox(owner, serialized).items[0].pinned, true);
  assert.equal(parseInbox(owner, serialized).items[0].unread, false);
  assert.equal(parseInbox(other, serialized).items.length, 0);
  assert.equal(parseInbox(owner, "{").items.length, 0);
  assert.equal(activitySchema.safeParse({ ...event, reason: "raw question" }).success, false);
  assert.equal(activitySchema.safeParse({ ...event, project: "C:\\private" }).success, false);
});

test("only validated, owner-matched private launcher snapshots reach the UI", () => {
  const dir = mkdtempSync(join(tmpdir(), "inbox-"));
  try {
    publishLauncherActivity(dir, owner, { ...base, status: "waiting_input" });
    publishLauncherActivity(dir, owner, base);
    assert.equal(readLauncherActivity(dir, owner)[0].status, "waiting_input");
    assert.deepEqual(readLauncherActivity(dir, other), []);
    assert.throws(() => publishLauncherActivity(dir, owner, { ...base, question: "private" }));
    assert.throws(() => publishLauncherActivity(dir, "../other", base));
    const file = join(dir, "launch", "activity", owner + ".json");
    const raw = JSON.parse(readFileSync(file, "utf8"));
    assert.equal(raw.events.length, 1);
    writeFileSync(file, JSON.stringify({ ...raw, owner: other }), "utf8");
    assert.throws(() => readLauncherActivity(dir, owner));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("an unconfirmed remote stop stays pending and unknown transport errors carry no invented explanation", () => {
  const rows = sourceActivities({
    a2a: [],
    cloudAgent: [
      {
        id: "remote",
        externalId: "worker",
        providerId: "devin",
        status: "cancelled",
        prompt: "private prompt",
        activities: [],
        source: { repoName: "service", repoUrl: "https://example.invalid/service" },
        options: {},
        updatedAt: base.updatedAt,
        createdAt: base.updatedAt,
      },
    ],
    conductor: {
      offline: false,
      runners: [],
      tasks: [
        {
          id: "stream",
          status: "stopped",
          mode: "agent",
          runner: null,
          repo: "https://example.invalid/org/service.git",
          branch: null,
          summary: null,
          error: "private error",
          updated_at: base.updatedAt,
        },
      ],
    },
  });
  assert.deepEqual(
    rows.map((row) => row.status),
    ["cancel_requested", "interrupted"]
  );
  assert.deepEqual(
    rows.map((row) => row.project),
    ["service", "service"]
  );
  assert.doesNotMatch(JSON.stringify(rows), /private|denied|https/);
});

test("a standalone launcher can publish privately from outside the checkout and retain repeated denials", async () => {
  const { spawnSync } = await import("node:child_process");
  const dir = mkdtempSync(join(tmpdir(), "standalone-inbox-"));
  try {
    const moduleUrl = new URL("../../../src/lib/orchestration/launcherActivity.ts", import.meta.url)
      .href;
    const run = spawnSync(
      process.execPath,
      [
        // Keep the child on the same TypeScript transform as the parent.
        // Resolve here because the child starts outside the repository.
        "--import",
        import.meta.resolve(process.execArgv.includes("tsx") ? "tsx" : "tsx/esm"),
        "--input-type=module",
        "-e",
        [
          "const {publishLauncherActivity}=await import(process.env.ACTIVITY_MODULE)",
          "const base=JSON.parse(process.env.FIXTURE)",
          'for(const revision of [1,2]) publishLauncherActivity(process.cwd(),process.env.OWNER,{...base,status:"blocked",reason:"denied",action:"read",revision,denials:revision})',
        ].join("\n"),
      ],
      {
        cwd: dir,
        env: {
          ...process.env,
          PATH: "",
          OWNER: owner,
          FIXTURE: JSON.stringify(base),
          ACTIVITY_MODULE: moduleUrl,
        },
        encoding: "utf8",
        timeout: 10000,
      }
    );
    assert.equal(run.status, 0, run.stderr);
    assert.equal(run.stdout, "");
    const events = readLauncherActivity(dir, owner);
    assert.equal(events.length, 1);
    assert.equal(events[0].denials, 2);
    assert.equal(events[0].revision, 2);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("cloud timestamps accept both SQLite UTC updates and original ISO timestamps", () => {
  const task = {
    id: "cloud",
    externalId: "worker",
    providerId: "devin",
    status: "running",
    prompt: "private",
    activities: [],
    source: { repoName: "service", repoUrl: "https://example.invalid/service" },
    options: {},
    createdAt: base.updatedAt,
    updatedAt: base.updatedAt,
  } as const;
  const rows = sourceActivities({
    cloudAgent: [
      { ...task, activities: [] },
      { ...task, activities: [], updatedAt: "2026-12-12 20:30:00" },
    ],
    a2a: [],
    conductor: { offline: true, tasks: [], runners: [] },
  });
  assert.equal(rows.length, 2);
  assert.equal(rows[0].updatedAt, base.updatedAt);
  assert.equal(rows[1].updatedAt, "2026-12-12T20:30:00Z");
  assert.equal(rows[1].revision, Date.parse(rows[1].updatedAt));
});

test("same-day project groups keep interleaved runs together after filtering", () => {
  const rows = applyActivities(blankInbox(owner), [
    event,
    { ...event, project: "Second", runId: "r2" },
    { ...event, runId: "r3" },
  ]);
  const [today] = activityGroups(rows.items, {}, "UTC");
  assert.deepEqual(
    today.projects.map((p) => [p.project, p.items.map((item) => item.runId)]),
    [
      [event.project, ["r1", "r3"]],
      ["Second", ["r2"]],
    ]
  );
  assert.equal(activityGroups(rows.items, { project: "Second" }, "UTC")[0].projects.length, 1);
});

test("launcher denial totals survive progress and do not overflow on later denials", () => {
  const dir = mkdtempSync(join(tmpdir(), "launcher-denials-"));
  try {
    const denied = { ...base, status: "blocked", reason: "denied", action: "write" } as const;
    for (const row of [
      denied,
      { ...base, revision: 2 },
      { ...denied, revision: 3 },
      { ...denied, revision: 3 },
    ])
      publishLauncherActivity(dir, owner, row);
    assert.equal(readLauncherActivity(dir, owner)[0].denials, 2);
    publishLauncherActivity(dir, owner, { ...base, revision: 4, denials: Number.MAX_SAFE_INTEGER });
    publishLauncherActivity(dir, owner, { ...denied, revision: 5 });
    const [latest] = readLauncherActivity(dir, owner);
    assert.equal(latest.denials, Number.MAX_SAFE_INTEGER);
    const inbox = applyActivities(blankInbox(owner), [
      { ...event, denials: Number.MAX_SAFE_INTEGER },
      { ...latest, source: "launcher" },
    ]);
    assert.equal(inbox.items[0].denials, Number.MAX_SAFE_INTEGER);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("oversized timestamp leaves the private record readable and byte-identical", () => {
  const dir = mkdtempSync(join(tmpdir(), "launcher-timestamp-"));
  try {
    publishLauncherActivity(dir, owner, base);
    const path = join(dir, "launch", "activity", owner + ".json");
    const before = readFileSync(path);
    const updatedAt = "2026-12-12T12:00:00." + "0".repeat(524288) + "Z";
    assert.throws(() => publishLauncherActivity(dir, owner, { ...base, revision: 2, updatedAt }));
    assert.deepEqual(readFileSync(path), before);
    assert.equal(readLauncherActivity(dir, owner)[0].revision, 1);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a dead publisher releases its claim on recovery while a live publisher keeps it", async () => {
  const { spawnSync } = await import("node:child_process");
  const { mkdirSync, existsSync } = await import("node:fs");
  const dir = mkdtempSync(join(tmpdir(), "launcher-recovery-"));
  try {
    publishLauncherActivity(dir, owner, base);
    const lock = join(dir, "launch", "activity", owner + ".json.lock");
    const claim = (pid: number) => {
      mkdirSync(lock, { mode: 0o700 });
      const path = join(lock, pid + "-" + crypto.randomUUID());
      writeFileSync(path, "", { mode: 0o600 });
      return path;
    };
    const live = claim(process.pid);
    assert.throws(() => publishLauncherActivity(dir, owner, { ...base, revision: 2 }));
    assert.ok(existsSync(live));
    rmSync(lock, { recursive: true });
    const child = spawnSync(process.execPath, ["-e", "process.exit(0)"]);
    assert.equal(child.status, 0);
    claim(child.pid);
    publishLauncherActivity(dir, owner, { ...base, revision: 2 });
    assert.equal(readLauncherActivity(dir, owner)[0].revision, 2);
    assert.equal(existsSync(lock), false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a scheduled review resolves once and keeps the original outcome across reload and replay", () => {
  const review = {
    ...event,
    scheduled: true,
    status: "waiting_approval",
    revision: 3,
    reason: "review",
    review: true,
    result: { evidenceId: "r1", changedFiles: 2 },
  } as const;
  const start = applyActivities(blankInbox(owner), [review, { ...review, runId: "r2" }]);
  start.items[0].pinned = true;
  const receipt = { ...review, resolved: true, revision: 4 } as const;
  const closed = applyActivities(start, [receipt]);
  assert.equal(closed.notices, 1);
  const replay = applyActivities(parseInbox(owner, JSON.stringify(closed)), [
    review,
    receipt,
    { ...review, revision: 5 },
  ]);
  const first = replay.items.find((item) => item.runId === "r1");
  assert.equal(first?.resolved, true);
  assert.deepEqual(
    replay.items.filter(isOutstanding).map((row) => row.runId),
    ["r2"]
  );
  assert.equal(first?.revision, 4);
  assert.equal(first?.pinned, true);
  assert.equal(first?.status, "waiting_approval");
  assert.deepEqual(first?.result, review.result);
  assert.equal(replay.items.find((item) => item.runId === "r2")?.resolved, undefined);
  assert.equal(replay.notices, 0);
  const retained = { ...review, status: "completed", quiet: true } as const;
  const historical = applyActivities(blankInbox(owner), [
    retained,
    { ...retained, revision: 4, resolved: true },
  ]);
  assert.equal(historical.items[0].resolved, true);
  assert.equal(historical.items.some(isOutstanding), false);
  assert.equal(historical.notices, 0);
});

test("769 pending questions survive cumulative ingestion, history eviction and cache restoration", () => {
  const outstanding = Array.from({ length: 769 }, (_, index) => ({
    ...event,
    status: "waiting_input" as const,
    runId: "question-" + index,
    updatedAt: new Date(Date.parse(event.updatedAt) + index).toISOString(),
  }));
  let inbox = applyActivities(blankInbox(owner), [
    { ...event, runId: "pinned", status: "completed" },
  ]);
  inbox.items[0].pinned = true;
  for (let index = 0; index < outstanding.length; index += 128) {
    inbox = applyActivities(inbox, outstanding.slice(index, index + 128));
  }
  assert.equal(inbox.items.filter((item) => item.status === "waiting_input").length, 769);
  const saved = parseInbox(owner, serializeInbox(inbox));
  assert.equal(parseInbox(other, serializeInbox(inbox)).items.length, 0);
  assert.equal(saved.items.length, 770);
  assert.equal(saved.items.find((item) => item.runId === "question-0")?.unread, true);
  assert.equal(saved.items.find((item) => item.runId === "pinned")?.pinned, true);
  const ended = applyActivities(
    saved,
    outstanding.map((item) => ({ ...item, status: "completed" as const, revision: 2 }))
  );
  assert.ok(ended.items.length <= 768);
  assert.equal(ended.items.find((item) => item.runId === "pinned")?.pinned, true);
});

for (const paused of [1, 256]) {
  test(`the launcher replaces only the oldest of ${paused} paused checklists`, (t) => {
    const dir = mkdtempSync(join(tmpdir(), "launcher-paused-"));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const rows = checklistRows(paused);
    seedActivityInbox(dir, owner, rows);
    const next = { ...base, controller: "checklist", status: "waiting_input" };
    publishLauncherActivity(dir, owner, next);
    publishLauncherActivity(dir, owner, next);
    const { generation, events } = readLauncherSnapshot(dir, owner);
    assert.equal(generation, 257);
    assert.equal(events[0].runId, next.runId);
    assert.deepEqual(events.slice(1), rows.toSpliced(paused - 1, 1));
    assert.deepEqual(readLauncherActivity(dir, other), []);
  });
}

test("late polls preserve older questions and paused reviews after an overflow retry", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "launcher-poll-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const rows = [pausedReview, ...checklistRows(0).slice(1)];
  seedActivityInbox(dir, owner, rows);
  const before = readLauncherSnapshot(dir, owner);
  const next = { ...base, controller: "checklist", status: "waiting_input" };
  assert.throws(() => publishLauncherActivity(dir, owner, next), /inbox is full/);
  assert.deepEqual(readLauncherSnapshot(dir, owner), before);
  publishLauncherActivity(dir, owner, { ...rows[1], revision: 2, status: "completed" });
  publishLauncherActivity(dir, owner, next);
  const after = readLauncherSnapshot(dir, owner);
  const poll = (snapshot: typeof before) =>
    snapshot.events.map((row) => ({ ...row, source: "launcher" as const }));
  const initial = applyActivities(blankInbox(owner), poll(before), before.generation);
  const fresh = applyActivities(initial, poll(after), after.generation);
  const late = applyActivities(fresh, poll(before), before.generation);
  assert.equal(late.generation, 258);
  assert.deepEqual(
    new Set(late.items.filter(isOutstanding).map((item) => item.runId)),
    new Set([next.runId, pausedReview.runId, ...rows.slice(2).map((row) => row.runId)])
  );
  assert.equal(late.items.find((item) => item.runId === rows[1].runId)?.archived, true);
});

test("the launcher refuses a 257th pending review and accepts its retry after a resolution", () => {
  const dir = mkdtempSync(join(tmpdir(), "launcher-limit-"));
  try {
    const pending = {
      ...base,
      scheduled: true,
      status: "waiting_approval",
      review: true,
      revision: 3,
    } as const;
    const file = join(dir, "launch", "activity", owner + ".json");
    publishLauncherActivity(dir, owner, base);
    const events = Array.from({ length: 256 }, (_, i) => ({ ...pending, runId: "r" + i }));
    writeFileSync(file, JSON.stringify({ version: 1, owner, generation: 256, events }), "utf8");
    const missing = { ...pending, runId: "new" };
    assert.throws(() => publishLauncherActivity(dir, owner, missing), /inbox is full/);
    assert.equal(readLauncherActivity(dir, owner).length, 256);
    publishLauncherActivity(dir, owner, { ...pending, revision: 4, resolved: true });
    publishLauncherActivity(dir, owner, missing);
    const latest = readLauncherActivity(dir, owner);
    assert.equal(latest.length, 256);
    assert.ok(latest.some((row) => row.runId === "new"));
    assert.ok(latest.some((row) => row.runId === "r0"));
    assert.equal(
      latest.some((row) => row.runId === "r1"),
      false
    );
    assert.equal(JSON.parse(readFileSync(file, "utf8")).generation, 258);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("client and launcher respect cumulative denial counts through progress, correction and saturation", () => {
  const dir = mkdtempSync(join(tmpdir(), "launcher-count-"));
  try {
    const denied = { ...base, status: "blocked", reason: "denied", action: "read" } as const;
    let browser = blankInbox(owner);
    const transitions: [Omit<Activity, "source">, number][] = [
      [{ ...denied, denials: 1 }, 1],
      [{ ...denied, revision: 2, denials: 1, completedSteps: 1 }, 1],
      [{ ...denied, revision: 3, completedSteps: 2 }, 1],
      [{ ...denied, revision: 4, action: "write" }, 2],
      [{ ...denied, revision: 4, denials: 8 }, 2],
      [{ ...denied, revision: 5, denials: 0 }, 0],
      [{ ...base, revision: 6 }, 0],
      [{ ...denied, revision: 7 }, 1],
      [{ ...denied, revision: 8, denials: Number.MAX_SAFE_INTEGER }, Number.MAX_SAFE_INTEGER],
      [{ ...denied, revision: 9, action: "write" }, Number.MAX_SAFE_INTEGER],
    ];
    for (const [row, expected] of transitions) {
      publishLauncherActivity(dir, owner, row);
      browser = applyActivities(browser, [{ ...row, source: "launcher" }]);
      assert.deepEqual(
        [readLauncherActivity(dir, owner)[0].denials ?? 0, browser.items[0].denials],
        [expected, expected],
        "revision " + row.revision
      );
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("manual activity cannot bypass a pending question with a scheduled resolution", () => {
  const dir = mkdtempSync(join(tmpdir(), "inbox-authority-"));
  try {
    publishLauncherActivity(dir, owner, { ...base, status: "waiting_input" });
    assert.throws(
      () => publishLauncherActivity(dir, owner, { ...base, revision: 2, resolved: true }),
      /Invalid activity summary/
    );
    assert.throws(
      () =>
        publishLauncherActivity(dir, owner, {
          ...base,
          revision: 3,
          scheduled: true,
          review: true,
          status: "waiting_approval",
        }),
      /Conflicting activity source/
    );
    assert.equal(readLauncherActivity(dir, owner)[0].status, "waiting_input");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
