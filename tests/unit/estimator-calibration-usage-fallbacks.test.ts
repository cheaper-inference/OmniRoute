import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";

import {
  applyEstimatorCalibration,
  getEstimatorCalibrationBucketForTests,
  recordEstimatorCalibrationFromUsage,
  resetEstimatorCalibrationForTests,
} from "../../open-sse/services/estimatorCalibration";

describe("calibration with incomplete usage reports", () => {
  let original: string | undefined;
  beforeEach(() => {
    original = process.env.OMNIROUTE_ESTIMATOR_CALIBRATION;
    delete process.env.OMNIROUTE_ESTIMATOR_CALIBRATION;
    resetEstimatorCalibrationForTests();
  });
  afterEach(() => {
    resetEstimatorCalibrationForTests();
    if (original === undefined) delete process.env.OMNIROUTE_ESTIMATOR_CALIBRATION;
    else process.env.OMNIROUTE_ESTIMATOR_CALIBRATION = original;
  });

  function record(usage: unknown) {
    recordEstimatorCalibrationFromUsage({ estimatedTokens: 1000, usage, toolsPresent: false });
  }

  it("ignores unusable reports without advancing the sample threshold", () => {
    for (const usage of [
      null,
      "500",
      {},
      { prompt_tokens: "500", input_tokens: 0 },
      { prompt_tokens: Infinity, input_tokens: -1 },
    ])
      record(usage);
    assert.equal(getEstimatorCalibrationBucketForTests(null, null, false), undefined);
    record({ prompt_tokens: 500 });
    record({ prompt_tokens: 500 });
    assert.equal(applyEstimatorCalibration(undefined, undefined, 1000, false), 1000);
  });

  it("uses the first valid count and keeps anonymous observations separate from known models", () => {
    record({ prompt_tokens: 500, input_tokens: 900 });
    record({ prompt_tokens: 0, input_tokens: 500 });
    record({ prompt_tokens: NaN, input_tokens: 500 });
    assert.equal(applyEstimatorCalibration(null, null, 1000, false), 500);
    assert.equal(applyEstimatorCalibration(null, "known", 1000, false), 1000);
    assert.equal(applyEstimatorCalibration("provider", null, 1000, false), 1000);
  });
});
