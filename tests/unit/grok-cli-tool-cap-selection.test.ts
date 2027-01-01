import assert from "node:assert/strict";
import test from "node:test";

import { capGrokBuildTools } from "../../open-sse/executors/grokCliToolCap.ts";

test("malformed tools do not hide a later forced function at the last available slot", () => {
  const forced = { type: "function", function: { name: "lookup" } };
  const hosted = { type: "web_search" };
  const tools = [null, { type: "function", name: 42 }, forced, hosted];
  const original = structuredClone(tools);

  assert.deepEqual(capGrokBuildTools(tools, { type: "function", name: "lookup" }, 2), [
    forced,
    hosted,
  ]);
  assert.deepEqual(tools, original);
});

test("a non-string choice cannot displace the first function by matching a numeric name", () => {
  const first = { type: "function", name: "lookup" };
  const tools = [first, { type: "function", name: "42" }];
  assert.deepEqual(capGrokBuildTools(tools, { type: "function", function: { name: 42 } }, 1), [
    first,
  ]);
});

test("a forced function cannot displace hosted tools when they fill the cap", () => {
  const forced = { type: "function", name: "lookup" };
  const hosted = [{ type: "web_search" }, { type: "x_search" }];
  assert.deepEqual(capGrokBuildTools([forced, ...hosted], forced, 2), hosted);
});
