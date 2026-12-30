/**
 * chatCore compression-usage receipt attachment (Quality Gate v2 / Fase 9 — chatCore god-file
 * decomposition, #3501).
 *
 * Extracted from handleChatCore: best-effort, fire-and-forget attachment of a usage receipt to the
 * stored compression-analytics row, ordered after any in-flight analytics write (`pendingWrite`) so
 * the receipt lands on the persisted row. Errors are swallowed — analytics must never affect the
 * response. The per-request inputs are passed via `ctx`; behaviour is byte-identical to the previous
 * inline closure.
 */

import { persistCompressionAnalytics } from "./compressionAnalyticsPersistence.ts";

export function attachCompressionUsageReceiptAfterAnalytics(
  usage: Record<string, unknown>,
  source: "provider" | "estimated" | "stream",
  ctx: { pendingWrite: Promise<void> | null; skillRequestId: string }
) {
  const { pendingWrite, skillRequestId } = ctx;
  void persistCompressionAnalytics({
    kind: "receipt",
    pendingWrite,
    skillRequestId,
    usage,
    source,
  });
}
