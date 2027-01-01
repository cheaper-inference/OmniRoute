import assert from "node:assert/strict";
import { test } from "node:test";

import {
  getM365FailureScope,
  getM365ReasoningCapSiblings,
} from "../../open-sse/services/m365ErrorPolicy.ts";

const provider = "copilot-m365-web";
const model = "gpt-5.5-think-deeper";
const code = "reasoning_turns_exhausted";

test("flat, nested and plain M365 codes identify the same reasoning cap", () => {
  for (const body of [code, { code }, JSON.stringify({ code }), { error: { code } }]) {
    assert.equal(getM365FailureScope(provider, 429, body), "model");
    const siblings = getM365ReasoningCapSiblings(provider, 429, body, undefined, model);
    assert.ok(siblings.includes("gpt-5.6-think-deeper"));
    assert.ok(!siblings.includes(model));
    assert.ok(!siblings.includes("gpt-5.6-quick"));
  }
});

test("incomplete responses and incidental mentions do not identify a reasoning cap", () => {
  for (const body of [null, { error: code }, { message: code }, "Details: " + code, '{"error":']) {
    assert.equal(getM365FailureScope(provider, 429, body), "connection");
    assert.deepEqual(getM365ReasoningCapSiblings(provider, 429, body, null, model), []);
  }
});

test("structured codes apply only to the matching provider and status", () => {
  assert.equal(getM365FailureScope(provider, 429, null, { code }), "model");
  assert.ok(
    getM365ReasoningCapSiblings(provider, 429, null, { code }, model).includes(
      "gpt-5.6-think-deeper"
    )
  );
  for (const [source, status] of [
    ["other", 429],
    [provider, 500],
  ] as const) {
    assert.equal(getM365FailureScope(source, status, null, { code }), null);
    assert.deepEqual(getM365ReasoningCapSiblings(source, status, null, { code }, model), []);
  }
});
