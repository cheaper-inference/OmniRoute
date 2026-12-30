/**
 * Regression tests for the message-count cap early stop:
 *
 * A message-count cap ("List should have at most N items after validation")
 * says nothing about the token windows of the remaining combo targets, so a
 * heterogeneous combo must keep falling over to the next target even when
 * the remaining targets' known token windows are equal or smaller. The
 * homogeneous-remainder abort (same model ⇒ same messages cap) and real
 * token-estimate overflows keep their existing behavior.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-combo-msgcount-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "combo-msgcount-test-secret";

const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const core = await import("../../src/lib/db/core.ts");

test.after(() => {
  core.resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const noop = () => {};
const log = { info: noop, warn: noop, debug: noop, error: noop };

const CANONICAL_TEXT =
  "Invalid request parameter 'messages': List should have at most 500 items after validation, not 644";

function messageCountLimit400() {
  return new Response(
    JSON.stringify({
      error: {
        type: "invalid_request_error",
        message: CANONICAL_TEXT,
      },
    }),
    { status: 400, headers: { "Content-Type": "application/json" } }
  );
}

function contextOverflow400(message: string) {
  return new Response(
    JSON.stringify({
      error: {
        code: "context_length_exceeded",
        message,
      },
    }),
    { status: 400, headers: { "Content-Type": "application/json" } }
  );
}

function ok200() {
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

test("heterogeneous combo with equal known windows falls back on a message-count-only overflow", async () => {
  const called: string[] = [];
  const result = await handleComboChat({
    body: { model: "lite", messages: [{ role: "user", content: "hi" }] },
    combo: {
      name: "msgcount-equal-windows",
      strategy: "priority",
      models: [
        { model: "openai/gpt-4o" }, // known 128k
        { model: "openai/gpt-4o-mini" }, // known 128k
      ],
    },
    handleSingleModel: async (_body: unknown, modelStr: string) => {
      called.push(modelStr);
      if (modelStr === "openai/gpt-4o") {
        return messageCountLimit400();
      }
      return ok200();
    },
    log,
    settings: {},
    allCombos: [],
  });

  assert.equal(result.status, 200);
  assert.deepEqual(called, ["openai/gpt-4o", "openai/gpt-4o-mini"]);
});

test("heterogeneous combo with a smaller known window on the remaining target falls back on a message-count-only overflow", async () => {
  const called: string[] = [];
  const result = await handleComboChat({
    body: { model: "lite", messages: [{ role: "user", content: "hi" }] },
    combo: {
      name: "msgcount-smaller-window",
      strategy: "priority",
      models: [
        { model: "gemini/gemini-2.5-pro" }, // known 1M
        { model: "openai/gpt-4o" }, // known 128k (smaller)
      ],
    },
    handleSingleModel: async (_body: unknown, modelStr: string) => {
      called.push(modelStr);
      if (modelStr === "gemini/gemini-2.5-pro") {
        return messageCountLimit400();
      }
      return ok200();
    },
    log,
    settings: {},
    allCombos: [],
  });

  assert.equal(result.status, 200);
  assert.deepEqual(called, ["gemini/gemini-2.5-pro", "openai/gpt-4o"]);
});

test("homogeneous remainder still aborts on a message-count-only overflow (same model)", async () => {
  const called: string[] = [];
  const result = await handleComboChat({
    body: { model: "lite", messages: [{ role: "user", content: "hi" }] },
    combo: {
      name: "msgcount-homogeneous",
      strategy: "priority",
      models: [{ model: "openai/gpt-4o" }, { model: "openai/gpt-4o" }],
    },
    handleSingleModel: async (_body: unknown, modelStr: string) => {
      called.push(modelStr);
      return messageCountLimit400();
    },
    log,
    settings: {},
    allCombos: [],
  });

  assert.equal(result.status, 400);
  assert.deepEqual(called, ["openai/gpt-4o"]);
});

test("heterogeneous combo with equal known windows still aborts on a real token-estimate overflow", async () => {
  const called: string[] = [];
  const result = await handleComboChat({
    body: { model: "lite", messages: [{ role: "user", content: "hi" }] },
    combo: {
      name: "msgcount-real-overflow",
      strategy: "priority",
      models: [
        { model: "openai/gpt-4o" }, // known 128k
        { model: "openai/gpt-4o-mini" }, // known 128k
      ],
    },
    handleSingleModel: async (_body: unknown, modelStr: string) => {
      called.push(modelStr);
      if (modelStr === "openai/gpt-4o") {
        return contextOverflow400(
          "Input exceeds context window for openai/gpt-4o: estimated 210000 input tokens, limit 128000."
        );
      }
      return ok200();
    },
    log,
    settings: {},
    allCombos: [],
  });

  assert.equal(result.status, 400);
  assert.deepEqual(called, ["openai/gpt-4o"]);
});
