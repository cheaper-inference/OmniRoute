import assert from "node:assert/strict";
import { test } from "node:test";

import {
  formatCompressionAnnotation,
  formatCompressionMeta,
  planFromHeader,
} from "../../../open-sse/services/compression/planResolution.ts";
import {
  DEFAULT_COMPRESSION_CONFIG,
  type CompressionStats,
} from "../../../open-sse/services/compression/types.ts";

test("annotation reserves room for the truncation marker without splitting a rule", () => {
  const stats: CompressionStats = {
    originalTokens: 100,
    compressedTokens: 50,
    savingsPercent: 50,
    techniquesUsed: [],
    mode: "standard",
    timestamp: 0,
  };
  const prefix = "tokens=100->50; rules: ";
  const rule = "a".repeat(768 - Buffer.byteLength(prefix + "x2, ..."));
  const atLimit = formatCompressionAnnotation({ ...stats, rulesApplied: [rule, rule, "other"] });
  assert.equal(atLimit, prefix + rule + "x2, ...");
  assert.equal(Buffer.byteLength(atLimit), 768);
  const oversized = rule + "a";
  assert.equal(
    formatCompressionAnnotation({ ...stats, rulesApplied: [oversized, oversized, "other"] }),
    ""
  );
});

test("blank headers fall through and an untagged plan reports no source", () => {
  assert.equal(planFromHeader(DEFAULT_COMPRESSION_CONFIG, "  \t ", {}), null);
  assert.equal(formatCompressionMeta({ mode: "off", stackedPipeline: [] }), "off; source=off");
});

test("default header respects legacy stacked engine state and preserves single modes", () => {
  const stackedPipeline = [{ engine: "lite" as const }];
  const config = {
    ...DEFAULT_COMPRESSION_CONFIG,
    enabled: true,
    enginesExplicit: false,
    engines: { lite: { enabled: false } },
    defaultMode: "stacked" as const,
    stackedPipeline,
  };
  const off = { mode: "off", stackedPipeline: [], source: "request-header" };
  assert.deepEqual(planFromHeader(config, "default", {}), off);
  assert.deepEqual(planFromHeader({ ...config, defaultMode: "lite" }, "default", {}), {
    ...off,
    mode: "lite",
  });
  assert.deepEqual(planFromHeader({ ...config, defaultMode: "off" }, "default", {}), off);
  config.engines.lite.enabled = true;
  const withoutPipeline = { ...config, stackedPipeline: undefined };
  assert.deepEqual(planFromHeader(withoutPipeline, "default", {}), { ...off, mode: "stacked" });
  assert.deepEqual(planFromHeader(config, " DEFAULT ", {}), {
    mode: "stacked",
    stackedPipeline,
    source: "request-header",
  });
});
