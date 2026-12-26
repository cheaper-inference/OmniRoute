import Badge from "@/shared/components/Badge";
import { ORCH_STATES, orchStateBadgeVariant, type OrchNode } from "../model/orchestrationTypes";

export function renderStateCounts(counts: OrchNode["counts"]) {
  const states = ORCH_STATES.filter((state) => (counts?.[state] ?? 0) > 0);
  if (!states.length) return undefined;
  return (
    <div className="flex flex-wrap gap-1">
      {states.map((state) => (
        <Badge key={state} size="sm" variant={orchStateBadgeVariant(state)}>
          {counts?.[state]}
        </Badge>
      ))}
    </div>
  );
}
