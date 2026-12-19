import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { start } from "../../../../bin/cli/claude-delegation/hooks/work.mts";
import {
  cancel,
  readQuestion,
  reportReader,
  READER,
  type Reader,
  type Task,
} from "../../../../bin/cli/claude-delegation/hooks/task.ts";
import { register } from "../../../../bin/cli/claude-delegation/hooks/register.mts";
import {
  delegationEnvironment,
  withDelegationActivity,
} from "../../../../bin/cli/launch/core/pipeline/execute-step.mjs";
import { buildLaunchFlags } from "../../../../bin/cli/launch/command/flags.mjs";

function fixture() {
  let saved: Task | undefined,
    version = 0,
    fail = 2;
  const agents: {
    id: string;
    description: string;
    type: string;
    spawnedBy: string;
    status: string;
    model: string;
  }[] = [];
  const intents: string[][] = [];
  const env: Record<string, string> = {
    OMNIROUTER_SESSION_ID: "owner",
    CLAUDE_CODE_SUBAGENT_MODEL: "cx/test",
  };
  const handlers = new Map<string, Function>();
  const calls: string[] = [];
  let confirmations = 0;
  const profile = {
    profileId: "primary",
    revision: 4,
    ownerMode: "native",
    nativeRoleAliases: { executor: "cx/reader" },
    roles: { executor: { primaryStepId: "executor-step" } },
    childRouting: { mode: "explicit-role-aliases" },
    budget: { mode: "native-prompt-enforcement" },
  };
  const remaining = { upstreamCalls: 3, concurrentAttempts: 3 };
  const host = {
    env: { get: async (name: string) => env[name] },
    plugin: { name: "omniroute-delegation" },
    session: {
      model: async () => "cx/test",
      root: async () => "/repo",
      id: async () => "session",
      usage: async () => ({ rateLimits: [] }),
    },
    command: { register: async () => ({}) },
    store: {
      get: async () => ({ value: structuredClone(saved), version }),
      set: async (_: string, value: Task, options: { ifVersion: number }) => {
        if (options.ifVersion !== version) return { isSet: false };
        saved = structuredClone(value);
        return { isSet: true, version: ++version };
      },
    },
    clock: { now: async () => 1200 },
    tool: { check: async () => ({ decision: "allow" }) },
    ui: {
      ask: async () => {
        confirmations++;
        return "Start read-only analyses";
      },
      log: () => {},
      status: () => {},
    },
    agent: {
      register: async () => ({ agent: READER }),
      limits: async () => ({ depth: 1, concurrent: 3, isBackgroundEnabled: true }),
      list: async () => structuredClone(agents),
      spawn: async ({ description, model }: { description: string; model: string }) => {
        intents.push(saved!.readers.map((r) => r.state));
        calls.push(model);
        if (calls.length === fail) throw new Error("unknown spawn");
        const id = "reader" + calls.length;
        agents.push({
          id,
          description,
          type: READER,
          spawnedBy: "omniroute-delegation",
          status: "running",
          model,
        });
        return { agentId: id, model };
      },
    },
    mcp: {
      call: async (_: string, name: string, args: { bindingId?: string }) => ({
        structuredContent: args.bindingId
          ? {
              scope: {
                kind: "binding",
                id: args.bindingId,
                state: "active",
                mode: "native-prompt-enforcement",
                maxUpstreamCalls: remaining.upstreamCalls,
                maxConcurrentAttempts: remaining.concurrentAttempts,
                attemptsConsumed: 0,
                attemptsReserved: 0,
                activeLeases: 0,
                maxEstimatedCostUsd: null,
                deadlineAt: null,
              },
              requests: [{ profileId: "primary", profileRevision: profile.revision }],
            }
          : name.endsWith("get_profile")
            ? {
                profile,
                capabilities: {
                  roles: { executor: { targets: [{ stepId: "executor-step" }] } },
                  transport: "authenticated-http",
                  availability: "available",
                  modes: ["native"],
                  budgetModes: ["native-prompt-enforcement"],
                  sameInferenceCredentialRequired: true,
                },
              }
            : { observed: true, profileId: "primary", bindings: [{ bindingId: "current" }] },
      }),
    },
  };
  const on = (event: string, selector: unknown, fn?: Function) => {
    const command = (selector as { command?: string }).command;
    handlers.set(command ? event + ":" + command : event, (fn ?? selector) as Function);
  };
  register(on as Parameters<typeof register>[0]);
  const reload = () =>
    handlers.get("session.start")!(host, { isInteractive: true, surface: "terminal" }, () => ({}));
  const command = async (name: string, args = "") =>
    (
      await handlers.get("command.run:omni-" + name)!(host, {
        command: "omni-" + name,
        args,
        origin: { kind: "composer" },
      })
    ).text;
  return {
    host,
    confirmations: () => confirmations,
    report: (agentId: string, text: string) =>
      handlers.get("agent.report")!(host, { agentId, status: "completed" }, () => ({
        review: "off",
        text,
      })),
    agents,
    calls,
    intents,
    profile,
    remaining,
    env,
    reload,
    command,
    task: () => saved!,
    disableFailure: () => {
      fail = 0;
    },
    run: () => start(host as unknown as Parameters<typeof start>[0], objectives),
  };
}

