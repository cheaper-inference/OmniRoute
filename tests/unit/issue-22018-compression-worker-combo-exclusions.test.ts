import test from "node:test";
import assert from "node:assert/strict";
import { Worker } from "node:worker_threads";
import { isCompressionWorkerEligible } from "../../open-sse/services/compression/compressionWorkerProtocol.ts";
import {
  isCompressionExcluded,
  normalizeCompressionExclusions,
} from "../../open-sse/services/compression/exclusions.ts";
import {
  applyCompression,
  applyCompressionAsync,
} from "../../open-sse/services/compression/strategySelector.ts";
import { closeCompressionWorkerPoolForTests } from "../../open-sse/services/compression/compressionWorkerPool.ts";
import type { CompressionConfig } from "../../open-sse/services/compression/types.ts";

test.after(async () => {
  await closeCompressionWorkerPoolForTests();
});

test("issue #22018 sub-bug 1: default-caveman stacked pipeline must be eligible and dispatch to worker", async () => {
  const body = {
    model: "gpt-test",
    messages: [
      { role: "system", content: "Answer accurately." },
      {
        role: "user",
        content:
          "Please basically actually simply carefully help with this very important task. ".repeat(
            80
          ),
      },
    ],
  };

  const defaultCavemanConfig: CompressionConfig = {
    enabled: true,
    defaultMode: "stacked",
    autoTriggerTokens: 1,
    cacheMinutes: 0,
    preserveSystemPrompt: true,
    stackedPipeline: [{ engine: "session-dedup" }, { engine: "lite" }],
  };

  // 1. Eligibility check
  const eligible = isCompressionWorkerEligible(body, "stacked", { config: defaultCavemanConfig });
  assert.equal(
    eligible,
    true,
    "default-caveman pipeline [session-dedup, lite] must be worker-eligible"
  );

  // Also verify session-dedup with fuzzy enabled is NOT eligible
  const fuzzyConfig: CompressionConfig = {
    ...defaultCavemanConfig,
    stackedPipeline: [{ engine: "session-dedup", config: { fuzzy: true } }, { engine: "lite" }],
  };
  assert.equal(
    isCompressionWorkerEligible(body, "stacked", { config: fuzzyConfig }),
    false,
    "session-dedup with fuzzy: true must NOT be worker-eligible"
  );

  const fuzzyObjConfig: CompressionConfig = {
    ...defaultCavemanConfig,
    stackedPipeline: [
      { engine: "session-dedup", config: { fuzzy: { enabled: true } } },
      { engine: "lite" },
    ],
  };
  assert.equal(
    isCompressionWorkerEligible(body, "stacked", { config: fuzzyObjConfig }),
    false,
    "session-dedup with fuzzy.enabled: true must NOT be worker-eligible"
  );

  // Also verify headroom is eligible
  const headroomConfig: CompressionConfig = {
    ...defaultCavemanConfig,
    stackedPipeline: [{ engine: "headroom" }, { engine: "lite" }],
  };
  assert.equal(
    isCompressionWorkerEligible(body, "stacked", { config: headroomConfig }),
    true,
    "headroom in stacked pipeline must be worker-eligible"
  );

  // 2. Worker dispatch check
  let posted = 0;
  const originalPostMessage = Worker.prototype.postMessage;
  Worker.prototype.postMessage = function (this: Worker, ...args) {
    posted++;
    return originalPostMessage.apply(this, args);
  };
  try {
    const syncResult = applyCompression(body, "stacked", { config: defaultCavemanConfig });
    const asyncResult = await applyCompressionAsync(body, "stacked", {
      config: defaultCavemanConfig,
    });
    assert.ok(posted >= 1, "default-caveman stacked pipeline must be dispatched to worker thread");
    assert.equal(asyncResult.compressed, syncResult.compressed);
    assert.deepEqual(asyncResult.body, syncResult.body);
  } finally {
    Worker.prototype.postMessage = originalPostMessage;
  }
});

test("issue #22018 sub-bug 2: combo/* exclusions must match routed combo requests", () => {
  const exclusions = normalizeCompressionExclusions([
    "combo/sub",
    "combo/advance",
    "combo/fast-*",
    "direct-model",
  ]);

  // comboName matching:
  // 1. Bare combo name matching "combo/sub" pattern
  assert.equal(
    isCompressionExcluded(
      { provider: "anthropic", model: "claude-3-haiku", comboName: "sub" },
      exclusions
    ),
    true,
    "comboName: 'sub' must match exclusion pattern 'combo/sub'"
  );

  // 2. Prefixed combo name matching "combo/advance" pattern
  assert.equal(
    isCompressionExcluded(
      { provider: "anthropic", model: "claude-3-opus", comboName: "combo/advance" },
      exclusions
    ),
    true,
    "comboName: 'combo/advance' must match exclusion pattern 'combo/advance'"
  );

  // 3. Wildcard combo pattern matching
  assert.equal(
    isCompressionExcluded(
      { provider: "openai", model: "gpt-4o", comboName: "fast-router" },
      exclusions
    ),
    true,
    "comboName: 'fast-router' must match exclusion pattern 'combo/fast-*'"
  );

  // 4. Bare exclusion pattern matching comboName
  const bareComboExclusion = normalizeCompressionExclusions(["my-combo"]);
  assert.equal(
    isCompressionExcluded(
      { provider: "openai", model: "gpt-4o", comboName: "my-combo" },
      bareComboExclusion
    ),
    true,
    "comboName: 'my-combo' must match exclusion pattern 'my-combo'"
  );
  assert.equal(
    isCompressionExcluded(
      { provider: "openai", model: "gpt-4o", comboName: "combo/my-combo" },
      bareComboExclusion
    ),
    true,
    "comboName: 'combo/my-combo' must match bare exclusion pattern 'my-combo'"
  );

  // 5. combo/* wildcard pattern
  const comboAllExclusion = normalizeCompressionExclusions(["combo/*"]);
  assert.equal(
    isCompressionExcluded(
      { provider: "openai", model: "gpt-4o", comboName: "anything" },
      comboAllExclusion
    ),
    true,
    "comboName: 'anything' must match wildcard 'combo/*'"
  );

  // 6. Non-matching comboName must not be excluded
  assert.equal(
    isCompressionExcluded(
      { provider: "openai", model: "gpt-4o", comboName: "unmatched-combo" },
      exclusions
    ),
    false,
    "Unmatched comboName must not be excluded"
  );

  // 7. Existing model/provider matching still works when comboName is absent
  assert.equal(
    isCompressionExcluded({ provider: "openai", model: "direct-model" }, exclusions),
    true,
    "Existing model matching must still work without comboName"
  );
  assert.equal(
    isCompressionExcluded({ provider: "openai", model: "unmatched-model" }, exclusions),
    false,
    "Existing model non-matching must still work without comboName"
  );
});
