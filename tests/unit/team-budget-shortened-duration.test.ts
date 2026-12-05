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

test("shortening the duration keeps the window around the present", () => {
  const team = teams.createTeam({ name: "Shortened", maxBudgetUsd: 5, budgetDuration: "30d" });

  const before = Date.now();
  const updated = teams.updateTeam(team.id, { budgetDuration: "1d" });
  const after = Date.now();

  assert.equal(updated?.budgetDuration, "1d");
  const resetAtMs = Date.parse(updated?.budgetResetAt ?? "");
  assert.ok(resetAtMs >= before + DAY_MS && resetAtMs <= after + DAY_MS);
  const windowStartMs = Date.parse(teams.getTeamBudgetWindowStart(updated!) ?? "");
  assert.ok(windowStartMs <= after, "the window has already started");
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

test("a stored window that lies in the future is restarted when the budget is read", () => {
  const team = teams.createTeam({ name: "Stored", maxBudgetUsd: 5, budgetDuration: "1d" });
  const nowMs = Date.now();
  const futureResetAt = new Date(nowMs + 29 * DAY_MS).toISOString();
  core
    .getDbInstance()
    .prepare("UPDATE teams SET budget_reset_at = ? WHERE id = ?")
    .run(futureResetAt, team.id);

  const advanced = teams.advanceTeamBudgetWindow(teams.getTeam(team.id)!, nowMs);

  assert.equal(advanced.budgetResetAt, new Date(nowMs + DAY_MS).toISOString());
  assert.equal(teams.getTeam(team.id)?.budgetResetAt, advanced.budgetResetAt);
  assert.equal(teams.getTeamBudgetWindowStart(advanced), new Date(nowMs).toISOString());
});
