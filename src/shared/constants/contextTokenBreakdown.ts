export const CONTEXT_TOKEN_CATEGORIES = [
  "messages",
  "context",
  "tools",
  "mcp",
  "skills",
  "memory",
  "deferred",
] as const;

export const CONTEXT_TOKEN_WINDOWS = ["session", "day", "week"] as const;

export type ContextTokenCounts = Record<(typeof CONTEXT_TOKEN_CATEGORIES)[number], number>;
export type ContextTokenWindow = (typeof CONTEXT_TOKEN_WINDOWS)[number];

type TokenBreakdownValues = ContextTokenCounts & { input: number; output: number };

export interface ContextTokenBreakdown {
  requests: number;
  totals: TokenBreakdownValues;
  averages: TokenBreakdownValues;
}
