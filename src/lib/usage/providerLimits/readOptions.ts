/** Options of a provider-limits read that persists the result. */
export type LimitsReadOptions = {
  [K in "allowRotatingRefresh" | "includeResetCredits" | "includeWeeklySummary"]?: boolean;
};
