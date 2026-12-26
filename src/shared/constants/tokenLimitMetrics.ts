export const TOKEN_LIMIT_METRICS = ["total", "input", "output"] as const;
export type TokenLimitMetric = (typeof TOKEN_LIMIT_METRICS)[number];
