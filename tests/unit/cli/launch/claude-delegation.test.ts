import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readdirSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { withDelegationActivity } from "../../../../bin/cli/launch/core/pipeline/execute-step.mjs";
import { join } from "node:path";

import adapter from "../../../../bin/cli/launch/adapters/claude.mjs";
import { buildLaunchFlags } from "../../../../bin/cli/launch/command/flags.mjs";
import { createIo, prepareLaunch } from "../../../../bin/cli/launch/core/pipeline/setup.mjs";
import {
  nativeRoute,
  type BindingV1,
} from "../../../../bin/cli/claude-delegation/hooks/ownership.ts";
import {
  READ_ONLY,
  canFinish,
  cancel,
  claim,
  objectives,
  phase,
  readQuestion,
  reportReader,
  type Task,
} from "../../../../bin/cli/claude-delegation/hooks/task.ts";
import { fixtureCtx } from "./_helpers/fixtureCtx.mjs";

const direct = "cx/test-model";
const rows = [{ id: direct, kind: "model", capabilities: ["tool_calling"] }];
const version = "2.1.346";
const settings = {
  delegationPlugin: "C:\\Program Files\\Portable\\نمونه پروژه\\claude-delegation",
};
const basic = { tool: "claude", rows, version };

test("plain max never starts the plugin and opt-in changes only the launch arguments", () => {
  const normal = adapter.plan(fixtureCtx({ ...basic, args: ["--effort", "max"] }));
  const delegated = adapter.plan(fixtureCtx({ ...basic, settings }));
  assert.ok(!normal.argv.includes("--plugin-dir"));
  assert.deepEqual(delegated.argv, [...normal.argv, "--plugin-dir", settings.delegationPlugin]);
  assert.deepEqual(delegated.tempFiles, normal.tempFiles);
  assert.deepEqual(delegated.env, normal.env);
  assert.ok(delegated.notes.some((n: string) => n.includes("extra token")));
  assert.doesNotMatch(
    JSON.stringify(delegated),
    /multi_agent|parallel_tool_calls|reasoning.effort|ultra/i
  );
});

test("delegation preserves passthrough and refuses a second continuation owner", () => {
  const args = ["--verbose", "--", "Use --effort in the help text"];
  const plan = adapter.plan(fixtureCtx({ ...basic, settings, args }));
  assert.deepEqual(plan.argv.slice(-args.length - 4), [
    "--effort",
    "max",
    "--plugin-dir",
    settings.delegationPlugin,
    ...args,
  ]);
  const taskPlugin = { path: "/tasks", dataDir: "/profile" };
  assert.throws(
    () => adapter.plan(fixtureCtx({ ...basic, settings: { ...settings, taskPlugin } })),
    /persistent tasks/i
  );
  for (const extra of [{ persistentTasks: true }, { taskControl: "status" }]) {
    assert.throws(
      () => buildLaunchFlags("claude", [], { maxDelegation: true, ...extra }),
      /max-delegation/
    );
  }
  const { flags } = buildLaunchFlags("claude", [], { maxDelegation: true, persistentTasks: false });
  assert.equal(flags.maxDelegation, true);
});

test("launch resolves the packaged plugin independently of workspace and keeps direct selection", async () => {
  const { flags } = buildLaunchFlags("claude", [], { maxDelegation: true, model: direct });
  const io = createIo(flags, {
    registry: { get: () => adapter },
    env: {},
    cwd: "/elsewhere",
    resolveContext: () => undefined,
    loadPreferences: () => ({}),
    readToolDefaults: () => ({}),
    readLastLaunch: () => ({}),
  });
  const launch = await prepareLaunch("claude", io);
  const plugin = launch.settings.delegationPlugin;
  assert.equal(launch.flagModel, direct);
  for (const path of [".claude-plugin/plugin.json", "hooks/hooks.json", "hooks/register.mts"]) {
    assert.ok(existsSync(join(plugin, path)));
  }
});

