type JsonRecord = Record<string, unknown>;
export type TextBlockOrder = "type-first" | "text-first";

const STABLE_BLOCK_FIELDS = ["system", "tools"] as const;
export const UNMAPPED_CACHE_MARKERS = Symbol("unmapped cache markers");

function asRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

function withoutMarker(record: JsonRecord): JsonRecord {
  if (!Object.hasOwn(record, "cache_control")) return record;
  const { cache_control: _marker, ...rest } = record;
  return rest;
}

function singleTextBlock(
  content: unknown
): { text: string; order: TextBlockOrder; block: JsonRecord } | null {
  if (!Array.isArray(content) || content.length !== 1) return null;
  const block = asRecord(content[0]);
  if (!block || block.type !== "text" || typeof block.text !== "string") return null;
  const proto = Object.getPrototypeOf(block);
  if (proto !== Object.prototype && proto !== null) return null;
  const keys = Object.keys(block).filter((key) => key !== "cache_control");
  if (keys.length !== 2 || !keys.includes("type") || !keys.includes("text")) return null;
  return { block, text: block.text, order: keys[0] === "type" ? "type-first" : "text-first" };
}

/** Record only the shape of an unchanged text block, so replay need not retain its text. */
export function itemTextBlockOrder(value: unknown): TextBlockOrder | undefined {
  const item = asRecord(value);
  return typeof item?.role === "string" ? singleTextBlock(item.content)?.order : undefined;
}

/** Plain strings and bare one-block arrays have the same identity but different wire shapes. */
export function formatItemTextContent(value: unknown, order?: TextBlockOrder): unknown {
  const item = asRecord(value);
  if (!item || typeof item.role !== "string") return value;
  const current = singleTextBlock(item.content);
  if (current?.order === order) return value;
  const text = typeof item.content === "string" ? item.content : current?.text;
  if (text === undefined) return value;
  if (order === undefined) return item.content === text ? value : { ...item, content: text };
  const block = order === "type-first" ? { type: "text", text } : { text, type: "text" };
  return { ...item, content: [block] };
}

function mapBlocks(
  value: unknown,
  transform: (block: JsonRecord, index: number) => JsonRecord
): unknown {
  if (!Array.isArray(value)) return value;
  let changed: unknown[] | undefined;
  for (let index = 0; index < value.length; index++) {
    const block = asRecord(value[index]);
    if (!block) continue;
    const next = transform(block, index);
    if (next === block) continue;
    changed ??= value.slice();
    changed[index] = next;
  }
  return changed ?? value;
}

export function withoutItemCacheMarkers(value: unknown): unknown {
  const item = asRecord(value);
  if (!item) return value;
  const stripped = withoutMarker(item);
  const content = mapBlocks(item.content, withoutMarker);
  return content === item.content ? stripped : { ...stripped, content };
}

/** Strip protocol metadata only. A tool's nested schema and arguments are actual input. */
export function withoutStableFieldCacheMarkers(fields: JsonRecord): JsonRecord {
  let stripped = fields;
  for (const field of STABLE_BLOCK_FIELDS) {
    const blocks = mapBlocks(fields[field], withoutMarker);
    if (blocks !== fields[field]) stripped = { ...stripped, [field]: blocks };
  }
  return stripped;
}

export function withoutVariantCacheMarkers(value: unknown): unknown {
  const variant = asRecord(value);
  if (!variant) return value;
  const stripped = withoutStableFieldCacheMarkers(withoutMarker(variant));
  const prefix = asRecord(variant.cachePrefix);
  if (!prefix) return stripped;
  const cachePrefix = withoutStableFieldCacheMarkers(withoutMarker(prefix));
  return cachePrefix === prefix ? stripped : { ...stripped, cachePrefix };
}

function withCurrentMarker(target: JsonRecord, source: JsonRecord | null): JsonRecord {
  const marker = source?.cache_control;
  if (marker === undefined) return withoutMarker(target);
  if (marker === target.cache_control) return target;
  const record = asRecord(marker);
  return { ...target, cache_control: record ? { ...record } : marker };
}

function sameBlockSlot(target: JsonRecord | null, source: JsonRecord): boolean {
  return (
    target !== null &&
    target.type === source.type &&
    target.name === source.name &&
    asRecord(target.function)?.name === asRecord(source.function)?.name &&
    target.id === source.id &&
    target.tool_use_id === source.tool_use_id
  );
}

/** A compressor can append a block, but cannot remove a current marker's slot on replay. */
function withCurrentBlockMarkers(target: unknown, source: unknown): unknown {
  const sourceBlocks = Array.isArray(source) ? source : [];
  const targetBlocks = Array.isArray(target) ? target : [];
  for (let index = 0; index < sourceBlocks.length; index++) {
    const block = asRecord(sourceBlocks[index]);
    if (
      block &&
      block.cache_control !== undefined &&
      !sameBlockSlot(asRecord(targetBlocks[index]), block)
    ) {
      return UNMAPPED_CACHE_MARKERS;
    }
  }
  return mapBlocks(target, (block, index) =>
    withCurrentMarker(block, asRecord(sourceBlocks[index]))
  );
}

function withCurrentTextBlockMarker(target: unknown, source: unknown): unknown {
  if (typeof target === "string") {
    const raw = singleTextBlock(source)?.block;
    if (raw?.cache_control !== undefined)
      return [withCurrentMarker({ type: "text", text: target }, raw)];
  }
  return withCurrentBlockMarkers(target, source);
}

export function withCurrentItemCacheMarkers(value: unknown, source: unknown): unknown {
  const target = asRecord(value);
  const raw = asRecord(source);
  if (
    raw?.cache_control !== undefined &&
    (!target || target.role !== raw.role || target.type !== raw.type)
  ) {
    return UNMAPPED_CACHE_MARKERS;
  }
  const content = withCurrentTextBlockMarker(target?.content, raw?.content);
  if (content === UNMAPPED_CACHE_MARKERS) return UNMAPPED_CACHE_MARKERS;
  if (!target) return value;
  const restored = withCurrentMarker(target, raw);
  return content === target.content ? restored : { ...restored, content };
}

export function withCurrentStableFieldCacheMarkers(
  fields: JsonRecord,
  source: JsonRecord
): JsonRecord | null {
  let restored = fields;
  for (const field of STABLE_BLOCK_FIELDS) {
    const blocks = withCurrentBlockMarkers(fields[field], source[field]);
    if (blocks === UNMAPPED_CACHE_MARKERS) return null;
    if (blocks !== fields[field]) restored = { ...restored, [field]: blocks };
  }
  return restored;
}

function isHourlyMarker(value: unknown): boolean {
  return asRecord(asRecord(value)?.cache_control)?.ttl === "1h";
}

function hasHourlyBlockMarker(value: unknown): boolean {
  return Array.isArray(value) && value.some(isHourlyMarker);
}

export function hasHourlyRequestCacheMarker(body: JsonRecord, items: unknown[]): boolean {
  return (
    isHourlyMarker(body) ||
    STABLE_BLOCK_FIELDS.some((field) => hasHourlyBlockMarker(body[field])) ||
    items.some((item) => isHourlyMarker(item) || hasHourlyBlockMarker(asRecord(item)?.content))
  );
}
