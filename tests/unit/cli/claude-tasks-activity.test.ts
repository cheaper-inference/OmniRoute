import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { fixture } from "./_helpers/claudeTaskFixture.ts";

const owner = "a".repeat(32);
const ask = {
  tool_name: "AskUserQuestion",
  tool_input: { question: "private question" },
  tool_use_id: "ask",
};
const question = { ...ask, tool_response: { answer: "private answer" } };
const edit = { tool_name: "Write", tool_input: { file_path: "private.txt" }, tool_use_id: "edit" };
function holds(dir: string) {
  const folder = join(dir, "desktop-activity");
  return existsSync(folder)
    ? readdirSync(folder).filter((name) => name.startsWith("checklist-"))
    : [];
}

test("E2 a checklist holds desktop restarts through tool handback, unresolved decisions and cancellation", (t) => {
  const f = fixture(t);
  f.act("persist", "One | wrote=private.txt");
  assert.deepEqual(holds(f.dir), []);
  f.event("PreToolUse", ask);
  const initial = holds(f.dir);
  assert.equal(initial.length, 1);
  f.event("SessionStart", { source: "compact" });
  f.event("PostToolUseFailure", { ...ask, error: "Question unavailable" });
  assert.deepEqual(holds(f.dir), initial);
  f.act("resume", "--unblock=R1");
  assert.deepEqual(holds(f.dir), []);
  f.event("PreToolUse", edit);
  f.local("cancel:" + f.local().runId);
  assert.equal(holds(f.dir).length, 1);
  f.event("PostToolUse", { ...edit, tool_use_id: "unrelated" });
  assert.equal(holds(f.dir).length, 1);
  f.event("PostToolUse", { ...edit, tool_response: { filePath: "private.txt" } });
  assert.deepEqual(holds(f.dir), []);
  assert.equal(f.local().state, "cancelled");
  assert.equal(f.local().verified, 0);
});

test("E2 an unconfirmed cancelled tool keeps its hold until explicit local reconciliation", (t) => {
  const f = fixture(t);
  f.act("persist", "One");
  f.event("PreToolUse", edit);
  const id = f.local().runId;
  f.local("cancel:" + id);
  assert.equal(f.act("persist", "Different").decision, "block");
  assert.throws(() => f.local("reconciled:other"));
  f.local("reconciled:" + id);
  assert.deepEqual(holds(f.dir), []);
  assert.equal(f.local().state, "cancelled");
  assert.equal(f.act("persist", "Different").decision, undefined);
});

test("E2 live or unknown restart owners prevent new tool admission and leave no false hold", (t) => {
  const f = fixture(t);
  const folder = join(f.dir, "desktop-restart");
  mkdirSync(folder);
  const file = join(folder, process.pid + "-" + crypto.randomUUID());
  writeFileSync(file, "", "utf8");
  f.act("persist", "One");
  const reply = f.event("PreToolUse", ask);
  assert.deepEqual(reply.hookSpecificOutput, {
    hookEventName: "PreToolUse",
    permissionDecision: "deny",
    permissionDecisionReason: "The desktop may be restarting. Resume after it is idle.",
  });
  assert.equal(f.local().reason, "desktop_restart");
  assert.equal(f.local().pendingTools, 0);
  assert.deepEqual(holds(f.dir), []);
  unlinkSync(file);
  writeFileSync(join(folder, "unknown"), "", "utf8");
  f.act("resume");
  assert.equal(f.event("PreToolUse", ask).hookSpecificOutput?.hookEventName, "PreToolUse");
  assert.deepEqual(holds(f.dir), []);
  unlinkSync(join(folder, "unknown"));
  f.act("resume");
  f.event("PreToolUse", ask);
  assert.equal(f.local().pendingTools, 1);
  assert.equal(holds(f.dir).length, 1);
  f.event("PostToolUse", question);
  assert.deepEqual(holds(f.dir), []);
});

function install(dir: string) {
  const root = fileURLToPath(new URL("../../../", import.meta.url));
  const pkg = join(dir, "fixture package", "node_modules", "omniroute");
  const relative = "bin/cli/claude-tasks";
  const plugin = join(pkg, relative);
  cpSync(join(root, relative), plugin, { recursive: true });
  symlinkSync(resolve(root, "node_modules"), join(pkg, "node_modules"), "junction");
  const api = join(pkg, "src/lib/orchestration");
  mkdirSync(api, { recursive: true });
  copyFileSync(
    new URL("./_helpers/claudeActivityFixture.ts", import.meta.url),
    join(api, "nested.ts")
  );
  writeFileSync(
    join(api, "claudeActivity.ts"),
    'export { publishClaudeActivity } from "./nested.ts";\n',
    "utf8"
  );
  writeFileSync(join(pkg, "package.json"), JSON.stringify({ type: "module" }), "utf8");
  return join(plugin, "run.mjs");
}

