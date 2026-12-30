import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Split-guard for the cursor executor pure-helper extraction.
// Two pure leaves: cursor/prompt.ts (isRecordLike + toolChoiceDirectiveLine +
// buildCursorOutputConstraints) and cursor/composer.ts (composer thinking decoding).
// The host re-exports the 3 composer helpers for external importers (tests).
const HERE = dirname(fileURLToPath(import.meta.url));
const EXE = join(HERE, "../../open-sse/executors");
const HOST = join(EXE, "cursor.ts");
const PROMPT = join(EXE, "cursor/prompt.ts");
const COMPOSER = join(EXE, "cursor/composer.ts");

test("leaves are pure and do not import the host", () => {
  const prompt = readFileSync(PROMPT, "utf8");
  const composer = readFileSync(COMPOSER, "utf8");
  assert.match(prompt, /export function toolChoiceDirectiveLine\b/);
  assert.match(prompt, /export function buildCursorOutputConstraints\b/);
  assert.match(composer, /export function isComposerModel\b/);
  assert.doesNotMatch(prompt, /from "\.\.\/cursor\.ts"/);
  assert.doesNotMatch(composer, /from "\.\.\/cursor\.ts"/);
});

test("host re-exports the composer helpers", () => {
  const host = readFileSync(HOST, "utf8");
  assert.match(host, /from "\.\/cursor\/composer\.ts"/);
  assert.match(host, /from "\.\/cursor\/prompt\.ts"/);
});

test("composer thinking decoding behaves via the leaf", async () => {
  const { visibleComposerContentFromThinking, composerReasoningRemainder, isComposerModel } =
    await import("../../open-sse/executors/cursor/composer.ts");
  assert.equal(isComposerModel("composer-1"), true);
  assert.equal(isComposerModel("gpt-4"), false);
  assert.equal(visibleComposerContentFromThinking("hidden</think>visible"), "visible");
  assert.equal(composerReasoningRemainder("hidden</think>visible"), "hidden");
});

test("prompt constraint builder behaves via the leaf", async () => {
  const { toolChoiceDirectiveLine, buildCursorOutputConstraints } =
    await import("../../open-sse/executors/cursor/prompt.ts");
  assert.match(toolChoiceDirectiveLine("required"), /MUST call at least one/);
  assert.equal(toolChoiceDirectiveLine("auto"), "");
  assert.match(buildCursorOutputConstraints({ max_tokens: 100 }), /100 output tokens/);
  assert.equal(buildCursorOutputConstraints({}), "");
});

test("Cursor only names a required function when its choice has a usable name", async () => {
  const { toolChoiceDirectiveLine } = await import("../../open-sse/executors/cursor/prompt.ts");
  const choice = { type: "function", function: { name: "lookup" } };
  assert.match(toolChoiceDirectiveLine(choice), /MUST call the .lookup. tool/);
  for (const fn of [null, {}, { name: 7 }, { name: "" }]) {
    assert.equal(toolChoiceDirectiveLine({ ...choice, function: fn }), "");
  }
  assert.equal(toolChoiceDirectiveLine({ ...choice, type: "custom" }), "");
});

test("Cursor combines the preferred token budget, stop sequences and JSON mode in order", async () => {
  const { buildCursorOutputConstraints } =
    await import("../../open-sse/executors/cursor/prompt.ts");
  const block = buildCursorOutputConstraints({
    max_tokens: 100,
    max_completion_tokens: 24.9,
    stop: ["END", "", "DONE"],
    response_format: { type: "json_object" },
  });
  assert.deepEqual(block.trim().split("\n"), [
    "OUTPUT CONSTRAINTS:",
    "- Keep the answer within about 24 output tokens.",
    "- Stop before any of these sequences: END, DONE",
    "- Return a single valid JSON object and no surrounding prose or code fences.",
  ]);
  assert.match(buildCursorOutputConstraints({ stop: "END" }), /stop sequence: END$/);
  for (const max_tokens of [Infinity, NaN, -1, 0.5, "12"]) {
    assert.equal(
      buildCursorOutputConstraints({ max_tokens, stop: [], response_format: { type: "text" } }),
      ""
    );
  }
});

test("Cursor renders nested and inline schemas and falls back to the format when absent", async () => {
  const { buildCursorOutputConstraints } =
    await import("../../open-sse/executors/cursor/prompt.ts");
  const schema = { type: "object", required: ["answer"] };
  const format = { type: "json_schema" };
  for (const response_format of [
    { ...format, schema },
    { ...format, json_schema: { name: "reply", schema } },
    format,
  ]) {
    const block = buildCursorOutputConstraints({ response_format });
    const expected = response_format === format ? format : schema;
    assert.ok(block.endsWith("matching this schema: " + JSON.stringify(expected)));
  }
});