const objectives = "One | Two | Three";
const question = { question: "کدام برنامه؟", options: ["پیش‌نمایش", "گزارش"] };

async function holdFirstCheck(f: ReturnType<typeof fixture>) {
  await f.reload();
  const entered = Promise.withResolvers<void>();
  const permission = Promise.withResolvers<void>();
  let checks = 0;
  f.host.tool.check = async () => {
    if (++checks > 1) return { decision: "deny" };
    entered.resolve();
    await permission.promise;
    return { decision: "allow" };
  };
  const first = f.command("delegate", objectives);
  await entered.promise;
  return () => {
    permission.resolve();
    return first;
  };
}

test("status and a duplicate request leave the one authorized reader free to start", async () => {
  const f = fixture();
  const allow = await holdFirstCheck(f);
  const before = structuredClone(f.task());
  const status = await f.command("status");
  await f.command("delegate", objectives);
  const after = structuredClone(f.task());
  assert.equal(f.calls.length, 0);
  await allow();
  assert.deepEqual(f.calls, ["cx/test"]);
  assert.equal(f.confirmations(), 1);
  assert.match(status, /Reader 1 · checking/);
  assert.deepEqual(after, before);
  assert.deepEqual(
    f.task().readers.map((r) => r.state),
    ["running", "denied", "unstarted"]
  );
});

test("a permission check error leaves only the affected reader eligible for confirmed resume", async () => {
  const f = fixture();
  f.disableFailure();
  await f.reload();
  let checks = 0;
  f.host.tool.check = async () => {
    if (++checks === 2) throw new Error("permission service unavailable");
    return { decision: "allow" };
  };

  await f.command("delegate", objectives);
  assert.equal(f.calls.length, 1);
  assert.equal(f.confirmations(), 1);
  assert.deepEqual(
    f.task().readers.map((r) => r.state),
    ["running", "unstarted", "unstarted"]
  );
  assert.equal(f.task().readers[1].intent, undefined);
  await f.report("reader1", "Initial analysis finished.");
  const completed = structuredClone(f.task().readers[0]);
  assert.equal(completed.state, "completed");

  await f.command("delegate", objectives);
  assert.equal(f.confirmations(), 2);
  assert.equal(checks, 4);
  assert.equal(f.calls.length, 3);
  assert.deepEqual(f.task().readers[0], completed);
  assert.deepEqual(
    f.task().readers.map((r) => r.state),
    ["completed", "running", "running"]
  );
});

test("cancel while checking prevents dispatch and permits a new confirmed group", async () => {
  const f = fixture();
  const allow = await holdFirstCheck(f);
  await f.command("status");
  await f.command("delegate", objectives);
  await f.command("cancel");
  await allow();
  assert.equal(f.calls.length, 0);
  assert.equal(f.confirmations(), 1);
  f.host.tool.check = async () => ({ decision: "allow" });
  f.disableFailure();
  await f.command("delegate", objectives);
  assert.equal(f.confirmations(), 2);
  assert.equal(f.task().task, 2);
  assert.deepEqual(f.calls, Array(3).fill("cx/test"));
});

test("cancellation winning the dispatch write prevents the stale launch", async () => {
  const f = fixture();
  const allow = await holdFirstCheck(f);
  const save = f.host.store.set;
  f.host.store.set = async (key, value, options) => {
    if (value.readers[0].state === "starting") await f.command("cancel");
    return save(key, value, options);
  };
  await allow();
  assert.equal(f.calls.length, 0);
  assert.ok(f.task().cancelled);
  assert.equal(f.task().readers[0].state, "stopped");
});

test("permission cannot cross a changed reader, profile revision or capacity limit", async () => {
  for (const change of ["task", "slot", "revision", "nonce", "profile", "budget", "capacity"]) {
    const f = fixture();
    f.env.OMNIROUTE_DELEGATION_PROFILE = "primary@4";
    const allow = await holdFirstCheck(f);
    const reader = f.task().readers[0];
    if (change === "task") f.task().task++;
    if (change === "slot") reader.slot++;
    if (change === "revision") reader.revision++;
    if (change === "nonce") reader.intent = "different";
    if (change === "profile") {
      f.profile.revision++;
      f.env.OMNIROUTE_DELEGATION_PROFILE = "primary@5";
    }
    if (change === "budget") f.remaining.upstreamCalls = 2;
    if (change === "capacity")
      f.host.agent.limits = async () => ({ depth: 1, concurrent: 2, isBackgroundEnabled: true });
    await allow();
    assert.equal(f.calls.length, 0, change);
  }
});

