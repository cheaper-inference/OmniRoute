import { z } from "zod";

/** Local copy of the dashboard check, so this engine module does not import from src/. */
function isValidTimeZone(timeZone: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone }).format(0);
    return true;
  } catch {
    return false;
  }
}

export const COMBO_SCHEDULE_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
export const MAX_COMBO_SCHEDULE_WINDOWS = 32;

const clockTime = /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/;
const windowSchema = z
  .object({
    days: z.array(z.enum(COMBO_SCHEDULE_DAYS)).min(1).max(7),
    start: z.string().regex(clockTime, "Use HH:mm"),
    end: z.string().refine((value) => value === "24:00" || clockTime.test(value), "Use HH:mm"),
  })
  .strict()
  .refine((window) => window.start !== window.end, {
    path: ["end"],
    message: "End must differ from start",
  });

export const comboTargetScheduleSchema = z
  .object({
    timezone: z.string().trim().min(1).max(80).refine(isValidTimeZone, "Unknown timezone"),
    mode: z.literal("allow_only").optional(),
    windows: z.array(windowSchema).min(1).max(MAX_COMBO_SCHEDULE_WINDOWS),
  })
  .strict();

export type ComboTargetSchedule = z.infer<typeof comboTargetScheduleSchema>;

function clockPart(parts: Intl.DateTimeFormatPart[], type: Intl.DateTimeFormatPartTypes): string {
  return parts.find((part) => part.type === type)?.value ?? "";
}

/** Wall time in the target zone. Some ICU builds report midnight as hour 24. */
function readLocalClock(timezone: string, now: number) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const day = COMBO_SCHEDULE_DAYS.findIndex((value) => value === clockPart(parts, "weekday"));
  const minute = clockPart(parts, "minute").padStart(2, "0");
  const hour = (clockPart(parts, "hour") === "24" ? "00" : clockPart(parts, "hour")).padStart(
    2,
    "0"
  );
  if (day < 0 || !/^\d{2}$/.test(hour) || !/^\d{2}$/.test(minute)) {
    return { today: undefined, yesterday: undefined, time: "" };
  }
  return {
    today: COMBO_SCHEDULE_DAYS[day],
    yesterday: COMBO_SCHEDULE_DAYS[(day + 6) % 7],
    time: `${hour}:${minute}`,
  };
}

/** Evaluate every target against one instant and reuse the local clock per timezone. */
export function createComboScheduleMatcher(now: number) {
  const clocks = new Map<string, ReturnType<typeof readLocalClock>>();
  return (schedule: ComboTargetSchedule | undefined): boolean => {
    if (!schedule) return true;
    const { timezone, windows } = schedule;
    const clock = clocks.get(timezone) ?? readLocalClock(timezone, now);
    clocks.set(timezone, clock);
    const { today, yesterday, time } = clock;
    if (!today || !yesterday || !time) return false;

    // Overnight windows belong to the day on which they start.
    return windows.some(({ days, start, end }) =>
      start < end
        ? days.includes(today) && time >= start && time < end
        : (days.includes(today) && time >= start) || (days.includes(yesterday) && time < end)
    );
  };
}
