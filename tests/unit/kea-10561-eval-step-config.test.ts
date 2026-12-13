import assert from "node:assert/strict";
import test from "node:test";
import { SAFE_DEFAULT_PIPELINE } from "../../open-sse/services/compression/lossyRequestPolicy.ts";
import { parseStackedPipelineArg } from "../../scripts/compression-eval/stackedPipelineArg.ts";

test("--stacked-pipeline accepts the step config the lite engine reads", () => {
  assert.deepEqual(
    parseStackedPipelineArg(
      '[{"engine":"lite","config":{"compressToolResults":false,"maxToolLength":4000}}]'
    ),
    [{ engine: "lite", config: { compressToolResults: false, maxToolLength: 4000 } }]
  );
});

test("--stacked-pipeline accepts the runtime's own safe default pipeline", () => {
  const raw = JSON.stringify(SAFE_DEFAULT_PIPELINE);
  assert.deepEqual(parseStackedPipelineArg(raw), JSON.parse(raw));
});

test("--stacked-pipeline checks each step config with that engine's validator", () => {
  assert.throws(
    () => parseStackedPipelineArg('[{"engine":"lite","config":{"maxToolLength":10}}]'),
    /lite/
  );
  assert.throws(
    () =>
      parseStackedPipelineArg('[{"engine":"relevance","config":{"compressToolResults":"yes"}}]'),
    /relevance/
  );
  assert.throws(() => parseStackedPipelineArg('[{"engine":"lite","config":[]}]'));
});

test("--stacked-pipeline rejects a lite config key the lite engine does not offer", () => {
  assert.throws(
    () => parseStackedPipelineArg('[{"engine":"lite","config":{"compresToolResults":false}}]'),
    /compresToolResults/
  );
  assert.throws(() =>
    parseStackedPipelineArg('[{"engine":"lite","config":{"preserveSystemPrompt":false}}]')
  );
});

test("--stacked-pipeline still checks the engine, the intensity and unknown step keys", () => {
  assert.deepEqual(parseStackedPipelineArg('[{"engine":"rtk","intensity":"aggressive"}]'), [
    { engine: "rtk", intensity: "aggressive" },
  ]);
  assert.throws(() => parseStackedPipelineArg('[{"engine":"no-such-engine"}]'));
  assert.throws(() => parseStackedPipelineArg('[{"engine":"rtk","intensity":"loud"}]'));
  assert.throws(() => parseStackedPipelineArg('[{"engine":"rtk","extra":true}]'));
});

test("--stacked-pipeline keeps the dashboard's stricter step config checks for other engines", () => {
  assert.deepEqual(
    parseStackedPipelineArg('[{"engine":"caveman","config":{"enabled":true,"skipRules":["x"]}}]'),
    [{ engine: "caveman", config: { enabled: true, skipRules: ["x"] } }]
  );
  assert.throws(() =>
    parseStackedPipelineArg(
      '[{"engine":"caveman","config":{"enabled":true,"skipRules":{}}},{"engine":"lite"}]'
    )
  );
  assert.throws(() =>
    parseStackedPipelineArg('[{"engine":"rtk","config":{"notAnRtkSetting":true}}]')
  );
});
