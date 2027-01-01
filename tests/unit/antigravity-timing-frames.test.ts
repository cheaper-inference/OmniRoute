import assert from "node:assert/strict";
import { test } from "node:test";

import { hasAntigravityMeaningfulDelta } from "../../open-sse/services/antigravityTiming.ts";

function frame(payload: unknown) {
  return `data: ${JSON.stringify(payload)}\r\n`;
}

test("malformed nested values do not count as a first delta", () => {
  const parts = [
    null,
    1,
    { text: [] },
    { functionCall: { name: 7 } },
    { inlineData: { data: "" } },
  ];
  const candidates = [null, { content: { parts: "bad" } }, { content: { parts } }];
  assert.equal(hasAntigravityMeaningfulDelta(frame({ response: { candidates } })), false);
});

test("a later candidate can supply output after invalid lines and empty parts", () => {
  for (const part of [
    { inlineData: { data: "YQ==" } },
    { executableCode: { code: "1" } },
    { codeExecutionResult: { output: "1" } },
  ]) {
    const candidates = [null, { content: { parts: [false, {}, part] } }];
    const stream = "data: {\r\n" + frame(null) + frame({ response: { candidates } });
    assert.equal(hasAntigravityMeaningfulDelta(stream), true);
  }
});

test("only a nullish response falls back to top-level candidates", () => {
  const candidates = [{ content: { parts: [{ text: "ok" }] } }];
  assert.equal(hasAntigravityMeaningfulDelta(frame({ response: null, candidates })), true);
  assert.equal(hasAntigravityMeaningfulDelta(frame({ response: false, candidates })), false);
});
