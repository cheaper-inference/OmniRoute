/**
 * A team budget window is [budgetResetAt - duration, budgetResetAt). Shortening
 * the duration while keeping the old reset instant moved the window into the
 * future, where it summed no spend.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-team-budget-duration-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const teams = await import("../../src/lib/db/teams.ts");

const DAY_MS = 24 * 60 * 60 * 1000;

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("shortening the duration keeps the current window aligned to the established cadence", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: new Date("2026-12-01T00:00:00.000Z") });
  const team = teams.createTeam({ name: "Shortened", maxBudgetUsd: 5, budgetDuration: "30d" });

  t.mock.timers.setTime(Date.parse("2026-12-01T12:00:00.000Z"));
  const updated = teams.updateTeam(team.id, { budgetDuration: "1d" });

  assert.equal(updated?.budgetDuration, "1d");
  assert.equal(updated.budgetResetAt, "2026-12-02T00:00:00.000Z");
  assert.equal(teams.getTeamBudgetWindowStart(updated), "2026-12-01T00:00:00.000Z");
});

test("a shorter duration that still covers the present keeps the reset instant", () => {
  const team = teams.createTeam({ name: "Still covered", maxBudgetUsd: 5, budgetDuration: "30d" });
  const resetAt = new Date(Date.now() + 3 * DAY_MS).toISOString();
  core
    .getDbInstance()
    .prepare("UPDATE teams SET budget_reset_at = ? WHERE id = ?")
    .run(resetAt, team.id);

  const updated = teams.updateTeam(team.id, { budgetDuration: "7d" });

  assert.equal(updated?.budgetResetAt, resetAt);
});

test("a stored future window is realigned to its cadence when the budget is read", () => {
  const team = teams.createTeam({ name: "Stored", maxBudgetUsd: 5, budgetDuration: "1d" });
  const nowMs = Date.now();
  const futureResetAt = new Date(nowMs + 28.5 * DAY_MS).toISOString();
  core
    .getDbInstance()
    .prepare("UPDATE teams SET budget_reset_at = ? WHERE id = ?")
    .run(futureResetAt, team.id);

  const advanced = teams.advanceTeamBudgetWindow(teams.getTeam(team.id)!, nowMs);

  assert.equal(advanced.budgetResetAt, new Date(nowMs + DAY_MS / 2).toISOString());
  assert.equal(teams.getTeam(team.id)?.budgetResetAt, advanced.budgetResetAt);
  assert.equal(
    teams.getTeamBudgetWindowStart(advanced),
    new Date(nowMs - DAY_MS / 2).toISOString()
  );
});
