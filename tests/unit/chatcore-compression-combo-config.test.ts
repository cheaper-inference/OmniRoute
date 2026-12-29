import assert from "node:assert/strict";
import test from "node:test";

import { mergeCompressionComboIntoConfig as merge } from "../../open-sse/handlers/chatCore/compressionComboConfig.ts";
import type { RuntimeCompressionCombo } from "../../open-sse/handlers/chatCore/compressionComboPredicates.ts";
import {
  DEFAULT_COMPRESSION_CONFIG as defaults,
  type CompressionConfig,
} from "../../open-sse/services/compression/types.ts";

const combo: RuntimeCompressionCombo = {
  id: "compact",
  pipeline: [{ engine: "rtk" }],
  languagePacks: [" fr ", "de", "fr", " "],
  outputMode: true,
  outputModeIntensity: "lite",
};
const config: CompressionConfig = {
  ...defaults,
  comboOverrides: { other: "off", target: "standard" },
  languageConfig: {
    enabled: false,
    autoDetect: false,
    defaultLanguage: "de",
    enabledPacks: ["de", "en"],
  },
  outputStyles: [{ id: "global", level: "full" }],
};

test("missing and empty pipelines leave the request without a combo", () => {
  assert.equal(merge(config, null, []), null);
  assert.equal(merge(config, { ...combo, pipeline: [] }, ["target"]), null);
});

test("a combo keeps a supported language and pins only named routes without mutating defaults", () => {
  const original = structuredClone(config);
  const result = merge(config, { ...combo, outputStyles: [] }, ["target", "", "alias"]);
  assert.ok(result);
  assert.deepEqual(result.languageConfig, {
    enabled: true,
    autoDetect: false,
    defaultLanguage: "de",
    enabledPacks: ["fr", "de"],
  });
  assert.deepEqual(result.comboOverrides, { other: "off", target: "stacked", alias: "stacked" });
  assert.deepEqual(result.outputStyles, config.outputStyles);
  assert.equal(result.compressionComboId, combo.id);
  assert.deepEqual(result.stackedPipeline, combo.pipeline);
  assert.deepEqual(config, original);
});

test("the first available pack replaces an unavailable language and local styles take precedence", () => {
  const local: RuntimeCompressionCombo = {
    ...combo,
    languagePacks: [" ", " es "],
    outputStyles: [{ id: "local", level: "lite" }],
  };
  const result = merge(config, local, []);
  assert.equal(result?.languageConfig?.defaultLanguage, "es");
  assert.deepEqual(result?.outputStyles, local.outputStyles);
  assert.equal(result?.cavemanOutputMode?.intensity, "lite");
});

test("blank packs and unrecognized intensity inherit configured or built-in values", () => {
  const empty = {
    ...combo,
    languagePacks: [" "],
    outputMode: false,
    outputModeIntensity: "unknown",
  };
  const result = merge(
    { ...config, cavemanOutputMode: { enabled: true, intensity: "ultra", autoClarity: false } },
    empty,
    []
  );
  assert.deepEqual(result?.languageConfig?.enabledPacks, ["de", "en"]);
  assert.deepEqual(result?.cavemanOutputMode, {
    enabled: false,
    intensity: "ultra",
    autoClarity: false,
  });
  const fallback = merge(
    { ...defaults, languageConfig: undefined, cavemanOutputMode: undefined },
    empty,
    []
  );
  assert.deepEqual(fallback?.languageConfig, {
    enabled: true,
    autoDetect: true,
    defaultLanguage: "en",
    enabledPacks: ["en"],
  });
  assert.deepEqual(fallback?.cavemanOutputMode, {
    enabled: false,
    intensity: "full",
    autoClarity: true,
  });
});
