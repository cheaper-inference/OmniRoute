import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { DatabaseSync } from "node:sqlite";
import { createNodeSqliteAdapterFromDatabase } from "../../../src/lib/db/adapters/nodeSqliteShared.ts";
import {
  claimLease,
  finishLease,
  readSchedules,
  saveSchedule,
} from "../../../src/lib/db/projectSchedules.ts";
import type { Schedule, RunnerGrant } from "../../../src/lib/jobRegistry/projectPlan.ts";

const now = Date.parse("2026-12-12T10:00:00Z");
const owner = "a".repeat(32);
const project = "e".repeat(32);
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
test.describe("project schedule persistence", () => {
  const db = createNodeSqliteAdapterFromDatabase(new DatabaseSync(":memory:"), ":memory:");
  db.exec(readFileSync("src/lib/db/migrations/146_job_registry.sql", "utf8"));
  test.after(() => db.close());
  test.beforeEach(() => db.prepare("DELETE FROM jobs WHERE id GLOB 'project:*'").run());
  function create(key = "b", user = owner) {
    const row: Schedule = {
      id: "project:" + user + ":" + key.repeat(32),
      owner: user,
      project: "Sample",
      sequence: 1,
      revision: 1,
      approvedAt: now,
      next: now + 60000,
      paused: false,
      catchup: false,
      baseline: null,
      history: [],
      last: null,
      unreported: false,
      lease: { id: key.repeat(32), started: now, phase: "pending", at: now, dry: false },
      plan: {
        project,
        task: "Check",
        runner: "git",
        model: null,
        connection: null,
        workspace: "current",
        timezone: "UTC",
        cron: "* * * * *",
        deadline: 120,
        credits: 0,
        notify: "all",
        destination: "inbox",
        missed: "skip",
      },
    };
    return saveSchedule(db, null, row)!;
  }

  test("a duplicate claim with the same fresh grant loses the sequence check", () => {
    const queued = create();
    assert.ok(claimLease(db, queued, grant, now));
    assert.equal(claimLease(db, queued, grant, now), null);
    assert.equal(readSchedules(db)[0].sequence, queued.sequence + 1);
  });
  test("one checkout cannot have simultaneous writers across owners", () => {
    const first = create();
    const second = create("d", "f".repeat(32));
    assert.ok(claimLease(db, first, grant, now));
    assert.equal(claimLease(db, second, { ...grant, owner: second.owner }, now), null);
  });
  test("completion preserves a concurrent pause without repeating the operation", () => {
    const running = claimLease(db, create(), grant, now)!;
    const paused = saveSchedule(db, running, { ...running, paused: true })!;
    const finished = finishLease(
      db,
      running,
      { status: "completed", tokens: 3, credits: 1 },
      now + 50
    );
    assert.ok(finished?.paused);
    assert.equal(finished.sequence, paused.sequence + 1);
    assert.equal(finished.last?.tokens, 3);
    assert.equal(finishLease(db, running, { status: "completed" }, now + 60), null);
    assert.equal(readSchedules(db)[0].history.length, 1);
  });
  test("an expired, revised or replaced lease cannot finish on a stale snapshot", () => {
    const running = claimLease(db, create(), grant, now)!;
    assert.equal(finishLease(db, running, { status: "completed" }, now + 120000), null);
    const changed = saveSchedule(db, running, { ...running, revision: 2 })!;
    assert.equal(finishLease(db, running, { status: "completed" }, now + 10), null);
    saveSchedule(db, changed, { ...changed, lease: { ...changed.lease!, id: "f".repeat(32) } });
    assert.equal(finishLease(db, changed, { status: "completed" }, now + 10), null);
    assert.equal(readSchedules(db)[0].last, null);
  });
  test("legacy paused review records fence the checkout until explicitly released", () => {
    const running = claimLease(db, create(), grant, now)!;
    const held = finishLease(db, running, { status: "interrupted", reason: "review" }, now + 50)!;
    db.prepare("UPDATE jobs SET config=json_remove(config,'$.review') WHERE id=?").run(held.id);
    const legacy = readSchedules(db)[0];
    assert.ok(legacy.review);
    const pending = create("e");
    assert.equal(claimLease(db, pending, grant, now), null);
    saveSchedule(db, legacy, { ...legacy, review: null, paused: false });
    assert.ok(claimLease(db, pending, grant, now));
  });
});
