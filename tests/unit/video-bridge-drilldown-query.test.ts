import assert from "node:assert/strict";
import test from "node:test";

import { queryRecord } from "../../src/app/api/_shared/videoDrilldownQuery";

test("drilldown keeps single fields scalar and retains repeated values in input order", () => {
  const params = new URLSearchParams("frames=2&start=0&frames=1&end=&frames=2");
  assert.deepEqual(queryRecord(params), { frames: ["2", "1", "2"], start: "0", end: "" });
});

test("drilldown distinguishes absent fields from empty and repeated fields", () => {
  assert.deepEqual(queryRecord(new URLSearchParams()), {});
  assert.deepEqual(queryRecord(new URLSearchParams("handle=&handle=a%2Bb")), {
    handle: ["", "a+b"],
  });
});
