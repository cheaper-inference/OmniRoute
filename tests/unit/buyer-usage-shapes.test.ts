import assert from "node:assert/strict";
import test from "node:test";

import { readBuyerCostMicro } from "../../open-sse/utils/buyerCostMicro.ts";

test("the first reported cost wins even when zero or invalid", () => {
  const message = { usage: { buyer_cost_micro: 5 } };
  const response = { usage: { buyer_cost_micro: 9 } };
  assert.equal(readBuyerCostMicro({ usage: { buyer_cost_micro: 0 }, message, response }), 0);
  assert.equal(readBuyerCostMicro({ usage: { buyer_cost_micro: "7" }, message, response }), null);
  assert.equal(
    readBuyerCostMicro({ usage: { buyer_cost_micro: undefined }, message, response }),
    null
  );
  assert.equal(readBuyerCostMicro({ usage: {}, message, response }), 5);
});

test("non-record containers are skipped and missing cost stays undefined", () => {
  const response = { usage: { buyer_cost_micro: 3 } };
  for (const invalid of [null, false, 1, "bad", [response]]) {
    assert.equal(readBuyerCostMicro(invalid), undefined);
    assert.equal(readBuyerCostMicro({ usage: invalid, message: invalid, response }), 3);
    assert.equal(readBuyerCostMicro({ message: { usage: invalid } }), undefined);
  }
});

test("inherited cost metadata does not shadow a reported value", () => {
  const usage: unknown = Object.create({ buyer_cost_micro: 12 });
  assert.equal(readBuyerCostMicro({ usage }), undefined);
  assert.equal(readBuyerCostMicro({ usage, message: { usage: { buyer_cost_micro: 4 } } }), 4);
});
