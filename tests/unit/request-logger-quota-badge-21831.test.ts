import test from "node:test";
import assert from "node:assert/strict";

// #21831 quota badge: one closed label per provider-reported quota window, and no badge unless
// a quotaId was persisted (a NULL column set must stay invisible in the detail view).

const { getQuotaBadge } = await import("../../src/shared/components/requestLoggerQuota.ts");

const format = (key: string, values?: Record<string, string | number>): string =>
  values && Object.keys(values).length > 0 ? `${key}:${JSON.stringify(values)}` : key;

test("null, non-object and id-less payloads yield no badge", () => {
  assert.equal(getQuotaBadge(null, format), null);
  assert.equal(getQuotaBadge(undefined, format), null);
  assert.equal(getQuotaBadge("quota", format), null);
  assert.equal(getQuotaBadge([], format), null);
  assert.equal(getQuotaBadge({}, format), null);
  assert.equal(getQuotaBadge({ id: "", window: "per_day" }, format), null);
});

test("a per-day window renders its own label and carries the raw quota id in the title", () => {
  const badge = getQuotaBadge(
    { id: "GenerateRequestsPerDayPerProjectPerModel-FreeTier", window: "per_day" },
    format
  );
  assert.ok(badge);
  assert.equal(badge!.key, "quota-per_day");
  assert.equal(badge!.label, "quotaPerDay");
  assert.equal(
    badge!.title,
    'quotaWindowTitle:{"id":"GenerateRequestsPerDayPerProjectPerModel-FreeTier"}'
  );
});

test("a per-minute window is distinguishable from a daily exhaustion", () => {
  const badge = getQuotaBadge(
    { id: "GenerateRequestsPerMinutePerProjectPerModel-FreeTier", window: "per_minute" },
    format
  );
  assert.equal(badge?.key, "quota-per_minute");
  assert.equal(badge?.label, "quotaPerMinute");
});

test("an unrecognized window falls back to the generic label, never to a raw string", () => {
  const badge = getQuotaBadge({ id: "some-quota", window: "hourly" }, format);
  assert.equal(badge?.key, "quota-unknown");
  assert.equal(badge?.label, "quotaUnknownWindow");
});
