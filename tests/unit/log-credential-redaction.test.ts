import test from "node:test";
import assert from "node:assert/strict";

import { redactCredentialsForLog } from "../../src/lib/guardrails/logCredentialRedaction.ts";

test("the log copy budget covers ordinary string entries without changing the input", () => {
  const original = Array.from({ length: 20_005 }, () => "sample");
  const copy = redactCredentialsForLog(original);
  assert.ok(copy.length < original.length);
  assert.ok(copy.every((item) => item === "sample"));
  assert.equal(original.length, 20_005);
});

const openAiKey = "sk-" + "a".repeat(48);

test("stored images are omitted without scanning the encoded bytes as prose", () => {
  const image = "data:image/png;base64," + "AIza" + "A".repeat(36);
  const body = { image, note: "key " + openAiKey };
  const copy = redactCredentialsForLog(body);
  assert.equal(copy.image.includes("AIza"), false);
  assert.match(copy.image, /image\/png/);
  assert.doesNotMatch(copy.image, /REDACTED/);
  assert.equal(copy.note.includes(openAiKey), false);
  assert.equal(body.image, image);
});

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

test("a long list of strings stops at the node budget", () => {
  const list = Array.from({ length: 20_005 }, (_, i) => `item-${i}`);
  const out = redactCredentialsForLog(list);
  assert.ok(Array.isArray(out));
  assert.ok(out.length < list.length);
  assert.equal(out.at(-1), `item-${out.length - 1}`);
  assert.equal(out.includes("item-20004"), false);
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

test("log copies retain own enumerable data properties without importing inherited fields", () => {
  const input: Record<string, unknown> = Object.assign(
    Object.create({ inherited: "not part of the payload" }),
    {
      model: "example-model",
      constructor: "ordinary field",
      nested: { toString: "ordinary value" },
    }
  );
  const output = redactCredentialsForLog(input);
  assert.deepEqual(Object.keys(output), ["model", "constructor", "nested"]);
  assert.equal(Object.getPrototypeOf(output), Object.prototype);
  assert.deepEqual(Object.getOwnPropertyDescriptor(output, "constructor"), {
    value: "ordinary field",
    writable: true,
    enumerable: true,
    configurable: true,
  });
  assert.deepEqual(Object.getOwnPropertyDescriptor(output.nested, "toString"), {
    value: "ordinary value",
    writable: true,
    enumerable: true,
    configurable: true,
  });
  assert.equal(Object.hasOwn(output, "inherited"), false);
  assert.equal(input.inherited, "not part of the payload");
});
