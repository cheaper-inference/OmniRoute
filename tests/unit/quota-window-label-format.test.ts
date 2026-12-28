import assert from "node:assert/strict";
import test from "node:test";

import { formatQuotaWindowLabel } from "../../open-sse/services/quotaWindowLabel.ts";

test("quota labels switch families only after the inclusive duration limits", () => {
  const label = (windowSeconds: number) => formatQuotaWindowLabel({ key: "custom", windowSeconds });
  const hour = 3600;
  const day = 24 * hour;
  assert.equal(label(6 * hour), "Session (6h)");
  assert.equal(label(8 * day), "Weekly (8d)");
  assert.equal(label(40 * day), "Monthly (40d)");
  assert.equal(label(41 * day), "custom (41d)");
});

test("custom labels retain their spelling without repeating an existing duration", () => {
  assert.equal(
    formatQuotaWindowLabel({ key: "weekly", displayName: "  Burst (90S) ", windowSeconds: 90 }),
    "Burst (90S)"
  );
  assert.equal(
    formatQuotaWindowLabel({ key: "weekly", displayName: "Burst", windowSeconds: 90 }),
    "Burst (90s)"
  );
});

test("unusable durations leave a trimmed key or the generic quota label", () => {
  assert.equal(formatQuotaWindowLabel({ key: "  daily ", windowSeconds: -1 }), "daily");
  assert.equal(formatQuotaWindowLabel({ key: "  ", windowSeconds: Infinity }), "quota");
});
test("serialized quota metadata accepts numeric strings and ignores malformed durations", () => {
  const numeric = JSON.parse('{"key":"session","windowSeconds":" 7200 "}');
  const malformed = JSON.parse('{"key":"session","windowSeconds":"2 hours"}');
  assert.equal(formatQuotaWindowLabel(numeric), "Session (2h)");
  assert.equal(formatQuotaWindowLabel(malformed), "session");
});
