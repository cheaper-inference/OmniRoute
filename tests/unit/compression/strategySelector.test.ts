import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  selectCompressionStrategy,
  selectCompressionPlan,
  enginesMapDerivesStackedPipeline,
  getEffectiveMode,
  applyCompression,
  checkComboOverride,
  shouldAutoTrigger,
} from "../../../open-sse/services/compression/strategySelector.ts";
import {
  DEFAULT_COMPRESSION_CONFIG,
  type CompressionConfig,
} from "../../../open-sse/services/compression/types.ts";

const baseConfig: CompressionConfig = {
  enabled: true,
  requireLossyCompressionHeader: true,
  defaultMode: "lite",
  autoTriggerTokens: 0,
  cacheMinutes: 5,
  preserveSystemPrompt: true,
  comboOverrides: {},
};

/**
 * Builds a PANEL-CONFIGURED config whose only enabled engines are the ones named (all others
 * off). `enginesExplicit: true` models a stored engines row (the operator used the panel), so
 * the engines map drives dispatch. Pass `enginesExplicit: false` via overrides to model a
 * legacy/backfilled install where dispatch falls back to defaultMode.
 */
function engineConfig(
  engines: CompressionConfig["engines"],
  overrides: Partial<CompressionConfig> = {}
): CompressionConfig {
  return {
    ...DEFAULT_COMPRESSION_CONFIG,
    enabled: true,
    requireLossyCompressionHeader: true,
    engines,
    enginesExplicit: true,
    ...overrides,
  };
}

describe("checkComboOverride", () => {
  it("returns null when comboId is null", () => {
    assert.equal(checkComboOverride(baseConfig, null), null);
  });

  it("returns null when comboOverrides is empty", () => {
    assert.equal(checkComboOverride(baseConfig, "my-combo"), null);
  });

  it("returns mode when combo override exists", () => {
    const config = { ...baseConfig, comboOverrides: { "my-combo": "off" as const } };
    assert.equal(checkComboOverride(config, "my-combo"), "off");
  });

  it("returns null for non-existent combo", () => {
    const config = { ...baseConfig, comboOverrides: { "other-combo": "lite" as const } };
    assert.equal(checkComboOverride(config, "my-combo"), null);
  });
});

describe("shouldAutoTrigger", () => {
  it("returns false when autoTriggerTokens is 0", () => {
    assert.equal(shouldAutoTrigger(baseConfig, 5000), false);
  });

  it("returns false when tokens below threshold", () => {
    const config = { ...baseConfig, autoTriggerTokens: 1000 };
    assert.equal(shouldAutoTrigger(config, 500), false);
  });

  it("returns true when tokens at threshold", () => {
    const config = { ...baseConfig, autoTriggerTokens: 1000 };
    assert.equal(shouldAutoTrigger(config, 1000), true);
  });

  it("returns true when tokens above threshold", () => {
    const config = { ...baseConfig, autoTriggerTokens: 1000 };
    assert.equal(shouldAutoTrigger(config, 1500), true);
  });
});

describe("getEffectiveMode", () => {
  it("returns off when not enabled", () => {
    const config = { ...baseConfig, enabled: false };
    assert.equal(getEffectiveMode(config, null, 100), "off");
  });

  it("keeps disabled config off despite combo override and auto-trigger", () => {
    const config = {
      ...baseConfig,
      enabled: false,
      autoTriggerTokens: 100,
      comboOverrides: { "my-combo": "lite" as const },
    };

    assert.equal(getEffectiveMode(config, "my-combo", 500), "off");
  });

  it("returns default mode when no overrides", () => {
    assert.equal(getEffectiveMode(baseConfig, null, 100), "stacked");
  });

  it("returns combo override mode when present", () => {
    const config = {
      ...baseConfig,
      defaultMode: "off" as const,
      comboOverrides: { "my-combo": "lite" as const },
    };
    assert.equal(getEffectiveMode(config, "my-combo", 100), "stacked");
  });

  it("returns scoped lite when auto-trigger threshold reached", () => {
    const config = { ...baseConfig, defaultMode: "off" as const, autoTriggerTokens: 1000 };
    assert.equal(getEffectiveMode(config, null, 1500), "stacked");
  });

  it("combo override takes precedence over auto-trigger", () => {
    const config = {
      ...baseConfig,
      defaultMode: "off" as const,
      autoTriggerTokens: 100,
      comboOverrides: { "my-combo": "off" as const },
    };
    assert.equal(getEffectiveMode(config, "my-combo", 500), "off");
  });
});

