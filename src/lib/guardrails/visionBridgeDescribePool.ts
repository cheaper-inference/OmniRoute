/**
 * Bare-model vision target resolution + bounded, circuit-aware describe pool (#21995).
 *
 * Keeps multi-image Vision Bridge turns from firing unbounded concurrent self-loop
 * requests (or hammering a 429/503 circuit-open provider for every image in history)
 * and resolves bare model IDs against routing aliases and unanimous provider-scoped
 * custom/synced vision declarations before triggering the bridge.
 */
import { getResolvedModelCapabilities } from "@/lib/modelCapabilities";
import { listCustomModelVisionOverrides } from "@/lib/db/models/customVisionOverride";
import { listSyncedAvailableModelVision } from "@/lib/db/models/syncedAvailableModelVision";

/** Cap simultaneous self-loop image describe calls per turn to bound RAM and loopback pressure. */
export const DEFAULT_VISION_DESCRIBE_CONCURRENCY = 2;

const CIRCUIT_OR_RATE_LIMIT_RE =
  /(?:\b(?:(?:vision\s{1,8}api|http|upstream|api|provider)\s{1,8}error|http(?:\/\d(?:\.\d)?)?|status(?:\s{0,8}code)?|error\s{1,8}code)(?:\s{0,8}[:=]\s{0,8}|\s{1,8})(?:429|503)\b|circuit\s{0,8}breaker|rate[\s-]?limit|too many requests|quota exceeded|no vision-capable provider connected)/i;

function extractNumericStatus(error: unknown): number | null {
  if (!error || typeof error !== "object") return null;
  const record = error as { status?: unknown; statusCode?: unknown };
  for (const candidate of [record.status, record.statusCode]) {
    if (typeof candidate === "number" && Number.isFinite(candidate)) return candidate;
  }
  return null;
}

/**
 * True when an error reflects a provider-wide throttle, circuit-breaker trip, or
 * total lack of usable vision backends — rather than a single corrupt image.
 */
export function isVisionBridgeCircuitOrRateLimitError(error: unknown): boolean {
  const status = extractNumericStatus(error);
  if (status === 429 || status === 503) return true;
  const message = error instanceof Error ? error.message : String(error ?? "");
  return CIRCUIT_OR_RATE_LIMIT_RE.test(message);
}

type BareVisionVerdict = "true" | "false" | "conflict" | "none";

export interface BareModelVisionResolution {
  supportsVision: boolean | null;
  resolvedModel: string | null;
}

function findUnanimousBareVisionVerdict(
  byProvider: ReadonlyMap<string, ReadonlyMap<string, boolean>>,
  bareModel: string
): BareVisionVerdict {
  const target = bareModel.trim().toLowerCase();
  if (!target) return "none";
  let found = false;
  let unanimous = false;
  for (const byModel of byProvider.values()) {
    for (const [modelId, supportsVision] of byModel.entries()) {
      if (modelId.trim().toLowerCase() !== target) continue;
      if (!found) {
        found = true;
        unanimous = supportsVision;
      } else if (unanimous !== supportsVision) {
        return "conflict";
      }
    }
  }
  if (!found) return "none";
  return unanimous ? "true" : "false";
}

async function resolveRoutedVisionTarget(model: string): Promise<BareModelVisionResolution | null> {
  try {
    const { getCombinedModelAliases, getModelInfo } = await import("@/sse/services/model");
    const resolved = await getModelInfo(model);
    const provider = typeof resolved?.provider === "string" ? resolved.provider.trim() : null;
    const resolvedModel =
      typeof resolved?.model === "string" && resolved.model.trim() ? resolved.model.trim() : model;
    if (provider && provider !== "unknown") {
      const caps = getResolvedModelCapabilities({ provider, model: resolvedModel });
      const supportsVision = caps?.supportsVision ?? null;
      // An explicit alias's destination can be known even if its capability is
      // not. Keep that unknown verdict instead of applying the alias-name hint.
      if (
        supportsVision !== null ||
        typeof resolved?.wildcardPattern === "string" ||
        Object.hasOwn(await getCombinedModelAliases(), model)
      ) {
        return { supportsVision, resolvedModel: `${provider}/${resolvedModel}` };
      }
    }
  } catch {
    // Fall through to DB override lookups; fail open if resolution errors.
  }
  return null;
}

