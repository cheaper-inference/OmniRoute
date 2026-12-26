import { test, beforeEach, afterEach, after, mock } from "node:test";
import assert from "node:assert/strict";
import * as vm from "node:vm";

import {
  registerHook,
  updateHook,
  runHooks,
  createHookContext,
  getHook,
  clearAllHooks,
} from "../../src/lib/middleware/registry.ts";
import { HookPriority, type HookConfig } from "../../src/lib/middleware/types.ts";

const TIMEOUT_LIMIT = 5; // MAX_CONSECUTIVE_HOOK_TIMEOUTS in registry.ts
const COOLDOWN_MS = 5 * 60 * 1000; // HOOK_COOLDOWN_MS in registry.ts

function config(
  name: string,
  priority: number = HookPriority.NORMAL,
  code = "return {};"
): HookConfig {
  return {
    name,
    description: "test hook",
    priority,
    scope: { type: "global" },
    enabled: true,
    code,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    runCount: 0,
  };
}

function ctx(content = "hello") {
  return createHookContext({
    body: { messages: [{ role: "user", content }] },
    headers: {},
    model: "gpt-4o",
  });
}

// What vm raises when a hook runs past its execution limit: an Error from the hook's own realm
// with an own `code` (so it is not `instanceof Error` here).
const timeout = (): Error =>
  vm.runInNewContext(
    `Object.assign(new Error("Script execution timed out after 5000ms"), {
       code: "ERR_SCRIPT_EXECUTION_TIMEOUT",
     })`
  );

beforeEach(() => clearAllHooks());
afterEach(() => mock.restoreAll());
after(() => clearAllHooks());

test("a hook that throws on one kind of input still runs on the next normal request", async () => {
  registerHook(
    config(
      "filter",
      HookPriority.NORMAL,
      `if (context.body.messages[0].content === "poison") throw new Error("bad input");
       return { model: "gpt-4o-mini" };`
    )
  );

  // Far more crafted requests than any failure limit: each one is skipped for itself only.
  for (let i = 0; i < 12; i++) {
    const poisoned = (await runHooks(ctx("poison"))).context;
    assert.equal(poisoned.model, "gpt-4o", "the throwing request is skipped, not rewritten");
  }

  const normal = (await runHooks(ctx("hello"))).context;
  assert.equal(normal.model, "gpt-4o-mini", "the next normal request still runs the hook");
  assert.equal(getHook("filter")?.enabled, true);
  assert.equal(getHook("filter")?.disabledUntil, undefined);
});

test("only timeouts are counted: a throw between timeouts keeps the hook running", async () => {
  let calls = 0;
  registerHook(config("mixed"), async () => {
    calls++;
    if (calls % 5 === 0) throw new Error("bad input");
    throw timeout();
  });

  for (let i = 0; i < 20; i++) await runHooks(ctx());

  assert.equal(calls, 20, "four timeouts then one throw never reaches the limit");
  assert.equal(getHook("mixed")?.disabledUntil, undefined);
});

test("a hook that times out five times in a row is paused for a cool-down, with a named diagnostic", async () => {
  let calls = 0;
  registerHook(config("always-slow"), async () => {
    calls++;
    throw timeout();
  });
  const start = Date.now();

  for (let i = 0; i < 8; i++) await runHooks(ctx());

  assert.equal(calls, TIMEOUT_LIMIT, "the hook must stop being called");
  const hook = getHook("always-slow");
  assert.equal(hook?.enabled, true, "the operator's switch is not touched");
  assert.ok(hook?.disabledUntil, "the pause is visible on the hook");
  const until = Date.parse(hook!.disabledUntil!);
  assert.ok(until >= start + COOLDOWN_MS - 1000 && until <= Date.now() + COOLDOWN_MS + 1000);
  assert.match(hook?.lastError ?? "", /paused/);
  assert.match(hook?.lastError ?? "", /5 consecutive timeouts/);
});

