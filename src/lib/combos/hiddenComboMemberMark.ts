import { getComboModelString } from "./steps";

/**
 * Editor-side view of hidden combo members. The set is computed from the read
 * API (`hiddenMembers` / `hiddenComboRefs`); nothing here is persisted.
 */
export function buildHiddenModelSet(refs: unknown, endpoint = "chat"): Set<string> {
  const models = new Set<string>();
  if (!Array.isArray(refs)) return models;
  const entries: readonly unknown[] = refs;
  for (const ref of entries) {
    const model = hiddenModelOnEndpoint(ref, endpoint);
    if (model) models.add(model);
  }
  return models;
}

/** Explicit model steps only. Combo refs and provider wildcards stay unmarked. */
export function isHiddenComboStep(entry: unknown, hiddenModels: Set<string>): boolean {
  if (hiddenModels.size === 0) return false;
  const kind = (entry as { kind?: unknown } | null)?.kind;
  if (kind !== undefined && kind !== "model") return false;
  const model = getComboModelString(entry);
  return Boolean(model && hiddenModels.has(model));
}

function isReferenceObject(value: unknown): value is { model?: unknown; endpoint?: unknown } {
  return value !== null && typeof value === "object";
}

function hiddenModelOnEndpoint(record: unknown, endpoint: string): string | null {
  if (!isReferenceObject(record)) return null;
  const refEndpoint =
    typeof record.endpoint === "string" && record.endpoint ? record.endpoint : "chat";
  if (refEndpoint !== endpoint) return null;
  return typeof record.model === "string" && record.model ? record.model : null;
}
