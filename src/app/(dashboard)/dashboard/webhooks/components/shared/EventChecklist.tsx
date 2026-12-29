"use client";

import { CheckboxGroup } from "@omniroute/ui-kit/checkbox";
import Checkbox from "@/shared/components/Checkbox";
import { OPT_IN_WEBHOOK_EVENTS, WEBHOOK_EVENT_VALUES } from "@/lib/webhooks/eventDescriptions";

// The API accepts exactly these names; a hand-kept list drifted and offered removed events.
// The opt-in account alerts are not covered by "*", so each keeps its own checkbox below.
const WEBHOOK_EVENTS = WEBHOOK_EVENT_VALUES.filter(
  (event) => !OPT_IN_WEBHOOK_EVENTS.includes(event)
);

interface EventChecklistProps {
  label?: string;
  selected: string[];
  onChange: (events: string[]) => void;
  allEventsLabel?: string;
}

export function EventChecklist({
  label,
  selected,
  onChange,
  allEventsLabel = "All events",
}: EventChecklistProps) {
  const isAll = selected.includes("*");
  const optInSelected = OPT_IN_WEBHOOK_EVENTS.filter((event) => selected.includes(event));

  const toggle = (event: string) => {
    if (event === "*") {
      onChange(["*", ...optInSelected]);
      return;
    }
    const without = selected.filter((e) => e !== "*");
    const next = without.includes(event) ? without.filter((e) => e !== event) : [...without, event];
    onChange(next.length > 0 ? next : ["*"]);
  };

  const toggleOptIn = (event: string) => {
    const next = selected.includes(event)
      ? selected.filter((e) => e !== event)
      : [...selected, event];
    onChange(next.length > 0 ? next : ["*"]);
  };

  return (
    <CheckboxGroup label={label}>
      <Checkbox label={allEventsLabel} checked={isAll} onChange={() => toggle("*")} />
      <div className="grid gap-2 sm:grid-cols-2">
        {WEBHOOK_EVENTS.map((ev) => (
          <Checkbox
            key={ev}
            label={<span className="font-mono text-xs">{ev}</span>}
            checked={isAll || selected.includes(ev)}
            onChange={() => toggle(ev)}
          />
        ))}
        {OPT_IN_WEBHOOK_EVENTS.map((ev) => (
          <Checkbox
            key={ev}
            label={<span className="font-mono text-xs">{ev}</span>}
            checked={selected.includes(ev)}
            onChange={() => toggleOptIn(ev)}
          />
        ))}
      </div>
    </CheckboxGroup>
  );
}
