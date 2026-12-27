/**
 * chatCore context rollover (opt-in, default off).
 *
 * When `compression.contextRollover.enabled` is on, the `append-preserving-ccr` engine owns
 * context handling for every target except the excluded models: once the request reaches its
 * trigger share of the model input budget, old history is archived into ordered CCR markers
 * (retrievable with `context_archive_retrieve`) while the recent tail stays direct. Because the
 * archive is deterministic, the replayed prefix stays byte-stable between turns, which keeps the
 * provider's KV/prompt cache warm. The optional `currentPromptPipeline` runs regular engines
 * on the newest user prompt only, never on the replayed prefix.
 *
 * Everything else that would rewrite the prefix (prompt-compression engines, output styles,
 * provider context editing and the proactive 70% compaction pass) is skipped for the request.
 * The last-resort compaction pass is NOT skipped: a request that still exceeds the input budget
 * after the rollover (e.g. a retained tail larger than the window) is compacted like any other
 * request instead of being rejected or forwarded oversized.
 *
 * Authenticated OpenAI chat requests can
 * use gateway retrieval only when the engine creates references.
 *
 * The engine is resolved through the compression engine registry, like every other engine.
 */

import { attachRetrieval } from "./gatewayRetrieval.ts";
import { rolloverInputBudget } from "../../services/compression/contextRollover/inputBudget.ts";
import { archivePermission } from "../../services/compression/engines/appendPreservingCcr/index.ts";
import { registerBuiltinCompressionEngines } from "../../services/compression/engines/index.ts";
import { getCompressionEngine } from "../../services/compression/engines/registry.ts";
import { adaptBodyForCompression } from "../../services/compression/bodyAdapter.ts";

import { applyCurrentPromptPipeline } from "../../services/compression/contextRollover/currentPrompt.ts";
import { isContextRolloverTarget } from "../../services/compression/contextRollover/scope.ts";
import type {
  CompressionConfig,
  CompressionStats,
  ContextRolloverConfig,
} from "../../services/compression/types.ts";

export const CONTEXT_ROLLOVER_ENGINE_ID = "append-preserving-ccr";

type LoggerLike =
  | {
      debug?: (...args: unknown[]) => void;
      info?: (...args: unknown[]) => void;
      warn?: (...args: unknown[]) => void;
    }
  | null
  | undefined;

/** True when context rollover owns context handling for this request. */
export function resolveContextRolloverActivation(input: {
  settings: CompressionConfig | null | undefined;
  provider: string | null | undefined;
  model: string | null | undefined;
  compressionExcluded: boolean;
  apiKeyCompressionEnabled: boolean;
  compressionHeader: string | null | undefined;
  body: Record<string, unknown> | null | undefined;
  gatewayCapable: boolean;
}): boolean {
  if (!input.settings?.enabled || input.compressionExcluded || !input.apiKeyCompressionEnabled)
    return false;
  if (input.compressionHeader?.trim().toLowerCase() === "off") return false;
  if (!input.body || !input.gatewayCapable) return false;
  return isContextRolloverTarget(input.settings?.contextRollover, {
    provider: input.provider,
    model: input.model,
  });
}

export interface ContextRolloverResult {
  body: Record<string, unknown>;
  changed: boolean;
  /** Stats of the history archive, when the trigger was reached. */
  archiveStats: CompressionStats | null;
  /** Stats of the current-prompt pipeline, when one is configured. */
  currentPromptStats: CompressionStats | null;
}

/** Archive old history (past the trigger) and run the current-prompt pipeline. */
export async function applyContextRollover(input: {
  body: Record<string, unknown>;
  config: ContextRolloverConfig;
  /** Gateway probes leave ordinary turns on the normal compression path. */
  requireArchive?: boolean;
  provider: string | null | undefined;
  model: string | null | undefined;
  principalId: string | undefined;
  modelContextLimit: number | null;
  requestMaxTokens: number | null;
  log?: LoggerLike;
}): Promise<ContextRolloverResult> {
  registerBuiltinCompressionEngines();
  const engine = getCompressionEngine(CONTEXT_ROLLOVER_ENGINE_ID);
  let body = input.body;
  let changed = false;
  let archiveStats: CompressionStats | null = null;
  if (!engine) {
    input.log?.warn?.("CONTEXT", `Context rollover engine ${CONTEXT_ROLLOVER_ENGINE_ID} missing`);
  } else {
    const c = input.config;
    const adapter = adaptBodyForCompression(body);
    const archived = engine.apply(adapter.body, {
      principalId: input.principalId,
      modelContextLimit: input.modelContextLimit,
      requestMaxTokens: input.requestMaxTokens,
      stepConfig: {
        archivePermission,
        triggerPercent: c.triggerPercent,
        preserveRecentPercent: c.preserveRecentPercent,
        minArchiveChars: c.minArchiveChars,
        minRetainedMessages: c.minRetainedMessages,
        maxArchiveSectionChars: c.maxArchiveSectionChars,
      },
    });
    if (archived.compressed && archived.stats) {
      body = adapter.restore(archived.body) as Record<string, unknown>;
      changed = true;
      archiveStats = archived.stats;
      input.log?.info?.(
        "CONTEXT",
        `Context rollover archived history for ${input.provider}/${input.model}: ` +
          `${archived.stats.originalTokens} -> ${archived.stats.compressedTokens} tokens`
      );
    }
  }

  let currentPromptStats: CompressionStats | null = null;
  const pipeline = input.config.currentPromptPipeline ?? [];
  if (pipeline.length > 0 && (!input.requireArchive || archiveStats)) {
    const adapter = adaptBodyForCompression(body);
    const current = await applyCurrentPromptPipeline(adapter.body, pipeline, {
      model: input.model ?? undefined,
      principalId: input.principalId,
      provider: input.provider ?? undefined,
    });
    if (current.compressed) {
      body = adapter.restore(current.body) as Record<string, unknown>;
      changed = true;
      currentPromptStats = current.stats;
      input.log?.debug?.(
        "CONTEXT",
        `Context rollover applied [${pipeline.join(",")}] to the current prompt only`
      );
    }
  }
  return { body, changed, archiveStats, currentPromptStats };
}

/** Use the same net input allowance for the trigger, tail and any private continuation. */
export async function prepareGatewayRollover(
  input: Parameters<typeof applyContextRollover>[0] & {
    principalId: string;
    inputCap: number | null;
    estimateTokens: (value: unknown) => number;
  }
) {
  const budget = rolloverInputBudget(
    input.modelContextLimit,
    input.requestMaxTokens,
    input.inputCap
  );
  if (budget === null)
    return {
      rollover: undefined,
      trigger: 0,
      reason: input.modelContextLimit == null ? "no-limit" : "no-input-budget",
    };
  const trigger = Math.ceil((budget * input.config.triggerPercent) / 100);
  // The output reservation has already been deducted. Pass a net window to the engine.
  const probe = await applyContextRollover({
    ...input,
    modelContextLimit: budget,
    requestMaxTokens: null,
    requireArchive: true,
  });
  const attached =
    probe.archiveStats &&
    attachRetrieval(input.body, probe.body, input.principalId, budget, input.estimateTokens);
  if (!attached) return { rollover: undefined, trigger, reason: "gateway-ready" };
  return {
    rollover: { ...probe, body: attached.body, state: attached.state },
    trigger,
    reason: "archived",
  };
}
