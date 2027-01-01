import { parentPort } from "node:worker_threads";
import {
  applyCompression,
  applyStackedCompression,
  type StackedCompressionStep,
} from "./strategySelector.ts";
import {
  adaptBodyForCompression,
  applyCompressionMessageSymbols,
  extractCompressionMessageSymbols,
} from "./bodyAdapter.ts";
import { compressContext, estimateTokens } from "../contextManager.ts";
import { estimateFinalInputTokenBreakdown } from "../../handlers/chatCore/contextEstimation.ts";
import type {
  CompressionWorkerJob,
  CompressionWorkerMessage,
} from "./compressionWorkerProtocol.ts";
import type { CompressionResult } from "./types.ts";
import { ultraEngine } from "./engines/cavemanAdapter.ts";

// #13154 follow-up: `applyCompression`'s sync/in-process "stacked" branch runs every body
// through `adaptBodyForCompression` first (Responses `input[]` and Kiro `conversationState`
// envelopes get flattened to `messages[]`, then restored after compression) — see
// strategySelector.ts's `runCompression`. Before the worker-eligibility gate widening in this
// same fix, essentially no real "stacked" call ever reached the worker (any `undefined`
// option key rejected it), so this branch calling `applyStackedCompression` directly on the
// raw body was dead code. Now that eligible calls are actually routed here, it must mirror
// that same adapt/restore step or Responses/Kiro bodies get miscompressed (wrong shape, and
// hard-budget post-pass warnings silently lost) only when the worker happens to run them.
function runStackedJob(
  job: CompressionWorkerJob,
  onEngineStep: (step: StackedCompressionStep) => void
): CompressionResult {
  const body = job.body as Record<string, unknown>;
  const adapter = adaptBodyForCompression(
    body,
    job.options?.config?.codexResponsesConfig?.preserveToolNames
  );
  const result = applyStackedCompression(adapter.body, job.options?.config?.stackedPipeline, {
    ...job.options,
    onEngineStep,
  });
  return adapter.adapted ? { ...result, body: adapter.restore(result.body) } : result;
}

/** The other half of the pool's transfer: restore the adapter symbols, run, send them back. */
function withMessageSymbols(
  job: CompressionWorkerJob,
  run: (body: Record<string, unknown>) => { body?: Record<string, unknown> }
): unknown {
  const body = job.body as Record<string, unknown>;
  if (Array.isArray(body?.messages) && job.options?.messageMeta) {
    applyCompressionMessageSymbols(body.messages, job.options.messageMeta);
  }
  const result = run(body);
  const messageMeta = Array.isArray(result.body?.messages)
    ? extractCompressionMessageSymbols(result.body.messages)
    : null;
  return messageMeta ? { ...result, messageMeta } : result;
}

function dispatchWorkerJob(
  job: CompressionWorkerJob,
  onEngineStep: (step: StackedCompressionStep) => void
): unknown {
  if (job.mode === "estimateTokens") {
    return { tokens: estimateTokens(job.body) };
  }
  if (job.mode === "estimateInputTokens") {
    return estimateFinalInputTokenBreakdown(
      job.body as Record<string, unknown> | null | undefined,
      job.options?.targetFormat
    );
  }
  if (job.mode === "compressContext") {
    return withMessageSymbols(job, (body) => compressContext(body, job.options));
  }
  const { mode, options } = job;
  if (options?.engineStep === "ultra") {
    return withMessageSymbols(job, (body) => ultraEngine.apply(body, options));
  }
  return withMessageSymbols(job, (body) =>
    mode === "stacked" ? runStackedJob(job, onEngineStep) : applyCompression(body, mode, options)
  );
}

if (!parentPort) throw new Error("compressionWorker must run in a worker thread");
parentPort.on("message", (job: CompressionWorkerJob) => {
  try {
    const onEngineStep = (step: StackedCompressionStep) =>
      parentPort.postMessage({
        id: job.id,
        type: "step",
        step,
      } satisfies CompressionWorkerMessage);
    const result = dispatchWorkerJob(job, onEngineStep);
    parentPort.postMessage({
      id: job.id,
      type: "result",
      result,
    } satisfies CompressionWorkerMessage<unknown>);
  } catch (error) {
    parentPort.postMessage({
      id: job.id,
      type: "error",
      error: error instanceof Error ? error.message : String(error),
    } satisfies CompressionWorkerMessage);
  }
});
