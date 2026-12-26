import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { after, describe, it } from "node:test";
import { Worker } from "node:worker_threads";
import {
  isCompressionWorkerEligible,
  isStrictlySerializable,
} from "../../../open-sse/services/compression/compressionWorkerProtocol.ts";
import {
  __setCompressionWorkerFactoryForTests,
  closeCompressionWorkerPoolForTests,
  compressContextOffload,
  CompressionWorkerPool,
  estimateSafeFallbackTokens,
  estimateTokensOffload,
  runWorkerTask,
} from "../../../open-sse/services/compression/compressionWorkerPool.ts";
import {
  applyCompression,
  applyCompressionAsync,
} from "../../../open-sse/services/compression/strategySelector.ts";
import { adaptBodyForCompression } from "../../../open-sse/services/compression/bodyAdapter.ts";
import { compressContext, estimateTokens } from "../../../open-sse/services/contextManager.ts";
import {
  estimateFinalInputTokenBreakdown,
  estimateFinalInputTokenBreakdownAsync,
} from "../../../open-sse/handlers/chatCore/contextEstimation.ts";
import { clearMemoStore, getMemoStats } from "../../../open-sse/services/compression/resultMemo.ts";
import type { CompressionConfig } from "../../../open-sse/services/compression/types.ts";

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
const config = {
  enabled: true,
  defaultMode: "stacked",
  autoTriggerTokens: 1,
  cacheMinutes: 0,
  preserveSystemPrompt: true,
  stackedPipeline: [{ engine: "rtk" }, { engine: "caveman" }],
} as CompressionConfig;

function comparable<T extends { stats: { durationMs?: number; timestamp: number } | null }>(
  result: T
) {
  if (!result.stats) return result;
  const {
    durationMs: _duration,
    timestamp: _timestamp,
    engineBreakdown,
    ...stats
  } = result.stats as T["stats"] & {
    engineBreakdown?: Array<Record<string, unknown>>;
  };
  const stableBreakdown = engineBreakdown?.map(({ durationMs: _stepDuration, ...step }) => step);
  return {
    ...result,
    stats: {
      ...stats,
      ...(stableBreakdown ? { engineBreakdown: stableBreakdown } : {}),
    },
  };
}

after(() => closeCompressionWorkerPoolForTests());

