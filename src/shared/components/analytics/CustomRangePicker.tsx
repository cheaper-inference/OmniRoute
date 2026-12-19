"use client";

import { useState, useCallback, type ReactElement } from "react";
import { useTranslations } from "next-intl";
import { Popover, PopoverContent, PopoverTrigger } from "@omniroute/ui-kit/popover";
import Button from "@/shared/components/Button";
import Input from "@/shared/components/Input";
import { useDisplayTimeZone } from "@/shared/hooks/useDisplayTimeZone";
import { fromDisplayDateTime, toDisplayDateTime } from "@/shared/utils/displayTimeZone";

interface CustomRangePickerProps {
  /** The control that opens the picker; the panel is anchored to it. */
  children: ReactElement;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  start: string;
  end: string;
  onApply: (start: string, end: string) => void;
}

function toLocalDatetime(iso: string, timeZone: string): string {
  if (!iso) return "";
  const date = new Date(iso);
  return Number.isFinite(date.getTime()) ? toDisplayDateTime(date, timeZone).slice(0, 16) : "";
}

function getPresetRange(preset: string, timeZone: string): { start: string; end: Date } {
  // Treat the selected zone's wall clock as UTC for calendar arithmetic.
  const end = new Date();
  const wallNow = toDisplayDateTime(end, timeZone);
  const start = new Date(`${wallNow}Z`);

  switch (preset) {
    case "today":
      start.setUTCHours(0, 0, 0, 0);
      break;
    case "yesterday": {
      const midnight = fromDisplayDateTime(`${wallNow.slice(0, 10)}T00:00`, timeZone);
      start.setUTCDate(start.getUTCDate() - 1);
      return {
        start: `${start.toISOString().slice(0, 10)}T00:00`,
        end: new Date(midnight.getTime() - 1),
      };
    }
    case "thisWeek":
      start.setUTCDate(start.getUTCDate() - start.getUTCDay());
      start.setUTCHours(0, 0, 0, 0);
      break;
    case "thisMonth":
      start.setUTCDate(1);
      start.setUTCHours(0, 0, 0, 0);
      break;
    case "last3d":
      start.setUTCDate(start.getUTCDate() - 3);
      break;
    case "last14d":
      start.setUTCDate(start.getUTCDate() - 14);
      break;
    default:
      start.setUTCDate(start.getUTCDate() - 7);
  }

  return { start: start.toISOString().slice(0, 16), end };
}

/**
 * Custom date-range panel on the kit Popover: body portal, collision-aware placement, Escape and
 * outside press to close, focus back on the trigger. The form mounts with the panel, so each
 * opening starts from the applied range.
 */
export default function CustomRangePicker({
  children,
  open,
  onOpenChange,
  start,
  end,
  onApply,
}: CustomRangePickerProps) {
  const t = useTranslations("analytics");
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent align="end" aria-label={t("customRange")} className="w-[340px]">
        <RangeForm start={start} end={end} onApply={onApply} onClose={() => onOpenChange(false)} />
      </PopoverContent>
    </Popover>
  );
}

function RangeForm({
  start,
  end,
  onApply,
  onClose,
}: {
  start: string;
  end: string;
  onApply: (start: string, end: string) => void;
  onClose: () => void;
}) {
  const t = useTranslations("analytics");
  const timeZone = useDisplayTimeZone();
  const originalLocalStart = toLocalDatetime(start, timeZone);
  const originalLocalEnd = toLocalDatetime(end, timeZone);
  const [localStart, setLocalStart] = useState(originalLocalStart);
  // Presets have an exact inclusive end even though the input displays minutes.
  const [localEnd, setLocalEnd] = useState<string | Date>(originalLocalEnd);

  // The displayed minute can represent two instants during a fall-back overlap.
  const startInstant =
    localStart === originalLocalStart ? new Date(start) : fromDisplayDateTime(localStart, timeZone);
  const endInstant =
    typeof localEnd !== "string"
      ? localEnd
      : localEnd === originalLocalEnd
        ? new Date(end)
        : fromDisplayDateTime(localEnd, timeZone);
  const isValid = startInstant <= endInstant;
  const handleApply = () => {
    if (isValid) onApply(startInstant.toISOString(), endInstant.toISOString());
  };

  const handlePreset = useCallback(
    (preset: string) => {
      const { start: s, end: e } = getPresetRange(preset, timeZone);
      setLocalStart(s);
      setLocalEnd(e);
    },
    [timeZone]
  );

  const presets = [
    { key: "today", label: t("rangeToday") },
    { key: "yesterday", label: t("rangeYesterday") },
    { key: "last3d", label: t("rangeLast3Days") },
    { key: "thisWeek", label: t("rangeThisWeek") },
    { key: "last14d", label: t("rangeLast14Days") },
    { key: "thisMonth", label: t("rangeThisMonth") },
  ];

  return (
    <>
      {/* Quick presets */}
      <div className="mb-3">
        <p className="text-3xs font-semibold uppercase tracking-wider text-text-muted mb-1.5">
          {t("rangeQuickSelect")}
        </p>
        <div className="flex flex-wrap gap-1">
          {presets.map((p) => (
            <Button
              key={p.key}
              variant="outline"
              size="sm"
              onClick={() => handlePreset(p.key)}
              className="h-7 min-h-7 px-2.5 text-2xs"
            >
              {p.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="h-px bg-border/30 mb-3" />

      {/* Date inputs */}
      <div className="flex flex-col gap-2.5">
        <Input
          type="datetime-local"
          label={t("rangeStart")}
          value={localStart}
          onChange={(e) => setLocalStart(e.target.value)}
        />
        <Input
          type="datetime-local"
          label={t("rangeEnd")}
          value={
            typeof localEnd === "string"
              ? localEnd
              : toDisplayDateTime(localEnd, timeZone).slice(0, 16)
          }
          onChange={(e) => setLocalEnd(e.target.value)}
        />
      </div>

      {/* Validation hint */}
      {localStart && localEnd && !isValid && (
        <p className="mt-1.5 text-xs text-error">{t("rangeErrorInvalid")}</p>
      )}

      {/* Actions */}
      <div className="mt-3 flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={onClose}>
          {t("rangeCancel")}
        </Button>
        <Button size="sm" disabled={!isValid} onClick={handleApply}>
          {t("rangeApply")}
        </Button>
      </div>
    </>
  );
}
