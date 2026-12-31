import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-agy-lease-cancellation-"));

process.env.DATA_DIR = dataDir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

const state = await import("../../src/sse/services/antigravityRoutingState.ts");
const lifecycle = await import("../../src/sse/services/antigravityLeaseLifecycle.ts");

const MODEL = "gemini-3.7-flash-high";

test.beforeEach(() => state.__resetAntigravityRoutingStateForTests());

function acquire() {
  const result = state.tryAcquireAntigravityLease({
    connectionId: "account-a",
    requestedModel: MODEL,
  });
  assert.equal(result.kind, "acquired");
  if (result.kind !== "acquired") throw new Error("unreachable");
  return result.lease;
}

function held(): boolean {
  return !state.getAntigravityLeaseAvailability({
    connectionId: "account-a",
    requestedModel: MODEL,
  }).available;
}

function sseResponse(body: ReadableStream<Uint8Array>): Response {
  return new Response(body, { headers: { "content-type": "text/event-stream" } });
}

test("a reader failure releases the lease and reaches the consumer unchanged", async () => {
  const lease = acquire();
  const failure = { cause: "read failed" };
  const upstream = new ReadableStream<Uint8Array>({
    pull(controller) {
      controller.error(failure);
    },
  });
  const response = lifecycle.holdAntigravityLeaseThroughResponse(
    sseResponse(upstream),
    lease.id,
    null
  );
  assert.ok(response.body);
  await assert.rejects(response.body.getReader().read(), (error: unknown) => error === failure);
  assert.equal(held(), false);
});

test("a failed upstream cancellation preserves the reason and releases the lease", async () => {
  const lease = acquire();
  const reason = { cause: "consumer stopped" };
  const failure = new Error("upstream cancellation failed");
  let received: unknown;
  const upstream = new ReadableStream<Uint8Array>({
    cancel(value: unknown) {
      received = value;
      throw failure;
    },
  });
  const response = lifecycle.holdAntigravityLeaseThroughResponse(
    sseResponse(upstream),
    lease.id,
    null
  );
  assert.ok(response.body);
  assert.equal(held(), true);
  await assert.rejects(response.body.cancel(reason), (error: unknown) => error === failure);
  assert.equal(received, reason);
  assert.equal(held(), false);
});
