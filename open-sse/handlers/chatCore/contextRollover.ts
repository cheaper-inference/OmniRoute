import { workingContext, type WorkingContext } from "./workingContext.ts";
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
 * For eligible requests with a known budget, only context rollover may shorten history.
 * The final gateway budget check still rejects a request that cannot fit safely.
 *
 * Authenticated OpenAI chat requests can
 * use gateway retrieval only when the engine creates references.
 *
 * The engine is resolved through the compression engine registry, like every other engine.
 */

import { estimateCalibratedFinalInputTokens } from "./contextEstimation.ts";
import { attachRetrieval, withRetrievalTool } from "./gatewayRetrieval.ts";
import { rolloverInputBudget } from "../../services/compression/contextRollover/inputBudget.ts";
import {
  appendPreservingCcrEngine,
  archivePermission,
} from "../../services/compression/engines/appendPreservingCcr/index.ts";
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
  if (
    input.settings?.grevCachingEnabled === false ||
    !input.settings?.enabled ||
    input.compressionExcluded ||
    !input.apiKeyCompressionEnabled
  )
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

type RolloverInput = {
  body: Record<string, unknown>;
  config: ContextRolloverConfig;
  /** Gateway probes leave ordinary turns on the normal compression path. */
  requireArchive?: boolean;
  checkHeadroom?: (
    projected: Record<string, unknown> | number,
    remember?: (tokens: number) => void
  ) => boolean;
  session?: string;
  work?: WorkingContext;
  provider: string | null | undefined;
  model: string | null | undefined;
  principalId: string | undefined;
  modelContextLimit: number | null;
  requestMaxTokens: number | null;
  log?: LoggerLike;
};
function archiveOptions(input: RolloverInput) {
  const c = input.config;
  return {
    principalId: input.principalId,
    modelContextLimit: input.modelContextLimit,
    requestMaxTokens: input.requestMaxTokens,
    stepConfig: {
      archivePermission,
      checkHeadroom: input.checkHeadroom,
      // Count the projected wire prompt, including the private tool once tags exist.
      // The raw transcript can be many times larger than the live context.
      measureWindow:
        input.requireArchive && input.principalId
          ? (candidate: Record<string, unknown>, archived: boolean) =>
              estimateCalibratedFinalInputTokens(
                project(input.work, candidate, archived),
                input.provider,
                input.model
              )
          : undefined,
      rolloverScope:
        input.requireArchive && input.principalId && input.session
          ? JSON.stringify([input.principalId, input.provider, input.model, input.session])
          : undefined,
      triggerPercent: c.triggerPercent,
      preserveRecentPercent: c.preserveRecentPercent,
      minArchiveChars: c.minArchiveChars,
      minRetainedMessages: c.minRetainedMessages,
      maxArchiveSectionChars: c.maxArchiveSectionChars,
    },
  };
}
/** Archive old history (past the trigger) and run the current-prompt pipeline. */
export async function applyContextRollover(input: RolloverInput): Promise<ContextRolloverResult> {
  registerBuiltinCompressionEngines();
  const engine = getCompressionEngine(CONTEXT_ROLLOVER_ENGINE_ID);
  let body = input.body;
  let changed = false;
  let archiveStats: CompressionStats | null = null;
  if (!engine) {
    input.log?.warn?.("CONTEXT", `Context rollover engine ${CONTEXT_ROLLOVER_ENGINE_ID} missing`);
  } else {
    const adapter = adaptBodyForCompression(body);
    // Resolve availability through the registry. For an authorized gateway call use
    // the implementation paired with this module's permission token. During a dev
    // reload a previously registered wrapper can still hold the previous token.
    const implementation = input.requireArchive ? appendPreservingCcrEngine : engine;
    const archived = implementation.apply(adapter.body, archiveOptions(input));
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

  return finishPrompt(input, body, changed, archiveStats);
}
async function finishPrompt(
  input: RolloverInput,
  body: Record<string, unknown>,
  changed: boolean,
  archiveStats: CompressionStats | null
) {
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

function project(
  work: WorkingContext | undefined,
  candidate: Record<string, unknown>,
  archived: boolean
) {
  const projected = work ? work.project(candidate) : candidate;
  return archived ? withRetrievalTool(projected) : projected;
}
type GatewayInput = Parameters<typeof applyContextRollover>[0] & {
  principalId: string;
  inputCap: number | null;
  focus?: { memorySlot?: unknown; refreshed?: boolean; missing?: number };
  estimateTokens: (value: unknown) => number;
};
function startWorkingContext(input: GatewayInput) {
  const work =
    input.focus &&
    input.session &&
    input.provider === "llama-cpp" &&
    input.model &&
    input.modelContextLimit
      ? workingContext(input.body, {
          ...input.focus,
          session: input.session,
          principal: input.principalId,
          model: input.model,
          provider: input.provider,
          limit: input.modelContextLimit,
        })
      : undefined;
  return work;
}
/** Use the same net input allowance for the trigger, tail and any private continuation. */
export async function prepareGatewayRollover(input: GatewayInput) {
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
  // Five percentage points of the net input window, not 5% of the trigger.
  const ceiling = Math.ceil((budget * (input.config.triggerPercent - 5)) / 100);
  let stopped: string | undefined;
  let recordCut: ((tokens: number) => void) | undefined;
  const work = startWorkingContext(input);
  const probe = await applyContextRollover({
    ...input,
    work,
    body: work?.clean ?? input.body,
    modelContextLimit: budget,
    requestMaxTokens: null,
    requireArchive: true,
    checkHeadroom: (projected, remember) => {
      if (ceiling <= 0) return true;
      const tokens =
        typeof projected === "number"
          ? projected
          : estimateCalibratedFinalInputTokens(
              project(work, projected, true),
              input.provider,
              input.model
            );
      if (tokens >= ceiling) {
        stopped =
          "Context rollover reached the input limit (" +
          tokens +
          " input tokens, stop at " +
          ceiling +
          ", trigger " +
          trigger +
          "). No older tags were dropped. Start a new chat or increase the context window.";
        return false;
      }
      if (remember)
        recordCut = (actual) => {
          if (actual >= ceiling) remember(actual);
        };
      return true;
    },
  });
  const attached =
    (probe.archiveStats || work) &&
    attachRetrieval(
      input.body,
      work ? work.project(probe.body, true) : probe.body,
      input.principalId,
      budget,
      input.estimateTokens,
      work
    );
  if (!attached) return { rollover: undefined, trigger, reason: "gateway-ready" };
  attached.state.trigger = trigger;
  attached.state.stopReason = stopped;
  attached.state.recordCut = recordCut;
  attached.state.measureWire = (candidate) =>
    estimateCalibratedFinalInputTokens(candidate, input.provider, input.model);
  return {
    direct: probe.archiveStats ? undefined : attached,
    rollover: probe.archiveStats
      ? { ...probe, body: attached.body, state: attached.state }
      : undefined,
    trigger,
    reason: probe.archiveStats ? "archived" : "gateway-ready",
  };
}

export async function rolloverStats(
  compressionInputBody: Record<string, unknown>,
  rollover: ContextRolloverResult,
  rolloverDuration: number
) {
  const { createCompressionStats } = await import("../../services/compression/stats.ts");
  const stats = createCompressionStats(
    compressionInputBody,
    rollover.body,
    "stacked",
    [
      ...(rollover.archiveStats?.techniquesUsed ?? []),
      ...(rollover.currentPromptStats?.techniquesUsed ?? []),
    ],
    undefined,
    rolloverDuration
  );
  stats.engine = rollover.archiveStats ? "append-preserving-ccr" : "current-prompt";
  return stats;
}
