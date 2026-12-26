import test from "node:test";
import assert from "node:assert/strict";
import { installPatchedFetch } from "../../open-sse/utils/installPatchedFetch.ts";

const descriptor = Object.getOwnPropertyDescriptor(globalThis, "fetch")!;
const original = globalThis.fetch;
const patched = (async () => new Response("patched")) as typeof fetch;
const wrapper = (async () => new Response("wrapper")) as typeof fetch;

test.afterEach(() => {
  Object.defineProperty(globalThis, "fetch", descriptor);
});

test("the proxy patch survives Next's dev-server fetch reset", () => {
  installPatchedFetch(patched, original, true);
  assert.equal(globalThis.fetch, patched);

  globalThis.fetch = wrapper;
  assert.equal(globalThis.fetch, wrapper, "other wrappers must still be installable");

  globalThis.fetch = original; // what next's resetFetch() does
  assert.equal(globalThis.fetch, patched);
});

test("outside development fetch stays a plain assignment", () => {
  installPatchedFetch(patched, original, false);
  assert.equal(globalThis.fetch, patched);

  globalThis.fetch = original;
  assert.equal(globalThis.fetch, original);
});
