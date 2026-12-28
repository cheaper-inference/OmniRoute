import assert from "node:assert/strict";
import test from "node:test";

import {
  BANKED_RESET_AUDIT_ACTION,
  countBankedResetsToday,
  summarizeBankedResetHistory,
  toBankedResetReason,
  type BankedResetAuditRow,
} from "../../src/lib/usage/bankedResetAudit.ts";

const now = Date.parse("2026-03-02T12:00:00Z");
const connectionId = "example-1";

function row(timestamp: string, fields: Partial<BankedResetAuditRow> = {}): BankedResetAuditRow {
  return {
    action: BANKED_RESET_AUDIT_ACTION,
    target: connectionId,
    status: "success",
    timestamp,
    ...fields,
  };
}

test("rolling history includes both endpoints and takes the newest pool timestamp regardless of order", () => {
  const rows = [
    row("2026-03-02T12:00:00Z", { target: "example-10", status: "unknown" }),
    row("2026-03-01T11:59:59.999Z"),
    row("2026-03-02T12:00:00.001Z"),
    row("invalid"),
    row("2026-03-02T10:00:00Z", { action: "other" }),
    row("2026-03-01T12:00:00Z"),
  ];
  assert.deepEqual(summarizeBankedResetHistory(rows, { connectionId, mode: "eager", now }), {
    accountRedemptions24h: 1,
    poolRedemptions24h: 2,
    lastRedemptionAt: "2026-03-02T12:00:00.000Z",
  });
});

test("dry runs count only in simulation and definite failures never count", () => {
  const rows = [
    row("2026-03-02T08:00:00Z", { status: "dry-run" }),
    row("2026-03-02T09:00:00Z", { status: "failed" }),
  ];
  assert.deepEqual(summarizeBankedResetHistory(rows, { connectionId, mode: "eager", now }), {
    accountRedemptions24h: 0,
    poolRedemptions24h: 0,
    lastRedemptionAt: null,
  });
  assert.deepEqual(summarizeBankedResetHistory(rows, { connectionId, mode: "dry-run", now }), {
    accountRedemptions24h: 1,
    poolRedemptions24h: 1,
    lastRedemptionAt: "2026-03-02T08:00:00.000Z",
  });
});

test("daily history counts only confirmed successes for the exact account on the UTC day", () => {
  const midnight = "2026-03-01T19:00:00-05:00";
  const excluded = [
    row("2026-03-02T00:59:59.999+01:00"),
    row("invalid"),
    row(midnight, { target: "example-10" }),
    row(midnight, { status: "unknown" }),
    row(midnight, { action: "other" }),
  ];
  assert.equal(countBankedResetsToday(excluded, connectionId, now), 0);
  assert.equal(countBankedResetsToday([...excluded, row(midnight)], connectionId, now), 1);
});

test("audit reasons keep short identifiers and fall back for free text or oversized codes", () => {
  const code = "ok." + "a".repeat(61);
  assert.equal(toBankedResetReason(code), code);
  assert.equal(toBankedResetReason(code + "x"), "error");
  assert.equal(toBankedResetReason("unexpected response", "unavailable"), "unavailable");
  assert.equal(toBankedResetReason(null), "error");
});