/**
 * Resolve vision capability (and resolved `provider/model` target when known) for a
 * bare model ID (`!model.includes("/")`):
 * 1. Follow `getModelInfo(bareModel)` and evaluate the route's capability. Keep
 *    an explicit alias's resolved destination even when its capability is unknown.
 * 2. For unresolved hints, consult unanimous exact-ID matches in `customModels` and
 *    `syncedAvailableModels` (positive-only so an ambiguous cross-provider row never
 *    downgrades a bare model into whole-request rerouting — #14003). A conflicting
 *    `customModels` declaration stops immediately without falling through to synced rows.
 */
export async function resolveBareModelVisionTarget(
  bareModel: string
): Promise<BareModelVisionResolution> {
  const trimmed = bareModel.trim();
  if (!trimmed || trimmed.includes("/")) {
    return { supportsVision: null, resolvedModel: null };
  }

  const routedTarget = await resolveRoutedVisionTarget(trimmed);
  if (routedTarget) return routedTarget;

  const customVerdict = findUnanimousBareVisionVerdict(listCustomModelVisionOverrides(), trimmed);
  if (customVerdict === "true") {
    return { supportsVision: true, resolvedModel: null };
  }
  if (customVerdict === "false" || customVerdict === "conflict") {
    return { supportsVision: null, resolvedModel: null };
  }

  const syncedVerdict = findUnanimousBareVisionVerdict(listSyncedAvailableModelVision(), trimmed);
  if (syncedVerdict === "true") {
    return { supportsVision: true, resolvedModel: null };
  }

  return { supportsVision: null, resolvedModel: null };
}

export interface BoundedVisionDescribeItem {
  index: number;
  cached?: string;
}

/**
 * Execute image describe calls with bounded concurrency while preserving exact input order.
 * - Cached entries resolve immediately without consuming a worker slot or being blocked
 *   by a subsequent network short-circuit.
 * - When any worker encounters a provider-wide 429/503/circuit-breaker error, remaining
 *   unstarted uncached items short-circuit immediately without making further loopback calls.
 */
export async function runBoundedVisionDescriptions<TItem extends BoundedVisionDescribeItem>(
  items: readonly TItem[],
  options: {
    concurrency?: number;
    describeUncached: (item: TItem) => Promise<string>;
    formatResult: (item: TItem, description: string, cacheHit: boolean) => string;
  }
): Promise<PromiseSettledResult<string>[]> {
  const results = new Array<PromiseSettledResult<string>>(items.length);
  const uncachedQueue: number[] = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (item.cached !== undefined) {
      try {
        results[i] = {
          status: "fulfilled",
          value: options.formatResult(item, item.cached, true),
        };
      } catch (reason) {
        results[i] = { status: "rejected", reason };
      }
    } else {
      uncachedQueue.push(i);
    }
  }

  if (uncachedQueue.length === 0) {
    return results;
  }

  const rawConcurrency = options.concurrency ?? DEFAULT_VISION_DESCRIBE_CONCURRENCY;
  const workerCount = Math.max(
    1,
    Math.min(
      Number.isFinite(rawConcurrency) && rawConcurrency > 0
        ? Math.floor(rawConcurrency)
        : DEFAULT_VISION_DESCRIBE_CONCURRENCY,
      uncachedQueue.length
    )
  );

  let cursor = 0;
  let shortCircuitError: Error | null = null;

  const worker = async (): Promise<void> => {
    while (cursor < uncachedQueue.length) {
      const slot = uncachedQueue[cursor++];
      const item = items[slot];

      if (shortCircuitError) {
        results[slot] = {
          status: "rejected",
          reason: new Error(
            `Short-circuited after vision bridge failure: ${shortCircuitError.message}`
          ),
        };
        continue;
      }

      try {
        const description = await options.describeUncached(item);
        results[slot] = {
          status: "fulfilled",
          value: options.formatResult(item, description, false),
        };
      } catch (error) {
        if (!shortCircuitError && isVisionBridgeCircuitOrRateLimitError(error)) {
          shortCircuitError = error instanceof Error ? error : new Error(String(error));
        }
        results[slot] = { status: "rejected", reason: error };
      }
    }
  };

  await Promise.all(Array.from({ length: workerCount }, () => worker()));
  return results;
}
