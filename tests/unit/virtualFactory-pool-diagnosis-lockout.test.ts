import assert from "node:assert/strict";
import { test } from "node:test";

import {
  filterLockoutCandidates,
  warnPoolDrop,
  type LockoutCandidate,
} from "../../open-sse/services/autoCombo/modelLockoutFilter";

test("an empty candidate pool retains its identity and reports no exclusions", () => {
  const pool: LockoutCandidate[] = [];
  const result = filterLockoutCandidates(pool);
  assert.equal(result.pool, pool);
  assert.equal(result.diagnosis, null);
});

test("a lookup failure affects only its connection and partial removals do not count as dropped models", () => {
  const partial = {
    provider: "example",
    model: "multi",
    allowedConnectionIds: ["locked", "unavailable", "ready"],
  };
  const pinned = {
    provider: "example",
    model: "pinned",
    connectionId: "locked",
    allowedConnectionIds: ["ready"],
  };
  const healthy = { provider: "example", model: "other", connectionId: "ready" };
  const result = filterLockoutCandidates([partial, pinned, healthy], {
    isModelLocked(_provider, id) {
      if (id === "unavailable") throw new Error("lookup failed");
      return id === "locked";
    },
  });
  assert.deepEqual(result.pool, [
    { ...partial, allowedConnectionIds: ["unavailable", "ready"] },
    healthy,
  ]);
  assert.equal(result.pool[1], healthy);
  assert.deepEqual(partial.allowedConnectionIds, ["locked", "unavailable", "ready"]);
  assert.deepEqual(result.diagnosis, { excludedLockout: 1, total: 3 });
});

test("pool warnings include the stage count and optional detail only when candidates are removed", () => {
  const warnings: string[][] = [];
  const log = {
    warn(tag: string, message: string) {
      warnings.push([tag, message]);
    },
  };
  warnPoolDrop(log, "lockout", undefined, 3);
  warnPoolDrop(log, "lockout", 0, 3);
  assert.deepEqual(warnings, []);
  warnPoolDrop(log, "lockout", 1, 3);
  warnPoolDrop(log, "lockout", 2, 2, " (empty pool)");
  assert.deepEqual(warnings, [
    ["AUTO", "lockout excluded 1/3"],
    ["AUTO", "lockout excluded 2/2 (empty pool)"],
  ]);
});
