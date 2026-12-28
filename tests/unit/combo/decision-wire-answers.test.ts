import assert from "node:assert/strict";
import test from "node:test";

import {
  parseOpenAiChatWireAnswer,
  parseSystemOneWireAnswer,
  parseDecisionAnswerText,
} from "../../../open-sse/services/decision/wires.ts";

test("chat text parts form a single answer with a trimmed choice and bounded confidence", () => {
  const content = [
    '{"answers":{"route":',
    { text: '{"choice":" fast ","confidence":1.5,"probabilities":{"fast":0.8}}}}' },
  ];
  assert.deepEqual(parseOpenAiChatWireAnswer({ choices: [{ message: { content } }] }), {
    kind: "choice",
    choice: "fast",
    confidence: 1,
    probabilities: { fast: 0.8 },
  });
});

test("incomplete chat choices and malformed decision text yield no answer", () => {
  for (const data of [
    { choices: [] },
    { choices: [{}] },
    { choices: [{ message: { content: [{ text: 3 }] } }] },
    { choices: [{ message: { content: "  " } }] },
  ]) {
    assert.equal(parseOpenAiChatWireAnswer(data), null);
  }
  for (const text of ["false", "prefix {bad} suffix", '{"answers":{}}']) {
    assert.equal(parseDecisionAnswerText(text), null);
  }
});

test("System One rejects malformed routes and distinguishes a refusal", () => {
  assert.equal(parseSystemOneWireAnswer({ answers: [] }), null);
  for (const route of [
    null,
    [],
    { type: "other", choice: "fast" },
    { choice: 4 },
    { choice: " " },
  ]) {
    assert.equal(parseSystemOneWireAnswer({ answers: { route } }), null);
  }
  assert.deepEqual(parseSystemOneWireAnswer({ answers: { route: { type: "refusal" } } }), {
    kind: "refusal",
  });
});

test("invalid scores do not discard an otherwise usable choice", () => {
  for (const confidence of [-1, Infinity, "0.9"]) {
    const route = { choice: "fast", confidence, probabilities: { fast: 0.6, slow: "unknown" } };
    assert.deepEqual(parseSystemOneWireAnswer({ answers: { route } }), {
      kind: "choice",
      choice: "fast",
      confidence: 0,
      probabilities: {},
    });
  }
});
