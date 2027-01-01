import assert from "node:assert/strict";
import test from "node:test";

import {
  buildSpeedLines,
  formatAutoRefreshCountdown,
} from "../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/formatters.ts";

test("refresh countdown rounds up at minute boundaries and stops at zero", () => {
  assert.equal(formatAutoRefreshCountdown(60_001), "01:01");
  assert.equal(formatAutoRefreshCountdown(59_999), "01:00");
  assert.equal(formatAutoRefreshCountdown(1), "00:01");
  assert.equal(formatAutoRefreshCountdown(-1_001), "00:00");
});

test("invalid speed samples do not consume the model limit", () => {
  const byModel = [
    null,
    { model: 12, avgTps: 10, samples: 1 },
    { model: "invalid", avgTps: "unknown", samples: 1 },
    { model: "empty", avgTps: 10, samples: 0 },
    { model: "first", avgTps: "12.7", samples: "2", avgTtftMs: -1 },
    { model: "second", avgTps: 19, samples: 1 },
  ];
  assert.deepEqual(buildSpeedLines({ byModel }, 1), [
    { model: "first", avg: 13, last: 0, samples: 2, ttft: null },
  ]);
});
