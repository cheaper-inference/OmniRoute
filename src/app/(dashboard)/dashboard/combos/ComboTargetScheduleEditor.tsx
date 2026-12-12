"use client";

import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@omniroute/ui-kit/popover";
import {
  COMBO_SCHEDULE_DAYS,
  MAX_COMBO_SCHEDULE_WINDOWS,
  comboTargetScheduleSchema,
  type ComboTargetSchedule,
} from "@omniroute/open-sse/services/combo/targetSchedule";
import Button from "@/shared/components/Button";
import Checkbox from "@/shared/components/Checkbox";
import Icon from "@/shared/components/Icon";
import Input from "@/shared/components/Input";

type Translate = (key: string, fallback: string) => string;
type ScheduleWindow = ComboTargetSchedule["windows"][number];

type EditorProps = {
  schedule?: ComboTargetSchedule;
  onChange: (schedule: ComboTargetSchedule | undefined) => void;
  translate: Translate;
};

const defaultWindow: ScheduleWindow = {
  days: [...COMBO_SCHEDULE_DAYS],
  start: "00:00",
  end: "24:00",
};

export function ComboTargetScheduleEditor({
  schedule,
  onChange,
  translate,
  targetName,
}: EditorProps & { targetName: string }) {
  const [open, setOpen] = useState(false);
  const title = translate("targetSchedule", "Active hours");
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant={schedule ? "secondary" : "ghost"}
          size="icon-sm"
          tone={schedule ? undefined : "muted"}
          title={title}
          aria-label={`${title} · ${targetName}`}
        >
          <Icon name="schedule" size={14} aria-hidden="true" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        aria-label={title}
        className="w-[min(23rem,calc(100vw-2rem))] max-h-[var(--radix-popover-content-available-height)] overflow-y-auto"
      >
        <ScheduleForm
          key={open ? "open" : "closed"}
          schedule={schedule}
          translate={translate}
          onChange={(next) => {
            onChange(next);
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

function ScheduleForm({ schedule, onChange, translate: t }: EditorProps) {
  const [draft, setDraft] = useState<ComboTargetSchedule>(
    schedule ?? { timezone: "UTC", windows: [defaultWindow] }
  );
  const [error, setError] = useState(false);
  const setWindows = (update: (windows: ScheduleWindow[]) => ScheduleWindow[]) =>
    setDraft((current) => ({ ...current, windows: update(current.windows) }));

  function applySchedule() {
    const parsed = comboTargetScheduleSchema.safeParse(draft);
    if (parsed.success) onChange(parsed.data);
    else setError(true);
  }

  return (
    <div className="flex flex-col gap-3">
      <Input
        size="sm"
        label={t("targetScheduleTimezone", "Time zone")}
        hint={t(
          "targetScheduleTimezoneHint",
          "Use UTC or an IANA time zone such as America/New_York."
        )}
        value={draft.timezone}
        onChange={(event) => setDraft({ ...draft, timezone: event.target.value })}
      />
      <p className="text-xs text-text-muted">
        {t(
          "targetScheduleHelp",
          "Use 24-hour times. A window ending before it starts continues into the next day. Use 24:00 for the end of the selected day."
        )}
      </p>
      {draft.windows.map((window, index) => (
        <WindowFields
          key={index}
          window={window}
          translate={t}
          onChange={(patch) =>
            setWindows((windows) =>
              windows.map((item, i) => (i === index ? { ...item, ...patch } : item))
            )
          }
          onRemove={
            draft.windows.length > 1
              ? () => setWindows((windows) => windows.filter((_, i) => i !== index))
              : undefined
          }
        />
      ))}
      {error && (
        <p role="alert" className="text-xs text-error">
          {t(
            "targetScheduleInvalid",
            "Enter a valid time zone, at least one day per window, and different start and end times in HH:mm format."
          )}
        </p>
      )}
      <div className="flex flex-wrap justify-end gap-2">
        {schedule && (
          <Button size="sm" variant="ghost" onClick={() => onChange(undefined)}>
            {t("targetScheduleClear", "Clear active hours")}
          </Button>
        )}
        <Button
          size="sm"
          variant="secondary"
          disabled={draft.windows.length >= MAX_COMBO_SCHEDULE_WINDOWS}
          onClick={() => setWindows((windows) => [...windows, defaultWindow])}
        >
          {t("targetScheduleAddWindow", "Add window")}
        </Button>
        <Button size="sm" onClick={applySchedule}>
          {t("targetScheduleApply", "Apply")}
        </Button>
      </div>
    </div>
  );
}

function WindowFields({
  window,
  translate: t,
  onChange,
  onRemove,
}: {
  window: ScheduleWindow;
  translate: Translate;
  onChange: (patch: Partial<ScheduleWindow>) => void;
  onRemove?: () => void;
}) {
  return (
    <fieldset className="flex flex-col gap-2 rounded-md border border-border p-2">
      <legend className="px-1 text-xs font-medium">
        {t("targetScheduleWindow", "Active window")}
      </legend>
      <div className="flex flex-wrap gap-x-2 gap-y-1">
        {COMBO_SCHEDULE_DAYS.map((day) => (
          <Checkbox
            key={day}
            label={t(`targetScheduleDays.${day}`, day)}
            checked={window.days.includes(day)}
            onChange={(event) =>
              onChange({
                days: event.target.checked
                  ? [...window.days, day]
                  : window.days.filter((value) => value !== day),
              })
            }
          />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Input
          size="sm"
          label={t("targetScheduleStart", "Start")}
          value={window.start}
          onChange={(event) => onChange({ start: event.target.value })}
        />
        <Input
          size="sm"
          label={t("targetScheduleEnd", "End")}
          value={window.end}
          onChange={(event) => onChange({ end: event.target.value })}
        />
      </div>
      {onRemove && (
        <Button size="sm" variant="ghost" className="self-end" onClick={onRemove}>
          {t("targetScheduleRemoveWindow", "Remove window")}
        </Button>
      )}
    </fieldset>
  );
}
