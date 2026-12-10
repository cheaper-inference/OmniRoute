import assert from "node:assert/strict";
import test from "node:test";

import { createAdaptiveAdmissionRuntime } from "../../open-sse/services/admission/runtime.ts";
import {
  checkResourcePressureGuard,
  getResourcePressureSignalsSnapshot,
  reloadResourcePressureRuntime,
} from "../../open-sse/utils/resourcePressure.ts";
import { projectAdaptiveAdmissionSummary } from "../../src/lib/monitoring/observability.ts";

const MB = 1024 * 1024;
const CGROUP = "/sys/fs/cgroup";

test("pressure signals preserve sampled values and nulls for missing readings", async (t) => {
  let now = 1_020;
  let sampleTime = 1_000;
  let heapAvailable = true;
  const files = new Map([
    [`${CGROUP}/memory.current`, String(400.5 * MB)],
    [`${CGROUP}/memory.max`, String(1024 * MB)],
    [`${CGROUP}/memory.high`, String(768 * MB)],
    [`${CGROUP}/memory.stat`, `file ${64 * MB}`],
    [`${CGROUP}/memory.pressure`, "some avg10=1.25\nfull avg10=0.00\n"],
  ]);
  const runtime = reloadResourcePressureRuntime({
    nowMs: () => now,
    heapThresholdMb: null,
    rssThresholdMb: null,
    selfRestart: { enabled: false },
    samplerDeps: {
      fs: { readText: async (path) => files.get(path) ?? null },
      nowMs: () => sampleTime,
      memoryUsage: () => {
        throw new Error("process memory unavailable");
      },
      heapStatistics: () => {
        if (!heapAvailable) throw new Error("V8 stats unavailable");
        return { used_heap_size: 128.5 * MB, heap_size_limit: 512 * MB };
      },
    },
  });
  t.after(() => runtime.dispose());

  assert.deepEqual(getResourcePressureSignalsSnapshot(), {
    cgroupCurrentMb: null,
    cgroupMaxMb: null,
    cgroupHighMb: null,
    cgroupFileMb: null,
    v8HeapUsedMb: null,
    v8HeapLimitMb: null,
    psiSomeAvg10: null,
    psiFullAvg10: null,
    sampleAgeMs: null,
  });
  assert.equal(runtime.getObservation().signals, null);

  checkResourcePressureGuard();
  await runtime.whenRefreshSettled();
  now = 1_045;
  assert.deepEqual(getResourcePressureSignalsSnapshot(), {
    cgroupCurrentMb: 400.5,
    cgroupMaxMb: 1024,
    cgroupHighMb: 768,
    cgroupFileMb: 64,
    v8HeapUsedMb: 128.5,
    v8HeapLimitMb: 512,
    psiSomeAvg10: 1.25,
    psiFullAvg10: 0,
    sampleAgeMs: 45,
  });

  heapAvailable = false;
  files.set(`${CGROUP}/memory.max`, "max");
  files.set(`${CGROUP}/memory.stat`, "file 0");
  files.delete(`${CGROUP}/memory.high`);
  files.delete(`${CGROUP}/memory.pressure`);
  now = sampleTime = 2_100;
  checkResourcePressureGuard();
  await runtime.whenRefreshSettled();

  assert.deepEqual(getResourcePressureSignalsSnapshot(), {
    cgroupCurrentMb: 400.5,
    cgroupMaxMb: null,
    cgroupHighMb: null,
    cgroupFileMb: 0,
    v8HeapUsedMb: null,
    v8HeapLimitMb: null,
    psiSomeAvg10: null,
    psiFullAvg10: null,
    sampleAgeMs: 0,
  });
});

test("adaptive admission counts critical rejections by guard reason", async (t) => {
  let usedHeapMb = 0;
  const files = new Map([
    [`${CGROUP}/memory.current`, String(1000 * MB)],
    [`${CGROUP}/memory.max`, String(1024 * MB)],
  ]);
  const pressure = reloadResourcePressureRuntime({
    heapThresholdMb: 512,
    rssThresholdMb: null,
    immediateHeapUsedMb: () => usedHeapMb,
    nowMs: () => 1_000,
    thresholds: { sustainedSamplesCritical: 1 },
    selfRestart: { enabled: false },
    samplerDeps: {
      fs: { readText: async (path) => files.get(path) ?? null },
      nowMs: () => 1_000,
      heapStatistics: () => ({ used_heap_size: 128 * MB, heap_size_limit: 512 * MB }),
    },
  });
  const runtime = createAdaptiveAdmissionRuntime();
  t.after(() => {
    runtime.dispose();
    pressure.dispose();
  });

  checkResourcePressureGuard();
  await pressure.whenRefreshSettled();
  const input = { tenantKey: "guarded", body: { messages: [] } };
  assert.equal((await runtime.acquire(input)).status, "rejected");
  usedHeapMb = 600;
  assert.equal((await runtime.acquire(input)).status, "rejected");
  assert.equal((await runtime.acquire(input)).status, "rejected");

  const snapshot = runtime.snapshot();
  assert.equal(snapshot.pressureGuardRejectCount, 3);
  assert.deepEqual(snapshot.pressureGuardRejectsByReason, { cgroup_ratio: 1, v8_heap_absolute: 2 });
  assert.equal(snapshot.resourceSignals.cgroupCurrentMb, 1000);
  assert.equal(snapshot.resourceSignals.v8HeapUsedMb, 128);

  const summary = projectAdaptiveAdmissionSummary(snapshot);
  assert.equal(summary?.pressureGuardRejectCount, 3);
  assert.deepEqual(summary?.pressureGuardRejectsByReason, snapshot.pressureGuardRejectsByReason);
  assert.deepEqual(summary?.resourceSignals, snapshot.resourceSignals);
});

test("adaptive admission health projection accepts null and legacy snapshots", (t) => {
  const runtime = createAdaptiveAdmissionRuntime();
  t.after(() => runtime.dispose());
  const snapshot = runtime.snapshot();
  const { resourceSignals, pressureGuardRejectsByReason, ...legacy } = snapshot;

  assert.equal(projectAdaptiveAdmissionSummary(null), null);
  assert.equal(projectAdaptiveAdmissionSummary(undefined), null);
  const summary = projectAdaptiveAdmissionSummary(legacy);
  assert.equal(summary?.mode, snapshot.mode);
  assert.equal(summary?.pressureGuardRejectCount, 0);
  assert.equal(summary?.resourceSignals, undefined);
  assert.equal(summary?.pressureGuardRejectsByReason, undefined);
});