test("a concurrent report forces a fresh budget check before the dispatch write can retry", async () => {
  const f = fixture();
  await f.reload();
  f.env.OMNIROUTE_DELEGATION_PROFILE = "primary@4";
  const save = f.host.store.set;
  f.host.store.set = async (key, value, options) => {
    if (value.readers[1].state === "starting" && f.agents[0].status === "running") {
      f.agents[0].status = "completed";
      await f.report(f.agents[0].id, "First report");
      f.remaining.concurrentAttempts = 1;
    }
    return save(key, value, options);
  };
  await f.run();
  assert.deepEqual(f.calls, ["cx/reader"]);
  assert.deepEqual(
    f.task().readers.map((r) => r.state),
    ["completed", "paused", "unstarted"]
  );
});

test("a lost acknowledgement blocks retries after cancellation until the native receipt arrives", async () => {
  const f = fixture();
  await f.reload();
  await f.run();
  await f.command("cancel");
  assert.match(await f.run(), /unconfirmed/);
  assert.equal(f.confirmations(), 1);
  f.agents.push({ ...f.agents[0], id: "delayed", description: f.task().readers[1].intent! });
  await f.command("status");
  assert.equal(f.task().readers[1].id, "delayed");
  assert.equal(f.calls.length, 2);
});

test("throwing in the second spawn keeps the first child and fences delayed and foreign roster entries", async () => {
  const f = fixture();
  await f.reload();
  await f.run().catch(() => undefined);
  const states = () => f.task().readers.map((r) => r.state);
  assert.deepEqual(states(), ["running", "unconfirmed", "unstarted"]);
  assert.deepEqual(f.intents[0], ["starting", "unstarted", "unstarted"]);
  assert.equal(f.calls.length, 2);
  const desc = f.task().readers[1].intent!;
  const item = { ...f.agents[0], description: desc, id: "delayed", spawnedBy: "other" };
  f.agents.push(item);
  await f.reload();
  assert.equal(states()[1], "unconfirmed");
  await f.command("status");
  assert.equal(f.calls.length, 2);
  item.spawnedBy = "omniroute-delegation";
  await f.reload();
  assert.deepEqual(states(), ["running", "running", "unstarted"]);
  assert.equal(f.task().readers[1].id, "delayed");
  await f.command("cancel");
  await f.reload();
  assert.ok(f.task().cancelled);
  assert.equal(f.calls.length, 2);
  assert.equal(cancel(f.task()), false);
});

test("scope punctuation and Persian joins are valid while malformed questions are distinct from denials", () => {
  const text = JSON.stringify(question);
  const reader: Reader = { slot: 1, state: "running", revision: 1, startedAt: 1 };
  assert.ok(readQuestion(text));
  reportReader(reader, "completed", text, 2);
  assert.equal(reader.state, "waiting");
  for (const bad of ["پیش\u202eنمایش", "پیش\u0000نمایش", "\u200cمتن", "a\u200cb"]) {
    const r: Reader = { ...reader, state: "running" };
    reportReader(r, "completed", text.replace("پیش‌نمایش", bad), 4);
    assert.equal(r.state, "invalid");
  }
  const r: Reader = { ...reader, state: "running" };
  reportReader(r, "failed", text, 5);
  assert.equal(r.state, "failed");
  const denied: Reader = { ...reader, state: "running" };
  reportReader(denied, "denied", text, 6);
  assert.equal(denied.state, "denied");
});

