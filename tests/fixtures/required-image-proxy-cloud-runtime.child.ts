import assert from "node:assert/strict";

// The separate process must set caches before importing the transport.
Object.defineProperty(globalThis, "caches", { value: {}, configurable: true });
let calls = 0;
const upstream = async () => {
  calls++;
  return Response.json({ data: [{ b64_json: "fixture" }] });
};
globalThis.fetch = upstream;
const { runImageEditWithProxy } = await import("../../src/app/api/v1/images/edits/editProxy.ts");
calls = 0;

const proxy = { type: "http", host: "127.0.0.1", port: 9 };
const edit = () =>
  fetch("https://apihub.agnes-ai.com/v1/images/generations", {
    method: "POST",
    body: "synthetic",
  });
assert.equal(globalThis.fetch, upstream, "cloud bootstrap leaves ordinary fetch in place");
assert.deepEqual(await runImageEditWithProxy(proxy, edit, true), {
  success: false,
  status: 503,
  error: "Image edit proxy error",
  submissionState: "not-submitted",
});
assert.equal(calls, 0, "strict assigned edit refuses before dispatch");
for (const [assignment, strict] of [
  [null, true],
  [proxy, false],
] as const) {
  assert.ok((await runImageEditWithProxy(assignment, edit, strict)) instanceof Response);
}
assert.equal(calls, 2, "unassigned and legacy edit contexts retain their existing behavior");
console.log("cloud image proxy isolation verified");
