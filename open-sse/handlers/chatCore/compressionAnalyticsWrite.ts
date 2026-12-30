/**
 * chatCore compression analytics write (Quality Gate v2 / Fase 9 — chatCore god-file
 * decomposition, #3501).
 *
 * Extracted from handleChatCore's request-setup compression path: persist the per-run compression
 * analytics row (cost saved, RTK raw-output pointers) plus the per-engine breakdown of a stacked
 * run. Returns the write promise so the caller can finish persistence before dispatching the
 * upstream request. Errors remain best-effort and never throw into a request, but they are logged
 * at warning level so a broken analytics path is observable. Split into small builders so each
 * stays under the complexity cap.
 */

import { type CompressionStats } from "../../services/compression/types.ts";

type LoggerLike =
  | {
      debug?: (...args: unknown[]) => void;
      warn?: (...args: unknown[]) => void;
    }
  | null
  | undefined;

type WriteOpts = {
  stats: CompressionStats;
  provider: string | null | undefined;
  effectiveModel: string | null | undefined;
  effectiveServiceTier: string | undefined;
  comboName: string | null | undefined;
  mode: string;
  /** The mode the user configured, when the dispatched plan wraps it (lite run as a one-step
   *  stacked pipeline by the lossy-request policy). Recorded as mode and engine so analytics
   *  keeps reporting what was configured, not the wrapper. */
  reportedMode?: string;
  compressionComboId: string | null | undefined;
  skillRequestId: string;
  cavemanOutputModeApplied: boolean;
  cavemanOutputModeIntensity: string | null | undefined;
  log?: LoggerLike;
};

type RtkPointers = NonNullable<CompressionStats["rtkRawOutputPointers"]>;

type CalculateCost = typeof import("@/lib/usage/costCalculator").calculateCost;

type WriteDependencies = {
  calculateCost?: CalculateCost;
};

function buildRtkPointerFields(rtkPointers: RtkPointers) {
  return {
    rtk_raw_output_pointer: rtkPointers[0]?.id ?? null,
    rtk_raw_output_bytes: rtkPointers[0]?.bytes ?? null,
    rtk_raw_output_pointers: rtkPointers.length
      ? JSON.stringify(rtkPointers.map((pointer) => pointer.id))
      : null,
    rtk_raw_output_total_bytes: rtkPointers.length
      ? rtkPointers.reduce((total, pointer) => total + (pointer.bytes ?? 0), 0)
      : null,
  };
}

/**
 * Engine label of a saving row. The configured-mode label only replaces the dispatched engine
 * when a single step ran (the lite wrapper); a multi-engine run, such as a combo that took over
 * the plan, keeps the engine the pipeline reported.
 */
function analyticsEngine(opts: WriteOpts): string {
  const { stats } = opts;
  const steps = stats.engineBreakdown?.length ?? 0;
  if (opts.reportedMode && steps <= 1) return opts.reportedMode;
  return stats.engine ?? opts.mode;
}

function buildAnalyticsRow(
  opts: WriteOpts,
  tokensSaved: number,
  rtkPointers: RtkPointers,
  estimatedUsdSaved: number
) {
  const { stats } = opts;
  return {
    timestamp: new Date().toISOString(),
    combo_id: opts.comboName ?? null,
    provider: opts.provider ?? null,
    mode: opts.reportedMode ?? opts.mode,
    engine: analyticsEngine(opts),
    compression_combo_id: stats.compressionComboId ?? opts.compressionComboId ?? null,
    original_tokens: stats.originalTokens,
    compressed_tokens: stats.compressedTokens,
    tokens_saved: tokensSaved,
    duration_ms: stats.durationMs ?? null,
    request_id: opts.skillRequestId,
    estimated_usd_saved: estimatedUsdSaved || null,
    validation_fallback: stats.fallbackApplied ? 1 : 0,
    output_mode: opts.cavemanOutputModeApplied ? opts.cavemanOutputModeIntensity : null,
    ...buildRtkPointerFields(rtkPointers),
  };
}

function buildEngineBreakdownRows(stats: CompressionStats, requestId: string) {
  const engineBreakdown = stats.engineBreakdown ?? [];
  return engineBreakdown.map((b) => ({
    timestamp: new Date().toISOString(),
    request_id: requestId,
    engine: b.engine,
    original_tokens: b.originalTokens,
    compressed_tokens: b.compressedTokens,
    tokens_saved: Math.max(0, b.originalTokens - b.compressedTokens),
    duration_ms: b.durationMs ?? null,
  }));
}

