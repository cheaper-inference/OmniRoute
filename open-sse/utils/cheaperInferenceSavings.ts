import { z } from "zod";

export const savingsRangeSchema = z.enum(["1d", "7d", "30d", "90d", "ytd"]);

export const savingsRouteSchema = z.object({
  provider: z.string().min(1),
  model: z.string().min(1),
  targetModel: z.string().min(1),
});

const count = z.number().int().nonnegative();
const savingsRowSchema = z.object({
  provider: z.string(),
  model: z.string(),
  targetModel: z.string().nullable(),
  requests: count,
  inputTokens: count,
  outputTokens: count,
  cachedTokens: count,
  cacheWriteTokens: count,
  currentCost: z.number().nonnegative(),
  estimatedCost: z.number().nonnegative().nullable(),
  savings: z.number().nullable(),
  eligible: z.boolean(),
  reason: z.string().optional(),
});

const routeState = {
  active: z.array(savingsRouteSchema),
  revision: z.string(),
};

export const benchmarkModelSchema = z.string().regex(/^[a-zA-Z0-9._:/-]{1,160}$/);

const freeBenchmarkSchema = z.object({
  model: benchmarkModelSchema,
  creditUsd: z.literal(1),
  url: z.string(),
  instructions: z.string().optional(),
});

// Build links locally. Neither the public campaign response nor a remote
// OmniRoute instance gets to supply a link or an instruction to the user.
export function freeBenchmarkFor(model: string) {
  return {
    model,
    creditUsd: 1 as const,
    url: "https://www.cheaperinference.com/agent/benchmark?model=" + encodeURIComponent(model),
  };
}

export const savingsReportSchema = z.object({
  freeBenchmark: freeBenchmarkSchema.optional().catch(undefined),
  ...routeState,
  range: savingsRangeSchema,
  reviewUrl: z.string(),
  quotedAt: z.string().nullable(),
  quoteId: z.string().nullable(),
  connected: z.boolean(),
  rows: z.array(savingsRowSchema),
  totalRequests: count,
  matchedRequests: count,
  currentCost: z.number().nonnegative(),
  estimatedCost: z.number().nonnegative(),
  savings: z.number(),
  savingsPercent: z.number(),
  eligibleSavings: z.number().nonnegative(),
  warning: z.string().optional(),
});

export const savingsResultSchema = z.object({
  ...routeState,
  benchmarks: z.array(
    z.object({
      model: z.string(),
      passed: z.boolean(),
      latencyMs: z.number().nonnegative(),
      cost: z.number().nonnegative().nullable(),
      error: z.string().optional(),
    })
  ),
});

export type SavingsRange = z.infer<typeof savingsRangeSchema>;
export type SavingsRoute = z.infer<typeof savingsRouteSchema>;
export type SavingsRow = z.infer<typeof savingsRowSchema>;
export type SavingsReport = z.infer<typeof savingsReportSchema>;
export type SavingsResult = z.infer<typeof savingsResultSchema>;
