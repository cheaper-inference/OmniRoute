import assert from "node:assert/strict";
import test from "node:test";

import * as pressure from "../../open-sse/utils/resourcePressure.ts";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

const MiB = 1024 ** 2;
const healthUrl = "http://localhost/api/monitoring/health";

function resourceSample(): pressure.ResourceSignals {
  return {
    observedAtMs: 1_000,
    v8: { heapUsedBytes: 128 * MiB, heapLimitBytes: 512 * MiB },
    process: {
      rssBytes: 0,
      externalBytes: 0,
      arrayBuffersBytes: 0,
      availableBytes: null,
      constrainedBytes: null,
    },
    cgroup: {
      currentBytes: 896 * MiB,
      maxBytes: 1024 * MiB,
      highBytes: 1024 * MiB,
      fileBytes: 128 * MiB,
      events: null,
    },
    psi: {
      someAvg10: 12.5,
      someAvg60: null,
      someAvg300: null,
      fullAvg10: 0,
      fullAvg60: null,
      fullAvg300: null,
      psiSource: "cgroup",
    },
  };
}

function sampleRuntime(sample: () => pressure.ResourceSignals) {
  return pressure.reloadResourcePressureRuntime({
    sample: async () => sample(),
    nowMs: () => 1_000,
    staleAfterMs: 0,
    heapThresholdMb: 450,
    rssThresholdMb: 1_500,
    immediateHeapUsedMb: () => 100,
    immediateRssUsedMb: () => 200,
    selfRestart: { enabled: false },
    thresholds: {
      highRatio: 0.8,
      criticalRatio: 0.95,
      recoveryRatio: 0.7,
      highPsiAvg10: 25,
      criticalPsiAvg10: 50,
      recoveryPsiAvg10: 10,
      sustainedSamplesHigh: 2,
      sustainedSamplesCritical: 1,
      sustainedSamplesRecovery: 2,
      heapAbsoluteThresholdMb: 480,
    },
  });
}

async function refreshPressure(runtime: pressure.ResourcePressureRuntime) {
  runtime.check();
  await runtime.whenRefreshSettled();
}

test("the pressure snapshot reports sampled ratios, PSI, streaks and effective thresholds", async (t) => {
  const runtime = sampleRuntime(resourceSample);
  t.after(() => runtime.dispose());

  const initial = pressure.getResourcePressureSignalsSnapshot();
  assert.equal(initial.severity, "normal");
  assert.equal(initial.sampledAtMs, null);
  assert.deepEqual(initial.memoryRatios, {
    v8Heap: null,
    cgroupWorkingSet: null,
    cgroupHigh: null,
  });

  await refreshPressure(runtime);
  assert.deepEqual(pressure.getResourcePressureSignalsSnapshot(), {
    severity: "normal",
    reason: "none",
    sampledAtMs: 1_000,
    memoryRatios: { v8Heap: 0.25, cgroupWorkingSet: 0.75, cgroupHigh: 0.875 },
    psiSomeAvg10: 12.5,
    psiFullAvg10: 0,
    psiSource: "cgroup",
    elevatedStreak: 1,
    recoveryStreak: 0,
    thresholds: {
      highRatio: 0.8,
      criticalRatio: 0.95,
      recoveryRatio: 0.7,
      highPsiAvg10: 25,
      criticalPsiAvg10: 50,
      recoveryPsiAvg10: 10,
      sustainedSamplesHigh: 2,
      sustainedSamplesCritical: 1,
      sustainedSamplesRecovery: 2,
      heapAbsoluteThresholdMb: 480,
      immediateHeapThresholdMb: 450,
      immediateRssThresholdMb: 1_500,
    },
  });

  await refreshPressure(runtime);
  const elevated = pressure.getResourcePressureSignalsSnapshot();
  assert.equal(elevated.severity, "high");
  assert.equal(elevated.reason, "cgroup_high");
  assert.equal(elevated.elevatedStreak, 0);
});

test("the pressure snapshot preserves unavailable PSI and shows sustained recovery", async (t) => {
  const sample = resourceSample();
  sample.cgroup = {
    currentBytes: null,
    maxBytes: null,
    highBytes: null,
    fileBytes: null,
    events: null,
  };
  sample.psi = null;
  sample.v8.heapUsedBytes = 500 * MiB;
  const runtime = sampleRuntime(() => sample);
  t.after(() => runtime.dispose());

  await refreshPressure(runtime);
  assert.equal(pressure.getResourcePressureSignalsSnapshot().severity, "critical");

  sample.v8 = { ...sample.v8, heapUsedBytes: 128 * MiB };
  await refreshPressure(runtime);
  const recovering = pressure.getResourcePressureSignalsSnapshot();
  assert.equal(recovering.severity, "critical");
  assert.equal(recovering.reason, "v8_heap_absolute");
  assert.equal(recovering.recoveryStreak, 1);
  assert.equal(recovering.psiSomeAvg10, null);
  assert.equal(recovering.psiFullAvg10, null);
  assert.equal(recovering.psiSource, null);
  assert.deepEqual(recovering.memoryRatios, {
    v8Heap: 0.25,
    cgroupWorkingSet: null,
    cgroupHigh: null,
  });
});

test("GET monitoring health includes resourcePressure only for management callers", async (t) => {
  const core = await import("../../src/lib/db/core.ts");
  t.after(() => core.resetDbInstance());
  const { GET } = await import("../../src/app/api/monitoring/health/route.ts");
  const runtime = sampleRuntime(resourceSample);
  t.after(() => runtime.dispose());
  await refreshPressure(runtime);

  const full = await GET(await makeManagementSessionRequest(healthUrl));
  assert.equal(full.status, 200);
  const fullBody = await full.json();
  assert.ok(fullBody.resourcePressure, "management health must include resourcePressure");
  assert.deepEqual(fullBody.resourcePressure, pressure.getResourcePressureSignalsSnapshot());

  const publicResponse = await GET(new Request(healthUrl));
  assert.equal(publicResponse.status, 200);
  const publicBody = await publicResponse.json();
  assert.deepEqual(publicBody, { status: fullBody.status, setupComplete: fullBody.setupComplete });
});
