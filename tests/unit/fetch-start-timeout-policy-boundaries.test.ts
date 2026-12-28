import assert from "node:assert/strict";
import test from "node:test";

import { resolveFetchStartTimeout } from "../../open-sse/utils/fetchStartTimeoutPolicy.ts";

test("a streaming cap cannot enable a disabled or unusable base timeout", () => {
  for (const baseTimeoutMs of [0, -1, 0.9, Number.NaN]) {
    assert.deepEqual(resolveFetchStartTimeout({ baseTimeoutMs, stream: true, capMs: 1000 }), {
      baseTimeoutMs: 0,
      timeoutMs: 0,
      capped: false,
    });
  }
});

test("streaming compares whole milliseconds before marking a timeout as capped", () => {
  const config = { stream: true, env: { OMNIROUTE_FETCH_START_TIMEOUT_CAP_MS: "1000.2" } };
  assert.deepEqual(resolveFetchStartTimeout({ ...config, baseTimeoutMs: 1000.9 }), {
    baseTimeoutMs: 1000,
    timeoutMs: 1000,
    capped: false,
  });
  assert.deepEqual(resolveFetchStartTimeout({ ...config, baseTimeoutMs: 1001.1 }), {
    baseTimeoutMs: 1001,
    timeoutMs: 1000,
    capped: true,
  });
});
