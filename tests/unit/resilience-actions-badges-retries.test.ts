import assert from "node:assert/strict";
import test from "node:test";

import { getResilienceBadges } from "../../src/shared/components/requestLoggerResilience.ts";

function format(key: string, values?: Record<string, string | number>) {
  return values ? `${key}(${values.ms} ms)` : key;
}

test("multiple empty response retries produce one badge alongside a resumed reply", () => {
  const badges = getResilienceBadges({ empty_retries: 3, continued: 1, resumed: true }, format);
  assert.deepEqual(badges, [
    { key: "retried", label: "resilienceRetried", title: "resilienceRecovered" },
    { key: "continued", label: "resilienceContinued", title: "resilienceRecovered" },
  ]);
});

test("nonpositive or nonnumeric retry counts do not claim a recovery", () => {
  for (const empty_retries of [0, -1, "2", true, null]) {
    assert.deepEqual(getResilienceBadges({ empty_retries }, format), []);
  }
});

test("a parked request uses zero milliseconds when the duration is missing or malformed", () => {
  for (const actions of [{ parked: true }, { parked: true, park_ms: "250" }]) {
    assert.deepEqual(getResilienceBadges(actions, format), [
      { key: "parked", label: "resilienceParked(0 ms)", title: "resilienceRecovered" },
    ]);
  }
});
