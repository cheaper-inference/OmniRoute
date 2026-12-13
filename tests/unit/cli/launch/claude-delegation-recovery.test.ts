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
    ui: { ask: async () => "Start read-only analyses", log: () => {}, status: () => {} },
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
              requests: [{ profileId: "primary", profileRevision: 4 }],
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
    handlers.set(
      event + (fn ? ":" + (selector as { command: string }).command : ""),
      (fn ?? selector) as Function
    );
  };
  register(on as Parameters<typeof register>[0]);
  const reload = () =>
    handlers.get("session.start")!(host, { isInteractive: true, surface: "terminal" }, () => ({}));
  const command = async (name: string) =>
    (
      await handlers.get("command.run:omni-" + name)!(host, {
        command: "omni-" + name,
        args: "",
        origin: { kind: "composer" },
      })
    ).text;
  return {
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
    run: () => start(host as unknown as Parameters<typeof start>[0], "One | Two | Three"),
  };
}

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
  const text = JSON.stringify({ question: "کدام برنامه؟", options: ["پیش‌نمایش", "گزارش"] });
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
  f.agents.push({ ...f.agents[0], id: "delayed", description: f.task().readers[1].intent! });
  await f.reload();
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
