import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-pressure-self-hop-"));
process.env.DATA_DIR = dataDir;

const { reloadResourcePressureRuntime } = await import("../../open-sse/utils/resourcePressure.ts");
const { ownListenerSelfHopToken, SELF_HOP_HEADER } =
  await import("../../open-sse/utils/selfHop.ts");
const { createAdaptiveAdmissionRuntime } =
  await import("../../open-sse/services/admission/runtime.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { CircuitBreaker, CircuitBreakerOpenError } =
  await import("../../src/shared/utils/circuitBreaker.ts");
const { withChatAdmission } = await import("../../src/sse/handlers/chatAdmission.ts");
const { checkResourcePressureBeforeProviderWork, executeChatWithBreaker } =
  await import("../../src/sse/handlers/chatHelpers.ts");

function injectCriticalPressure() {
  let reads = 0;
  reloadResourcePressureRuntime({
    heapThresholdMb: 100,
    immediateHeapUsedMb: () => {
      reads += 1;
      return 999;
    },
    rssThresholdMb: null,
    schedule: () => {},
    selfRestart: { enabled: false },
  });
  return () => reads;
}

test.after(() => {
  reloadResourcePressureRuntime();
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

test("the pre-provider guard sheds normal traffic and skips sampling for a self-hop", () => {
  const pressureReads = injectCriticalPressure();

  assert.equal(checkResourcePressureBeforeProviderWork()?.status, 503);
  const readsBeforeSelfHop = pressureReads();
  assert.equal(checkResourcePressureBeforeProviderWork({ internalSelfHop: true }), null);
  assert.equal(pressureReads(), readsBeforeSelfHop);
});

test("breaker dispatch sheds normal traffic and reaches the breaker for a self-hop", async (t) => {
  const pressureReads = injectCriticalPressure();
  const breaker = new CircuitBreaker("openai-pressure-self-hop");
  // An open breaker ends dispatch before any provider call.
  const execute = t.mock.method(breaker, "execute", async () => {
    throw new CircuitBreakerOpenError("open", breaker.name, 1_000);
  });
  const options = {
    provider: "openai",
    breaker,
    credentials: { connectionId: "pressure-self-hop" },
  };

  const normal = await executeChatWithBreaker(options);
  assert.ok("localResourcePressureResult" in normal);
  assert.equal(normal.localResourcePressureResult.status, 503);
  assert.equal(execute.mock.callCount(), 0);

  const readsBeforeSelfHop = pressureReads();
  const selfHop = await executeChatWithBreaker({ ...options, internalSelfHop: true });
  assert.ok("result" in selfHop);
  assert.equal(execute.mock.callCount(), 1);
  assert.equal(selfHop.result.response.headers.get("X-OmniRoute-Provider-Breaker"), "open");
  assert.equal(pressureReads(), readsBeforeSelfHop);
});

test("chat admission exempts only the Request carrying the process self-hop token", async (t) => {
  const pressureReads = injectCriticalPressure();
  const runtime = createAdaptiveAdmissionRuntime({
    env: { ADAPTIVE_ADMISSION_MODE: "off", OMNIROUTE_CHAT_VIRTUAL_LANES: "1" },
  });
  t.after(() => runtime.dispose());
  const flags: boolean[] = [];
  const handle = withChatAdmission(
    async (request, _clientRaw, body, _correlationId, context) => {
      flags.push(context.internalSelfHop);
      const rejection = await context.acquire(null, request, body);
      if (rejection) return rejection;
      const perTarget = context.createPerTargetAdmissionHook(null, request);
      const targetAdmitted = await perTarget({
        modelStr: "openai/gpt-4o-mini",
        executionKey: "leg",
        body,
      });
      assert.equal(targetAdmitted, true);
      return new Response(null, { status: 204 });
    },
    { getRuntime: () => runtime }
  );
  const token = ownListenerSelfHopToken();
  const wrongToken = `${token.startsWith("0") ? "1" : "0"}${token.slice(1)}`;
  const requestWith = (headers: HeadersInit) =>
    new Request("http://localhost/v1/chat/completions", { method: "POST", headers });

  for (const headers of [{ [SELF_HOP_HEADER]: wrongToken }, {}, { "x-api-key": "test-api-key" }]) {
    const rejection = await handle(requestWith(headers));
    assert.equal(rejection.status, 503);
    assert.equal((await rejection.json()).error.code, "resource_pressure");
  }

  const readsBeforeSelfHop = pressureReads();
  const admitted = await handle(requestWith({ [SELF_HOP_HEADER]: token }));
  assert.equal(admitted.status, 204);
  assert.equal(pressureReads(), readsBeforeSelfHop);
  assert.deepEqual(flags, [false, false, false, true]);
});
