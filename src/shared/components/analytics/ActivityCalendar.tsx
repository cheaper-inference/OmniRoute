"use client";

import { useEffect, useMemo, useRef } from "react";
import { useTranslations } from "next-intl";
import { CalendarHeatmap } from "@omniroute/ui-kit/calendar-heatmap";
import { useDisplayTimeZone } from "@/shared/hooks/useDisplayTimeZone";
import { dateKeyInTimeZone, shiftDateKey } from "@/shared/utils/displayTimeZone";

const DAYS_SHOWN = 365;

function lastYearOfActivity(activityMap: Record<string, number> | undefined, today: string) {
  return Array.from({ length: DAYS_SHOWN }, (_, index) => {
    const key = shiftDateKey(today, index - (DAYS_SHOWN - 1));
    // A day with no entry had no activity: 0, which the kit draws apart from "unavailable".
    return { date: key, value: activityMap?.[key] || 0 };
  });
}

interface ActivityCalendarProps {
  ariaLabel: string;
  /** Tokens per local day, keyed `YYYY-MM-DD`. */
  activityMap?: Record<string, number>;
  lessLabel: string;
  moreLabel: string;
  locale: string;
  valueFormatter: (value: number) => string;
}

/** The last 365 days of activity on the kit calendar, opened at today on narrow screens. */
export function ActivityCalendar({
  ariaLabel,
  activityMap,
  lessLabel,
  moreLabel,
  locale,
  valueFormatter,
}: ActivityCalendarProps) {
  const tc = useTranslations("common");
  const figureRef = useRef<HTMLElement>(null);
  const timeZone = useDisplayTimeZone();
  const today = dateKeyInTimeZone(new Date(), timeZone);
  const data = useMemo(() => lastYearOfActivity(activityMap, today), [activityMap, today]);

  useEffect(() => {
    const scroller = figureRef.current?.querySelector(".ci-calendar-heatmap__scroll");
    if (scroller) scroller.scrollLeft = scroller.scrollWidth;
  }, [data]);

  return (
    <CalendarHeatmap
      ref={figureRef}
      ariaLabel={ariaLabel}
      data={data}
      locale={locale}
      lessLabel={lessLabel}
      moreLabel={moreLabel}
      unavailableLabel={tc("notAvailable")}
      valueFormatter={valueFormatter}
    />
  );
}
