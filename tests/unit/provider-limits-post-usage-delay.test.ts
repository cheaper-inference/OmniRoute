import assert from "node:assert/strict";
import test from "node:test";

import { notifyProviderUsageRecorded } from "../../src/lib/usage/providerLimits.ts";

const DELAY_ENV = "PROVIDER_LIMITS_POST_USAGE_REFRESH_DELAY_MS";
const originalDelay = process.env[DELAY_ENV];

test.afterEach(() => {
  if (originalDelay === undefined) delete process.env[DELAY_ENV];
  else process.env[DELAY_ENV] = originalDelay;
});

for (const [setting, expectedMs] of [
  [undefined, 5_000],
  ["", 5_000],
  [" ", 5_000],
  ["soon", 5_000],
  ["-1", 5_000],
  ["0", 0],
  ["250", 250],
] as const) {
  test(`quota refresh after a request waits ${expectedMs} ms with the delay set to ${JSON.stringify(setting)}`, (t) => {
    if (setting === undefined) delete process.env[DELAY_ENV];
    else process.env[DELAY_ENV] = setting;
    const timer = t.mock.method(globalThis, "setTimeout", () => ({ unref() {} }));

    notifyProviderUsageRecorded("antigravity", `delay-${setting}`);

    assert.deepEqual(
      timer.mock.calls.map((call) => call.arguments[1]),
      [expectedMs]
    );
  });
}
