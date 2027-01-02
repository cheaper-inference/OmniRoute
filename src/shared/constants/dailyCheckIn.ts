import type { DailyCheckInOutcome } from "@omniroute/open-sse/services/usage/dailyCheckIn";

export const DAILY_CHECK_IN_PROVIDERS = ["codebuddy-cn", "qoder", "workbuddy"] as const;

export type DailyCheckInProvider = (typeof DAILY_CHECK_IN_PROVIDERS)[number];
// Defined next to the open-sse claim logic so open-sse never imports from src.
export type { DailyCheckInOutcome };

export type DailyCheckInStatus = Record<
  DailyCheckInProvider,
  { enabled: boolean; outcomes: Partial<Record<DailyCheckInOutcome | "pending", number>> }
>;
