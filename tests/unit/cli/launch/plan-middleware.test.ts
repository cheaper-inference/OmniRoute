import assert from "node:assert/strict";
import { test } from "node:test";

import {
  createObserverBus,
  runAfterPlan,
  runBeforePlan,
} from "../../../../bin/cli/launch/core/middleware.mjs";

test("beforePlan freezes replacements and preserves registration order at the default priority", () => {
  const list = [
    {
      id: "first",
      beforePlan: (ctx: { model: { id: string } }) => {
        assert.ok(Object.isFrozen(ctx.model));
        return { selected: ctx.model.id };
      },
    },
    {
      id: "second",
      order: 500,
      beforePlan: (ctx: { selected: string }) => ({ label: ctx.selected.toUpperCase() }),
    },
    { id: "seed", order: 100, beforePlan: () => ({ model: { id: "local" } }) },
  ];
  assert.deepEqual(runBeforePlan(list, {}), {
    ctx: { label: "LOCAL" },
    applied: ["seed", "first", "second"],
  });
});

test("plan hooks reject invalid ids and identify the hook returning an invalid replacement", () => {
  assert.throws(() => runBeforePlan([{ id: "" }], {}), {
    code: "Internal",
    message: "plan middleware needs a string id",
  });
  assert.throws(() => runBeforePlan([{ id: "prepare", beforePlan: () => null }], {}), {
    code: "Internal",
    message: "middleware prepare: beforePlan must return a context",
  });
  assert.throws(() => runAfterPlan([{ id: "finalize", afterPlan: () => "invalid" }], {}, {}), {
    code: "Internal",
    message: "middleware finalize: afterPlan must return a plan",
  });
});

test("afterPlan passes the context and records only hooks replacing the plan", () => {
  const result = runAfterPlan(
    [
      { id: "copy", afterPlan: (_plan: object, ctx: { model: string }) => ({ args: [ctx.model] }) },
      { id: "keep", afterPlan: (plan: object) => plan },
    ],
    {},
    { model: "local" }
  );
  assert.deepEqual(result, { plan: { args: ["local"] }, applied: ["copy"] });
});

test("observer failures become warnings while other observers still receive the event", async () => {
  const warnings: string[] = [];
  const received: object[] = [];
  const bus = createObserverBus(
    [
      {
        id: "sync",
        on() {
          throw new Error("offline");
        },
      },
      { id: "async", on: () => Promise.reject(null) },
      {
        id: "healthy",
        async on(event: object) {
          await Promise.resolve();
          received.push(event);
        },
      },
    ],
    { warn: (message: string) => warnings.push(message) }
  );
  const event = { type: "start" };
  await bus.emit(event);
  assert.deepEqual(received, [event]);
  assert.deepEqual(warnings.sort(), [
    "observer async failed on start: error",
    "observer sync failed on start: offline",
  ]);
});

test("without a warning handler a failed observer can receive later events", async () => {
  const events: object[] = [];
  const bus = createObserverBus([
    {
      id: "flaky",
      on(event: object) {
        events.push(event);
        if (events.length === 1) throw new Error("offline");
      },
    },
  ]);
  await bus.emit({ type: "start" });
  await bus.emit({ type: "finish" });
  assert.deepEqual(events, [{ type: "start" }, { type: "finish" }]);
});
