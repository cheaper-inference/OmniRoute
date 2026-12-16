import test from "node:test";
import assert from "node:assert/strict";

import {
  createErrorResult,
  errorResponse,
  errorResponseWithComboDiagnostics,
  modelCooldownResponse,
  providerCircuitOpenResponse,
  unavailableResponse,
} from "../../open-sse/utils/error.ts";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";

const FLAG = "ERROR_RETRY_HINT_HEADERS";
const RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");

function withFlag<T>(on: boolean, fn: () => T): T {
  const store = globalThis as unknown as Record<symbol, unknown>;
  const prev = store[RESOLVER_KEY];
  store[RESOLVER_KEY] = (key: string) => key === FLAG && on;
  try {
    return fn();
  } finally {
    if (prev === undefined) delete store[RESOLVER_KEY];
    else store[RESOLVER_KEY] = prev;
  }
}

const diagnostics = {
  poolSize: 2,
  attempted: 2,
  excluded: [],
  attemptOrder: [],
  terminalReason: "all targets failed",
};

/** Every client-facing error builder with a Retry-After, as [name, response]. */
function builders(): Array<[string, Response]> {
  return [
    ["errorResponse 429", errorResponse(429, "slow down", { retryAfter: 90 })],
    [
      "errorResponseWithComboDiagnostics 429",
      errorResponseWithComboDiagnostics(429, "slow down", diagnostics, { retryAfter: 90 }),
    ],
    ["createErrorResult 429", createErrorResult(429, "slow down", 90_000).response],
    ["unavailableResponse 429", unavailableResponse(429, "slow down", 90)],
    ["providerCircuitOpenResponse 503", providerCircuitOpenResponse("openai", 90)],
    ["modelCooldownResponse 429", modelCooldownResponse({ model: "gpt-x", retryAfter: 90 })],
  ];
}

const headerNames = (res: Response) => [...res.headers.keys()].sort();

test("the flag is registered, boolean and off by default", () => {
  const def = FEATURE_FLAG_DEFINITIONS.find((d) => d.key === FLAG);
  assert.ok(def, `${FLAG} is in the flag catalog`);
  assert.equal(def.type, "boolean");
  assert.equal(def.defaultValue, "false");
});

test("flag off: no builder adds a retry hint header and Retry-After stays", () => {
  withFlag(false, () => {
    for (const [name, res] of builders()) {
      assert.equal(res.headers.get("retry-after"), "90", `${name} keeps Retry-After`);
      assert.equal(res.headers.has("retry-after-ms"), false, `${name} has no retry-after-ms`);
      assert.equal(res.headers.has("x-should-retry"), false, `${name} has no x-should-retry`);
    }
    for (const status of [400, 401, 403, 404, 422]) {
      const res = errorResponse(status, "bad");
      assert.deepEqual(headerNames(res), ["content-type"], `status ${status}`);
    }
  });
});

test("flag on: a Retry-After of 90 s is mirrored as retry-after-ms 90000 next to it", () => {
  withFlag(true, () => {
    for (const [name, res] of builders()) {
      assert.equal(res.headers.get("retry-after"), "90", `${name} keeps Retry-After`);
      assert.equal(res.headers.get("retry-after-ms"), "90000", `${name} adds retry-after-ms`);
    }
  });
});

test("flag on: a deterministic 4xx says x-should-retry false, a retryable status does not", () => {
  withFlag(true, () => {
    for (const status of [400, 401, 403, 404, 413, 422]) {
      const res = errorResponse(status, "bad");
      assert.equal(res.headers.get("x-should-retry"), "false", `status ${status}`);
      assert.equal(res.headers.has("retry-after-ms"), false, `status ${status} has no timing`);
    }
    for (const status of [408, 409, 425, 429, 500, 502, 503]) {
      assert.equal(
        errorResponse(status, "later").headers.has("x-should-retry"),
        false,
        `${status}`
      );
    }
    assert.equal(createErrorResult(400, "bad").response.headers.get("x-should-retry"), "false");
    assert.equal(
      errorResponseWithComboDiagnostics(404, "gone", diagnostics).headers.get("x-should-retry"),
      "false"
    );
  });
});

test("flag on: the body and the other headers are the same as with the flag off", async () => {
  const strip = (res: Response) =>
    [...res.headers.entries()].filter(([k]) => k !== "retry-after-ms" && k !== "x-should-retry");
  // reset_at is built from the clock, so two calls differ by a few milliseconds.
  const bodyOf = async (res: Response) => {
    const body = JSON.parse(await res.text());
    delete body.error?.reset_at;
    return body;
  };
  const off = withFlag(false, () => [...builders(), ["400", errorResponse(400, "bad")] as const]);
  const on = withFlag(true, () => [...builders(), ["400", errorResponse(400, "bad")] as const]);
  for (let i = 0; i < off.length; i++) {
    assert.equal(off[i][0], on[i][0]);
    assert.deepEqual(strip(on[i][1]), strip(off[i][1]), `${off[i][0]} headers`);
    assert.deepEqual(await bodyOf(on[i][1]), await bodyOf(off[i][1]), `${off[i][0]} body`);
    assert.equal(on[i][1].status, off[i][1].status, `${off[i][0]} status`);
  }
});

test("flag on: no timing header when the error has no Retry-After", () => {
  withFlag(true, () => {
    const res = errorResponse(429, "slow down");
    assert.equal(res.headers.has("retry-after"), false);
    assert.equal(res.headers.has("retry-after-ms"), false);
  });
});

// The opt-in client Retry-After cap runs after the handler and rewrites Retry-After only. A
// retry-after-ms that kept the uncapped value would send retrying clients a longer wait than the
// capped header says.
test("flag on with the client cap: retry-after-ms is lowered with Retry-After", async () => {
  const { capClientRetryAfter } =
    await import("../../src/shared/middleware/clientRetryAfterCap.ts");
  const prevCap = process.env.CLIENT_RETRY_AFTER_MAX_SECONDS;
  process.env.CLIENT_RETRY_AFTER_MAX_SECONDS = "900";
  try {
    const long = () => unavailableResponse(429, "slow down", 7200);
    const off = withFlag(false, () => capClientRetryAfter(long()));
    assert.equal(off.headers.get("retry-after"), "900");
    assert.equal(off.headers.has("retry-after-ms"), false);
    const on = withFlag(true, () => capClientRetryAfter(long()));
    assert.equal(on.headers.get("retry-after"), "900");
    assert.equal(on.headers.get("retry-after-ms"), "900000");
    // A value under the cap is left alone.
    const short = withFlag(true, () => capClientRetryAfter(unavailableResponse(429, "x", 30)));
    assert.equal(short.headers.get("retry-after"), "30");
    assert.equal(short.headers.get("retry-after-ms"), "30000");
  } finally {
    if (prevCap === undefined) delete process.env.CLIENT_RETRY_AFTER_MAX_SECONDS;
    else process.env.CLIENT_RETRY_AFTER_MAX_SECONDS = prevCap;
  }
});
