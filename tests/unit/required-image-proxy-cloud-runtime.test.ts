import assert from "node:assert/strict";
import test from "node:test";

// Cloud runtime detection is evaluated once at module import. Simulate the
// existing Cloud DB/transport bootstrap without performing network requests.
const previousCaches = Object.getOwnPropertyDescriptor(globalThis, "caches");
const originalFetch = globalThis.fetch;
Object.defineProperty(globalThis, "caches", { value: {}, configurable: true });
const upstream = test.mock.fn(async () => Response.json({ data: [{ b64_json: "fixture" }] }));
globalThis.fetch = upstream;
const { runImageEditWithProxy } = await import("../../src/app/api/v1/images/edits/editProxy.ts");

test.after(() => {
  globalThis.fetch = originalFetch;
  if (previousCaches) Object.defineProperty(globalThis, "caches", previousCaches);
  else Reflect.deleteProperty(globalThis, "caches");
});

const proxy = { type: "http", host: "127.0.0.1", port: 9 };
const edit = () =>
  fetch("https://apihub.agnes-ai.com/v1/images/generations", {
    method: "POST",
    body: "synthetic",
  });

test("strict assigned image proxy refuses before dispatch when global transport is not installed", async () => {
  assert.equal(globalThis.fetch, upstream, "cloud bootstrap leaves ordinary fetch in place");
  const result = await runImageEditWithProxy(proxy, edit, true);
  assert.deepEqual(result, {
    success: false,
    status: 503,
    error: "Image edit proxy error",
    submissionState: "not-submitted",
  });
  assert.equal(upstream.mock.callCount(), 0);
});

test("unassigned and legacy edit contexts retain their existing behavior", async () => {
  upstream.mock.resetCalls();
  for (const [assignment, strict] of [
    [null, true],
    [proxy, false],
  ] as const) {
    const result = await runImageEditWithProxy(assignment, edit, strict);
    assert.ok(result instanceof Response);
  }
  assert.equal(upstream.mock.callCount(), 2);
});
