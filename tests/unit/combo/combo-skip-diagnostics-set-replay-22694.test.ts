// #22694: a priority combo whose first target fails with a deterministic 400, followed by
// targets refused by the local provider circuit breaker and targets skipped before dispatch.
// (1) The terminal diagnostics must name the targets skipped before dispatch, whatever the
//     terminal reason is; before the fix they were listed only for all_targets_skipped.
// (2) Set retry must not replay a set whose failures were only deterministic 4xx errors and
//     local circuit refusals: the replay sends the same 400 upstream again.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-combo-22694-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const { handleComboChat } = await import("../../../open-sse/services/combo.ts");
const { clearAllModelLockouts } = await import("../../../open-sse/services/accountFallback.ts");
const { resetAllCircuitBreakers } = await import("../../../src/shared/utils/circuitBreaker.ts");
const { resetDbInstance } = await import("../../../src/lib/db/core.ts");

test.afterEach(() => {
  clearAllModelLockouts();
  resetAllCircuitBreakers();
});

test.after(() => {
  resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function log() {
  return { info() {}, warn() {}, debug() {}, error() {} };
}

function failure(status: number, message: string) {
  return Response.json({ error: { message } }, { status });
}

// The response the local provider circuit breaker returns instead of calling the upstream.
function localCircuitRefusal() {
  return Response.json(
    { error: { message: "Provider circuit breaker is open", code: "provider_circuit_open" } },
    { status: 503, headers: { "x-omniroute-provider-breaker": "open" } }
  );
}

function comboConfig(models: string[], maxSetRetries: number) {
  return {
    name: `combo-22694-${Math.random()}`,
    strategy: "priority",
    models: models.map((modelStr) => ({
      kind: "model" as const,
      model: modelStr,
      providerId: modelStr.split("/")[0],
    })),
    config: { maxRetries: 0, retryDelayMs: 0, maxSetRetries, setRetryDelayMs: 0 },
  };
}

const POOL = ["openai/muse-400", "claude/b1", "claude/b2", "gemini/healthy-1", "gemini/healthy-2"];

async function runPool(models: string[], maxSetRetries: number) {
  const calls: string[] = [];
  const combo = comboConfig(models, maxSetRetries);
  const result = await handleComboChat({
    body: {},
    combo,
    allCombos: [combo],
    settings: null,
    log: log(),
    // The gemini targets are skipped before dispatch (no credentials available).
    isModelAvailable: async (modelStr: string) => !modelStr.startsWith("gemini/"),
    handleSingleModel: async (_body: unknown, modelStr: string) => {
      calls.push(modelStr);
      if (modelStr === "openai/muse-400")
        return failure(400, "This model does not accept the reasoning field").clone();
      if (modelStr.startsWith("claude/")) return localCircuitRefusal();
      return failure(500, "internal server error").clone();
    },
  });
  return { calls, result };
}

test("#22694: diagnostics name the targets skipped before dispatch for any terminal reason", async () => {
  const { result } = await runPool(POOL, 0);
  assert.equal(result.ok, false);
  const body = (await result.json()) as {
    diagnostics?: {
      terminalReason?: string;
      skippedTargets?: Array<{ reason: string; targets: string[] }>;
    };
  };
  // Precondition: two targets were dispatched, so this is not the all_targets_skipped path.
  assert.notEqual(body.diagnostics?.terminalReason, "all_targets_skipped");
  assert.deepEqual(body.diagnostics?.skippedTargets, [
    { reason: "availability", targets: ["gemini/healthy-1", "gemini/healthy-2"] },
  ]);
});

test("#22694: set retry does not replay a set of deterministic 4xx and local circuit refusals", async () => {
  const { calls, result } = await runPool(POOL, 1);
  assert.equal(result.ok, false);
  assert.deepEqual(calls, ["openai/muse-400", "claude/b1", "claude/b2"]);
});

test("#22694 guard: a set with a transient upstream failure is still replayed", async () => {
  const { calls } = await runPool(["openai/muse-400", "anthropic/flaky"], 1);
  assert.deepEqual(calls, [
    "openai/muse-400",
    "anthropic/flaky",
    "openai/muse-400",
    "anthropic/flaky",
  ]);
});

test("#22694 guard: a set of local circuit refusals only is still replayed", async () => {
  const { calls } = await runPool(["claude/b1", "claude/b2"], 1);
  assert.deepEqual(calls, ["claude/b1", "claude/b2", "claude/b1", "claude/b2"]);
});
