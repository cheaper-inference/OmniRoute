/**
 * A 400 that refuses one parameter of the request ("Unsupported parameter: 'temperature' is not
 * supported with this model.") says nothing about the model: a request without that parameter is
 * served. The combo moves on to the next target, and the refusal must not park the model for the
 * requests that follow. A 400 that refuses the model itself still parks it.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-refused-parameter-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "refused-parameter-test-secret";

const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

const FIRST = "openrouter/a/m1";
const SECOND = "openrouter/a/m2";
const FIVE = [FIRST, SECOND, "openrouter/a/m3", "openrouter/a/m4", "openrouter/a/m5"];

const noop = () => {};
const log = { info: noop, warn: noop, debug: noop, error: noop };

test.beforeEach(() => {
  clearAllModelLockouts();
});

test.after(() => {
  clearAllModelLockouts();
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

function serve(model: string): Response {
  return Response.json({
    id: "ok",
    object: "chat.completion",
    choices: [{ message: { role: "assistant", content: `ok from ${model}` } }],
  });
}

function refuse(message: string): Response {
  return Response.json({ error: { message, type: "invalid_request_error" } }, { status: 400 });
}

/** One combo request; returns the status and the targets that were called, in order. */
async function ask(models: string[], answer: (model: string) => Response) {
  const called: string[] = [];
  const response = await handleComboChat({
    body: { model: "test", messages: [{ role: "user", content: "hi" }] },
    combo: {
      name: "refused-parameter",
      strategy: "priority",
      models: models.map((model) => ({ model })),
    },
    handleSingleModel: async (_body: unknown, model: string) => {
      called.push(model);
      return answer(model);
    },
    log,
    settings: {},
    allCombos: [],
  });
  return { status: response.status, called };
}

for (const [label, message] of [
  ["parameter", "Unsupported parameter: 'temperature' is not supported with this model."],
  ["value", "Invalid value: 'invalid model'. Supported values are: 'auto' and 'default'."],
  ["tool field", "tools.0.model: claude-nope was not found"],
  ["image input", "This model does not support image input."],
  ["function calling", "This model does not support function calling."],
  ["structured output", "Structured outputs are not supported by this model."],
]) {
  test(`five targets that refuse the same ${label} still serve the next request`, async () => {
    for (let request = 0; request < 2; request++) {
      const refused = await ask(FIVE, () => refuse(message));
      assert.equal(refused.status, 400);
      assert.deepEqual(refused.called.slice(0, 3), FIVE.slice(0, 3), "the combo must move on");
    }

    assert.deepEqual(await ask(FIVE, serve), { status: 200, called: [FIRST] });
  });
}

for (const message of [
  "The requested model is not supported.",
  "The model 'a/m1' is not available. Choose one of 'a/m2', 'a/m3'.",
  '[400]: {"error":{"message":"The requested model is not supported."}}',
]) {
  test(`a refused model stays parked for the next request: ${message}`, async () => {
    const refused = await ask([FIRST, SECOND], (model) =>
      model === FIRST ? refuse(message) : serve(model)
    );
    assert.deepEqual(refused, { status: 200, called: [FIRST, SECOND] });
    assert.deepEqual(await ask([FIRST, SECOND], serve), { status: 200, called: [SECOND] });
  });
}
