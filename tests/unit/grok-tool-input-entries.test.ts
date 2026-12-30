import assert from "node:assert/strict";
import test from "node:test";

import { hoistGrokBuildAdditionalTools } from "../../open-sse/executors/grokCliAdditionalTools.ts";

test("mixed input keeps unrelated entries in order and explicit tools win collisions", () => {
  const root = { type: "function", name: "lookup", description: "root" };
  const extra = { type: "function", name: "list" };
  const declaration = {
    type: "additional_tools",
    tools: [{ ...root, description: "nested" }, extra],
  };
  const message = { type: "message", content: "hello" };
  const body = { tools: [root], input: [null, 42, declaration, ["x"], message, false] };
  const original = structuredClone(body);
  assert.deepEqual(hoistGrokBuildAdditionalTools(body), {
    tools: [root, extra],
    input: [null, 42, ["x"], message, false],
  });
  assert.deepEqual(body, original);
});

test("non-record bodies and inputs without declarations retain identity", () => {
  const array = Object.assign([], { type: "additional_tools" });
  for (const body of [null, 42, [], { input: "text" }, { input: [array, null, {}, false] }]) {
    assert.equal(hoistGrokBuildAdditionalTools(body), body);
  }
});

test("empty declarations are removed without adding a tools field", () => {
  assert.deepEqual(
    hoistGrokBuildAdditionalTools({
      input: [
        { type: "additional_tools", tools: [] },
        { type: "additional_tools", tools: null },
      ],
    }),
    { input: [] }
  );
});