test("the hook runs again after the cool-down, and one more timeout pauses it again", async () => {
  let calls = 0;
  registerHook(config("comes-back"), async () => {
    calls++;
    throw timeout();
  });
  for (let i = 0; i < 6; i++) await runHooks(ctx());
  assert.equal(calls, TIMEOUT_LIMIT);

  const now = Date.now();
  mock.method(Date, "now", () => now + COOLDOWN_MS + 1);
  await runHooks(ctx());
  assert.equal(calls, TIMEOUT_LIMIT + 1, "the hook is called again once the cool-down is over");

  await runHooks(ctx());
  assert.equal(calls, TIMEOUT_LIMIT + 1, "a single timeout after the cool-down pauses it again");
  assert.ok(getHook("comes-back")?.disabledUntil);
});

test("a hook that recovers after the cool-down keeps running", async () => {
  let slow = true;
  let calls = 0;
  registerHook(config("recovers"), async () => {
    calls++;
    if (slow) throw timeout();
    return { model: "gpt-4o-mini" };
  });
  for (let i = 0; i < TIMEOUT_LIMIT; i++) await runHooks(ctx());

  const now = Date.now();
  mock.method(Date, "now", () => now + COOLDOWN_MS + 1);
  slow = false;
  for (let i = 0; i < 3; i++) assert.equal((await runHooks(ctx())).context.model, "gpt-4o-mini");

  assert.equal(calls, TIMEOUT_LIMIT + 3);
  assert.equal(getHook("recovers")?.disabledUntil, undefined);
});

test("a success between timeouts resets the count", async () => {
  let calls = 0;
  registerHook(config("flaky"), async () => {
    calls++;
    if (calls % 5 === 0) return {};
    throw timeout();
  });

  for (let i = 0; i < 20; i++) await runHooks(ctx());

  assert.equal(calls, 20, "four timeouts then one success never reaches the limit");
  assert.equal(getHook("flaky")?.disabledUntil, undefined);
});

test("a paused hook does not stop the other hooks", async () => {
  registerHook(config("slow", HookPriority.HIGH), async () => {
    throw timeout();
  });
  registerHook(config("good", HookPriority.NORMAL), async () => ({ model: "gpt-4o-mini" }));

  let last = ctx();
  for (let i = 0; i < 7; i++) last = (await runHooks(ctx())).context;

  assert.ok(getHook("slow")?.disabledUntil);
  assert.equal(last.model, "gpt-4o-mini");
  assert.equal(getHook("good")?.disabledUntil, undefined);
});

test("saving the hook again lifts the pause", async () => {
  let calls = 0;
  registerHook(config("revived"), async () => {
    calls++;
    throw timeout();
  });
  for (let i = 0; i < 6; i++) await runHooks(ctx());
  assert.equal(calls, TIMEOUT_LIMIT);

  updateHook("revived", { enabled: true });
  await runHooks(ctx());

  assert.equal(calls, TIMEOUT_LIMIT + 1, "an operator save runs the hook again at once");
  assert.equal(getHook("revived")?.disabledUntil, undefined);
});

test("a hook that runs past the vm execution limit counts as a timeout", async () => {
  registerHook(config("spins", HookPriority.NORMAL, "return {};"));
  const raised = timeout(); // built first: vm.runInNewContext itself goes through runInContext
  const runInContext = mock.method(vm.Script.prototype, "runInContext", () => {
    throw raised;
  });

  for (let i = 0; i < TIMEOUT_LIMIT; i++) await runHooks(ctx());
  runInContext.mock.restore();

  assert.ok(getHook("spins")?.disabledUntil, "vm timeouts pause the hook");
});

test("a hook that throws on every request is never paused", async () => {
  registerHook(config("throws", HookPriority.NORMAL, 'throw new Error("bad input");'));

  for (let i = 0; i < 3 * TIMEOUT_LIMIT; i++) await runHooks(ctx());

  assert.equal(getHook("throws")?.disabledUntil, undefined, "a thrown error is never counted");
  assert.equal(getHook("throws")?.lastError, "bad input");
});
