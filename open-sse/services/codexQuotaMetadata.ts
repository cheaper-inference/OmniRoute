import { parseCodexPaidCredits, type CodexPaidCredits } from "@/lib/providers/codexPaidCredits";

export type CodexQuotaMetadata = {
  paidCredits?: CodexPaidCredits;
  /** Banked reset credits available on the account (undefined when absent/not eligible). */
  bankedResetCredits?: number;
  /** Which window is currently reported as blocking, when the upstream exposes it. */
  rateLimitReachedType?: string;
};

function parseRateLimitReachedType(data: Record<string, unknown>): string | undefined {
  const reached = data.rate_limit_reached_type ?? data.rateLimitReachedType;
  const type =
    reached && typeof reached === "object" && !Array.isArray(reached)
      ? (reached as Record<string, unknown>).type
      : reached;
  return typeof type === "string" ? type.trim() || undefined : undefined;
}

/** Dispatch and dashboard callers retain their distinct numeric parsing for reset counts. */
export function parseCodexQuotaMetadata(
  data: Record<string, unknown>,
  bankedResetCredits: number | undefined
): CodexQuotaMetadata {
  const paidCredits = parseCodexPaidCredits(data.credits);
  const rateLimitReachedType = parseRateLimitReachedType(data);
  return {
    ...(bankedResetCredits !== undefined ? { bankedResetCredits } : {}),
    ...(paidCredits ? { paidCredits } : {}),
    ...(rateLimitReachedType !== undefined ? { rateLimitReachedType } : {}),
  };
}
