export const DAILY_CHECK_IN_PROVIDERS = ["codebuddy-cn", "qoder"] as const;

export type DailyCheckInProvider = (typeof DAILY_CHECK_IN_PROVIDERS)[number];
export type DailyCheckInOutcome =
  "claimed" | "already-claimed" | "ineligible" | "auth-required" | "failed" | "skipped";

export type DailyCheckInStatus = Record<
  DailyCheckInProvider,
  { enabled: boolean; outcomes: Partial<Record<DailyCheckInOutcome | "pending", number>> }
>;