test("version, tool, gateway owner and interactive checks fail closed", async () => {
  for (const incompatible of [
    { version: "" },
    { version: "2.1.345" },
    { model: null },
    { args: ["--bare"] },
    { args: ["--safe-mode"] },
    { args: ["--plugin-dir", "/plugin"] },
    { passthroughJson: { "--settings": { allowManagedHooksOnly: true } } },
    { args: ["-p"] },
    { args: ["--model=another"] },
    { passthroughJson: { "--settings": { disableAllHooks: true } } },
    { rows: [{ ...rows[0], kind: "combo" }] },
    { rows: [{ ...rows[0], kind: "auto" }] },
  ]) {
    assert.throws(
      () => adapter.plan(fixtureCtx({ ...basic, settings, ...incompatible })),
      /Max \+ delegation|direct model/
    );
  }
  const io = createIo(
    { maxDelegation: true },
    { registry: { get: () => ({ ...adapter, id: "other" }) } }
  );
  await assert.rejects(prepareLaunch("other", io), /requires interactive Claude Code/);
});

function binding(): BindingV1 {
  return {
    version: 1,
    binding: { profileId: "p", status: "observed" },
    expectedRevision: 1,
    capabilities: {
      transport: "authenticated-http",
      availability: "available",
      modes: ["native", "gateway"],
      budgetModes: ["native-prompt-enforcement"],
      sameInferenceCredentialRequired: true,
    },
    profile: {
      profileId: "p",
      revision: 1,
      ownerMode: "native",
      nativeRoleAliases: { planner: "A", executor: "B", reviewer: "C" },
      childRouting: { mode: "explicit-role-aliases" },
      budget: { mode: "native-prompt-enforcement" },
    },
    remaining: { upstreamCalls: 3, concurrentAttempts: 3 },
  };
}

test("v1 role handoff uses the observed profile and the shared budget, never a second owner", () => {
  const options = binding();
  assert.equal(nativeRoute(direct, 3), direct);
  assert.equal(nativeRoute(direct, 3, options), "B");
  options.profile.childRouting = { mode: "configured-leaf", alias: "D" };
  assert.equal(nativeRoute(direct, 3, options), "D");
  options.profile.childRouting = { mode: "inherit-requested-route" };
  assert.equal(nativeRoute(direct, 3, options), direct);
  assert.equal(nativeRoute(direct, 4, options), undefined);
  assert.equal(nativeRoute(direct, 3, { ...options, remaining: undefined }), undefined);
  assert.equal(nativeRoute(direct, 3, { ...options, expectedRevision: 4 }), undefined);
  options.profile.ownerMode = "gateway";
  assert.equal(nativeRoute(direct, 3, options), undefined);
  options.profile.ownerMode = "native";
  options.binding.status = "pending";
  assert.equal(nativeRoute(direct, 3, options), undefined);
});

const request = { question: "Which scope?", options: ["Tests", "Source"] };
function waiting(): Task {
  const task: Task = {
    owner: "launch",
    root: "/repo",
    session: "chat",
    model: direct,
    task: 1,
    readers: [1, 2, 3].map((slot) => ({
      id: "a" + slot,
      slot,
      state: "running",
      startedAt: 0,
      revision: 1,
    })),
  };
  reportReader(task.readers[0], "completed", JSON.stringify(request), 1000);
  return task;
}

test("one waiting reader permits independent siblings but keeps dependent edits on hold", () => {
  const task = waiting();
  const [first, second, third] = task.readers;
  assert.equal(phase(task), "Awaiting your answer · /omni-questions");
  assert.equal(reportReader(second, "completed", "Tests at example.ts:7", 1200), true);
  assert.equal(reportReader(third, "failed", "", 1200), true);
  assert.equal(canFinish(task), false);
  const reloaded = JSON.parse(JSON.stringify(task)) as Task;
  assert.deepEqual(reloaded.readers[0].question, request);
  assert.equal(claim(task, reloaded, reloaded.readers[0], "tool-1", "Source"), true);
  assert.equal(claim(task, reloaded, reloaded.readers[0], "tool-2", "Tests"), false);
  assert.equal(first.toolCall, "tool-1");
  assert.equal(first.question, undefined);
  assert.equal(reportReader(first, "completed", "Report", 1600), true);
  assert.equal(canFinish(task), false);
  assert.equal(reportReader(second, "completed", "Duplicate", 1900), false);
  assert.equal(second.endedAt, 1200);
});