describe("compression worker eligibility", () => {
  it("accepts lite, standard, rtk, heuristic ultra, and approved rtk+caveman stacks", () => {
    assert.equal(isCompressionWorkerEligible(body, "lite", { config }), true);
    // #22018: the default `session-dedup` + `lite` preset (and pure `headroom`) must reach
    // the worker; `session-dedup` only stays in-process when its opt-in fuzzy pass is on.
    assert.equal(
      isCompressionWorkerEligible(body, "stacked", {
        config: {
          ...config,
          stackedPipeline: [{ engine: "session-dedup" }, { engine: "lite" }],
        } as CompressionConfig,
      }),
      true
    );
    assert.equal(
      isCompressionWorkerEligible(body, "stacked", {
        config: {
          ...config,
          stackedPipeline: [{ engine: "headroom" }, { engine: "lite" }],
        } as CompressionConfig,
      }),
      true
    );
    assert.equal(
      isCompressionWorkerEligible(body, "stacked", {
        config: {
          ...config,
          stackedPipeline: [{ engine: "session-dedup", config: { fuzzy: true } }],
        } as CompressionConfig,
      }),
      false
    );
    assert.equal(
      isCompressionWorkerEligible(body, "stacked", {
        config: {
          ...config,
          stackedPipeline: [{ engine: "session-dedup", config: { fuzzy: { enabled: true } } }],
        } as CompressionConfig,
      }),
      false
    );
    assert.equal(
      isCompressionWorkerEligible(body, "stacked", {
        config: {
          ...config,
          sessionDedup: { minBlockChars: 80, fuzzy: true },
          stackedPipeline: [{ engine: "session-dedup" }],
        } as CompressionConfig,
      }),
      false
    );
    assert.equal(isCompressionWorkerEligible(body, "standard", { config }), true);
    assert.equal(isCompressionWorkerEligible(body, "rtk", { config }), true);
    assert.equal(isCompressionWorkerEligible(body, "stacked", { config }), true);
    assert.equal(isCompressionWorkerEligible(body, "ultra", { config }), true);
    assert.equal(
      isCompressionWorkerEligible(body, "ultra", {
        config: { ...config, ultraEngine: "slm" } as CompressionConfig,
      }),
      false
    );
    assert.equal(
      isCompressionWorkerEligible(body, "ultra", {
        config: {
          ...config,
          ultra: { ...(config.ultra ?? {}), modelPath: "/tmp/model.onnx" },
        } as CompressionConfig,
      }),
      false
    );
    for (const mode of ["off", "aggressive", "omniglyph"] as const) {
      assert.equal(isCompressionWorkerEligible(body, mode, { config }), false);
    }
    for (const engine of ["llmlingua", "omniglyph", "ccr", "ultra"]) {
      assert.equal(
        isCompressionWorkerEligible(body, "stacked", {
          config: { ...config, stackedPipeline: [{ engine }] } as CompressionConfig,
        }),
        false
      );
    }
  });

  // A saved step config is a loose record, so `fuzzy.enabled` can arrive as a non-boolean.
  // The fuzzy pass treats any truthy value as on (runFuzzyPass), so the worker guard must too.
  for (const enabled of [1, "false"]) {
    it(`keeps session-dedup in-process when fuzzy.enabled is ${JSON.stringify(enabled)}`, () => {
      assert.equal(
        isCompressionWorkerEligible(body, "stacked", {
          config: {
            ...config,
            stackedPipeline: [{ engine: "session-dedup", config: { fuzzy: { enabled } } }],
          } as CompressionConfig,
        }),
        false
      );
    });
  }

  it("rejects functions, symbols, cycles, and non-finite numbers", () => {
    for (const value of [() => undefined, Symbol("x"), NaN, Infinity]) {
      assert.equal(isStrictlySerializable(value), false);
    }
    const cyclic: Record<string, unknown> = {};
    cyclic.self = cyclic;
    assert.equal(isStrictlySerializable(cyclic), false);
  });

  it("#13154: accepts structured-clone-native Date/Map/Set/RegExp values", () => {
    for (const value of [new Date(), new Map(), new Set(), /x/]) {
      assert.equal(isStrictlySerializable(value), true);
    }
  });

  it("#13154: accepts `undefined` values instead of rejecting the whole tree", () => {
    assert.equal(isStrictlySerializable(undefined), true);
    assert.equal(isStrictlySerializable({ provider: undefined, model: "gpt-test" }), true);
  });

  it("#13154: accepts strategySelector.ts's exact 9-key workerOptions shape with `provider` unset", () => {
    // Mirrors runCompressionAsync's workerOptions object: all 9 keys always present,
    // `provider` commonly unresolved (undefined) at call time.
    const workerOptions = {
      model: "gpt-test",
      supportsVision: undefined,
      providerTransport: undefined,
      provider: undefined,
      imageTransportFidelity: undefined,
      sourceFormat: undefined,
      targetFormat: undefined,
      compressionStage: undefined,
      config,
    };
    assert.equal(isCompressionWorkerEligible(body, "stacked", workerOptions), true);
  });

  it("#13154: does not misread a shared (non-cyclic) sub-object referenced by two sibling branches as a cycle", () => {
    // Original bug: a single `seen` set shared across the whole recursion tree (never
    // backtracked) meant visiting the SAME object twice via two different, non-cyclic
    // paths (e.g. two messages both pointing at the same cached template object) was
    // indistinguishable from a real cycle. Path-based tracking (add before descending,
    // delete after) must treat this as eligible.
    const shared = { nested: true };
    const sharedBody = { messages: [shared, shared] };
    assert.equal(isStrictlySerializable(sharedBody), true);
    assert.equal(isCompressionWorkerEligible(sharedBody, "standard", { config }), true);
  });

  it("still rejects a body with a genuine cycle before it ever reaches postMessage", () => {
    const cyclicMessage: Record<string, unknown> = { role: "user" };
    cyclicMessage.self = cyclicMessage;
    const cyclicBody = { messages: [cyclicMessage] };
    assert.equal(isStrictlySerializable(cyclicBody), false);
    assert.equal(isCompressionWorkerEligible(cyclicBody, "standard", { config }), false);
  });
});

