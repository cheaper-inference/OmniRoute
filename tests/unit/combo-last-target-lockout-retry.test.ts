/**
 * A transient failure (408/429/5xx) on the LAST target of a combo must still get
 * its same-model retry. The model-lockout short-circuit exists to fail over to a
 * sibling target; with no sibling left it only turned one blip into a 503
 * (the same reasoning #2417 applies to failoverBeforeRetryExplicit).
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-combo-last-target-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "combo-last-target-test-secret";

const core = await import("../../src/lib/db/core.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { clearAllModelLockouts, isModelLocked } =
  await import("../../open-sse/services/accountFallback.ts");

test.beforeEach(() => {
  clearAllModelLockouts();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const noop = () => {};
const log = { info: noop, warn: noop, debug: noop, error: noop };

function run(models: string[], handleSingleModel: (body: unknown, modelStr: string) => Response) {
  return handleComboChat({
    body: { model: "test", messages: [{ role: "user", content: "hi" }] },
    combo: {
      name: "last-target-retry",
      strategy: "priority",
      models: models.map((m) => ({ model: m })),
      config: { maxRetries: 1, maxSetRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
    },
    handleSingleModel: async (body: unknown, modelStr: string) => handleSingleModel(body, modelStr),
    log,
    settings: { modelLockout: { enabled: true, baseCooldownMs: 60_000, maxCooldownMs: 60_000 } },
    allCombos: [],
  });
}

const rateLimited = () =>
  Response.json(
    { error: { message: "Rate limit reached, please slow down", type: "rate_limit_error" } },
    { status: 429 }
  );
const ok = () =>
  Response.json({
    id: "ok",
    object: "chat.completion",
    choices: [{ message: { role: "assistant", content: "ok" } }],
  });

test("the only target of a combo retries a transient 429 instead of failing", async () => {
  const calls: string[] = [];
  const started = Date.now();
  const response = await run(["openai/gpt-4.1"], (_b, modelStr) => {
    calls.push(modelStr);
    return calls.length === 1 ? rateLimited() : ok();
  });
  assert.equal(response.status, 200, "the same-model retry must run on the last target");
  assert.deepEqual(calls, ["openai/gpt-4.1", "openai/gpt-4.1"]);
  assert.ok(Date.now() - started < 10_000, "no wait for the lockout to expire");
  assert.equal(
    isModelLocked("openai", "", "gpt-4.1"),
    false,
    "a recovered last target is not locked (the retry must reach the upstream)"
  );
});

test("a last target that keeps failing is still locked once retries are exhausted", async () => {
  const calls: string[] = [];
  const response = await run(["openai/gpt-4.1"], (_b, modelStr) => {
    calls.push(modelStr);
    return rateLimited();
  });
  assert.equal(response.status, 429);
  assert.deepEqual(calls, ["openai/gpt-4.1", "openai/gpt-4.1"]);
  assert.equal(isModelLocked("openai", "", "gpt-4.1"), true);
});

test("with a sibling target the lockout still fails over instead of retrying", async () => {
  const calls: string[] = [];
  const response = await run(["openai/gpt-4.1", "anthropic/claude-sonnet-5"], (_b, modelStr) => {
    calls.push(modelStr);
    return modelStr === "openai/gpt-4.1" ? rateLimited() : ok();
  });
  assert.equal(response.status, 200);
  assert.deepEqual(calls, ["openai/gpt-4.1", "anthropic/claude-sonnet-5"]);
  assert.equal(isModelLocked("openai", "", "gpt-4.1"), true, "the failing model stays locked");
});
