import assert from "node:assert/strict";
import { test } from "node:test";

import {
  isExpiryFirstDeadlineOrder,
  selectExpiryFirstConnection,
} from "../../src/sse/services/expiryFirstAccountSelection.ts";

const now = Date.parse("2026-01-01T00:00:00Z");
const equalQuota = () => ({
  windows: { session: { percentUsed: 0.25, resetAt: "2026-01-01T02:00:00Z" } },
});

for (const expiryFirstOrder of ["rate", "deadline"]) {
  const settings = { expiryFirstOrder };
  test(`${expiryFirstOrder} ties prefer an unused connection regardless of pool order`, () => {
    const used = { id: "used", priority: 1, lastUsedAt: "2025-12-31T23:59:00Z" };
    const unused = { id: "unused", priority: 2, lastUsedAt: null };
    for (const pool of [
      [used, unused],
      [unused, used],
    ]) {
      const original = pool.slice();
      assert.equal(selectExpiryFirstConnection(pool, settings, equalQuota, now), unused);
      assert.deepEqual(pool, original);
    }
  });

  test(`${expiryFirstOrder} ties between unused connections honor backoff before priority`, () => {
    const pool = [
      { id: "waiting", priority: 1, backoffLevel: 1 },
      { id: "unranked" },
      { id: "preferred", priority: 2 },
      { id: "other", priority: 3 },
    ];
    assert.equal(selectExpiryFirstConnection(pool, settings, equalQuota, now)?.id, "preferred");
  });
}

test("only explicit deadline ordering prevents later account spreading", () => {
  assert.equal(isExpiryFirstDeadlineOrder({ expiryFirstOrder: "deadline" }), true);
  for (const settings of [
    null,
    {},
    { expiryFirstOrder: "rate" },
    { expiryFirstOrder: "unknown" },
  ]) {
    assert.equal(isExpiryFirstDeadlineOrder(settings), false);
  }
});
