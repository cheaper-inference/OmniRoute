/**
 * Message for the fail-closed queue-budget 503 (#21184).
 *
 * The old text named only the provider/model and the ids, so a saturated per-connection queue
 * read like an upstream outage. This formatter carries the queue depth observed at rejection,
 * states that no upstream request was made, and names the setting to raise. Kept out of
 * `rateLimitManager.ts` (frozen size) so the wording has one home.
 */
export function formatQueueBudgetTimeoutMessage(input: {
  provider: string;
  model?: string | null;
  maxWaitMs: number;
  queued: number;
  executionMaxWaitMs: number;
  /** Positive per-connection `rateLimitOverrides.maxWaitMs`, when one governs this request. */
  connectionMaxWaitMs?: number | null;
}): string {
  const target = input.model ? `${input.provider}/${input.model}` : input.provider;
  const queued = Number.isFinite(input.queued) ? Math.max(0, Math.floor(input.queued)) : 0;
  // A connection override replaces the global setting, so pointing at the global value would
  // not fix this timeout for that connection.
  const hint =
    typeof input.connectionMaxWaitMs === "number" &&
    Number.isFinite(input.connectionMaxWaitMs) &&
    input.connectionMaxWaitMs > 0
      ? `raise this connection's rateLimitOverrides.maxWaitMs ` +
        `(or resilienceSettings.requestQueue.maxWaitMs) or lower concurrency`
      : `raise resilienceSettings.requestQueue.maxWaitMs or lower concurrency`;
  return (
    `Request exceeded queue budget maxWaitMs=${input.maxWaitMs}ms for ${target} ` +
    `with ${queued} request(s) still queued (executionMaxWaitMs=${input.executionMaxWaitMs}ms) ` +
    `— the provider was not contacted; ${hint}`
  );
}
