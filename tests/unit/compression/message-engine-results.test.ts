import assert from "node:assert/strict";
import test from "node:test";

import { resetCcrStore } from "../../../open-sse/services/compression/engines/ccr/index.ts";
import { headroomEngine } from "../../../open-sse/services/compression/engines/headroom/index.ts";
import { ionizerEngine } from "../../../open-sse/services/compression/engines/ionizer/index.ts";

for (const [engine, technique, rule] of [
  [headroomEngine, "headroom-smartcrusher", "tabular-compaction"],
  [ionizerEngine, "ionizer", "ionizer-1-arrays-sampled"],
] as const) {
  test(`${engine.id} preserves request metadata and reports its own compression rule`, (t) => {
    t.after(() => resetCcrStore());
    const content = JSON.stringify(
      Array.from({ length: 400 }, (_, i) => ({ index: i, label: `row-${i}` }))
    );
    const body = { model: "sample", messages: [{ role: "user", content }] };
    const result = engine.apply(body, { principalId: "test" });
    assert.equal(result.compressed, true);
    assert.equal(result.body.model, body.model);
    assert.equal(body.messages[0].content, content);
    assert.notStrictEqual(result.body.messages, body.messages);
    assert.equal(result.stats?.mode, "stacked");
    assert.deepEqual(result.stats.techniquesUsed, [technique]);
    assert.deepEqual(result.stats.rulesApplied, [rule]);
    assert.ok(Number.isInteger(result.stats.durationMs));

    const disabled = engine.compress(body, { enabled: false });
    assert.strictEqual(disabled.body, body);
    assert.equal(disabled.stats, null);
  });
}
