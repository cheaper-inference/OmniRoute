/**
 * Same model, several times in one combo: best-of-N fusion copies and a
 * zigzag fallback (A → B → A) must stay distinct steps.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-combo-dup-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const builderDraft = await import("../../src/lib/combos/builderDraft.ts");
const { normalizeComboModels } = await import("../../src/lib/combos/steps.ts");
const { tryFusionDispatch } = await import("../../open-sse/services/combo/dispatchPrelude.ts");
const { resolveComboSetupConfig } = await import("../../open-sse/services/comboConfig.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { resetAllComboMetrics } = await import("../../open-sse/services/comboMetrics.ts");
const { resetAllCircuitBreakers } = await import("../../src/shared/utils/circuitBreaker.ts");
const { resetAll: resetAllSemaphores } =
  await import("../../open-sse/services/rateLimitSemaphore.ts");
const core = await import("../../src/lib/db/core.ts");

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function silentLog() {
  return { info() {}, warn() {}, debug() {}, error() {} };
}

test.beforeEach(() => {
  resetAllComboMetrics();
  resetAllCircuitBreakers();
  resetAllSemaphores();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
});

test("explicit add keeps four copies of the same model and gives each a distinct step id", () => {
  const step = builderDraft.buildPrecisionComboModelStep({
    providerId: "openai",
    modelId: "gpt-4o-mini",
  });
  let models: unknown[] = [];
  for (let copy = 0; copy < 4; copy += 1) {
    models = builderDraft.addGlobalModelStep(models, step);
  }

  assert.equal(models.length, 4);
  const normalized = normalizeComboModels(models, { comboName: "best-of-n" });
  const ids = normalized.map((entry) => entry.id);
  assert.equal(ids.length, 4);
  assert.equal(new Set(ids).size, 4);
});

test("fusion dispatches one call per saved copy of the same model", async () => {
  const copies = [0, 1, 2, 3].map((index) => ({
    id: `copy-${index}`,
    kind: "model" as const,
    model: "openai/gpt-4o-mini",
    providerId: "openai",
  }));
  const combo = {
    name: "best-of-four",
    strategy: "fusion",
    models: copies,
    config: { judgeModel: "openai/gpt-4o", maxRetries: 0 },
  };
  const calls: string[] = [];
  const config = resolveComboSetupConfig(combo, {});
  const res = await tryFusionDispatch({
    body: { messages: [{ role: "user", content: "hi" }] },
    combo,
    cfg: config as unknown as Record<string, unknown>,
    config,
    strategy: "fusion",
    allCombos: [],
    handleSingleModel: async () =>
      jsonResponse(200, { choices: [{ message: { content: "judge" } }] }),
    handleSingleModelWithTimeout: async (_body, modelStr) => {
      calls.push(modelStr);
      return jsonResponse(200, { choices: [{ message: { content: `panel-${calls.length}` } }] });
    },
    log: silentLog(),
    runCombo: async () => jsonResponse(200, {}),
  });

  assert.ok(res, "fusion must own the request");
  const panelCalls = calls.filter((model) => model === "openai/gpt-4o-mini");
  assert.deepEqual(
    panelCalls,
    ["openai/gpt-4o-mini", "openai/gpt-4o-mini", "openai/gpt-4o-mini", "openai/gpt-4o-mini"],
    `all calls: ${calls.join(", ")}`
  );
});

test("priority retries the repeated model after a different model on recoverable failures", async () => {
  const calls: string[] = [];
  const result = await handleComboChat({
    body: { messages: [{ role: "user", content: "hi" }] },
    combo: {
      name: "zigzag",
      strategy: "priority",
      models: [
        { id: "step-a1", model: "openai/gpt-4o-mini", providerId: "openai" },
        { id: "step-b1", model: "claude/sonnet", providerId: "claude" },
        { id: "step-a2", model: "openai/gpt-4o-mini", providerId: "openai" },
      ],
      config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
    },
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      if (calls.length < 3) return jsonResponse(503, { error: { message: "unavailable" } });
      return jsonResponse(200, { choices: [{ message: { content: "ok" } }] });
    },
    isModelAvailable: async () => true,
    log: silentLog(),
    settings: null,
    allCombos: null,
  });

  const detail = await result.text();
  assert.equal(
    result.ok,
    true,
    `status=${result.status} calls=${calls.join(" -> ")} body=${detail}`
  );
  assert.deepEqual(calls, ["openai/gpt-4o-mini", "claude/sonnet", "openai/gpt-4o-mini"]);
});
