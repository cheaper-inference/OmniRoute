"use client";

import { CheckboxGroup } from "@omniroute/ui-kit/checkbox";
import Checkbox from "@/shared/components/Checkbox";
import { WEBHOOK_EVENT_VALUES } from "@/lib/webhooks/eventDescriptions";

const REFRESH_FAILURE_EVENT = "token.refresh_failed";
// The API accepts exactly these names; a hand-kept list drifted and offered removed events.
// The opt-in refresh alert is not covered by "*", so it keeps its own checkbox below.
const WEBHOOK_EVENTS = WEBHOOK_EVENT_VALUES.filter((event) => event !== REFRESH_FAILURE_EVENT);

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
  const refreshFailureEnabled = selected.includes(REFRESH_FAILURE_EVENT);

  const toggle = (event: string) => {
    if (event === "*") {
      onChange(refreshFailureEnabled ? ["*", REFRESH_FAILURE_EVENT] : ["*"]);
      return;
    }
    const without = selected.filter((e) => e !== "*");
    const next = without.includes(event) ? without.filter((e) => e !== event) : [...without, event];
    onChange(next.length > 0 ? next : ["*"]);
  };

  const toggleRefreshFailure = () => {
    const next = refreshFailureEnabled
      ? selected.filter((event) => event !== REFRESH_FAILURE_EVENT)
      : [...selected, REFRESH_FAILURE_EVENT];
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
        <Checkbox
          label={<span className="font-mono text-xs">{REFRESH_FAILURE_EVENT}</span>}
          checked={refreshFailureEnabled}
          onChange={toggleRefreshFailure}
        />
      </div>
    </CheckboxGroup>
  );
}
