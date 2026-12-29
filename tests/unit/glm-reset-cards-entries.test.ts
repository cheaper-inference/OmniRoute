import assert from "node:assert/strict";
import test from "node:test";

import {
  isGlmResetCardEnvelopeOk,
  isGlmResetCardListEnvelopeOk,
  parseGlmResetCards,
} from "../../open-sse/services/usage/glmResetCards.ts";

test("GLM distinguishes complete empty lists from truncated successes", () => {
  const envelope = { success: true, code: 200 };
  for (const data of [null, [], {}, { weekResets: [] }, { weekResets: [], fiveHourResets: {} }]) {
    assert.equal(isGlmResetCardEnvelopeOk({ ...envelope, data }), true);
    assert.equal(isGlmResetCardListEnvelopeOk({ ...envelope, data }), false);
  }
  const complete = { ...envelope, data: { weekResets: [], fiveHourResets: [] } };
  assert.equal(isGlmResetCardListEnvelopeOk(complete), true);
  assert.equal(parseGlmResetCards(complete).availableCount, 0);
});

test("GLM requires an explicit success flag and numeric success code", () => {
  const data = { weekResets: [], fiveHourResets: [] };
  for (const code of [0, 200])
    assert.equal(isGlmResetCardListEnvelopeOk({ success: true, code, data }), true);
  for (const code of ["200", null, NaN, 400])
    assert.equal(isGlmResetCardListEnvelopeOk({ success: true, code, data }), false);
  assert.equal(isGlmResetCardListEnvelopeOk({ success: 1, code: 200, data }), false);
});

test("mixed GLM entries preserve bucket order and default windows", () => {
  const result = parseGlmResetCards({
    data: {
      fiveHourResets: [null, [], { id: 12 }, false],
      weekResets: [{}, { recordId: " weekly " }, "ignored"],
    },
  });
  assert.deepEqual(result.cards, [
    { id: "12", resetType: "FIVE_HOUR" },
    { id: "weekly", resetType: "WEEK" },
  ]);
  assert.equal(result.availableCount, 2);
});
