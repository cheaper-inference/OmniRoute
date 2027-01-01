import { canonicalizePinEntries } from "./canonicalizer.ts";
import type { ReferenceEdge } from "./deepScan.ts";
import { computeReferenceClosurePins } from "./referenceClosure.ts";
import type { ShallowGroup } from "./shallow.ts";
import { PIN_REASONS, type HistoryPinReason, type PinEntry } from "./types.ts";

function intrinsicPinReasons(group: ShallowGroup): Set<HistoryPinReason> {
  const reasons = new Set<HistoryPinReason>();
  if (group.isSystem) reasons.add("system");
  if (group.isSpecialFirst) reasons.add("specialFirst");
  if (group.hasConfigUpdate) reasons.add("configuration_update");
  if (group.hasAdditionalTools) reasons.add("additional_tools");
  if (group.isStandaloneReasoning) reasons.add("reasoning");
  return reasons;
}

export function computeGroupPinReasons(
  groups: readonly ShallowGroup[],
  referenceEdges: readonly ReferenceEdge[]
): Map<number, Set<HistoryPinReason>> {
  const pinMap = new Map<number, Set<HistoryPinReason>>();
  let latestUser: number | null = null;
  for (const group of groups) {
    if (group.isRealUser) latestUser = group.index;
    pinMap.set(group.index, intrinsicPinReasons(group));
  }
  if (latestUser !== null) (pinMap.get(latestUser) as Set<HistoryPinReason>).add("latestUser");
  if (groups.length > 0) {
    (pinMap.get(groups[groups.length - 1].index) as Set<HistoryPinReason>).add("lastGroup");
  }

  const pairs = referenceEdges.map(
    (edge) => [edge.sourceGroup, edge.targetGroup] as [number, number]
  );
  const { sourcePins, targetPins } = computeReferenceClosurePins(pairs);
  for (const groupIndex of sourcePins) {
    if (!pinMap.has(groupIndex)) pinMap.set(groupIndex, new Set());
    (pinMap.get(groupIndex) as Set<HistoryPinReason>).add("referenceSource");
  }
  for (const groupIndex of targetPins) {
    if (!pinMap.has(groupIndex)) pinMap.set(groupIndex, new Set());
    (pinMap.get(groupIndex) as Set<HistoryPinReason>).add("reference");
  }
  return pinMap;
}

export function countPins(pinMap: Map<number, Set<HistoryPinReason>>): {
  pinnedGroups: number;
  pinReasonCounts: Partial<Record<HistoryPinReason, number>>;
} {
  const pinReasonCounts: Partial<Record<HistoryPinReason, number>> = {};
  let pinnedGroups = 0;
  for (const reason of PIN_REASONS) pinReasonCounts[reason] = 0;
  for (const reasons of pinMap.values()) {
    if (reasons.size > 0) pinnedGroups += 1;
    for (const reason of reasons) {
      pinReasonCounts[reason] = (pinReasonCounts[reason] ?? 0) + 1;
    }
  }
  return { pinnedGroups, pinReasonCounts };
}

export function windowPinEntries(
  pinMap: Map<number, Set<HistoryPinReason>>,
  windowStart: number | null,
  windowEnd: number | null
): PinEntry[] {
  const pairs: Array<[string, number]> = [];
  if (windowStart !== null && windowEnd !== null) {
    for (let index = windowStart; index <= windowEnd; index += 1) {
      const reasons = pinMap.get(index);
      if (!reasons) continue;
      for (const reason of reasons) pairs.push([reason, index]);
    }
  }
  return canonicalizePinEntries(pairs);
}
