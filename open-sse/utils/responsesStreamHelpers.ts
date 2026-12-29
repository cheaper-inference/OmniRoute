type JsonRecord = Record<string, unknown>;

export function stringifyIdValue(value: unknown): string | null {
  return value === null || value === undefined ? null : String(value);
}

function normalizeResponsesOutputItemIds(item: unknown): unknown {
  if (!item || typeof item !== "object" || Array.isArray(item)) {
    return item;
  }

  const record = item as JsonRecord;
  let changed = false;
  const normalized = { ...record };

  const id = stringifyIdValue(record.id);
  if (id !== null && record.id !== id) {
    normalized.id = id;
    changed = true;
  }

  const callId = stringifyIdValue(record.call_id);
  if (callId !== null && record.call_id !== callId) {
    normalized.call_id = callId;
    changed = true;
  }

  return changed ? normalized : item;
}

function normalizeNestedResponseIds(response: JsonRecord): JsonRecord {
  let changed = false;
  const normalized = { ...response };
  const responseId = stringifyIdValue(response.id);
  if (responseId !== null && response.id !== responseId) {
    normalized.id = responseId;
    changed = true;
  }
  if (Array.isArray(response.output)) {
    const originalOutput: unknown[] = response.output;
    const output = originalOutput.map(normalizeResponsesOutputItemIds);
    if (output.some((item, index) => item !== originalOutput[index])) {
      normalized.output = output;
      changed = true;
    }
  }
  return changed ? normalized : response;
}

export function normalizeResponsesSseIds(payload: JsonRecord): boolean {
  let changed = false;

  for (const key of ["response_id", "item_id", "call_id"] as const) {
    const value = stringifyIdValue(payload[key]);
    if (value !== null && payload[key] !== value) {
      payload[key] = value;
      changed = true;
    }
  }

  if (payload.item && typeof payload.item === "object" && !Array.isArray(payload.item)) {
    const normalizedItem = normalizeResponsesOutputItemIds(payload.item);
    if (normalizedItem !== payload.item) {
      payload.item = normalizedItem;
      changed = true;
    }
  }

  if (
    payload.response &&
    typeof payload.response === "object" &&
    !Array.isArray(payload.response)
  ) {
    const response = payload.response as JsonRecord;
    const normalizedResponse = normalizeNestedResponseIds(response);
    if (normalizedResponse !== response) {
      payload.response = normalizedResponse;
      changed = true;
    }
  }

  return changed;
}

function buildResponsesOutputItemKey(item: unknown): string | null {
  if (!item || typeof item !== "object" || Array.isArray(item)) {
    return null;
  }

  const record = item as JsonRecord;
  const type = typeof record.type === "string" ? record.type : "";
  const id = stringifyIdValue(record.id) ?? "";
  const callId = stringifyIdValue(record.call_id) ?? "";
  const outputIndex = typeof record.output_index === "number" ? record.output_index : "";
  const name = typeof record.name === "string" ? record.name : "";

  if (!type && !id && !callId) {
    return null;
  }

  return `${type}:${id}:${callId}:${outputIndex}:${name}`;
}

// Module-level Map reused across calls to avoid allocation per event
const _seenResponsesKeyIndex = new Map<string, number>();

