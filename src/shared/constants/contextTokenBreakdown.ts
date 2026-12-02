import type { ContextTokenCounts } from "@omniroute/open-sse/config/contextTokenCategories.ts";

export {
  CONTEXT_TOKEN_CATEGORIES,
  type ContextTokenCounts,
} from "@omniroute/open-sse/config/contextTokenCategories.ts";

export const CONTEXT_TOKEN_WINDOWS = ["session", "day", "week"] as const;

export type ContextTokenWindow = (typeof CONTEXT_TOKEN_WINDOWS)[number];

type TokenBreakdownValues = ContextTokenCounts & { input: number; output: number };

export interface ContextTokenBreakdown {
  requests: number;
  totals: TokenBreakdownValues;
  averages: TokenBreakdownValues;
}