describe("compression worker execution", () => {
  it("matches the synchronous body and stats except timing fields", async () => {
    const sync = applyCompression(body, "stacked", { config });
    const async = await applyCompressionAsync(body, "stacked", { config });
    assert.deepEqual(comparable(async), comparable(sync));
  });

  it("runs heuristic ultra in the worker instead of the gateway isolate", async () => {
    const ultraConfig = {
      ...config,
      defaultMode: "ultra",
      ultraEngine: "heuristic",
      ultra: {
        ...(config.ultra ?? {}),
        compressionRate: 0.5,
        minScoreThreshold: 0.3,
        maxTokensPerMessage: 1,
      },
    } as CompressionConfig;
    let posted = 0;
    const originalPostMessage = Worker.prototype.postMessage;
    Worker.prototype.postMessage = function (this: Worker, ...args) {
      posted++;
      return originalPostMessage.apply(this, args);
    };
    try {
      const result = await applyCompressionAsync(body, "ultra", { config: ultraConfig });
      assert.equal(result.compressed, true);
      assert.equal(result.stats?.mode, "ultra");
      assert.equal(result.stats?.ultraTier, "heuristic");
      assert.ok(posted >= 1, "heuristic ultra must be dispatched to a worker thread");
    } finally {
      Worker.prototype.postMessage = originalPostMessage;
    }
  });

  it("caps the private V8 heap of compression workers", async () => {
    const pool = new CompressionWorkerPool({
      size: 1,
      idleMs: 60_000,
      maxOldGenerationSizeMb: 256,
    });
    try {
      await pool.run(body, "standard", { config });
      const workers = (
        pool as unknown as {
          workers: Set<{ worker: Worker }>;
        }
      ).workers;
      const slot = [...workers][0];
      assert.ok(slot, "worker should remain pooled before idle eviction");
      assert.equal(slot.worker.resourceLimits.maxOldGenerationSizeMb, 256);
    } finally {
      await pool.close();
    }
  });

  it("preserves Responses bodies and hard-budget results", async () => {
    const responsesBody = {
      model: "gpt-test",
      input: [{ role: "user", content: [{ type: "input_text", text: "word ".repeat(600) }] }],
    };
    const hardBudgetConfig = { ...config, targetTokens: 100 };
    const sync = applyCompression(responsesBody, "stacked", { config: hardBudgetConfig });
    const async = await applyCompressionAsync(responsesBody, "stacked", {
      config: hardBudgetConfig,
    });
    assert.deepEqual(comparable(async), comparable(sync));
  });

  it("relays per-engine progress from the worker", async () => {
    const steps: string[] = [];
    await applyCompressionAsync(body, "stacked", {
      config,
      onEngineStep: (step) => steps.push(step.engine),
    });
    assert.deepEqual(steps, ["rtk", "caveman"]);
  });

  it("reports a timeout as a non-retryable fault instead of silently failing open (#13145)", async () => {
    // The pool no longer swallows a dispatch timeout: it rejects with a typed fault
    // whose retryInProcess=false tells the caller (strategySelector) that the worker
    // already burned its budget, so the caller ships the body uncompressed and LOGS
    // the fault rather than re-running the same heavy pipeline on the event loop.
    const pool = new CompressionWorkerPool({ size: 1, timeoutMs: 1, idleMs: 100 });
    try {
      await assert.rejects(
        () => pool.run(body, "stacked", { config }),
        (err: unknown) =>
          err instanceof Error &&
          err.name === "CompressionWorkerError" &&
          (err as { retryInProcess?: boolean }).retryInProcess === false &&
          /timeout/.test(err.message)
      );
    } finally {
      await pool.close();
    }
  });

  it("terminates an idle worker instead of only dropping it from the pool", async () => {
    const spawned = new Set<Worker>();
    const terminated: Promise<number>[] = [];
    const originalPostMessage = Worker.prototype.postMessage;
    const originalTerminate = Worker.prototype.terminate;
    Worker.prototype.postMessage = function (this: Worker, ...args) {
      spawned.add(this);
      return originalPostMessage.apply(this, args);
    };
    Worker.prototype.terminate = function (this: Worker) {
      const exit = originalTerminate.call(this);
      terminated.push(exit);
      return exit;
    };
    const messagePorts = () =>
      process.getActiveResourcesInfo().filter((resource) => resource === "MessagePort").length;
    const portsBefore = messagePorts();
    const pool = new CompressionWorkerPool({ size: 1, idleMs: 50 });
    try {
      await pool.run(body, "stacked", { config });
      await new Promise((resolve) => setTimeout(resolve, 300));
      assert.equal(spawned.size, 1);
      assert.equal(terminated.length, 1, "idle eviction must terminate the worker thread");
      await Promise.all(terminated);
      assert.ok(messagePorts() <= portsBefore, "idle eviction must not retain the worker's port");
    } finally {
      Worker.prototype.postMessage = originalPostMessage;
      Worker.prototype.terminate = originalTerminate;
      await pool.close();
      // Reap anything the pool forgot so a regression fails instead of hanging the runner.
      await Promise.all([...spawned].map((worker) => worker.terminate().catch(() => undefined)));
    }
  });

  it("keeps the parent event loop responsive while two workers overlap", async () => {
    const largeBody = {
      messages: Array.from({ length: 400 }, (_, index) => ({
        role: "user",
        content: `message ${index} ` + "basically actually simply ".repeat(400),
      })),
    };
    let ticked = false;
    const tick = new Promise<void>((resolve) =>
      setTimeout(() => {
        ticked = true;
        resolve();
      }, 0)
    );
    const jobs = Promise.all([
      applyCompressionAsync(largeBody, "standard", { config }),
      applyCompressionAsync(largeBody, "standard", { config }),
    ]);
    await tick;
    assert.equal(ticked, true);
    await jobs;
  });

  it("runs lite mode in the worker and matches synchronous output", async () => {
    const liteBody = {
      model: "gpt-test",
      messages: [
        { role: "system", content: "Answer accurately." },
        { role: "user", content: "Hello\n\n\n\nworld   " },
        { role: "tool", tool_call_id: "t1", content: "x".repeat(3000) },
      ],
    };
    const liteConfig = { ...config, defaultMode: "lite" } as CompressionConfig;
    let posted = 0;
    const originalPostMessage = Worker.prototype.postMessage;
    Worker.prototype.postMessage = function (this: Worker, ...args) {
      posted++;
      return originalPostMessage.apply(this, args);
    };
    try {
      const sync = applyCompression(liteBody, "lite", { config: liteConfig });
      const asyncRes = await applyCompressionAsync(liteBody, "lite", { config: liteConfig });
      assert.deepEqual(comparable(asyncRes), comparable(sync));
      assert.ok(posted >= 1, "lite mode must be dispatched to a worker thread");
    } finally {
      Worker.prototype.postMessage = originalPostMessage;
    }
  });

  it("forwards cachingContext override to worker so QuantumLock matches sync applyCompression", async () => {
    const qlBody = {
      model: "anthropic/claude-sonnet-4-5",
      messages: [
        { role: "system", content: "Answer accurately." },
        {
          role: "user",
          content: "Check request id 123e4567-e89b-12d3-a456-426614174000 at 2026-12-08T10:00:00Z.",
        },
      ],
    };
    const qlConfig = {
      ...config,
      defaultMode: "lite",
      quantumLock: { enabled: true },
    } as CompressionConfig;
    const cachingContext = {
      provider: "anthropic",
      connectionCacheOverride: { supportsPromptCaching: false },
    };
    const sync = applyCompression(qlBody, "lite", {
      model: "anthropic/claude-sonnet-4-5",
      config: qlConfig,
      cachingContext,
    });
    const asyncRes = await applyCompressionAsync(qlBody, "lite", {
      model: "anthropic/claude-sonnet-4-5",
      config: qlConfig,
      cachingContext,
    });
    assert.deepEqual(comparable(asyncRes), comparable(sync));
    assert.equal(asyncRes.stats?.quantumLock, undefined);
  });

  it("does not memoize the uncompressed body a timed-out worker hands back", async () => {
    const memoBody = {
      model: "gpt-test",
      messages: [
        { role: "system", content: "Answer accurately." },
        { role: "user", content: "Hello\n\n\n\nworld   " },
        { role: "tool", tool_call_id: "t1", content: "x".repeat(3000) },
      ],
    };
    const memoOptions = {
      config: {
        ...config,
        defaultMode: "lite",
        memoizeCompressionResults: true,
      } as CompressionConfig,
      principalId: "worker-timeout-principal",
    };
    const previousTimeout = process.env.OMNI_COMPRESSION_WORKER_TIMEOUT_MS;
    clearMemoStore();
    // The shared pool reads the timeout when it is created, so start from a fresh pool.
    await closeCompressionWorkerPoolForTests();
    process.env.OMNI_COMPRESSION_WORKER_TIMEOUT_MS = "1";
    try {
      const timedOut = await applyCompressionAsync(memoBody, "lite", memoOptions);
      assert.equal(timedOut.compressed, false, "a 1 ms budget must time the worker out");
      assert.equal(getMemoStats().size, 0, "a timed-out worker result must not be memoized");
    } finally {
      if (previousTimeout === undefined) delete process.env.OMNI_COMPRESSION_WORKER_TIMEOUT_MS;
      else process.env.OMNI_COMPRESSION_WORKER_TIMEOUT_MS = previousTimeout;
      await closeCompressionWorkerPoolForTests();
    }
    try {
      const retried = await applyCompressionAsync(memoBody, "lite", memoOptions);
      assert.equal(retried.compressed, true, "the next identical request must be compressed");
    } finally {
      clearMemoStore();
    }
  });

  it("offloads large estimateTokens, compressContext, and estimateInputTokens to worker with threshold bypass and fail-open fallback", async () => {
    const smallMessages = [{ role: "user", content: "short message" }];
    const largeMessages = Array.from({ length: 120 }, (_, i) => ({
      role: i % 2 === 0 ? "user" : "assistant",
      content: `Message ${i}: ` + "payload ".repeat(40),
    }));
    const largeBody = {
      model: "gpt-test",
      messages: largeMessages,
      tools: [{ type: "function", function: { name: "t", parameters: {} } }],
      system: "Be concise.",
    };

    let posted = 0;
    const originalPostMessage = Worker.prototype.postMessage;
    Worker.prototype.postMessage = function (this: Worker, ...args) {
      posted++;
      return originalPostMessage.apply(this, args);
    };
    try {
      // Small payload bypasses worker
      const smallTokens = await estimateTokensOffload(smallMessages, () =>
        estimateTokens(smallMessages)
      );
      assert.equal(smallTokens, estimateTokens(smallMessages));
      assert.equal(posted, 0, "small payload must bypass worker");

      // Large payload offloads to worker without invoking synchronous fallback
      let tokenFallbackCalls = 0;
      const offloadedTokens = await estimateTokensOffload(largeMessages, () => {
        tokenFallbackCalls++;
        return estimateTokens(largeMessages);
      });
      assert.equal(offloadedTokens, estimateTokens(largeMessages));
      assert.equal(tokenFallbackCalls, 0, "successful offload must not invoke sync fallback");
      assert.ok(posted >= 1, "large estimateTokens must offload to worker");

      const postedBeforeBreakdown = posted;
      const directWorkerBreakdown = await runWorkerTask(largeBody, "estimateInputTokens");
      assert.deepEqual(directWorkerBreakdown, estimateFinalInputTokenBreakdown(largeBody));
      const offloadedBreakdown = await estimateFinalInputTokenBreakdownAsync(largeBody);
      assert.deepEqual(offloadedBreakdown, estimateFinalInputTokenBreakdown(largeBody));
      assert.ok(posted > postedBeforeBreakdown, "large estimateInputTokens must offload to worker");

      const postedBeforeCompress = posted;
      let compressFallbackCalls = 0;
      const offloadedCompress = await compressContextOffload(
        largeBody,
        { maxTokens: 1500, reserveTokens: 0, countOverhead: false },
        () => {
          compressFallbackCalls++;
          return compressContext(largeBody, {
            maxTokens: 1500,
            reserveTokens: 0,
            countOverhead: false,
          });
        }
      );
      assert.deepEqual(
        offloadedCompress,
        compressContext(largeBody, { maxTokens: 1500, reserveTokens: 0, countOverhead: false })
      );
      assert.equal(compressFallbackCalls, 0, "successful offload must not invoke sync fallback");
      assert.ok(posted > postedBeforeCompress, "large compressContext must offload to worker");
    } finally {
      Worker.prototype.postMessage = originalPostMessage;
    }

    // Fail-open sync fallback when worker spawn fails
    await __setCompressionWorkerFactoryForTests(() => {
      throw new Error("simulated worker spawn failure");
    });
    try {
      const fallbackTokens = await estimateTokensOffload(largeMessages, () =>
        estimateTokens(largeMessages)
      );
      assert.equal(fallbackTokens, estimateTokens(largeMessages));

      const fallbackBreakdown = await estimateFinalInputTokenBreakdownAsync(largeBody);
      assert.deepEqual(fallbackBreakdown, estimateFinalInputTokenBreakdown(largeBody));

      const fallbackCompress = await compressContextOffload(
        largeBody,
        { maxTokens: 1500, reserveTokens: 0 },
        () => compressContext(largeBody, { maxTokens: 1500, reserveTokens: 0 })
      );
      assert.deepEqual(
        fallbackCompress,
        compressContext(largeBody, { maxTokens: 1500, reserveTokens: 0 })
      );
    } finally {
      await __setCompressionWorkerFactoryForTests(null);
    }
  });

  it("leaves out of the offloaded and the fallback breakdown the Responses items a Chat target drops", async () => {
    // Over the 64 KiB offload threshold. The image_generation_call carries raw base64 that the
    // Responses to Chat translation drops (#20431): a Chat target must not count it on any path.
    const responsesBody = {
      model: "gpt-test",
      input: [
        { role: "user", content: [{ type: "input_text", text: "Describe the picture." }] },
        {
          type: "image_generation_call",
          id: "ig_1",
          status: "completed",
          result: "A".repeat(80_000),
        },
      ],
    };
    const chatTarget = estimateFinalInputTokenBreakdown(responsesBody, "openai");
    const responsesTarget = estimateFinalInputTokenBreakdown(responsesBody, "openai-responses");
    assert.ok(chatTarget.total * 10 < responsesTarget.total, "a Chat target drops the image item");

    let posted = 0;
    const originalPostMessage = Worker.prototype.postMessage;
    Worker.prototype.postMessage = function (this: Worker, ...args) {
      posted++;
      return originalPostMessage.apply(this, args);
    };
    try {
      assert.deepEqual(
        await estimateFinalInputTokenBreakdownAsync(responsesBody, "openai"),
        chatTarget
      );
      assert.deepEqual(
        await estimateFinalInputTokenBreakdownAsync(responsesBody, "openai-responses"),
        responsesTarget
      );
      assert.ok(posted >= 2, "both estimates ran in the worker");
    } finally {
      Worker.prototype.postMessage = originalPostMessage;
    }

    // Worker OOM: the size-based fallback leaves the image out for a Chat target too.
    await __setCompressionWorkerFactoryForTests(() => {
      const fake = new EventEmitter() as unknown as Worker & {
        postMessage: () => void;
        ref: () => void;
        unref: () => void;
        terminate: () => Promise<number>;
      };
      fake.ref = () => {};
      fake.unref = () => {};
      fake.terminate = async () => 0;
      fake.postMessage = () => {
        queueMicrotask(() => {
          const oom = new Error("Worker terminated due to reaching memory limit") as Error & {
            code?: string;
          };
          oom.code = "ERR_WORKER_OUT_OF_MEMORY";
          fake.emit("error", oom);
        });
      };
      return fake;
    });
    try {
      const fallbackChat = await estimateFinalInputTokenBreakdownAsync(responsesBody, "openai");
      const fallbackResponses = await estimateFinalInputTokenBreakdownAsync(
        responsesBody,
        "openai-responses"
      );
      assert.ok(fallbackChat.messages > 0, "the user message still counts");
      assert.ok(
        fallbackChat.messages * 10 < fallbackResponses.messages,
        `fallback for a Chat target (${fallbackChat.messages}) must leave the image out (${fallbackResponses.messages})`
      );
    } finally {
      await __setCompressionWorkerFactoryForTests(null);
    }
  });

  it("preserves adapter symbol metadata across compressContextOffload worker boundary", async () => {
    const responsesBody = {
      model: "gpt-test",
      input: [
        { type: "message", role: "developer", content: "System instructions." },
        ...Array.from({ length: 120 }, (_, i) => ({
          type: "message",
          role: i % 2 === 0 ? "user" : "assistant",
          content: `Turn ${i}: ` + "payload ".repeat(40),
        })),
      ],
    };
    const syncAdapter = adaptBodyForCompression(responsesBody);
    const syncCompressed = compressContext(syncAdapter.body, { maxTokens: 1500, reserveTokens: 0 });
    const syncRestored = syncAdapter.restore(syncCompressed.body as Record<string, unknown>, {
      dropMissingMappedItems: true,
    });

    const asyncAdapter = adaptBodyForCompression(responsesBody);
    let fallbackCalls = 0;
    const asyncCompressed = await compressContextOffload(
      asyncAdapter.body,
      { maxTokens: 1500, reserveTokens: 0 },
      () => {
        fallbackCalls++;
        return compressContext(asyncAdapter.body, { maxTokens: 1500, reserveTokens: 0 });
      }
    );
    assert.equal(fallbackCalls, 0);
    const asyncRestored = asyncAdapter.restore(asyncCompressed.body as Record<string, unknown>, {
      dropMissingMappedItems: true,
    });
    assert.deepEqual(asyncRestored, syncRestored);

    const devChatBody = {
      model: "gpt-test",
      messages: [
        { role: "developer", content: "Keep developer role." },
        ...Array.from({ length: 120 }, (_, i) => ({
          role: i % 2 === 0 ? "user" : "assistant",
          content: `Chat ${i}: ` + "payload ".repeat(40),
        })),
      ],
    };
    const syncChatAdapter = adaptBodyForCompression(devChatBody);
    const syncChatCompressed = compressContext(syncChatAdapter.body, {
      maxTokens: 1500,
      reserveTokens: 0,
    });
    const syncChatRestored = syncChatAdapter.restore(
      syncChatCompressed.body as Record<string, unknown>
    );

    const asyncChatAdapter = adaptBodyForCompression(devChatBody);
    const asyncChatCompressed = await compressContextOffload(
      asyncChatAdapter.body,
      { maxTokens: 1500, reserveTokens: 0 },
      () => compressContext(asyncChatAdapter.body, { maxTokens: 1500, reserveTokens: 0 })
    );
    const asyncChatRestored = asyncChatAdapter.restore(
      asyncChatCompressed.body as Record<string, unknown>
    );
    assert.deepEqual(asyncChatRestored, syncChatRestored);
    assert.equal((asyncChatRestored.messages as Array<{ role: string }>)[0]?.role, "developer");
  });

  it("returns safe non-zero size-based token estimates on worker timeout and worker OOM without sync retry", async () => {
    const largeMessages = Array.from({ length: 120 }, (_, i) => ({
      role: i % 2 === 0 ? "user" : "assistant",
      content: `Timeout ${i}: ` + "payload ".repeat(40),
    }));
    const largeBody = {
      model: "gpt-test",
      messages: largeMessages,
      tools: [{ type: "function", function: { name: "search", parameters: { q: "string" } } }],
      system: "Always respond concisely.",
      instructions: "Follow workspace rules.",
    };
    const expectedSyncTokens = estimateTokens(largeMessages);
    const expectedSyncBreakdown = estimateFinalInputTokenBreakdown(largeBody);
    const expectedSafeTokens = estimateSafeFallbackTokens(largeMessages);
    assert.ok(
      expectedSafeTokens >= Math.floor(expectedSyncTokens * 0.8),
      `safe fallback (${expectedSafeTokens}) must stay proportional to sync estimate (${expectedSyncTokens})`
    );
    // Inline base64 images must stay bounded to IMAGE_TOKEN_ESTIMATE rather than raw base64 chars.
    const hugeBase64Image = "data:image/png;base64," + "A".repeat(200_000);
    assert.equal(estimateSafeFallbackTokens(hugeBase64Image), 1200);

    // 1. Worker timeout (retryInProcess = false)
    const prevTimeout = process.env.OMNI_COMPRESSION_WORKER_TIMEOUT_MS;
    process.env.OMNI_COMPRESSION_WORKER_TIMEOUT_MS = "1";
    await closeCompressionWorkerPoolForTests();
    try {
      let tokenFallbackCalls = 0;
      const tokens = await estimateTokensOffload(largeMessages, () => {
        tokenFallbackCalls++;
        return estimateTokens(largeMessages);
      });
      assert.equal(tokens, expectedSafeTokens);
      assert.ok(tokens > 0, "worker timeout must never return 0 for non-empty messages");
      assert.equal(tokenFallbackCalls, 0, "timeout must not retry estimateTokens in-process");

      const breakdown = await estimateFinalInputTokenBreakdownAsync(largeBody);
      assert.ok(breakdown.messages > 0);
      assert.ok(breakdown.tools > 0);
      assert.ok(breakdown.system > 0);
      assert.ok(breakdown.instructions > 0);
      assert.equal(
        breakdown.total,
        breakdown.messages + breakdown.tools + breakdown.system + breakdown.instructions
      );
      assert.ok(
        breakdown.total >= Math.floor(expectedSyncBreakdown.total * 0.8),
        `timeout breakdown total (${breakdown.total}) must not under-report oversized body (${expectedSyncBreakdown.total})`
      );

      let compressFallbackCalls = 0;
      const compacted = await compressContextOffload(
        largeBody,
        { maxTokens: 1500, reserveTokens: 0 },
        () => {
          compressFallbackCalls++;
          return compressContext(largeBody, { maxTokens: 1500, reserveTokens: 0 });
        }
      );
      assert.equal(compacted.compressed, false);
      assert.equal(compressFallbackCalls, 0, "timeout must not retry compressContext in-process");
    } finally {
      if (prevTimeout === undefined) delete process.env.OMNI_COMPRESSION_WORKER_TIMEOUT_MS;
      else process.env.OMNI_COMPRESSION_WORKER_TIMEOUT_MS = prevTimeout;
      await closeCompressionWorkerPoolForTests();
    }

    // 2. Worker OOM (ERR_WORKER_OUT_OF_MEMORY -> retryInProcess = false)
    await __setCompressionWorkerFactoryForTests(() => {
      const fake = new EventEmitter() as unknown as Worker & {
        postMessage: () => void;
        ref: () => void;
        unref: () => void;
        terminate: () => Promise<number>;
      };
      fake.ref = () => {};
      fake.unref = () => {};
      fake.terminate = async () => 0;
      fake.postMessage = () => {
        queueMicrotask(() => {
          const oom = new Error("Worker terminated due to reaching memory limit") as Error & {
            code?: string;
          };
          oom.code = "ERR_WORKER_OUT_OF_MEMORY";
          fake.emit("error", oom);
        });
      };
      return fake;
    });
    try {
      let oomFallbackCalls = 0;
      const oomTokens = await estimateTokensOffload(largeMessages, () => {
        oomFallbackCalls++;
        return estimateTokens(largeMessages);
      });
      assert.equal(oomTokens, expectedSafeTokens);
      assert.ok(oomTokens > 0, "worker OOM must never return 0 for non-empty messages");
      assert.equal(oomFallbackCalls, 0, "worker OOM must not retry estimateTokens in-process");

      const oomBreakdown = await estimateFinalInputTokenBreakdownAsync(largeBody);
      assert.ok(oomBreakdown.total >= Math.floor(expectedSyncBreakdown.total * 0.8));
      assert.equal(
        oomBreakdown.total,
        oomBreakdown.messages + oomBreakdown.tools + oomBreakdown.system + oomBreakdown.instructions
      );

      // Responses API string input must never collapse to ~1 token on worker OOM.
      const stringInputBody = {
        model: "gpt-5",
        input: "x".repeat(200_000),
      };
      const expectedStringInputSync = estimateFinalInputTokenBreakdown(stringInputBody);
      const oomStringInputBreakdown = await estimateFinalInputTokenBreakdownAsync(stringInputBody);
      assert.ok(
        oomStringInputBreakdown.total >= Math.floor(expectedStringInputSync.total * 0.9),
        `OOM string-input total (${oomStringInputBreakdown.total}) must stay close to sync (${expectedStringInputSync.total})`
      );
      assert.equal(oomStringInputBreakdown.messages, oomStringInputBreakdown.total);

      // CJK-heavy and JSON-escape-heavy payloads must keep CJK and escape weights on worker OOM.
      const cjkMessages = [{ role: "user", content: "漢".repeat(100_000) }];
      const expectedCjkSync = estimateTokens(cjkMessages);
      const oomCjkTokens = await estimateTokensOffload(cjkMessages, () =>
        estimateTokens(cjkMessages)
      );
      assert.ok(
        oomCjkTokens >= Math.floor(expectedCjkSync * 0.9),
        `OOM CJK estimate (${oomCjkTokens}) must match sync CJK weight (${expectedCjkSync})`
      );

      const escapeMessages = [{ role: "user", content: '"\n'.repeat(50_000) }];
      const expectedEscapeSync = estimateTokens(escapeMessages);
      const oomEscapeTokens = await estimateTokensOffload(escapeMessages, () =>
        estimateTokens(escapeMessages)
      );
      assert.ok(
        oomEscapeTokens >= Math.floor(expectedEscapeSync * 0.9),
        `OOM escape-heavy estimate (${oomEscapeTokens}) must match sync JSON-escape weight (${expectedEscapeSync})`
      );

      // Kiro conversationState must also preserve proportional fallback token estimates on OOM.
      const kiroBody = {
        conversationState: {
          currentMessage: {
            userInputMessage: { content: "kiro payload ".repeat(10_000) },
          },
        },
      };
      const oomKiroBreakdown = await estimateFinalInputTokenBreakdownAsync(kiroBody);
      assert.ok(
        oomKiroBreakdown.total >=
          Math.floor(estimateSafeFallbackTokens(kiroBody.conversationState) * 0.9),
        `OOM Kiro breakdown (${oomKiroBreakdown.total}) must count conversationState`
      );
    } finally {
      await __setCompressionWorkerFactoryForTests(null);
    }

    // 3. Also assert string-input, CJK, and escape-heavy regression shapes under worker timeout.
    const prevTimeout2 = process.env.OMNI_COMPRESSION_WORKER_TIMEOUT_MS;
    process.env.OMNI_COMPRESSION_WORKER_TIMEOUT_MS = "1";
    await closeCompressionWorkerPoolForTests();
    try {
      const stringInputBody = { model: "gpt-5", input: "x".repeat(200_000) };
      const timeoutStringBreakdown = await estimateFinalInputTokenBreakdownAsync(stringInputBody);
      assert.ok(
        timeoutStringBreakdown.total >=
          Math.floor(estimateFinalInputTokenBreakdown(stringInputBody).total * 0.9)
      );

      const cjkMessages = [{ role: "user", content: "漢".repeat(100_000) }];
      const timeoutCjkTokens = await estimateTokensOffload(cjkMessages, () =>
        estimateTokens(cjkMessages)
      );
      assert.ok(timeoutCjkTokens >= Math.floor(estimateTokens(cjkMessages) * 0.9));

      const escapeMessages = [{ role: "user", content: '"\n'.repeat(50_000) }];
      const timeoutEscapeTokens = await estimateTokensOffload(escapeMessages, () =>
        estimateTokens(escapeMessages)
      );
      assert.ok(timeoutEscapeTokens >= Math.floor(estimateTokens(escapeMessages) * 0.9));
    } finally {
      if (prevTimeout2 === undefined) delete process.env.OMNI_COMPRESSION_WORKER_TIMEOUT_MS;
      else process.env.OMNI_COMPRESSION_WORKER_TIMEOUT_MS = prevTimeout2;
      await closeCompressionWorkerPoolForTests();
    }
  });
});
