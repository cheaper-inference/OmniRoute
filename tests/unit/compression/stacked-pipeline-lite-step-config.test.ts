import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  compressionSettingsUpdateSchema,
  stackedPipelineStepSchema,
} from "../../../src/shared/validation/compressionConfigSchemas.ts";
import { liteEngine } from "../../../open-sse/services/compression/engines/cavemanAdapter.ts";

// KEA-10561 follow-up: the dashboard write schema refused any config on a lite step, while the
// lite engine accepts compressToolResults and maxToolLength. A stacked pipeline the runtime runs,
// such as { engine: "lite", config: { compressToolResults: false } }, could not be saved through
// PUT /api/settings/compression or PUT /api/context/combos/[id].
describe("stackedPipelineStepSchema: lite step config", () => {
  const acceptedByEngine = [
    { compressToolResults: false },
    { compressToolResults: true },
    { maxToolLength: 4096 },
    { compressToolResults: false, maxToolLength: 256 },
    { maxToolLength: 1_000_000 },
  ];

  for (const config of acceptedByEngine) {
    it(`accepts ${JSON.stringify(config)}, which the lite engine accepts`, () => {
      assert.equal(liteEngine.validateConfig(config).valid, true);
      const result = stackedPipelineStepSchema.safeParse({ engine: "lite", config });
      assert.equal(result.success, true, JSON.stringify(result.error?.issues));
      assert.deepEqual(result.data, { engine: "lite", config });
    });
  }

  it("accepts every field the lite engine exposes, at its default value", () => {
    const config = Object.fromEntries(
      liteEngine.getConfigSchema().map((field) => [field.key, field.defaultValue])
    );
    assert.ok(Object.keys(config).length > 0);
    assert.equal(liteEngine.validateConfig(config).valid, true);
    const result = stackedPipelineStepSchema.safeParse({
      engine: "lite",
      intensity: "lite",
      config,
    });
    assert.equal(result.success, true, JSON.stringify(result.error?.issues));
  });

  it("saves a lite step config through the settings update schema", () => {
    const stackedPipeline = [
      { engine: "lite", config: { compressToolResults: false } },
      { engine: "caveman", intensity: "full" },
    ];
    const result = compressionSettingsUpdateSchema.safeParse({ stackedPipeline });
    assert.equal(result.success, true, JSON.stringify(result.error?.issues));
    assert.deepEqual(result.data.stackedPipeline, stackedPipeline);
  });

  const rejectedByEngine = [
    { compressToolResults: "no" },
    { maxToolLength: 10 },
    { maxToolLength: 2_000_000 },
    { maxToolLength: null },
  ];

  for (const config of rejectedByEngine) {
    it(`rejects ${JSON.stringify(config)}, which the lite engine also rejects`, () => {
      assert.equal(liteEngine.validateConfig(config as Record<string, unknown>).valid, false);
      assert.equal(stackedPipelineStepSchema.safeParse({ engine: "lite", config }).success, false);
    });
  }

  it("rejects an unknown key in the lite step config", () => {
    assert.equal(
      stackedPipelineStepSchema.safeParse({ engine: "lite", config: { compressToolResult: false } })
        .success,
      false
    );
  });
});
