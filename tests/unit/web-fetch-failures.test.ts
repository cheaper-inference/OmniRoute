import assert from "node:assert/strict";
import test from "node:test";

import { tavilyFetch } from "../../open-sse/executors/tavily-fetch.ts";
import { tinyfishFetch } from "../../open-sse/executors/tinyfish-fetch.ts";

const options = {
  url: "https://example.com",
  format: "markdown",
  includeMetadata: false,
  credentials: { apiKey: "fixture" },
} as const;

for (const [provider, run] of [
  ["Tavily", tavilyFetch],
  ["TinyFish", tinyfishFetch],
] as const) {
  test(`${provider} preserves the upstream status and removes stack frames`, async (t) => {
    t.mock.method(
      globalThis,
      "fetch",
      async () =>
        new Response("Busy\n    at handler (/srv/fixture/internal.ts:3:7)", { status: 503 })
    );
    const result = await run(options);
    assert.equal(result.success, false);
    assert.equal(result.status, 503);
    assert.ok(result.error?.startsWith(`${provider} error 503: Busy`));
    assert.doesNotMatch(result.error, /internal\.ts|at handler/);
  });

  test(`${provider} falls back to HTTP status when the error body cannot be read`, async (t) => {
    const response = new Response("consumed", { status: 429 });
    await response.text();
    t.mock.method(globalThis, "fetch", async () => response);
    assert.deepEqual(await run(options), {
      success: false,
      status: 429,
      error: `${provider} error 429: HTTP 429`,
    });
  });

  test(`${provider} maps an aborted request to a timeout and other failures to 502`, async (t) => {
    const failures = [
      Object.assign(new Error("cancelled"), { name: "AbortError" }),
      new Error("connection reset"),
      "offline",
    ];
    t.mock.method(globalThis, "fetch", async () => {
      throw failures.shift();
    });
    assert.deepEqual(await run(options), {
      success: false,
      status: 504,
      error: `${provider} request timed out`,
    });
    for (const error of ["connection reset", "offline"]) {
      assert.deepEqual(await run(options), { success: false, status: 502, error });
    }
  });
}
