import assert from "node:assert/strict";
import test from "node:test";

import {
  DEFAULT_COMPRESSION_CONFIG,
  DEFAULT_ULTRA_CONFIG,
} from "../../../open-sse/services/compression/types.ts";
import {
  aggressiveEngine,
  ultraEngine,
} from "../../../open-sse/services/compression/engines/cavemanAdapter.ts";

for (const engine of [aggressiveEngine, ultraEngine]) {
  test(`${engine.id} returns the original body without stats when there are no messages`, () => {
    for (const body of [{}, { messages: [] }, { messages: "invalid" }]) {
      const result = engine.apply(body);
      assert.equal(result.body, body);
      assert.equal(result.compressed, false);
      assert.equal(result.stats, null);
    }
  });

  test(`${engine.id} restores Responses input and reports its own compression stats`, () => {
    const body = {
      model: "example",
      input: [{ type: "message", role: "developer", content: "Keep these instructions intact." }],
    };
    const result = engine.compress(body, { preserveSystemPrompt: false });
    assert.deepEqual(result.body, body);
    assert.equal(result.compressed, false);
    assert.ok(result.stats);
    assert.equal(result.stats.mode, engine.id);
    assert.deepEqual(result.stats.techniquesUsed, [engine.id]);
    assert.equal(result.stats.originalTokens, result.stats.compressedTokens);
    assert.ok(result.stats.originalTokens > 0);
  });
}

test("ultra uses the step threshold before restoring compressed Responses text", () => {
  const input =
    "The quick brown fox jumps over the lazy dog. Please provide all the details. ".repeat(20);
  const config = {
    ...DEFAULT_COMPRESSION_CONFIG,
    ultra: { ...DEFAULT_ULTRA_CONFIG, maxTokensPerMessage: 4096 },
  };
  assert.equal(ultraEngine.apply({ input }, { config }).compressed, false);
  const result = ultraEngine.apply(
    { input },
    { config, stepConfig: { maxTokensPerMessage: 1, compressionRate: 0.5 } }
  );
  assert.equal(result.compressed, true);
  assert.ok(typeof result.body.input === "string" && result.body.input.length < input.length);
  assert.ok(!("messages" in result.body));
  assert.ok(result.stats && result.stats.savingsPercent > 0);
});
