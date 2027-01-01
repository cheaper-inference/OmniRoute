import assert from "node:assert/strict";
import test from "node:test";

import {
  applyCliproxyapiModelMapping,
  wrapExecutorWithCliproxyapiModelMapping,
} from "../../open-sse/handlers/chatCore/cliproxyModelMapping.ts";

test("absent or unusable aliases leave the executor input untouched", () => {
  const input = { model: "source", body: { model: "source" } };
  for (const mapping of [
    null,
    undefined,
    {},
    { other: "alias" },
    { source: "  " },
    { source: 42 },
  ]) {
    assert.strictEqual(applyCliproxyapiModelMapping(input, mapping), input);
  }
});

test("mapping changes only the executor model for non-object and array bodies", () => {
  for (const body of [null, "payload", [{ model: "source" }]]) {
    const input = { model: "source", body };
    const mapped = applyCliproxyapiModelMapping(input, { source: "alias" });
    assert.equal(mapped.model, "alias");
    assert.strictEqual(mapped.body, body);
    assert.equal(input.model, "source");
  }
});

test("the executor applies a chained alias once without rewriting the caller body", async () => {
  const executor = {
    async execute(input: { model: string; body: unknown }) {
      return input;
    },
  };
  assert.strictEqual(wrapExecutorWithCliproxyapiModelMapping(executor, {}), executor);
  const wrapped = wrapExecutorWithCliproxyapiModelMapping(executor, {
    source: "alias",
    alias: "other",
  });
  const input = { model: "source", body: { model: "source", stream: false } };
  assert.deepEqual(await wrapped.execute(input), {
    model: "alias",
    body: { model: "alias", stream: false },
  });
  assert.deepEqual(await executor.execute(input), {
    model: "source",
    body: { model: "source", stream: false },
  });
});
