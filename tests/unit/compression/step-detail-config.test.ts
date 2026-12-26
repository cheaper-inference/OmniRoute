import assert from "node:assert/strict";
import test from "node:test";

import { resolveStepDetailConfig } from "../../../open-sse/services/compression/stepDetailConfig";
import {
  DEFAULT_COMPRESSION_CONFIG,
  type CompressionConfig,
} from "../../../open-sse/services/compression/types";

test("each stacked step receives only its own persisted detail settings", () => {
  const config: CompressionConfig = {
    ...DEFAULT_COMPRESSION_CONFIG,
    lite: { compressToolResults: false, maxToolLength: 1500 },
    headroom: { minRows: 27 },
    sessionDedup: { minBlockChars: 125, fuzzy: true },
    ccr: { minChars: 750, retrievalRampFactor: 1.5 },
  };
  assert.deepEqual(resolveStepDetailConfig("lite", config), config.lite);
  assert.deepEqual(resolveStepDetailConfig("headroom", config), config.headroom);
  assert.deepEqual(resolveStepDetailConfig("session-dedup", config), config.sessionDedup);
  assert.deepEqual(resolveStepDetailConfig("ccr", config), config.ccr);
  assert.deepEqual(resolveStepDetailConfig("rtk", config), {});
});

test("missing settings leave step defaults intact for legacy pipelines", () => {
  const legacy: CompressionConfig = { ...DEFAULT_COMPRESSION_CONFIG };
  delete legacy.lite;
  delete legacy.headroom;
  delete legacy.sessionDedup;
  delete legacy.ccr;
  for (const engine of ["lite", "headroom", "session-dedup", "ccr"] as const) {
    assert.deepEqual(resolveStepDetailConfig(engine, undefined), {});
    assert.deepEqual(resolveStepDetailConfig(engine, legacy), {});
  }
});
