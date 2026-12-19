/**
 * A local combo deadline without connection attribution (`scopedFailure`) must
 * not record a model lockout, because that lockout applies across every
 * connection for the model on later requests.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-combo-timeout-lockout-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { clearAllModelLockouts, getModelLockoutInfo } =
  await import("../../open-sse/services/accountFallback.ts");
const { resetAllComboMetrics } = await import("../../open-sse/services/comboMetrics.ts");

const noop = () => {};
const log = { info: noop, warn: noop, debug: noop, error: noop };

function okResponse(content: string) {
  return new Response(JSON.stringify({ choices: [{ message: { role: "assistant", content } }] }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

test.beforeEach(() => {
  resetAllComboMetrics();
  clearAllModelLockouts();
});

test("local combo deadline without connection attribution does not record a model lockout", async () => {
  const res = await handleComboChat({
    body: { messages: [{ role: "user", content: "ping" }] },
    combo: {
      name: "timeout-lockout-local",
      strategy: "priority",
      models: ["opencode-go/alpha"],
      config: {
        maxRetries: 0,
        retryDelayMs: 0,
        fallbackDelayMs: 0,
        targetTimeoutMs: 40,
      },
    },
    handleSingleModel: async (_b: Record<string, unknown>, _modelStr: string, target) => {
      return await new Promise<Response>((resolve) => {
        const sig = target?.modelAbortSignal;
        const onAbort = () => resolve(new Response(null, { status: 599 }));
        if (sig?.aborted) {
          onAbort();
          return;
        }
        sig?.addEventListener("abort", onAbort, { once: true });
      });
    },
    isModelAvailable: async () => true,
    log,
    settings: { modelLockout: { enabled: true, errorCodes: [504], baseCooldownMs: 60_000 } },
    allCombos: null,
  });

  assert.ok(res.status >= 500, `expected failure status, got ${res.status}`);
  assert.equal(
    getModelLockoutInfo("opencode-go", "", "alpha"),
    null,
    "an unattributed local deadline must not cool the model for later requests"
  );
});

test("returns a recovery response when a later target succeeds", async () => {
  const res = await handleComboChat({
    body: { messages: [{ role: "user", content: "ping" }] },
    combo: {
      name: "timeout-lockout-failover",
      strategy: "priority",
      models: ["opencode-go/primary", "claude/backup"],
      config: {
        maxRetries: 0,
        retryDelayMs: 0,
        fallbackDelayMs: 0,
        targetTimeoutMs: 40,
      },
    },
    handleSingleModel: async (_b: Record<string, unknown>, modelStr: string, _target) => {
      if (modelStr === "opencode-go/primary") {
        return new Response(
          JSON.stringify({
            error: {
              message: "Model opencode-go/primary timed out",
              type: "combo_target_timeout",
              code: "combo_target_timeout",
            },
          }),
          { status: 504, headers: { "Content-Type": "application/json" } }
        );
      }
      return okResponse("recovered");
    },
    isModelAvailable: async () => true,
    log,
    settings: { modelLockout: { enabled: true, errorCodes: [504], baseCooldownMs: 60_000 } },
    allCombos: null,
  });

  assert.equal(res.status, 200);
});
