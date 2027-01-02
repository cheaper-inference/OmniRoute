import assert from "node:assert/strict";
import test from "node:test";

import { dashboardRunSchema, skillRunSchema } from "../../src/lib/chaos/runSchema.ts";

for (const [schema, message] of [
  [dashboardRunSchema, "Task is required"],
  [skillRunSchema, "task is required"],
] as const) {
  test(`Chaos run preserves the empty task message "${message}" and input bounds`, () => {
    const empty = schema.safeParse({ task: "" });
    assert.ok(!empty.success);
    assert.equal(empty.error.issues[0].message, message);
    const valid = {
      task: "a".repeat(100_000),
      providers: Array.from({ length: 50 }, () => "p"),
      mode: "parallel",
      systemPrompt: "b".repeat(10_000),
      maxTokens: 128_000,
    };
    assert.deepEqual(schema.parse({ ...valid, extra: true }), valid);
    assert.deepEqual(schema.parse({ task: "x" }), { task: "x" });
    assert.ok(schema.safeParse({ task: "x", mode: "collaborative", maxTokens: 256 }).success);
    for (const invalid of [
      { task: valid.task + "x" },
      { providers: [...valid.providers, "p"] },
      { providers: [""] },
      { mode: "other" },
      { systemPrompt: valid.systemPrompt + "x" },
      { maxTokens: 255 },
      { maxTokens: 256.5 },
      { maxTokens: 128_001 },
    ]) {
      const result = schema.safeParse({ ...valid, ...invalid });
      assert.ok(!result.success);
      assert.equal(result.error.issues[0].path[0], Object.keys(invalid)[0]);
    }
  });
}
