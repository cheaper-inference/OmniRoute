import assert from "node:assert/strict";
import { test } from "node:test";

import { isRequestScopedServerFailure } from "../../src/sse/services/syntheticEmptyStream.ts";

test("bare 500 and synthetic empty-stream failures stay request-scoped without an output exemption", () => {
  assert.equal(isRequestScopedServerFailure(500, undefined, false), true);
  assert.equal(
    isRequestScopedServerFailure(
      502,
      "Claude returned an EMPTY RESPONSE (no content block)",
      false
    ),
    true
  );
  assert.equal(isRequestScopedServerFailure(502, "Bad gateway", false), false);
});

test("ordinary server failures are request-scoped only while the post-output exemption applies", () => {
  for (const status of [502, 503, 504]) {
    assert.equal(isRequestScopedServerFailure(status, null), false);
    assert.equal(isRequestScopedServerFailure(status, null, true), true);
    assert.equal(isRequestScopedServerFailure(status, null, false), false);
  }
});

test("a post-output exemption does not reclassify client errors as server failures", () => {
  for (const status of [400, 429, 499]) {
    assert.equal(
      isRequestScopedServerFailure(status, "empty response (no content block)", true),
      false
    );
  }
});