test("scoped answers reject mismatches, permission-shaped questions and replies after cancellation", () => {
  const task = waiting();
  const saved = structuredClone(task);
  const reader = saved.readers[0];
  for (const mismatch of [
    { session: "other" },
    { owner: "else" },
    { task: 99 },
    { root: "/other" },
    { model: "changed" },
  ]) {
    assert.equal(claim(task, { ...saved, ...mismatch }, reader, "ask", "Tests"), false);
  }
  for (const wrong of [{ id: "a2" }, { slot: 3 }, { revision: 9 }]) {
    assert.equal(claim(task, saved, { ...reader, ...wrong }, "ask", "Tests"), false);
  }
  assert.equal(claim(task, saved, reader, "", "Tests"), false);
  assert.equal(claim(task, saved, reader, "call", "unlisted"), false);
  assert.equal(cancel(task), true);
  assert.equal(claim(task, saved, reader, "call", "Tests"), false);
  assert.equal(reportReader(task.readers[1], "completed", "late", 2000), false);
  assert.equal(canFinish(task), false);
  assert.ok(!JSON.stringify(task).includes("Which scope"));
  assert.equal(readQuestion(JSON.stringify({ ...request, permission: true })), undefined);
  assert.equal(
    readQuestion(JSON.stringify({ ...request, question: "Grant permission?" })),
    undefined
  );
  assert.equal(readQuestion(JSON.stringify({ ...request, options: ["a", "a"] })), undefined);
});

test("reader scope excludes writes, commands, recursive fan-out and unbounded work", () => {
  assert.deepEqual(READ_ONLY, ["Read", "Glob", "Grep"]);
  assert.deepEqual(objectives("A | B | C"), ["A", "B", "C"]);
  for (const invalid of ["A", "A|A", "A||C", "A|B|C|D", "A|" + "x".repeat(601)])
    assert.equal(objectives(invalid), undefined);
  const task = waiting();
  assert.equal(reportReader(task.readers[1], "denied", "", 1200), true);
  assert.equal(reportReader(task.readers[1], "completed", "late", 1500), false);
  assert.equal(task.readers[1].state, "denied");
});

// A local CLI can additionally exercise Claude Code's real hook dispatcher.
// The native test kit simulates client events, permissions and model replies.
if (process.env.CLAUDE_CODE_TEST_BINARY) {
  test("native plugin dispatcher handles grouped work, reload, racing replies, retry and denial", async (t) => {
    const { mkdtempSync, cpSync, copyFileSync, rmSync } = await import("node:fs");

    const { fileURLToPath } = await import("node:url");
    const { execFileSync } = await import("node:child_process");
    const dir = mkdtempSync(join(tmpdir(), "omni-reader-"));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const plugin = join(dir, "plugin");
    cpSync(
      fileURLToPath(new URL("../../../../bin/cli/claude-delegation/", import.meta.url)),
      plugin,
      { recursive: true }
    );
    copyFileSync(
      new URL("./_fixtures/delegation-client.mts", import.meta.url),
      join(plugin, "client.test.ts")
    );
    const binary = process.env.CLAUDE_CODE_TEST_BINARY;
    assert.ok(binary);
    for (const check of ["validate", "test"]) {
      execFileSync(binary, ["plugin", check, plugin], {
        env: {
          PATH: process.env.PATH,
          HOME: dir,
          CLAUDE_CONFIG_DIR: join(dir, "config"),
          CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1",
        },
        cwd: dir,
        timeout: 60000,
        stdio: "pipe",
      });
    }
  });
}

test("desktop idle detection covers a waiting local child and cleans only its own marker", async (t) => {
  const dataDir = mkdtempSync(join(tmpdir(), "delegation-activity-"));
  t.after(() => rmSync(dataDir, { force: true, recursive: true }));
  const options = { flags: { maxDelegation: true }, dataDir };
  const local = { gateway: { origin: "external-local" } };
  const dir = join(dataDir, "desktop-activity");
  await withDelegationActivity(options, { gateway: { origin: "remote" } }, async () =>
    assert.ok(!existsSync(dir))
  );
  await withDelegationActivity({ ...options, flags: {} }, local, async () =>
    assert.ok(!existsSync(dir))
  );
  await withDelegationActivity(options, local, async () => {
    const own = readdirSync(dir);
    assert.equal(own.length, 1);
    assert.match(own[0], new RegExp("^delegation-" + process.pid + "-[a-f0-9-]{36}$"));
    assert.equal(statSync(join(dir, own[0])).size, 0);
    await assert.rejects(
      withDelegationActivity(options, local, async () => {
        assert.equal(readdirSync(dir).length, 2);
        throw new Error("Child launch refused");
      }),
      /launch refused/
    );
    assert.deepEqual(readdirSync(dir), own);
  });
  assert.deepEqual(readdirSync(dir), []);
});
