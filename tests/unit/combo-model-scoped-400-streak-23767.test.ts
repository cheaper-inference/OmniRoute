/**
 * #23767: a custom gateway can answer every connection of one model with the
 * same 400 ("model unavailable for this account"). The identical-error streak
 * guard (hasIdenticalModelErrorStreak) used to read three of those in a row as a
 * malformed request and stop the whole combo, so healthy targets later in the
 * combo were never tried. A model-scoped 400 is about the model, not the
 * request, so the combo must keep going. A request-shape 400 streak still stops.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { cleanupTempDataDir } from "../_setup/tempDataDir.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-combo-23767-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "combo-23767-test-secret";

const { handleComboChat } = await import("../../open-sse/services/combo.ts");

test.after(async () => {
  await cleanupTempDataDir(TEST_DATA_DIR);
});

const noop = () => {};
const log = { info: noop, warn: noop, debug: noop, error: noop };

/**
 * Builds a 400 response with an OpenAI-style error envelope.
 *
 * @param message - The upstream error message.
 * @returns A JSON 400 response.
 */
function error400(message: string) {
  return new Response(JSON.stringify({ error: { message, type: "invalid_request_error" } }), {
    status: 400,
    headers: { "Content-Type": "application/json" },
  });
}

/**
 * Builds a successful non-streaming chat completion that echoes the model.
 *
 * @param model - The model that served the request.
 * @returns A JSON 200 response.
 */
function okResponse(model: string) {
  return Response.json({ choices: [{ message: { role: "assistant", content: model } }] });
}

/**
 * Builds a priority combo over the given model strings.
 *
 * @param models - Combo targets in priority order.
 * @returns A combo definition for handleComboChat.
 */
function makeCombo(models: string[]) {
  return {
    name: "test-combo-23767",
    strategy: "priority",
    models: models.map((m) => ({ model: m })),
  };
}

const HEALTHY = "other/model-d";

/**
 * Runs a combo where the first three targets fail with `message` and the last succeeds.
 * Each case uses its own provider prefix: a model-scoped 400 locks that model for the
 * rest of the process, which would make a later case skip the same targets.
 *
 * @param prefix - Provider prefix for the three failing targets.
 * @param message - The identical 400 message the first three targets return.
 * @returns The combo response and the targets that were called, in order.
 */
async function runCombo(prefix: string, message: string) {
  const failing = ["model-a", "model-b", "model-c"].map((m) => `${prefix}/${m}`);
  const called: string[] = [];
  const handleSingleModel = async (_body: unknown, modelStr: string) => {
    called.push(modelStr);
    return modelStr === HEALTHY ? okResponse(modelStr) : error400(message);
  };
  const result = await handleComboChat({
    body: { model: "test", messages: [{ role: "user", content: "hi" }] },
    combo: makeCombo([...failing, HEALTHY]),
    handleSingleModel,
    log,
    settings: {},
    allCombos: [],
  });
  return { result, called };
}

test("#23767 three identical model-unavailable 400s do not stop the combo before a healthy target", async () => {
  const { result, called } = await runCombo("gw-unavailable", "model unavailable for this account");

  assert.ok(called.includes(HEALTHY), `the healthy target was never tried: ${called.join(", ")}`);
  assert.equal(result.status, 200);
});

test("#23767 an identical request-shape 400 streak still stops the combo", async () => {
  const { result, called } = await runCombo(
    "gw-shape",
    "Please ensure that function call turn comes immediately after a user turn or after a function response turn."
  );

  assert.equal(called.length, 3, `expected the three failing targets only: ${called.join(", ")}`);
  assert.equal(called.includes(HEALTHY), false, `the combo kept going: ${called.join(", ")}`);
  assert.equal(result.status, 400);
});