test(
  "D2 the real hook sends only linked v1 summaries and retries while the dashboard is offline",
  { timeout: 40000 },
  (t) => {
    const f = fixture(t);
    const plugin = install(f.dir);
    const file = join(f.dir, "activity.json");
    let prompt = 0;
    const send = (name: string, payload: object, link = owner) => {
      const child = spawnSync(process.execPath, [plugin], {
        input: JSON.stringify({
          session_id: "s1",
          cwd: f.project,
          prompt_id: "p" + prompt,
          hook_event_name: name,
          ...payload,
        }),
        cwd: f.project,
        timeout: 6000,
        encoding: "utf8",
        env: {
          PATH: process.env.PATH,
          TMPDIR: process.env.TMPDIR,
          SystemRoot: process.env.SystemRoot,
          OMNIROUTE_CLAUDE_TASKS_DIR: f.dir,
          OMNIROUTER_SESSION_ID: "launch-a",
          OMNIROUTE_ACTIVITY_OWNER: link,
        },
      });
      assert.equal(child.status, 0);
      assert.doesNotMatch(child.stderr, /private|launch-a|activity.json/);
      return JSON.parse(child.stdout);
    };
    const command = (name: string, command_args = "", link = owner) =>
      send(
        "UserPromptExpansion",
        {
          expansion_type: "slash_command",
          command_source: "plugin",
          command_name: "omniroute:" + name,
          prompt_id: "p" + ++prompt,
          command_args,
        },
        link
      );
    const read = () => {
      const encoded = readFileSync(file, "utf8");
      assert.doesNotMatch(encoded, /private|launch-a|\.txt|question|answer/);
      const parsed = JSON.parse(encoded);
      assert.equal(parsed.owner, owner);
      assert.equal(parsed.input.version, 1);
      assert.equal(parsed.input.id, f.local().runId);
      assert.equal(parsed.input.kind, "checklist");
      return parsed.input;
    };
    command("persist", "private task | wrote=private.txt", "");
    assert.equal(existsSync(file), false);
    command("cancel");
    assert.equal(existsSync(file), false);
    command("persist", "private task | wrote=private.txt");
    assert.equal(existsSync(file), true);
    send("PreToolUse", ask);
    assert.equal(read().reason, "decision_required");
    assert.equal(read().state, "waiting");
    send("PostToolUse", question);
    assert.equal(read().state, "active");
    send("PreToolUse", edit);
    send("PermissionDenied", edit);
    send("PermissionDenied", edit);
    assert.equal(read().reason, "permission_denied");
    assert.equal(read().denials, 1);
    const offline = join(f.dir, "offline");
    writeFileSync(offline, "", "utf8");
    command("pause");
    assert.equal(f.local().state, "paused");
    assert.equal(read().state, "blocked");
    unlinkSync(offline);
    command("status", "", "b".repeat(32));
    assert.equal(read().state, "blocked");
    command("status");
    assert.equal(read().state, "paused");
    command("cancel");
    assert.equal(read().state, "cancelled");
    command("persist", "Review");
    command("resume", "--accept=R1");
    send("Stop", {});
    assert.equal(read().state, "verified");
    assert.equal(read().reason, "all_verified");
    assert.equal(read().completedSteps, 1);
  }
);

test("D2 saved checklist settings forward only the validated, opted-in inbox owner", async (t) => {
  const f = fixture(t);
  const { createIo, prepareLaunch } =
    await import("../../../bin/cli/launch/core/pipeline/setup.mjs");
  const { default: adapter } = await import("../../../bin/cli/launch/adapters/claude.mjs");
  const { fixtureCtx } = await import("./launch/_helpers/fixtureCtx.mjs");
  const file = join(f.dir, "claude-tasks", "preference.json");
  writeFileSync(file, JSON.stringify({ enabled: true }), "utf8");
  for (const [link, flags, expected] of [
    [owner, {}, owner],
    [owner, { persistentTasks: false }, undefined],
    ["bad-owner", {}, undefined],
  ] as const) {
    const io = createIo(flags, {
      env: { OMNIROUTE_ACTIVITY_OWNER: link },
      dataDir: f.dir,
      cwd: f.project,
      registry: { get: () => adapter },
      loadPreferences: () => ({}),
      resolveContext: () => null,
    });
    const prepared = await prepareLaunch("claude", io);
    const ctx = fixtureCtx({
      tool: "claude",
      version: "2.1.346",
      viewSpec: adapter.capabilities.modelList.view,
      settings: prepared.settings,
    });
    const planned = adapter.plan(ctx);
    assert.equal(planned.env.set.OMNIROUTE_ACTIVITY_OWNER, expected);
    assert.doesNotMatch(JSON.stringify(planned.argv), new RegExp(owner));
    assert.equal(
      adapter.plan({ ...ctx, gateway: { ...ctx.gateway, origin: "remote" } }).env.set
        .OMNIROUTE_ACTIVITY_OWNER,
      undefined
    );
  }
  assert.equal(JSON.parse(readFileSync(file, "utf8")).enabled, true);
});

test("A4 native /goal uses a separate session with no checklist Stop hook", async () => {
  const { default: adapter } = await import("../../../bin/cli/launch/adapters/claude.mjs");
  const { fixtureCtx } = await import("./launch/_helpers/fixtureCtx.mjs");
  const ctxFor = (overrides: Parameters<typeof fixtureCtx>[0]) =>
    fixtureCtx({
      tool: "claude",
      viewSpec: adapter.capabilities.modelList.view,
      ...overrides,
    });
  for (const args of [
    ["-p", "/goal confirm the result"],
    ["--print", "--max-turns", "3", "--", "/goal confirm the result"],
    ["/goal confirm the result"],
  ]) {
    const ctx = ctxFor({ version: "2.1.346", args });
    const native = adapter.plan(ctx);
    assert.deepEqual(native.argv.slice(-args.length), args);
    assert.ok(!native.argv.includes("--plugin-dir"));
    const withChecklist = {
      ...ctx,
      settings: { ...ctx.settings, taskPlugin: { path: "/test/plugin", dataDir: "/test/data" } },
    };
    assert.throws(() => adapter.plan(withChecklist), /\/goal.*--no-persistent-tasks/);
  }
  const ordinary = ctxFor({
    version: "2.1.346",
    args: ["-p", "Describe /goal examples"],
    settings: { taskPlugin: { path: "/test/plugin", dataDir: "/test/data" } },
  });
  assert.ok(adapter.plan(ordinary).argv.includes("--plugin-dir"));
});
