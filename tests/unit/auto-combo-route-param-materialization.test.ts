import assert from "node:assert/strict";
import test from "node:test";

import { materializeAutoCombo } from "../../src/lib/combos/autoVirtual.ts";
import { decodeRouteParam } from "../../src/shared/utils/decodeRouteParam.ts";

test("virtual combo lookup rejects stored IDs and similarly prefixed routes", async () => {
  for (const id of ["fecdd784-7b6b-4e59-9812-d74650d263ff", "automatic/coding", "auto-coding"]) {
    await assert.rejects(materializeAutoCombo(id), {
      name: "Error",
      message: `Not an auto combo id: ${id}`,
    });
  }
});

test("a double-encoded slash cannot turn a stored ID into a virtual route", async () => {
  const id = decodeRouteParam("auto%252Fcoding");
  await assert.rejects(materializeAutoCombo(id), {
    message: "Not an auto combo id: auto%2Fcoding",
  });
});

test("a decoded auto route with an unsupported tier fails in the built-in catalog", async () => {
  const id = decodeRouteParam("auto%2Fcoding%3Aunknown-tier");
  await assert.rejects(materializeAutoCombo(id), {
    message: "Unknown built-in auto combo: auto/coding:unknown-tier",
  });
});
