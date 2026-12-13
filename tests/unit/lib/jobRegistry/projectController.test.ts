import { test } from "node:test";
import { strict as assert } from "node:assert";
import { spawnSync } from "node:child_process";
import { installController } from "../../../helpers/scheduledClaude.ts";
import { mkdtempSync, rmSync, readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { buildSafeCliLaunchEnv } from "../../../../bin/cli/launch-env.mjs";
import { run } from "../../../../src/lib/jobRegistry/projectProcess.ts";

test("the local Claude controller checks without a task, rebinds every step and blocks an over-cap follow-up", async (t) => {
  const folder = mkdtempSync(join(tmpdir(), "controller فارسی "));
  t.after(() => rmSync(folder, { force: true, recursive: true }));
  const script = await installController(folder);
  const workspace = join(folder, "Project 日本語");
  mkdirSync(workspace);
  const events = join(workspace, "events");
  writeFileSync(join(workspace, "tsconfig.json"), "not a launcher config");
  const request = {
    version: 1,
    owner: "c".repeat(32),
    id: "b".repeat(32),
    revision: 1,
    model: "cx/example",
    connection: "fixture",
    workspace: "current",
    credits: 1,
    until: Date.now() + 40000,
  };
  const call = (mode: string, run = false) => {
    const input = JSON.stringify(
      run ? { ...request, kind: "run", task: "local check" } : { ...request, kind: "preflight" }
    );
    const args = ["--", script, mode];
    const result = spawnSync(process.execPath, args, {
      cwd: workspace,
      env: buildSafeCliLaunchEnv(),
      encoding: "utf8",
      input,
      timeout: 8000,
    });
    assert.ifError(result.error);
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(result.stdout);
  };
  for (const mode of ["unsupported", "wrong", "paused", "stale", "unbounded"])
    assert.equal(call(mode).approved, false);
  assert.equal(call("ready").approved, true);
  assert.equal(existsSync(events), false);
  assert.equal(call("wrong", true).reason, "permission");
  const child = await run(process.execPath, ["--", script], workspace, request.until, {
    request: { ...request, kind: "run", task: "local check" },
    authorize: (pid) => pid > 0,
  });
  assert.equal(child.status, 0);
  const final = JSON.parse(child.stdout);
  assert.equal(final.status, "blocked");
  assert.equal(final.reason, "budget");
  assert.equal(final.credits, 0.6);
  assert.equal(final.tokens, 3);
  assert.equal(readFileSync(events, "utf8"), "reserve 0.7\nstep\nsettled 0.6\n");
  assert.equal(call("later", true).reason, "paused");
});
