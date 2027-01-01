import assert from "node:assert/strict";
import test from "node:test";

import {
  DEFAULT_PIPELINE_BREAKER,
  canRunEngine,
  recordEngineFailure,
  recordEngineSuccess,
  resetPipelineEngineBreakers,
  resolvePipelineBreakerConfig,
} from "../../../open-sse/services/compression/pipelineEngineBreaker";

test("invalid environment values fall back independently while explicit zero overrides win", () => {
  const env: NodeJS.ProcessEnv = {
    ...process.env,
    COMPRESSION_PIPELINE_BREAKER_ENABLED: "true",
    COMPRESSION_PIPELINE_BREAKER_THRESHOLD: "-2",
    COMPRESSION_PIPELINE_BREAKER_COOLDOWN_MS: "12.9",
  };
  assert.deepEqual(resolvePipelineBreakerConfig(undefined, env), {
    enabled: true,
    failureThreshold: DEFAULT_PIPELINE_BREAKER.failureThreshold,
    cooldownMs: 12,
  });
  env.COMPRESSION_PIPELINE_BREAKER_THRESHOLD = "4";
  env.COMPRESSION_PIPELINE_BREAKER_COOLDOWN_MS = "Infinity";
  assert.deepEqual(resolvePipelineBreakerConfig(undefined, env), {
    enabled: true,
    failureThreshold: 4,
    cooldownMs: DEFAULT_PIPELINE_BREAKER.cooldownMs,
  });
  assert.deepEqual(resolvePipelineBreakerConfig({ failureThreshold: 0, cooldownMs: 0 }, env), {
    enabled: true,
    failureThreshold: 1,
    cooldownMs: 0,
  });
});

test("a success with the breaker disabled cannot erase another request's active cooldown", (t) => {
  t.after(() => resetPipelineEngineBreakers());
  const config = { enabled: true, failureThreshold: 1, cooldownMs: 50 };
  const engine = "test-disabled-success";
  recordEngineFailure(engine, config, 100);
  recordEngineSuccess(engine, { ...config, enabled: false });
  assert.equal(canRunEngine(engine, config, 149), false);
  assert.equal(canRunEngine(engine, config, 150), true);
  recordEngineFailure(engine, config, 150);
  assert.equal(canRunEngine(engine, config, 199), false);
  assert.equal(canRunEngine(engine, config, 200), true);
});