describe("safe lossy downgrade pipeline", () => {
  it("uses the configured safe subset for a lossy routing override", () => {
    const headroom = { engine: "headroom" as const, config: { minRows: 20 } };
    const config: CompressionConfig = {
      ...baseConfig,
      comboOverrides: { "my-combo": "aggressive" },
      stackedPipeline: [{ engine: "rtk", intensity: "standard" }, headroom, { engine: "lite" }],
    };

    assert.deepEqual(selectCompressionPlan(config, "my-combo", 0), {
      mode: "stacked",
      source: "routing-override",
      stackedPipeline: [headroom, config.stackedPipeline?.[2]],
    });
  });
});

describe("selectCompressionStrategy resolves via the engines map (Task 7)", () => {
  it("resolves mode rtk when only rtk is enabled in the engines map", () => {
    const config = engineConfig({ rtk: { enabled: true } });
    assert.equal(selectCompressionStrategy(config, null, 0), "stacked");
    assert.equal(
      selectCompressionStrategy(config, null, 0, undefined, undefined, {}, "allow-lossy"),
      "rtk"
    );
  });

  it("resolves mode stacked when rtk + caveman are both enabled, exposing the derived pipeline", () => {
    const config = engineConfig({
      rtk: { enabled: true },
      caveman: { enabled: true, level: "full" },
    });
    assert.equal(selectCompressionStrategy(config, null, 0), "stacked");
    const plan = selectCompressionPlan(config, null, 0, undefined, undefined, {}, "allow-lossy");
    assert.equal(plan.mode, "stacked");
    // stackPriority order: rtk (10) before caveman (20).
    assert.deepEqual(plan.stackedPipeline, [
      { engine: "rtk" },
      { engine: "caveman", intensity: "full" },
    ]);
  });

  it("auto-trigger still overrides the derived default", () => {
    const config = engineConfig(
      { rtk: { enabled: true } },
      { autoTriggerTokens: 1000, autoTriggerMode: "aggressive" }
    );
    // Below threshold: derived default (rtk) wins, then lossy rtk leaves the default path.
    assert.equal(selectCompressionStrategy(config, null, 500), "stacked");
    assert.equal(
      selectCompressionStrategy(config, null, 500, undefined, undefined, {}, "allow-lossy"),
      "rtk"
    );
    // At/above threshold: auto-trigger mode wins, and stays when the request opts in.
    assert.equal(
      selectCompressionStrategy(config, null, 1500, undefined, undefined, {}, "allow-lossy"),
      "aggressive"
    );
  });

  it("routing-combo override still wins over the derived default", () => {
    const config = engineConfig(
      { rtk: { enabled: true } },
      { comboOverrides: { "my-combo": "off" } }
    );
    assert.equal(selectCompressionStrategy(config, "my-combo", 0), "off");
  });
});

describe("engines map drives dispatch ONLY when explicit", () => {
  it("legacy install (enginesExplicit false) ignores the backfilled engines map, uses defaultMode", () => {
    // The backfilled map must not select rtk+caveman. The legacy Lite default runs
    // as a scoped step so safe requests cannot clip tool results.
    const legacy: CompressionConfig = {
      ...DEFAULT_COMPRESSION_CONFIG,
      enabled: true,
      requireLossyCompressionHeader: true,
      defaultMode: "lite",
      engines: { rtk: { enabled: true }, caveman: { enabled: true, level: "full" } },
      enginesExplicit: false,
    };
    assert.deepEqual(selectCompressionPlan(legacy, null, 0).stackedPipeline, [
      { engine: "lite", config: { compressToolResults: false, preserveToolWhitespace: true } },
    ]);
    assert.equal(
      selectCompressionStrategy(legacy, null, 0, undefined, undefined, {}, "allow-lossy"),
      "lite"
    );
  });

  it("explicit install (enginesExplicit true) uses the engines map over defaultMode", () => {
    const explicit = engineConfig(
      { rtk: { enabled: true }, caveman: { enabled: true, level: "full" } },
      { defaultMode: "lite" }
    );
    assert.equal(selectCompressionStrategy(explicit, null, 0), "stacked");
  });
});

