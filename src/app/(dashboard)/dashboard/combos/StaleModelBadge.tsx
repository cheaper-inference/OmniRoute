"use client";

import { buildHiddenModelSet, isHiddenComboStep } from "@/lib/combos/hiddenComboMemberMark";
import { getComboModelString } from "@/lib/combos/steps";
import Badge from "@/shared/components/Badge";

/**
 * #13505: combo steps pinned to a model the provider's live catalog no longer
 * lists. The refs come from `staleComboRefs` on /api/combos/builder/options.
 */
export function buildStaleModelSet(refs: unknown): Set<string> {
  const models = new Set<string>();
  if (!Array.isArray(refs)) return models;
  for (const ref of refs) {
    const model = (ref as { model?: unknown } | null)?.model;
    if (typeof model === "string" && model) models.add(model);
  }
  return models;
}

/** Staleness is a property of the model, so any explicit step using it matches. */
export function isStaleComboStep(entry: unknown, staleModels: Set<string>): boolean {
  if (staleModels.size === 0) return false;
  const kind = (entry as { kind?: unknown } | null)?.kind;
  if (kind !== undefined && kind !== "model") return false;
  const model = getComboModelString(entry);
  return Boolean(model && staleModels.has(model));
}

export function StaleModelBadge({ label }: { label: string }) {
  return (
    <Badge variant="warning" size="sm" icon="warning" title={label} className="shrink-0">
      {label}
    </Badge>
  );
}

export function HiddenModelBadge({ label }: { label: string }) {
  return (
    <Badge variant="info" size="sm" icon="visibility_off" title={label} className="shrink-0">
      {label}
    </Badge>
  );
}

/** Per-step mark for a member the operator hid. Absent when the step is visible. */
export function HiddenComboStepBadge({
  entry,
  hiddenModels,
  label,
}: {
  entry: unknown;
  hiddenModels: Set<string>;
  label: string;
}) {
  if (!isHiddenComboStep(entry, hiddenModels)) return null;
  return <HiddenModelBadge label={label} />;
}

export function BatchOnlyComboStepBadge({
  entry,
  batchOnlyModels,
  label,
  hint,
}: {
  entry: unknown;
  batchOnlyModels: Set<string>;
  label: string;
  hint: string;
}) {
  if (!isHiddenComboStep(entry, batchOnlyModels)) return null;
  return (
    <Badge variant="warning" size="sm" icon="schedule" title={hint} className="shrink-0">
      {label}
    </Badge>
  );
}

export { buildHiddenModelSet };
