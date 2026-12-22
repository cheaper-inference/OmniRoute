import test from "node:test";
import assert from "node:assert/strict";

import { redactCredentialsForLog } from "../../src/lib/guardrails/logCredentialRedaction.ts";

const openAiKey = "sk-" + "a".repeat(48);

test("a credential anywhere in a log payload is masked", () => {
  const body = {
    messages: [{ role: "user", content: `my key is ${openAiKey}` }],
    nested: { deep: [{ value: "Bearer " + openAiKey }] },
  };
  const out = JSON.stringify(redactCredentialsForLog(body));
  assert.equal(out.includes(openAiKey), false);
  assert.equal(out.includes("[REDACTED:openai]"), true);
});

test("redaction keeps the payload shape and does not touch the input", () => {
  const body = { model: "default", messages: [{ role: "user", content: "hello" }] };
  const copy = JSON.parse(JSON.stringify(body));
  const out = redactCredentialsForLog(body);
  assert.deepEqual(out, copy);
  assert.deepEqual(body, copy);
});

test("a payload deeper than the walk is dropped rather than persisted unread", () => {
  let deep: Record<string, unknown> = { leaf: openAiKey };
  for (let i = 0; i < 40; i++) deep = { child: deep };
  const out = JSON.stringify(redactCredentialsForLog(deep));
  assert.equal(out.includes(openAiKey), false);
  // Dropped, not masked: a bounded walk replaces the subtree past the budget with null, so
  // the catalogue's placeholder never appears. An uncapped walk would produce it.
  assert.equal(out.includes("[REDACTED:openai]"), false);
});
