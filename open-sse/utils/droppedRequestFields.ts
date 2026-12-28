/**
 * Request fields the executor removed before a retry (reactive 400/422 field downgrade,
 * auto-learn, thinking downgrade). Kept per upstream Response so the response header
 * builders can tell the caller which fields the upstream never received.
 */
const droppedByResponse = new WeakMap<object, readonly string[]>();

/** Field names only: letters, digits and the separators a JSON path uses. */
const SAFE_FIELD_NAME = /^[A-Za-z0-9_.*[\]-]{1,128}$/;
const MAX_FIELDS = 32;

export function recordDroppedRequestFields(
  response: Response | null | undefined,
  fields: Iterable<string>
): void {
  if (!response) return;
  const list = [...fields];
  if (list.length === 0) return;
  droppedByResponse.set(response, list);
  droppedByResponse.set(response.headers, list);
}

export function getDroppedRequestFields(
  source: Response | Headers | null | undefined
): readonly string[] {
  if (!source || typeof source !== "object") return [];
  return droppedByResponse.get(source) ?? [];
}

/** Carry the dropped fields to a Response that re-wraps `source` (see inheritEmptyTurnPolicy). */
export function inheritDroppedRequestFields(source: Response, target: Response): Response {
  const fields = droppedByResponse.get(source);
  if (fields && source !== target) {
    droppedByResponse.set(target, fields);
    droppedByResponse.set(target.headers, fields);
  }
  return target;
}

/** Header value: sorted, de-duplicated field names; null when nothing was dropped. */
export function formatDroppedRequestFields(fields: readonly string[]): string | null {
  const names = [...new Set(fields.filter((field) => SAFE_FIELD_NAME.test(field)))]
    .sort((a, b) => a.localeCompare(b))
    .slice(0, MAX_FIELDS);
  return names.length > 0 ? names.join(", ") : null;
}
