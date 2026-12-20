import type {
  CompressionConfig,
  CompressionMode,
  CompressionPipelineStep,
  CompressionResult,
} from "./types.ts";
import type { StackedCompressionStep } from "./strategySelector.ts";
import type { CachingDetectionContext } from "./cachingAware.ts";
import type { CompressionMessageSymbolMeta } from "./bodyAdapter.ts";
import type {
  CompressionStage,
  CompressionWireFormat,
  ImageTransportFidelity,
} from "./engines/types.ts";

export type CompressionWorkerUtilityMode =
  "estimateTokens" | "estimateInputTokens" | "compressContext";

export type CompressionWorkerJobMode = CompressionMode | CompressionWorkerUtilityMode;

export interface CompressionWorkerOptions {
  engineStep?: "ultra";
  stepConfig?: Record<string, unknown>;
  model?: string;
  supportsVision?: boolean | null;
  providerTransport?: "direct" | "aggregator";
  provider?: string;
  imageTransportFidelity?: ImageTransportFidelity;
  sourceFormat?: CompressionWireFormat;
  targetFormat?: CompressionWireFormat;
  compressionStage?: CompressionStage;
  config?: CompressionConfig;
  /** Structural-renderer decision made on the main thread; workers have no flag resolver. */
  rtkStructuralRenderersEnabled?: boolean;
  /** Caching gate override resolved on the main thread. */
  cachingContext?: CachingDetectionContext;
  /** Context compaction options when mode === "compressContext". */
  maxTokens?: number;
  reserveTokens?: number;
  keepLatestImages?: number;
  countOverhead?: boolean;
  /** Adapter symbol metadata preserved across structured clone for compressContext. */
  messageMeta?: Array<CompressionMessageSymbolMeta | null>;
  /** Target format when mode === "estimateInputTokens": the count leaves out what the
   *  translation to it drops (estimateFinalInputTokenBreakdown). */
  targetFormat?: string | null;
}
export interface CompressionWorkerJob {
  id: number;
  body: unknown;
  mode: CompressionWorkerJobMode;
  options?: CompressionWorkerOptions;
}
export type CompressionWorkerMessage<T = CompressionResult> =
  | { id: number; type: "step"; step: StackedCompressionStep }
  | { id: number; type: "result"; result: T }
  | { id: number; type: "error"; error: string };

function isPlainObject(value: object): value is Record<string, unknown> {
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

// Anything that is not a (non-null) object is either a structured-clone-safe primitive
// or an unsupported value (e.g. a non-finite number, a function, a symbol). Isolated
// from `isStrictlySerializable` so the recursive walk below stays flat.
function isClonablePrimitive(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string" || typeof value === "boolean") return true;
  if (typeof value === "number") return Number.isFinite(value);
  return false;
}

// Date/Map/Set/RegExp are copied natively by structuredClone (not walked as plain
// objects), so they are always structured-clone-safe regardless of their contents.
const NATIVELY_CLONABLE_CTORS = [Date, Map, Set, RegExp] as const;
function isNativelyClonable(value: object): boolean {
  return NATIVELY_CLONABLE_CTORS.some((ctor) => value instanceof ctor);
}

// `seen` tracks only the current recursion PATH (ancestors), not every node ever visited:
// add before descending, remove after returning. That way a real cycle (a node reachable
// from itself) is still rejected, but two sibling branches that happen to reference the
// SAME non-cyclic sub-object (a false positive with a globally-shared `seen` set) are not.
export function isStrictlySerializable(value: unknown, seen = new Set<object>()): boolean {
  if (value === null || typeof value !== "object") return isClonablePrimitive(value);
  if (seen.has(value)) return false;
  seen.add(value);
  try {
    if (Array.isArray(value)) return value.every((entry) => isStrictlySerializable(entry, seen));
    if (isNativelyClonable(value)) return true;
    if (!isPlainObject(value)) return false;
    return Object.values(value).every((entry) => isStrictlySerializable(entry, seen));
  } finally {
    seen.delete(value);
  }
}

const WORKER_STACK_ENGINES = new Set([
  "caveman",
  "rtk",
  "standard",
  "session-dedup",
  "lite",
  "headroom",
]);

/**
 * `session-dedup`'s exact pass is pure (SHA-256 over the request messages, no cross-request
 * state), but its opt-in fuzzy pass writes to the in-process CCR store (SQLite). A worker
 * thread has its own store, so a fuzzy-enabled step must stay in-process or the marker it
 * emits can never be expanded by the parent. Mirrors how buildStepOptions merges
 * settings.sessionDedup with the explicit step.config.
 */
function sessionDedupFuzzyEnabled(
  stepConfig: Record<string, unknown> | undefined,
  config?: CompressionConfig
): boolean {
  const merged = { ...(config?.sessionDedup ?? {}), ...(stepConfig ?? {}) };
  const raw = merged.fuzzy;
  if (typeof raw === "boolean") return raw;
  if (raw && typeof raw === "object") return Boolean((raw as { enabled?: unknown }).enabled);
  return false;
}

export function isCompressionWorkerEligible(
  body: Record<string, unknown>,
  mode: CompressionMode,
  options?: CompressionWorkerOptions
): boolean {
  if (mode === "ultra") {
    // Heuristic ultra can be CPU/heap heavy on large Native Codex /v1/responses
    // histories. Isolate it in the compression worker instead of running it in
    // the gateway process. Model-backed/SLM ultra stays on its dedicated async
    // path because the sync worker implementation intentionally runs only the
    // heuristic tier.
    const modelPath = options?.config?.ultra?.modelPath;
    const hasModelPath = typeof modelPath === "string" && modelPath.trim().length > 0;
    if (options?.config?.ultraEngine === "slm" || hasModelPath) return false;
    return isStrictlySerializable({ body, mode, ...(options ? { options } : {}) });
  }
  if (mode !== "lite" && mode !== "standard" && mode !== "rtk" && mode !== "stacked") return false;
  if (mode === "stacked") {
    const pipeline = options?.config?.stackedPipeline;
    if (!Array.isArray(pipeline) || pipeline.length === 0) return false;
    if (
      pipeline.some((step) => {
        const normalized: CompressionPipelineStep =
          typeof step === "string" ? { engine: step } : step;
        if (!WORKER_STACK_ENGINES.has(normalized.engine)) return true;
        return (
          normalized.engine === "session-dedup" &&
          sessionDedupFuzzyEnabled(normalized.config, options?.config)
        );
      })
    ) {
      return false;
    }
  }
  return isStrictlySerializable({ body, mode, ...(options ? { options } : {}) });
}
