/**
 * comboTimeoutMs is the combo's wall-clock budget, measured from comboStartTime like every
 * other deadline check in comboAttemptLoop.ts. The loop-safety timer used to be re-armed with
 * the FULL budget on every set retry, so a set retry that started near the deadline got a
 * second full budget and the client waited up to about twice comboTimeoutMs.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { handleComboChat } = await import("../../open-sse/services/combo.ts");

const BUDGET_MS = 1500;
const log = { info() {}, warn() {}, debug() {}, error() {} };

function deadlineCombo(maxSetRetries: number, setRetryDelayMs = 1) {
  return {
    name: `set-retry-deadline-${maxSetRetries}-${setRetryDelayMs}`,
    strategy: "priority",
    config: { maxRetries: 0, maxSetRetries, setRetryDelayMs, comboTimeoutMs: BUDGET_MS },
    models: [
      {
        kind: "model",
        provider: "codex",
        providerId: "codex",
        model: "m-a",
        connectionId: "conn-A",
        id: `set-retry-deadline-${maxSetRetries}-${setRetryDelayMs}-0`,
      },
    ],
  };
}

function sleep(ms: number, signal?: AbortSignal | null): Promise<void> {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      resolve();
    });
  });
}

async function run(maxSetRetries: number, setRetryDelayMs = 1) {
  const combo = deadlineCombo(maxSetRetries, setRetryDelayMs);
  const dispatchedAt: number[] = [];
  const startedAt = Date.now();
  const response = await handleComboChat({
    body: { model: combo.name, messages: [{ role: "user", content: "hi" }], stream: false },
    combo,
    allCombos: [combo],
    isModelAvailable: async () => true,
    relayOptions: undefined,
    signal: undefined,
    settings: {},
    log,
    handleSingleModel: async (
      _body: unknown,
      _modelStr: string,
      target?: { modelAbortSignal?: AbortSignal | null }
    ) => {
      dispatchedAt.push(Date.now() - startedAt);
      if (dispatchedAt.length === 1) {
        // Set 1 fails transiently just before the deadline.
        await sleep(1200, target?.modelAbortSignal);
        return new Response(JSON.stringify({ error: { message: "overloaded" } }), { status: 503 });
      }
      // Set 2 is slow; it should be cut at the combo deadline, not a full budget later.
      await sleep(5000, target?.modelAbortSignal);
      return Response.json({ choices: [{ message: { role: "assistant", content: "late" } }] });
    },
  });
  return { status: response.status, elapsedMs: Date.now() - startedAt, dispatchedAt };
}

test("a set retry does not get a fresh comboTimeoutMs budget", async () => {
  const { status, elapsedMs, dispatchedAt } = await run(1);

  assert.equal(status, 504);
  assert.equal(dispatchedAt.length, 2, "the set retry still runs while budget remains");
  assert.ok(
    elapsedMs < BUDGET_MS + 600,
    `combo answered after ${elapsedMs}ms against a ${BUDGET_MS}ms comboTimeoutMs`
  );
});

test("a set retry whose delay ends past the deadline is not started", async () => {
  const { status, elapsedMs, dispatchedAt } = await run(1, 500);

  assert.equal(status, 504);
  assert.deepEqual(dispatchedAt.length, 1, `dispatched at ${dispatchedAt.join(", ")}ms`);
  assert.ok(elapsedMs < BUDGET_MS + 600, `combo answered after ${elapsedMs}ms`);
});