test("launcher passes a selected observed executor, refuses stale profiles and shared budget exhaustion", async () => {
  const { flags } = buildLaunchFlags("claude", [], {
    maxDelegation: true,
    delegationProfile: "primary@4",
  });
  assert.equal(flags.delegationProfile, "primary@4");
  for (const mode of ["ready", "stale", "gateway", "exhausted", "unknown-role"]) {
    const f = fixture();
    f.disableFailure();
    Object.assign(f.env, delegationEnvironment(flags, ""));
    if (mode === "unknown-role") f.profile.roles.executor.primaryStepId = "actual-planner";
    if (mode === "stale") f.profile.revision++;
    if (mode === "gateway") f.profile.ownerMode = "gateway";
    if (mode === "exhausted") f.remaining.upstreamCalls = 1;
    await f.run();
    assert.deepEqual(f.calls, mode === "ready" ? Array(3).fill("cx/reader") : []);
  }
});
test("only an untouched slot can start after a delayed roster receipt and new consent", async () => {
  const f = fixture();
  await f.reload();
  await f.run();
  await f.run();
  assert.equal(f.calls.length, 2);
  f.agents.push({
    ...f.agents[0],
    id: "delayed",
    description: f.task().readers[1].intent!,
    status: "completed",
  });
  await f.report("delayed", JSON.stringify(question));
  await f.reload();
  assert.equal(f.task().readers[1].state, "waiting");
  assert.deepEqual(f.task().readers[1].question, question);
  await Promise.all([f.run(), f.run()]);
  assert.equal(f.calls.length, 3);
  assert.deepEqual(
    f.task().readers.map((r) => r.id),
    ["reader1", "delayed", "reader3"]
  );
});

test("desktop restart vetoes a delegation before native launch", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "delegation "));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, "desktop-restart"));
  writeFileSync(join(dir, "desktop-restart", process.pid + "-" + crypto.randomUUID()), "");
  let launched = false;
  await assert.rejects(
    withDelegationActivity(
      { flags: { maxDelegation: true }, dataDir: dir },
      { gateway: { origin: "external-local" } },
      async () => {
        launched = true;
      }
    ),
    /restart/i
  );
  assert.equal(launched, false);
});

async function pauseReceipt(slot: number, profile = false) {
  const f = fixture();
  if (profile) f.env.OMNIROUTE_DELEGATION_PROFILE = "primary@4";
  await f.reload();
  f.disableFailure();
  const spawn = f.host.agent.spawn;
  const visible = Promise.withResolvers<void>();
  const release = Promise.withResolvers<void>();
  f.host.agent.spawn = async (args) => {
    const started = await spawn(args);
    if (f.calls.length === slot) {
      visible.resolve();
      await release.promise;
    }
    return started;
  };
  const run = f.command("delegate", objectives);
  await visible.promise;
  return {
    f,
    finish: () => {
      release.resolve();
      return run;
    },
  };
}

test("status during a live spawn receipt preserves one confirmed group", async () => {
  const control = fixture();
  await control.reload();
  control.disableFailure();
  await control.command("delegate", objectives);
  assert.deepEqual(control.calls, Array(3).fill("cx/test"));
  const { version } = await control.host.store.get();
  for (const slot of [1, 2]) {
    const { f, finish } = await pauseReceipt(slot);
    await f.command("status");
    await f.command("status");
    assert.equal(f.calls.length, slot);
    await finish();
    assert.deepEqual(f.calls, Array(3).fill("cx/test"));
    assert.equal(f.confirmations(), 1);
    assert.deepEqual(
      f.task().readers.map((r) => r.id),
      ["reader1", "reader2", "reader3"]
    );
    assert.ok(f.task().readers.every((r) => r.state === "running"));
    assert.equal((await f.host.store.get()).version, version);
  }
});

test("a stale or cancelled adoption never authorizes the next reader", async () => {
  for (const change of [
    "cancel",
    "handoff",
    "nonce",
    "revision",
    "id",
    "duplicate",
    "model",
    "ended",
    "capacity",
  ]) {
    const { f, finish } = await pauseReceipt(1);
    await f.command("status");
    const reader = f.task().readers[0];
    if (change === "cancel") await f.command("cancel");
    if (change === "handoff") f.task().handedOff = true;
    if (change === "nonce") reader.intent = "different";
    if (change === "revision") reader.revision++;
    if (change === "id") reader.id = "another";
    if (change === "duplicate") f.task().readers[1].id = reader.id;
    if (change === "model") reader.model = "cx/changed";
    if (change === "ended") reader.endedAt = 1200;
    if (change === "capacity")
      f.host.agent.limits = async () => ({ depth: 1, concurrent: 1, isBackgroundEnabled: true });
    await finish();
    assert.equal(f.calls.length, 1, change);
    assert.equal(f.confirmations(), 1, change);
  }
});

test("a roster match still rechecks the selected profile and shared budget", async () => {
  for (const change of ["none", "budget", "profile"]) {
    const { f, finish } = await pauseReceipt(1, true);
    await f.command("status");
    if (change === "budget") f.remaining.upstreamCalls = 1;
    if (change === "profile") {
      f.profile.revision++;
      f.env.OMNIROUTE_DELEGATION_PROFILE = "primary@5";
    }
    await finish();
    const expected = change === "none" ? 3 : 1;
    assert.deepEqual(f.calls, Array(expected).fill("cx/reader"), change);
    assert.equal(f.confirmations(), 1);
  }
});
