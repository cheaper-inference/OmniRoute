import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import {
  createAdaptiveAdmissionRuntime,
  DEFAULT_ADAPTIVE_ADMISSION_CONFIG,
} from "../../open-sse/services/admission/runtime.ts";
import { isMarkedLocalProcessPressureResponse } from "../../open-sse/utils/localPressureResponse.ts";
import { executeRecordedTriageChatCompletion } from "../../src/lib/issueAgent/execution.ts";
import { createRecordedTriageRun } from "../../src/lib/issueAgent/recordedTriage.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { getCustomModels } from "../../src/lib/db/models.ts";
import { createProviderConnection } from "../../src/lib/db/providers.ts";
import { createValidateAndAddHandler } from "../../src/lib/modelValidation/http.ts";
import { validateAndAddModel } from "../../src/lib/modelValidation/service.ts";
import { projectChatAdmissionSummary } from "../../src/lib/monitoring/observability.ts";
import {
  admitChatRequest,
  perConnectionAdmissionController,
} from "../../src/shared/middleware/chatBodyAdmission.ts";
import { checkResourcePressureBeforeProviderWork } from "../../src/sse/handlers/chatHelpers.ts";
import { resolveRequestPriorityClass } from "../../open-sse/utils/requestPriority.ts";
import { reloadResourcePressureRuntime } from "../../open-sse/utils/resourcePressure.ts";
import { ownListenerSelfHopToken, SELF_HOP_HEADER } from "../../open-sse/utils/selfHop.ts";

const MiB = 1024 ** 2;
const PRIORITY_HEADER = "x-omniroute-priority";
const LEGACY_BODY =
  '{"error":{"message":"Service temporarily unavailable due to resource pressure. Retry shortly.","type":"server_error","code":"resource_pressure"}}';
const BACKGROUND_BODY =
  '{"error":{"message":"Service temporarily unavailable due to resource pressure. Retry shortly.","type":"server_error","code":"resource_pressure","reason":"background_shed"}}';
const legacyAdmissionHeaders = {
  "access-control-allow-headers":
    "Content-Type, Authorization, x-api-key, anthropic-version, x-omniroute-connection, x-omniroute-allow-cross-version-fallback, X-OmniRoute-Lease-Owner, X-OmniRoute-Lease-Generation, x-internal-test, accept",
  "access-control-allow-methods": "GET, POST, PUT, DELETE, PATCH, OPTIONS",
  "content-type": "application/json",
  "retry-after": "2",
};
const legacyProviderHeaders = { "content-type": "application/json", "retry-after": "5" };

test.after(() => resetDbInstance());

function chatRequest(priority?: string, selfHop = false): Request {
  const headers = new Headers({ "content-type": "application/json" });
  if (priority !== undefined) headers.set(PRIORITY_HEADER, priority);
  if (selfHop) headers.set(SELF_HOP_HEADER, ownListenerSelfHopToken());
  return new Request("http://127.0.0.1:20128/v1/chat/completions", {
    method: "POST",
    headers,
    body: "{}",
  });
}

const pressureSamples = { normal: 100, high: 880, critical: 950 } as const;

test("only the background header value or shadow traffic selects background priority", () => {
  assert.equal(resolveRequestPriorityClass(), "interactive");
  for (const value of [
    undefined,
    "",
    "interactive",
    "high",
    "critical",
    "background, interactive",
  ]) {
    assert.equal(resolveRequestPriorityClass(chatRequest(value)), "interactive");
  }
  assert.equal(
    resolveRequestPriorityClass(chatRequest("bAcKgRoUnD"), { trafficType: "production" }),
    "background"
  );
  assert.equal(
    resolveRequestPriorityClass(chatRequest("interactive"), { trafficType: "shadow" }),
    "background"
  );
  assert.equal(resolveRequestPriorityClass(undefined, { trafficType: "shadow" }), "background");
});

async function injectPressure(t: TestContext, heapUsedMb: number) {
  const runtime = reloadResourcePressureRuntime({
    heapThresholdMb: null,
    rssThresholdMb: null,
    nowMs: () => 0,
    thresholds: { sustainedSamplesHigh: 1, sustainedSamplesCritical: 1 },
    sample: async () => ({
      observedAtMs: 0,
      v8: { heapUsedBytes: heapUsedMb * MiB, heapLimitBytes: 1000 * MiB },
      process: {
        rssBytes: 200 * MiB,
        externalBytes: 0,
        arrayBuffersBytes: 0,
        availableBytes: null,
        constrainedBytes: null,
      },
      cgroup: {
        currentBytes: null,
        maxBytes: null,
        highBytes: null,
        fileBytes: null,
        events: null,
      },
      psi: null,
    }),
  });
  t.after(() => runtime.dispose());
  runtime.check();
  await runtime.whenRefreshSettled();
  return runtime;
}

