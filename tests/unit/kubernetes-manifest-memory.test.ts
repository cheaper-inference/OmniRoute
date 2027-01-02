import assert from "node:assert/strict";
import test from "node:test";

import { defaultSpec } from "@/lib/deploy/kubernetes/manifestGenerator";
import { deploySpecSchema, parseMemoryToMib } from "@/lib/deploy/kubernetes/types";

test("memory conversion distinguishes raw bytes, binary units and decimal quantities", () => {
  for (const value of ["1572864", "1536Ki", "1.5Mi"]) {
    assert.equal(parseMemoryToMib(value), 1.5, value);
  }
  assert.equal(parseMemoryToMib("1.5Gi"), 1536);
  assert.equal(parseMemoryToMib("1G"), 1_000_000_000 / 2 ** 20);
  assert.equal(parseMemoryToMib("512k"), 512_000 / 2 ** 20);
  for (const value of ["", "500m", "1GiB", "-1Mi", "1.2.3G"]) {
    assert.equal(parseMemoryToMib(value), null, value);
  }
});

test("the heap must be strictly smaller than the converted memory limit", () => {
  const spec = defaultSpec("local");
  const check = (limitsMemory: string) =>
    deploySpecSchema.safeParse({
      ...spec,
      resources: { ...spec.resources, limitsMemory },
      config: { ...spec.config, maxOldSpaceSizeMb: 1024 },
    });
  assert.equal(check("1025Mi").success, true);
  for (const limit of ["1Gi", "1073741824", "1G"]) {
    const result = check(limit);
    assert.ok(!result.success, limit);
    assert.deepEqual(
      result.error.issues.map((issue) => issue.path),
      [["config", "maxOldSpaceSizeMb"]]
    );
  }
});

test("shutdown must finish before the grace period remaining after pre-stop sleep", () => {
  const spec = defaultSpec("local");
  const check = (shutdownTimeoutMs: number) =>
    deploySpecSchema.safeParse({
      ...spec,
      preStopSleepSeconds: 10,
      terminationGracePeriodSeconds: 30,
      config: { ...spec.config, shutdownTimeoutMs },
    });
  assert.equal(check(19999).success, true);
  const result = check(20000);
  assert.ok(!result.success);
  assert.deepEqual(
    result.error.issues.map((issue) => issue.path),
    [["config", "shutdownTimeoutMs"]]
  );
});

test("TLS on a disabled ingress reports the conflicting field", () => {
  const spec = defaultSpec("local");
  const result = deploySpecSchema.safeParse({
    ...spec,
    ingress: { ...spec.ingress, enabled: false, tlsEnabled: true },
  });
  assert.ok(!result.success);
  assert.deepEqual(
    result.error.issues.map((issue) => issue.path),
    [["ingress", "tlsEnabled"]]
  );
});
