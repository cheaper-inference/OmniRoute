/**
 * A local combo target timeout (504 combo_target_timeout) must attribute its
 * model lockout to the connection that was actually in flight when the timer
 * fired, rather than recording an unattributed blank-connection lockout that
 * blocks healthy sibling accounts on later requests.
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
const { buildTargetTimeoutRunner } =
  await import("../../open-sse/services/combo/targetTimeoutRunner.ts");
const { getComboFirstOutputHook } =
  await import("../../open-sse/services/combo/nonStreamFirstOutput.ts");
const { cleanupTempDataDir } = await import("../_setup/tempDataDir.ts");

const noop = () => {};
const log = { info: noop, warn: noop, debug: noop, error: noop };

function okResponse(content: string) {
  return new Response(JSON.stringify({ choices: [{ message: { role: "assistant", content } }] }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

function silentSseResponse(connectionId?: string): Response {
  const headers: Record<string, string> = { "Content-Type": "text/event-stream" };
  if (connectionId) headers["X-OmniRoute-Selected-Connection-Id"] = connectionId;
  return new Response(
    new ReadableStream<Uint8Array>({
      start() {
        // Keep the stream open without emitting output so the first-output gate expires.
      },
    }),
    { status: 200, headers }
  );
}

test.beforeEach(() => {
  resetAllComboMetrics();
  clearAllModelLockouts();
});

test.after(() => cleanupTempDataDir(TEST_DATA_DIR));

test("local combo deadline locks only the selected connection and leaves siblings unlocked", async () => {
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
      target?.comboFirstOutput?.onConnectionSelected?.("conn-a");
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
  assert.ok(
    getModelLockoutInfo("opencode-go", "conn-a", "alpha"),
    "the stalled connection must be locked so the next request avoids it"
  );
  assert.equal(
    getModelLockoutInfo("opencode-go", "conn-b", "alpha"),
    null,
    "healthy sibling connections must stay unlocked"
  );
  assert.equal(
    getModelLockoutInfo("opencode-go", "", "alpha"),
    null,
    "an attributed timeout must not record a blank-connection model lockout"
  );
});

/** One stalled combo request for opencode-go/alpha whose dispatch reports `resolvedModel`. */
async function stallWithResolvedModel(resolvedModel: string): Promise<void> {
  await handleComboChat({
    body: { messages: [{ role: "user", content: "ping" }] },
    combo: {
      name: "timeout-lockout-resolved",
      strategy: "priority",
      models: ["opencode-go/alpha"],
      config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0, targetTimeoutMs: 40 },
    },
    handleSingleModel: async (_b: Record<string, unknown>, _modelStr: string, target) => {
      target?.comboFirstOutput?.onConnectionSelected?.("conn-a", resolvedModel);
      return await new Promise<Response>((resolve) => {
        target?.modelAbortSignal?.addEventListener(
          "abort",
          () => resolve(new Response(null, { status: 599 })),
          { once: true }
        );
      });
    },
    isModelAvailable: async () => true,
    log,
    settings: { modelLockout: { enabled: true, errorCodes: [504], baseCooldownMs: 60_000 } },
    allCombos: null,
  });
}

test("the lockout covers the step's model name and the one it resolved to", async () => {
  await stallWithResolvedModel("alpha-base");
  assert.ok(getModelLockoutInfo("opencode-go", "conn-a", "alpha"));
  assert.ok(getModelLockoutInfo("opencode-go", "conn-a", "alpha-base"));
  assert.equal(getModelLockoutInfo("opencode-go", "conn-b", "alpha-base"), null);
  assert.equal(getModelLockoutInfo("opencode-go", "", "alpha-base"), null);
});

test("one stall counts once when both names are the same model", async () => {
  await stallWithResolvedModel("Alpha");
  assert.equal(getModelLockoutInfo("opencode-go", "conn-a", "alpha")?.failureCount, 1);
});

test("targetTimeoutRunner attributes pre-header and streaming timeouts to the active connection", async () => {
  const pinnedRunner = buildTargetTimeoutRunner({
    comboTargetTimeoutMs: 40,
    log,
    handleSingleModel: async (_b, _m, target) =>
      await new Promise<Response>((resolve) => {
        const sig = target?.modelAbortSignal;
        const onAbort = () => resolve(new Response(null, { status: 599 }));
        if (sig?.aborted) onAbort();
        else sig?.addEventListener("abort", onAbort, { once: true });
      }),
  });
  const pinnedRes = await pinnedRunner({}, "opencode-go/alpha", {
    modelStr: "opencode-go/alpha",
    provider: "opencode-go",
    model: "alpha",
    connectionId: "conn-pinned",
    priority: 1,
    weight: 1,
  });
  assert.equal(pinnedRes.status, 504);
  assert.equal(pinnedRes.headers.get("X-OmniRoute-Selected-Connection-Id"), "conn-pinned");

  const streamRunner = buildTargetTimeoutRunner({
    comboTargetTimeoutMs: 40,
    log,
    handleSingleModel: async (_b, _m, target) => {
      target?.comboFirstOutput?.onConnectionSelected?.("conn-a");
      return silentSseResponse("conn-b");
    },
  });
  const streamRes = await streamRunner({}, "opencode-go/alpha");
  assert.equal(streamRes.status, 504);
  assert.equal(
    streamRes.headers.get("X-OmniRoute-Selected-Connection-Id"),
    "conn-b",
    "response header connection must take precedence when dispatch rotated before headers"
  );

  const hook = {
    onFirstOutput: noop,
    onAttemptStart: noop,
    onConnectionSelected: noop,
  };
  const carried = getComboFirstOutputHook({ comboFirstOutput: hook });
  assert.equal(carried?.onConnectionSelected, hook.onConnectionSelected);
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
          {
            status: 504,
            headers: {
              "Content-Type": "application/json",
              "X-OmniRoute-Selected-Connection-Id": "conn-primary",
            },
          }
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