/**
 * Record an attempted-but-no-op compression run (#4268). The pipeline ran (mode
 * active, engines executed) but produced no recordable saving — without this, the
 * row is dropped and "ran but saved nothing" is indistinguishable from "never ran".
 * Writes a single skip row (tokens_saved = 0, skip_reason set); no engine breakdown,
 * to keep skips out of the saving aggregates.
 */
export function writeCompressionSkip(opts: WriteOpts, skipReason: string): Promise<void> {
  return (async () => {
    try {
      const { insertCompressionAnalyticsRow } = await import("@/lib/db/compressionAnalytics");
      const { stats } = opts;
      insertCompressionAnalyticsRow({
        timestamp: new Date().toISOString(),
        combo_id: opts.comboName ?? null,
        provider: opts.provider ?? null,
        mode: opts.reportedMode ?? opts.mode,
        // Skip rows keep the dispatched engine: they carry no per-engine breakdown, and the
        // legacy per-engine totals count them under whatever engine they name.
        engine: stats.engine ?? opts.mode,
        compression_combo_id: stats.compressionComboId ?? opts.compressionComboId ?? null,
        original_tokens: stats.originalTokens,
        compressed_tokens: stats.compressedTokens,
        tokens_saved: 0,
        duration_ms: stats.durationMs ?? null,
        request_id: opts.skillRequestId,
        skip_reason: skipReason,
      });
    } catch (err: unknown) {
      opts.log?.warn?.(
        "COMPRESSION",
        "Compression skip-analytics write skipped: " +
          (err instanceof Error ? err.message : String(err))
      );
    }
  })();
}

export function writeCompressionAnalytics(
  opts: WriteOpts,
  dependencies: WriteDependencies = {}
): Promise<void> {
  return (async () => {
    try {
      const { insertCompressionAnalyticsRow, insertCompressionEngineBreakdown } =
        await import("@/lib/db/compressionAnalytics");
      const { stats } = opts;
      const tokensSaved = Math.max(0, stats.originalTokens - stats.compressedTokens);
      const rtkPointers = stats.rtkRawOutputPointers ?? [];
      let estimatedUsdSaved = 0;
      try {
        const calculateCost =
          dependencies.calculateCost ?? (await import("@/lib/usage/costCalculator")).calculateCost;
        estimatedUsdSaved = await calculateCost(
          opts.provider ?? "",
          opts.effectiveModel ?? "",
          { input: tokensSaved },
          // Flat-rate (subscription / cookie-web) lanes don't bill per token, so
          // their per-token pricing rows must not book dollar "savings" here
          // (same opt-in as /api/usage/analytics, #5552).
          { serviceTier: opts.effectiveServiceTier, flatRateAsZero: true }
        );
      } catch (err: unknown) {
        opts.log?.debug?.(
          "COMPRESSION",
          "Compression cost estimate skipped: " + (err instanceof Error ? err.message : String(err))
        );
      }
      insertCompressionAnalyticsRow(
        buildAnalyticsRow(opts, tokensSaved, rtkPointers, estimatedUsdSaved)
      );
      const breakdownRows = buildEngineBreakdownRows(stats, opts.skillRequestId);
      if (breakdownRows.length > 0) {
        insertCompressionEngineBreakdown(breakdownRows);
      }
    } catch (err: unknown) {
      opts.log?.warn?.(
        "COMPRESSION",
        "Compression analytics write skipped: " + (err instanceof Error ? err.message : String(err))
      );
    }
  })();
}

/**
 * Record a finished compression run: a saving row when it saved something, otherwise a skip row.
 * Compression that was attempted (mode active, engines ran) but produced no recordable saving,
 * e.g. a Stacked RTK→Caveman pipeline on already-compact context, still gets its row so analytics
 * can distinguish "ran but saved nothing" from "never ran" instead of dropping it silently (#4268).
 */
export function writeCompressionOutcome(hasSaving: boolean, opts: WriteOpts): Promise<void> {
  return hasSaving ? writeCompressionAnalytics(opts) : writeCompressionSkip(opts, "no_savings");
}
