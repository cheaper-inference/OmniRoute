/**
 * KEA-9162 item 2: a valid internal self-hop already passed the outer body admission,
 * so the adaptive-admission pressure fuse must not shed it either (default shadow mode
 * runs the fuse on every request). Client traffic keeps the fuse.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  createChatAdmissionContext,
  createPerTargetAdmissionHook,
} from "../../src/sse/handlers/chatAdmission.ts";
import {
  createAdaptiveAdmissionRuntime,
  DEFAULT_ADAPTIVE_ADMISSION_CONFIG,
  type AdaptiveAdmissionRuntime,
} from "../../open-sse/services/admission/runtime.ts";
import type { ResourcePressureGuardResult } from "../../open-sse/utils/resourcePressure.ts";

const BODY = { messages: [{ role: "user", content: "hi" }], stream: false };

function criticalGuard(): ResourcePressureGuardResult {
  return {
    response: new Response(JSON.stringify({ error: { message: "busy" } }), { status: 503 }),
  } as unknown as ResourcePressureGuardResult;
}

function makeRuntime(virtualLanes = false): AdaptiveAdmissionRuntime {
  return createAdaptiveAdmissionRuntime({
    config: { ...DEFAULT_ADAPTIVE_ADMISSION_CONFIG, virtualLanes },
    checkResourcePressure: () => criticalGuard(),
  });
}

test("runtime pressure fuse sheds client traffic but admits a verified self-hop", async (t) => {
  const runtime = makeRuntime();
  t.after(() => runtime.dispose());

  const client = await runtime.acquire({ tenantKey: "t", body: BODY });
  assert.equal(client.status, "rejected");
  if (client.status === "rejected") assert.equal(client.code, "resource_pressure");

  const selfHop = await runtime.acquire({ tenantKey: "t", body: BODY, internalSelfHop: true });
  assert.equal(selfHop.status, "admitted");
  if (selfHop.status === "admitted") selfHop.lease.release("success");
});

test("chat admission context forwards the self-hop flag to the runtime", async (t) => {
  const runtime = makeRuntime();
  t.after(() => runtime.dispose());

  const clientCtx = createChatAdmissionContext(() => runtime);
  const rejection = await clientCtx.acquire("tenant", { signal: null }, BODY);
  assert.equal(rejection?.status, 503);

  const selfHopCtx = createChatAdmissionContext(() => runtime);
  const admitted = await selfHopCtx.acquire(
    "tenant",
    { signal: null, internalSelfHop: true },
    BODY
  );
  assert.equal(admitted, null);
  selfHopCtx.getAdmittedState()?.admitted.lease.release("success");
});

test("per-target probe under virtual lanes skips client targets but admits self-hop targets", async (t) => {
  const runtime = makeRuntime(true);
  t.after(() => runtime.dispose());
  const target = { body: BODY } as Parameters<ReturnType<typeof createPerTargetAdmissionHook>>[0];

  const clientProbe = createPerTargetAdmissionHook(runtime, "tenant", null);
  assert.equal(await clientProbe(target), false);

  const selfHopProbe = createPerTargetAdmissionHook(runtime, "tenant", null, true);
  assert.equal(await selfHopProbe(target), true);
});
