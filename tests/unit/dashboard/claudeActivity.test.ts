import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { readLauncherActivity } from "../../../src/lib/orchestration/launcherActivity.ts";
import {
  applyActivities,
  blankInbox,
} from "../../../src/app/(dashboard)/dashboard/orchestration/model/activityInbox.ts";

const owner = "a".repeat(32);
const sample = {
  version: 1,
  kind: "checklist",
  id: "3d974ac0-588a-4704-a177-c75c4cf1ddca",
  at: 1800000000000,
  revision: 1,
  state: "waiting",
  reason: "decision_required",
  completedSteps: 1,
} as const;

test("the local plugin handoff queues only linked summaries while the dashboard is disconnected", async () => {
  const dir = mkdtempSync(join(tmpdir(), "offline inbox-"));
  try {
    const launch = spawnSync(
      process.execPath,
      [
        "--import",
        import.meta.resolve(process.execArgv.includes("tsx") ? "tsx" : "tsx/esm"),
        "--input-type=module",
        "-e",
        [
          "const {publishClaudeActivity}=await import(process.env.ACTIVITY_MODULE)",
          "const sample=JSON.parse(process.env.SAMPLE)",
          "publishClaudeActivity(process.cwd(),process.env.OWNER,sample)",
          "publishClaudeActivity(process.cwd(),process.env.OWNER,{...sample,kind:'delegation',reason:'pending'})",
        ].join("\n"),
      ],
      {
        cwd: dir,
        env: {
          ...process.env,
          OWNER: owner,
          SAMPLE: JSON.stringify(sample),
          ACTIVITY_MODULE: new URL(
            "../../../src/lib/orchestration/claudeActivity.ts",
            import.meta.url
          ).href,
        },
        encoding: "utf8",
        timeout: 10000,
      }
    );
    assert.equal(launch.status, 0, launch.stderr);
    assert.equal(launch.stdout, "");
    const events = readLauncherActivity(dir, owner);
    assert.equal(events.length, 2);
    assert.equal(new Set(events.map((row) => row.runId)).size, 2);
    const inbox = applyActivities(
      blankInbox(owner),
      events.map((row) => ({ ...row, source: "launcher" }))
    );
    assert.ok(inbox.items.every((row) => row.unread && row.status === "waiting_input"));
    assert.deepEqual(readLauncherActivity(dir, "b".repeat(32)), []);
    const path = join(dir, "launch", "activity", owner + ".json");
    if (process.platform !== "win32") assert.equal(statSync(path).mode & 0o077, 0);

    const { publishClaudeActivity } =
      await import("../../../src/lib/orchestration/claudeActivity.ts");
    const before = readFileSync(path);
    for (const key of [
      "owner",
      "cwd",
      "prompt",
      "question",
      "answer",
      "command",
      "proof",
      "session",
    ]) {
      assert.throws(() =>
        publishClaudeActivity(dir, owner, { ...sample, revision: 2, [key]: "private" })
      );
    }
    assert.throws(() => publishClaudeActivity(dir, "../other", sample));
    assert.throws(() =>
      publishClaudeActivity(dir, owner, { ...sample, revision: 2, state: "verified" })
    );
    assert.deepEqual(readFileSync(path), before);
    publishClaudeActivity(dir, owner, {
      ...sample,
      kind: "delegation",
      revision: 2,
      state: "handed_back",
      reason: "review",
    });
    assert.equal(readLauncherActivity(dir, owner)[0].status, "handed_back");
    publishClaudeActivity(dir, owner, {
      ...sample,
      kind: "delegation",
      revision: 3,
      reason: "pending",
    });
    assert.equal(readLauncherActivity(dir, owner)[0].status, "handed_back");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("checklist pauses, child waits, denials, cancellations and proof changes remain distinct", async () => {
  const { publishClaudeActivity } =
    await import("../../../src/lib/orchestration/claudeActivity.ts");
  const dir = mkdtempSync(join(tmpdir(), "checklist-"));
  try {
    let inbox = blankInbox(owner);
    let revision = 0;
    for (const [state, reason, status] of [
      ["paused", "user_paused", "paused"],
      ["waiting", "pending_work", "running"],
      ["waiting", "decision_required", "waiting_input"],
      ["blocked", "permission_denied", "blocked"],
      ["verified", "all_verified", "completed"],
      ["active", "resumed", "running"],
      ["cancelled", "cancelled", "cancelled"],
      ["active", "resumed", "cancelled"],
    ]) {
      const denials = revision >= 3 ? 1 : 0;
      publishClaudeActivity(dir, owner, {
        ...sample,
        revision: ++revision,
        state,
        reason,
        denials,
        tokens: 12,
      });
      const events = readLauncherActivity(dir, owner);
      assert.equal(events.length, 1);
      assert.equal(events[0].status, status);
      inbox = applyActivities(inbox, [{ ...events[0], source: "launcher" }]);
      assert.equal(inbox.items[0].status, status);
      assert.equal(inbox.items[0].denials, denials);
      assert.equal(inbox.items[0].result?.tokens, 12);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
