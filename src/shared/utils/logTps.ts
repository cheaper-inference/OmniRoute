/**
 * Shared tokens-per-second helpers for logged/ranked calls (#13130).
 *
 * The metric is GENERATION throughput, not end-to-end wall clock:
 * `open-sse/utils/generationThroughput.ts` documents that tok/s MUST exclude
 * TTFT. Two inputs that callers had been getting wrong converge here:
 *
 * 1. Denominator: use the measured first-to-last output window when available.
 *    Older logs fall back to `durationMs - ttftMs` or the full duration.
 * 2. Numerator: providers are expected to fold reasoning/thinking tokens into
 *    `completion_tokens` (OpenAI reasoning models, Anthropic thinking blocks,
 *    Gemini thoughts all do). A provider that instead reports reasoning only in
 *    `completion_tokens_details.reasoning_tokens` leaves `tokens_out`
 *    undercounted. `max(tokensOut, tokensReasoning)` covers both shapes
 *    without double counting: when reasoning is a subset of tokensOut the max
 *    is tokensOut; when the provider excluded it, the recorded reasoning count
 *    is the better available lower bound.
 *
 * Pure + dependency-free; safe for client components, server code, and tests.
 */

/** Non-negative finite number, else 0. */
function nonNegative(value: unknown): number {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/**
 * Prefer the measured output window. Zero means no interval could be measured.
 * For historical rows use full duration minus TTFT when available.
 */
export function resolveGenerationMs(
  durationMs: number | null | undefined,
  ttftMs: number | null | undefined,
  generationMs?: number | null
): number | null {
  if (generationMs != null) return nonNegative(generationMs);
  const duration = nonNegative(durationMs);
  if (duration <= 0) return null;
  const ttft = nonNegative(ttftMs);
  if (ttft > 0 && ttft < duration) return duration - ttft;
  return duration;
}

/** Best available output-token count for TPS: never double-counts reasoning (#13130). */
export function resolveTpsOutputTokens(
  tokensOut: number | null | undefined,
  tokensReasoning: number | null | undefined
): number {
  return Math.max(nonNegative(tokensOut), nonNegative(tokensReasoning));
}

/**
 * Tokens per second for one logged call. Returns 0 (not null) when the inputs
 * cannot produce a rate — matches the historical `getLogTps()` display
 * contract in RequestLoggerV2.
 */
export function computeLogTps(
  tokensOut: number | null | undefined,
  tokensReasoning: number | null | undefined,
  durationMs: number | null | undefined,
  ttftMs?: number | null | undefined,
  measuredGenerationMs?: number | null
): number {
  // The first token starts the measured window and is outside its numerator.
  const tokens =
    resolveTpsOutputTokens(tokensOut, tokensReasoning) - (measuredGenerationMs == null ? 0 : 1);
  const generationMs = resolveGenerationMs(durationMs, ttftMs, measuredGenerationMs);
  if (tokens <= 0 || generationMs === null || generationMs <= 0) return 0;
  return tokens / (generationMs / 1000);
}

export function formatLogRate(rate: number): string {
  if (rate <= 0) return "—";
  return rate >= 100 ? Math.round(rate).toLocaleString() : rate.toFixed(1);
}

/** End-to-end throughput: the same output-token estimate over the full request. */
export function computeLogE2eTps(
  tokensOut: number | null | undefined,
  tokensReasoning: number | null | undefined,
  durationMs: number | null | undefined
): number {
  const tokens = resolveTpsOutputTokens(tokensOut, tokensReasoning);
  const duration = nonNegative(durationMs);
  return duration > 0 ? tokens / (duration / 1000) : 0;
}

/**
 * Tooltip for the TPS cell (#13130): exposes the generation-time breakdown so
 * thinking-model rows (long TTFT / prefill) explain why their TPS differs from
 * wall-clock perception. `formatDuration` is injected to keep this module
 * dependency-free.
 */
export function buildLogTpsTitle(
  log: {
    duration?: number | null;
    ttft?: number | null;
    generationMs?: number | null;
    tokens?: { reasoning?: number | null };
  },
  tps: number,
  formatDuration: (ms: number) => string
): string {
  const { duration, ttft, generationMs, tokens } = log ?? {};
  const parts = [`${tps.toFixed(2)} tokens/sec`];
  if (typeof ttft === "number" && ttft > 0) {
    parts.push(`TTFT ${formatDuration(ttft)}`);
  }
  const genMs = resolveGenerationMs(duration, ttft, generationMs);
  if (genMs != null && genMs > 0 && (generationMs != null || genMs !== duration)) {
    parts.push(`generation ${(genMs / 1000).toFixed(1)}s`);
  }
  const reasoning = tokens?.reasoning ?? 0;
  if (reasoning > 0) parts.push(`reasoning ${reasoning} tok`);
  return parts.join(" · ");
}