test("internal triage is shed before ingestion even when a header requests interactive priority", async (t) => {
  await injectPressure(t, pressureSamples.high);
  const run = createRecordedTriageRun({ issueUrl: "https://github.com/example/project/issues/1" });

  for (const priority of [undefined, "interactive", "unknown"]) {
    const result = await executeRecordedTriageChatCompletion({ run }, async (request) => {
      if (priority !== undefined) request.headers.set(PRIORITY_HEADER, priority);
      const admission = await admitChatRequest(request, { hardMaxBytes: MiB, queueMs: 0 });
      if (admission.admit === false) {
        assert.equal(request.bodyUsed, false);
        assert.equal(isMarkedLocalProcessPressureResponse(admission.response), true);
        return admission.response;
      }
      admission.lease?.release();
      return Response.json({ admitted: true });
    });

    assert.equal(result.status, 503, `internal triage with priority header ${priority}`);
    assert.deepEqual(result.body, JSON.parse(BACKGROUND_BODY));
    assert.equal(checkResourcePressureBeforeProviderWork(chatRequest(priority)), null);
  }
});

test("adaptive admission sheds background at high pressure and honors the verified self-hop", async (t) => {
  await injectPressure(t, pressureSamples.high);
  const admission = createAdaptiveAdmissionRuntime({ config: DEFAULT_ADAPTIVE_ADMISSION_CONFIG });
  t.after(() => admission.dispose());
  const input = { tenantKey: "tenant", body: {}, requestPriority: "background" } as const;

  const rejected = await admission.acquire(input);
  assert.equal(rejected.status, "rejected");
  if (rejected.status !== "rejected") return;
  assert.equal(rejected.response.status, 503);
  assert.equal(await rejected.response.text(), BACKGROUND_BODY);

  const selfHop = await admission.acquire({ ...input, internalSelfHop: true });
  assert.equal(selfHop.status, "admitted");
  if (selfHop.status === "admitted") selfHop.lease.release("success");
});

test("model validation returns a local background shed before dispatching or saving a model", async (t) => {
  await injectPressure(t, pressureSamples.high);
  const connection = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "test-validation-key",
    isActive: true,
  });
  const upstream = t.mock.method(globalThis, "fetch", async () => {
    assert.fail("a shed validation probe must not reach the provider");
  });
  const post = createValidateAndAddHandler({
    authorize: async () => null,
    validateAndAdd: validateAndAddModel,
  });
  const modelId = "pressure-shed-validation";
  const response = await post(
    new Request("http://localhost/api/provider-models/validate-and-add", {
      method: "POST",
      body: JSON.stringify({
        provider: "openai",
        modelId,
        connectionId: connection.id,
        allowInference: true,
      }),
    })
  );

  assert.equal(response.status, 503);
  assert.equal(await response.text(), BACKGROUND_BODY);
  assert.equal(upstream.mock.callCount(), 0);
  assert.equal(
    (await getCustomModels("openai")).some((model) => model.id === modelId),
    false
  );
});

for (const [severity, heapUsedMb] of Object.entries(pressureSamples)) {
  for (const priority of [undefined, "BaCkGrOuNd"]) {
    for (const selfHop of [false, true]) {
      const background = priority !== undefined;
      const shed = !selfHop && (severity === "critical" || (severity === "high" && background));
      test(`admission and provider guard: ${severity}, ${priority ?? "no header"}, self-hop=${selfHop}`, async (t) => {
        const runtime = await injectPressure(t, heapUsedMb);
        assert.equal(runtime.getObservation().state.severity, severity);
        const before = projectChatAdmissionSummary(perConnectionAdmissionController.snapshot());
        assert.ok(before);

        const setTimeoutSpy = t.mock.method(globalThis, "setTimeout");
        const request = chatRequest(priority, selfHop);
        const result = await admitChatRequest(request, { hardMaxBytes: MiB, queueMs: 5_000 });
        const guard = checkResourcePressureBeforeProviderWork(request);
        assert.equal(result.admit, !shed);
        assert.equal(guard?.status, shed ? 503 : undefined);

        if (result.admit === false) {
          assert.equal(result.response.status, 503);
          assert.equal(request.bodyUsed, false);
          assert.equal(setTimeoutSpy.mock.callCount(), 0, "pressure shed must not enter the queue");
          assert.deepEqual(Object.fromEntries(result.response.headers), legacyAdmissionHeaders);
          assert.equal(await result.response.text(), background ? BACKGROUND_BODY : LEGACY_BODY);
        } else {
          result.lease?.release();
          assert.equal(await result.request.text(), "{}");
        }
        if (guard) {
          assert.deepEqual(Object.fromEntries(guard.response.headers), legacyProviderHeaders);
          assert.equal(await guard.response.text(), background ? BACKGROUND_BODY : LEGACY_BODY);
        }

        const after = projectChatAdmissionSummary(perConnectionAdmissionController.snapshot());
        assert.ok(after);
        const expectedBackgroundSheds = shed && background ? 2 : 0;
        assert.equal(
          (after.shedsByReason.background_shed ?? 0) - (before.shedsByReason.background_shed ?? 0),
          expectedBackgroundSheds
        );
        assert.equal(after.shedTotal - before.shedTotal, expectedBackgroundSheds || Number(shed));
      });
    }
  }
}