describe("enginesMapDerivesStackedPipeline", () => {
  it("true only for an explicit multi-engine stacked map", () => {
    assert.equal(
      enginesMapDerivesStackedPipeline(
        engineConfig({ rtk: { enabled: true }, caveman: { enabled: true, level: "full" } })
      ),
      true
    );
  });
  it("false for a single-mode explicit map (not stacked)", () => {
    assert.equal(enginesMapDerivesStackedPipeline(engineConfig({ rtk: { enabled: true } })), false);
  });
  it("false for an empty/all-off explicit map", () => {
    assert.equal(enginesMapDerivesStackedPipeline(engineConfig({})), false);
  });
  it("false for a legacy (non-explicit) install even when the backfilled map is stacked", () => {
    const legacy: CompressionConfig = {
      ...DEFAULT_COMPRESSION_CONFIG,
      enabled: true,
      engines: { rtk: { enabled: true }, caveman: { enabled: true, level: "full" } },
      enginesExplicit: false,
    };
    assert.equal(enginesMapDerivesStackedPipeline(legacy), false);
  });
});

describe("selectCompressionStrategy", () => {
  it("returns effective mode", () => {
    assert.equal(selectCompressionStrategy(baseConfig, null, 100), "stacked");
  });

  it("downgrades aggressive cache-control requests for caching-aware providers", () => {
    const config = { ...baseConfig, defaultMode: "aggressive" as const };
    const body = {
      messages: [
        {
          role: "user",
          content: [{ type: "text", text: "cached", cache_control: { type: "ephemeral" } }],
        },
      ],
    };

    assert.equal(
      selectCompressionStrategy(
        config,
        null,
        100,
        body,
        {
          provider: "anthropic",
          targetFormat: "claude",
          model: "claude-3-5-sonnet",
        },
        {},
        "allow-lossy"
      ),
      "standard"
    );
  });
});

describe("applyCompression", () => {
  it("returns unchanged body for off mode", () => {
    const body = { messages: [{ role: "user", content: "test" }] };
    const result = applyCompression(body, "off");
    assert.equal(result.compressed, false);
    assert.equal(result.stats, null);
    assert.deepEqual(result.body, body);
  });

  it("restores Responses string input after lite compression", () => {
    const body = { model: "example", input: "test\n\n\n\nmessage" };
    const result = applyCompression(body, "lite");
    assert.equal(result.compressed, true);
    assert.equal(typeof result.body.input, "string");
    assert.notEqual(result.body.input, body.input);
    assert.equal(result.body.model, body.model);
    assert.ok(!("messages" in result.body));
  });

  it("applies lite compression for lite mode", () => {
    const body = { messages: [{ role: "user", content: "test\n\n\n\nmessage" }] };
    const result = applyCompression(body, "lite");
    assert.equal(result.compressed, true);
    assert.ok(result.stats);
    assert.equal(result.stats.mode, "lite");
  });

  it("returns unchanged body for standard mode (Phase 2)", () => {
    const body = { messages: [{ role: "user", content: "test" }] };
    const result = applyCompression(body, "standard");
    assert.equal(result.compressed, false);
  });

  it("applies rtk compression to tool output", () => {
    const body = {
      messages: [
        {
          role: "tool",
          content: Array.from({ length: 20 }, () => "same noisy line").join("\n"),
        },
      ],
    };
    const result = applyCompression(body, "rtk");
    assert.equal(result.stats?.mode, "rtk");
    assert.equal(result.stats?.engine, "rtk");
    assert.equal(result.compressed, true);
  });

  it("applies stacked compression with RTK followed by Caveman", () => {
    const body = {
      messages: [
        {
          role: "tool",
          content: Array.from({ length: 20 }, () => "same noisy line").join("\n"),
        },
        {
          role: "user",
          content: "Could you please explain in detail what I need to do?",
        },
      ],
    };
    const result = applyCompression(body, "stacked");
    assert.equal(result.stats?.mode, "stacked");
    assert.equal(result.stats?.engine, "stacked");
    assert.ok(result.stats?.engineBreakdown?.some((entry) => entry.engine === "rtk"));
    assert.ok(result.stats?.engineBreakdown?.some((entry) => entry.engine === "caveman"));
  });
});
