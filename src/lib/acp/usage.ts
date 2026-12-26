import { z } from "zod";

const counterSchema = z
  .number()
  .int()
  .nonnegative()
  .max(Number.MAX_SAFE_INTEGER)
  .nullable()
  .catch(null);
const usageSchema = z.object({
  totalTokens: counterSchema,
  inputTokens: counterSchema,
  outputTokens: counterSchema,
  thoughtTokens: counterSchema,
  cachedReadTokens: counterSchema,
  cachedWriteTokens: counterSchema,
});
const costSchema = z.object({
  amount: z.number().finite().nonnegative(),
  currency: z.string().regex(/^[A-Z]{3}$/),
});
const usageUpdateSchema = z.object({
  used: counterSchema,
  size: counterSchema,
  cost: costSchema.nullable().catch(null),
});

/** Observed optional ACP counters; aggregation semantics require runtime evidence. */
export interface NativeAcpUsageObservation {
  source: "acp.prompt_response";
  scope: "unknown";
  inputTokensIncludeCache: null;
  totalTokens: number | null;
  inputTokens: number | null;
  outputTokens: number | null;
  thoughtTokens: number | null;
  cachedReadTokens: number | null;
  cachedWriteTokens: number | null;
}

/** Context occupancy and reported cumulative cost are not token-usage counters. */
export interface NativeAcpUsageUpdate {
  source: "acp.usage_update";
  used: number | null;
  size: number | null;
  cost: { amount: number; currency: string } | null;
  costScope: "session_cumulative";
}

export function normalizeAcpUsage(value: unknown): NativeAcpUsageObservation | undefined {
  const parsed = usageSchema.safeParse(value);
  if (!parsed.success) return undefined;
  return {
    source: "acp.prompt_response",
    scope: "unknown",
    inputTokensIncludeCache: null,
    totalTokens: parsed.data.totalTokens,
    inputTokens: parsed.data.inputTokens,
    outputTokens: parsed.data.outputTokens,
    thoughtTokens: parsed.data.thoughtTokens,
    cachedReadTokens: parsed.data.cachedReadTokens,
    cachedWriteTokens: parsed.data.cachedWriteTokens,
  };
}

export function normalizeAcpUsageUpdate(value: unknown): NativeAcpUsageUpdate | undefined {
  const parsed = usageUpdateSchema.safeParse(value);
  if (!parsed.success) return undefined;
  return {
    source: "acp.usage_update",
    used: parsed.data.used,
    size: parsed.data.size,
    cost: parsed.data.cost
      ? { amount: parsed.data.cost.amount, currency: parsed.data.cost.currency }
      : null,
    costScope: "session_cumulative",
  };
}
