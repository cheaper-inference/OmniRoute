import assert from "node:assert/strict";
import test from "node:test";

import {
  deriveEffectiveAutoTriggerPreviewPlan,
  deriveEffectivePreviewPlan,
} from "@omniroute/open-sse/services/compression/deriveEffectivePreviewPlan.ts";
import {
  DEFAULT_COMPRESSION_CONFIG,
  type CompressionConfig,
} from "@omniroute/open-sse/services/compression/types.ts";

function trigger(): CompressionConfig {
  return {
    ...DEFAULT_COMPRESSION_CONFIG,
    enabled: true,
    requireLossyCompressionHeader: true,
    activeComboId: "missing",
    autoTriggerTokens: 1000,
    autoTriggerMode: "stacked",
  };
}

test("a missing profile and omitted trigger mode preview lossless lite for legacy settings", () => {
  const config = trigger();
  delete config.autoTriggerMode;
  delete config.stackedPipeline;
  assert.deepEqual(deriveEffectiveAutoTriggerPreviewPlan(config), {
    mode: "stacked",
    source: "auto-trigger",
    reportedMode: "lite",
    stackedPipeline: [
      { engine: "lite", config: { compressToolResults: false, preserveToolWhitespace: true } },
    ],
  });
});

test("a stacked trigger with no pipeline does not invent steps", () => {
  const config = trigger();
  delete config.stackedPipeline;
  assert.deepEqual(deriveEffectiveAutoTriggerPreviewPlan(config), {
    mode: "stacked",
    source: "auto-trigger",
    stackedPipeline: [],
  });
});

test("stacked trigger previews keep safe steps in order without editing the saved pipeline", () => {
  const config = trigger();
  config.stackedPipeline = [
    { engine: "session-dedup" },
    { engine: "rtk", intensity: "standard" },
    { engine: "headroom", config: { minRows: 20 } },
  ];
  const saved = structuredClone(config.stackedPipeline);
  assert.deepEqual(deriveEffectiveAutoTriggerPreviewPlan(config), {
    mode: "stacked",
    source: "auto-trigger",
    stackedPipeline: [saved[0], saved[2]],
  });
  assert.deepEqual(config.stackedPipeline, saved);
});

test("a legacy lossy default with no stored pipeline previews the safe fallback steps", () => {
  const config = trigger();
  config.enginesExplicit = false;
  config.defaultMode = "aggressive";
  delete config.stackedPipeline;
  const preview = deriveEffectivePreviewPlan(config);
  assert.equal(preview.mode, "stacked");
  assert.deepEqual(preview.stackedPipeline, [
    { engine: "session-dedup" },
    { engine: "lite", config: { compressToolResults: false, preserveToolWhitespace: true } },
  ]);
});