function isPlainRecord(value: unknown): value is JsonRecord {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function shouldReplaceResponsesOutputItem(existingItem: unknown, nextItem: unknown): boolean {
  // #20066 — the backfill buffer only ever needs to merge duplicate
  // `function_call` items (arguments streamed before `output_item.done` or the
  // terminal snapshot). Other item types are complete when they arrive: a
  // second `output_item.done` for the same `reasoning`/`message` key can carry
  // less detail (e.g. missing `encrypted_content`/`content`) and must keep the
  // copy already in the buffer.
  if (!isPlainRecord(nextItem) || nextItem.type !== "function_call") return false;
  if (!isPlainRecord(existingItem)) return true;
  if (existingItem.type !== "function_call") return false;
  if (existingItem.status === "completed") {
    return nextItem.status === "completed";
  }
  return true;
}

function upsertResponsesOutputItem(target: unknown[], item: unknown) {
  const key = buildResponsesOutputItemKey(item);
  const existingIndex = key ? _seenResponsesKeyIndex.get(key) : undefined;
  if (existingIndex !== undefined) {
    if (shouldReplaceResponsesOutputItem(target[existingIndex], item)) {
      target[existingIndex] = item;
    }
    return;
  }

  const index = target.length;
  target.push(item);
  if (key) {
    _seenResponsesKeyIndex.set(key, index);
  }
}

export function markPendingResponsesFunctionCallsCompleted(
  items: Iterable<JsonRecord>,
  existingOutputItems?: readonly unknown[]
): JsonRecord[] {
  // #20066 — a pending call promoted at `response.completed` must never
  // overwrite a copy that the terminal snapshot (or an earlier event) already
  // placed in the buffer, even when that copy has no `status` field. The
  // buffered item is authoritative: it carries the final arguments.
  const existingKeys = new Set<string>();
  if (Array.isArray(existingOutputItems)) {
    for (const existing of existingOutputItems) {
      if (!isPlainRecord(existing)) continue;
      const key = buildResponsesOutputItemKey(existing);
      if (key) existingKeys.add(key);
    }
  }
  const list: JsonRecord[] = [];
  for (const item of items) {
    const key = buildResponsesOutputItemKey(item);
    if (key && existingKeys.has(key)) continue;
    if (item.status === "in_progress") {
      item.status = "completed";
    }
    list.push(item);
  }
  return list;
}

export function pushUniqueResponsesOutputItems(target: unknown[], items: readonly unknown[]) {
  // Clear the reused Map instead of allocating a new one
  _seenResponsesKeyIndex.clear();

  for (let i = 0; i < target.length; i++) {
    const key = buildResponsesOutputItemKey(target[i]);
    if (key && !_seenResponsesKeyIndex.has(key)) {
      _seenResponsesKeyIndex.set(key, i);
    }
  }

  for (const item of items) {
    upsertResponsesOutputItem(target, item);
  }
}

/**
 * #10156 — strip items matched by `isCommentaryItem` (the same predicate used
 * to drop live commentary-phase SSE frames, #6199) from a terminal event's
 * output array before it is forwarded or buffered for backfill. Upstreams may
 * echo an already-dropped commentary item back inside a non-empty terminal
 * `output` array; without this, the live stream and the terminal snapshot
 * silently disagree about what the client actually saw.
 */
export function filterResponsesCommentaryFromItems(
  items: readonly unknown[],
  isCommentaryItem: (item: unknown) => boolean
): { items: unknown[]; changed: boolean } {
  let changed = false;
  const filtered = items.filter((item) => {
    if (isCommentaryItem(item)) {
      changed = true;
      return false;
    }
    return true;
  });
  return { items: filtered, changed };
}

export function backfillResponsesCompletedOutput(
  parsed: unknown,
  collectedItems: readonly unknown[]
): boolean {
  if (!collectedItems.length) return false;
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return false;
  const obj = parsed as Record<string, unknown>;
  if (obj.type !== "response.completed") return false;
  const resp = obj.response;
  if (!resp || typeof resp !== "object" || Array.isArray(resp)) return false;
  const r = resp as Record<string, unknown>;
  const existing = r.output;
  if (Array.isArray(existing) && existing.length > 0) return false;
  r.output = collectedItems.slice();
  return true;
}

/**
 * Counters inside the usage details objects, as [field, required, optional]. Codex reads
 * them as integers: a present details object must carry its required counter, and an
 * explicit null in any of them fails the whole terminal event (#19320).
 */
const RESPONSES_USAGE_DETAIL_COUNTERS: Array<[string, string[], string[]]> = [
  ["input_tokens_details", ["cached_tokens"], ["cache_write_tokens", "cache_creation_tokens"]],
  ["output_tokens_details", ["reasoning_tokens"], []],
];

function finiteUsageNumber(value: unknown): number | null {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : null;
}

/**
 * Coerce the known counters of the usage details objects to integers, writing a copy into
 * `normalized` only when something changed. Upstream detail objects are never mutated, and
 * a details field that is absent or not an object (including an explicit
 * `input_tokens_details: null`) is deliberately left untouched.
 */
function normalizeUsageDetailCounters(current: JsonRecord, normalized: JsonRecord): boolean {
  let changed = false;
  for (const [field, required, optional] of RESPONSES_USAGE_DETAIL_COUNTERS) {
    const details = current[field];
    if (!details || typeof details !== "object" || Array.isArray(details)) continue;
    const source = details as JsonRecord;
    const fixed: JsonRecord = { ...source };
    for (const key of required) fixed[key] = finiteUsageNumber(source[key]) ?? 0;
    for (const key of optional.filter((name) => name in source)) {
      fixed[key] = finiteUsageNumber(source[key]) ?? 0;
    }
    if (Object.keys(fixed).some((key) => fixed[key] !== source[key])) {
      normalized[field] = fixed;
      changed = true;
    }
  }
  return changed;
}

/**
 * Keep the terminal Responses payload compatible with strict clients such as Codex.
 * Upstreams may expose only input/output counts (or omit usage entirely), while the
 * client deserializer requires all three canonical token fields and integer counters
 * in the details objects.
 */
export function normalizeResponsesCompletedUsage(parsed: unknown): boolean {
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return false;
  const obj = parsed as JsonRecord;
  if (obj.type !== "response.completed") return false;
  if (!obj.response || typeof obj.response !== "object" || Array.isArray(obj.response)) {
    return false;
  }

  const response = obj.response as JsonRecord;
  const current =
    response.usage && typeof response.usage === "object" && !Array.isArray(response.usage)
      ? (response.usage as JsonRecord)
      : {};
  const inputTokens =
    finiteUsageNumber(current.input_tokens) ?? finiteUsageNumber(current.prompt_tokens) ?? 0;
  const outputTokens =
    finiteUsageNumber(current.output_tokens) ?? finiteUsageNumber(current.completion_tokens) ?? 0;
  const totalTokens = finiteUsageNumber(current.total_tokens) ?? inputTokens + outputTokens;

  const normalized: JsonRecord = {
    ...current,
    input_tokens: inputTokens,
    output_tokens: outputTokens,
  };
  normalized.total_tokens = totalTokens;
  const totalsChanged =
    !response.usage ||
    current.input_tokens !== inputTokens ||
    current.output_tokens !== outputTokens ||
    current.total_tokens !== totalTokens;
  const detailsChanged = normalizeUsageDetailCounters(current, normalized);
  response.usage = normalized;
  return totalsChanged || detailsChanged;
}

const RESPONSES_LIFECYCLE_EVENT_TYPES = new Set([
  "response.created",
  "response.in_progress",
  "response.completed",
]);

export function stripResponsesLifecycleEcho(parsed: unknown): boolean {
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return false;
  const obj = parsed as Record<string, unknown>;
  if (typeof obj.type !== "string" || !RESPONSES_LIFECYCLE_EVENT_TYPES.has(obj.type)) {
    return false;
  }
  const resp = obj.response;
  if (!resp || typeof resp !== "object" || Array.isArray(resp)) return false;
  const r = resp as Record<string, unknown>;
  let changed = false;
  if ("instructions" in r) {
    delete r.instructions;
    changed = true;
  }
  // Preserve tools on the terminal snapshot: response.completed is what
  // Codex CLI rebuilds its tool list from (#8990). Same special-case as
  // backfillResponsesCompletedOutput. Still stripped on created/in_progress.
  if (obj.type !== "response.completed" && "tools" in r) {
    delete r.tools;
    changed = true;
  }
  return changed;
}
