import assert from "node:assert/strict";
import { test } from "node:test";

import {
  closeAdaptationWindow,
  createAdaptationState,
  noteLatency,
  noteOutcome,
  sampleActiveIntegral,
  type AdaptationParams,
} from "../../open-sse/services/admission/adaptation.ts";

const params: AdaptationParams = {
  minLimit: 2,
  maxLimit: 20,
  windowMs: 100,
  shortLatencyAlpha: 0.5,
  longLatencyAlpha: 0.25,
  increaseStep: 4,
  maxIncreasePerWindow: 2,
  decreaseFactor: 0.75,
  criticalDecreaseFactor: 0.5,
  highUtilizationThreshold: 0.8,
  lowUtilizationThreshold: 0.2,
  latencyGradientThreshold: 0.5,
};

test("a timeout freezes growth for one busy window without reducing the limit", () => {
  const state = createAdaptationState(10, 2, 20, 0);
  noteOutcome(state, "timeout");
  sampleActiveIntegral(state, 10, 100);
  state.windowCompleted = 1;
  closeAdaptationWindow(state, params, 100);
  assert.equal(state.currentLimit, 10);
  assert.equal(state.freezeGrowth, false);
  sampleActiveIntegral(state, 10, 100);
  state.windowCompleted = 1;
  closeAdaptationWindow(state, params, 200);
  assert.equal(state.currentLimit, 12);
});

test("nonfinite starting limits use the minimum for both capacity and idle recovery", () => {
  const state = createAdaptationState(Infinity, 2, 20, 0);
  assert.equal(state.currentLimit, 2);
  assert.equal(state.recoveryCeiling, 2);
});

test("invalid latency samples count as zero without corrupting either moving average", () => {
  for (const invalid of [-1, NaN, Infinity]) {
    const state = createAdaptationState(10, 2, 20, 0);
    noteLatency(state, 80, params);
    noteLatency(state, invalid, params);
    assert.equal(state.windowLatencySamples, 2);
    assert.equal(state.shortLatencyEwma, 40);
    assert.equal(state.longLatencyEwma, 60);
  }
});

test("active cost is capped at capacity and addition saturates across intervals", () => {
  const state = createAdaptationState(10, 2, 20, 0);
  sampleActiveIntegral(state, 12, 3);
  sampleActiveIntegral(state, 5, -1);
  sampleActiveIntegral(state, -1, 5);
  assert.equal(state.windowActiveCostIntegral, 30);
  sampleActiveIntegral(state, 1, Number.MAX_SAFE_INTEGER - 20);
  assert.equal(state.windowActiveCostIntegral, Number.MAX_SAFE_INTEGER);
});

test("a single oversized cost interval saturates and window close resets the integral", () => {
  const state = createAdaptationState(10, 2, 20, 0);
  sampleActiveIntegral(state, 10, Number.MAX_SAFE_INTEGER);
  assert.equal(state.windowActiveCostIntegral, Number.MAX_SAFE_INTEGER);
  closeAdaptationWindow(state, params, 100);
  assert.equal(state.utilization, 1);
  assert.equal(state.windowActiveCostIntegral, 0);
});
