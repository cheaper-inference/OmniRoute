import assert from "node:assert/strict";
import test from "node:test";

import { shouldSkipSseMetering } from "../../src/lib/sseMetadataKeys.ts";

test("the SSE metadata window only opens owned metering subtrees", () => {
  assert.equal(shouldSkipSseMetering(undefined, false, false, "usage"), false);
  assert.equal(shouldSkipSseMetering(true, false, false, "usage"), true);
  assert.equal(shouldSkipSseMetering(true, false, true, "details"), true);
  assert.equal(shouldSkipSseMetering(true, true, false, "usage"), false);
  assert.equal(shouldSkipSseMetering(true, true, true, "details"), false);
  assert.equal(shouldSkipSseMetering(true, true, false, "details"), true);
});
