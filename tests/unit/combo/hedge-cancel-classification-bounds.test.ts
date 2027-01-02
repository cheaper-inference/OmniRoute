import assert from "node:assert/strict";
import { test } from "node:test";

import {
  COMBO_HEDGE_CANCELLED_REASON,
  isComboPerModelTimeoutAbort,
  isHedgeCancelledReasonError,
  isHedgeCancelledSignal,
} from "../../../open-sse/services/combo/comboAbortReasons";

test("isHedgeCancelledReasonError treats unreadable wrapper fields as unclassified", () => {
  for (const field of ["message", "cause"]) {
    const wrapper = Object.defineProperty({}, field, {
      get() {
        throw new Error("unavailable " + field);
      },
    });
    assert.equal(isHedgeCancelledReasonError({ cause: wrapper }), false, field);
  }
});

test("isHedgeCancelledReasonError checks at most four levels including the outer error", () => {
  const fourth = { cause: { cause: { cause: COMBO_HEDGE_CANCELLED_REASON } } };
  assert.equal(isHedgeCancelledReasonError(fourth), true);
  assert.equal(isHedgeCancelledReasonError({ cause: fourth }), false);
  assert.equal(isHedgeCancelledReasonError({ cause: 499 }), false);
});

test("isHedgeCancelledSignal and isComboPerModelTimeoutAbort reject unrecognized abort reasons", () => {
  for (const reason of [null, 499, { message: 504 }, "client disconnected"]) {
    const signal = AbortSignal.abort(reason);
    assert.equal(isHedgeCancelledSignal(signal), false);
    assert.equal(isComboPerModelTimeoutAbort(signal), false);
  }
});
