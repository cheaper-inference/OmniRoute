import test from "node:test";
import assert from "node:assert/strict";
import { isAntigravityFamily } from "../../src/sse/services/antigravityClientEffortRouting.ts";

test("both CLI transports share the effort family with the HTTP provider", () => {
  assert.equal(isAntigravityFamily("antigravity"), true);
  assert.equal(isAntigravityFamily("agy"), true);
  assert.equal(isAntigravityFamily("agy-acp"), true);
});

test("other providers stay outside the effort family", () => {
  assert.equal(isAntigravityFamily("gemini-web"), false);
  assert.equal(isAntigravityFamily("vertex"), false);
});
