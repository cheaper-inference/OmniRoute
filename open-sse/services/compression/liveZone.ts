import { jsonSha256 } from "../../utils/jsonHash.ts";
import { logger } from "../../utils/logger.ts";
import {
  UNMAPPED_CACHE_MARKERS,
  formatItemTextContent,
  hasHourlyRequestCacheMarker,
  itemTextBlockOrder,
  withCurrentItemCacheMarkers,
  withCurrentStableFieldCacheMarkers,
  withoutItemCacheMarkers,
  withoutStableFieldCacheMarkers,
  withoutVariantCacheMarkers,
} from "./liveZoneMarkers.ts";
import type { TextBlockOrder } from "./liveZoneMarkers.ts";
import { estimateCompressionTokens } from "./stats.ts";
import type { CompressionResult, CompressionStats } from "./types.ts";

export interface LiveZoneOptions {
  principalId?: string;
  sessionId?: string;
  variant: unknown;
  ttlMinutes?: number;
  /** Protect upstream implicit caches: a cold/mismatched prefix is sent unchanged. */
  preserveRawPrefixOnMiss?: boolean;
}

type PrefixPatch =
  { index: number; value: unknown } | { index: number; textBlockOrder: TextBlockOrder };

interface LiveZoneEntry {
  rawItemDigests: string[];
  rawStableFieldsDigest: string;
  /** Null when the raw-prefix policy keeps stable fields from the current request. */
  transformedStableFields: Record<string, unknown> | null;
  stats: CompressionStats | null;
  patches: PrefixPatch[];
  expiresAt: number;
  bytes: number;
}

interface LiveZoneContext {
  field: "messages" | "input";
  key: string;
  rawItems: unknown[];
  rawItemDigests: string[];
  rawStableFieldsDigest: string;
  ttlMs: number;
  now: number;
}

const MAX_ENTRIES = 100;
const MAX_ENTRY_BYTES = 8 * 1024 * 1024;
const MAX_TOTAL_BYTES = 64 * 1024 * 1024;
const DIGEST_BYTES = 64;
const DEFAULT_TTL_MINUTES = 5;
const MAX_TTL_MINUTES = 60;
const STABLE_PREFIX_FIELDS = [
  "system",
  "systemInstruction",
  "system_instruction",
  "instructions",
  "tools",
  "tool_choice",
] as const;

const entries = new Map<string, LiveZoneEntry>();
const log = logger("LIVE_ZONE");
let totalBytes = 0;

function serialize(value: unknown): string | null {
  try {
    const serialized = JSON.stringify(value);
    return typeof serialized === "string" ? serialized : null;
  } catch {
    return null;
  }
}

function digest(value: unknown): string | null {
  // jsonSha256 computes sha256hex(JSON.stringify(value)) WITHOUT materializing the
  // multi-MB string, avoiding the #7847 OOM-class transient on large tool-message
  // items (e.g. base64 screenshots). Throws on non-serializable values, matching
  // the previous JSON.stringify behavior which the caller treats as a miss.
  try {
    return jsonSha256(value);
  } catch {
    return null;
  }
}

function digestItem(value: unknown): string | null {
  return digest(formatItemTextContent(withoutItemCacheMarkers(value)));
}

function cloneItems(items: unknown[]): unknown[] | null {
  try {
    return structuredClone(items);
  } catch {
    const serialized = serialize(items);
    if (serialized === null) return null;
    try {
      return JSON.parse(serialized) as unknown[];
    } catch {
      return null;
    }
  }
}

function cloneValue<T>(value: T): T | null {
  try {
    return structuredClone(value);
  } catch {
    const serialized = serialize(value);
    if (serialized === null) return null;
    try {
      return JSON.parse(serialized) as T;
    } catch {
      return null;
    }
  }
}

function pickStableFields(body: Record<string, unknown>): Record<string, unknown> {
  const fields: Record<string, unknown> = {};
  for (const field of STABLE_PREFIX_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(body, field)) fields[field] = body[field];
  }
  return fields;
}

function sequenceField(body: Record<string, unknown>): "messages" | "input" | null {
  if (Array.isArray(body.messages)) return "messages";
  if (Array.isArray(body.input)) return "input";
  return null;
}

function isClaudeResult(block: unknown): block is Record<string, unknown> {
  return (
    !!block &&
    typeof block === "object" &&
    (block as Record<string, unknown>).type === "tool_result"
  );
}

function claudeResults(item: Record<string, unknown>) {
  return item.role === "user" && Array.isArray(item.content)
    ? item.content.filter(isClaudeResult)
    : [];
}

function isToolOutputItem(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    item.role === "tool" ||
    item.role === "function" ||
    item.role === "tool_result" ||
    item.type === "function_call_output" ||
    item.type === "local_shell_call_output" ||
    item.type === "apply_patch_call_output" ||
    item.type === "computer_call_output" ||
    item.type === "tool_result" ||
    claudeResults(item).length > 0
  );
}

// Payload text may change, but role/type and all call linkage must retain their source slot.
function itemIdentity(value: unknown): string | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const item = value as Record<string, unknown>;
  const identity = Object.fromEntries(
    Object.entries(item).filter(
      ([key]) => key !== "content" && key !== "output" && key !== "cache_control"
    )
  );
  // A Claude user turn can mix several results with instructions. Only the result payloads may change.
  if (Array.isArray(item.content) && claudeResults(item).length) {
    identity.content = item.content.map((block) =>
      isClaudeResult(block) ? { ...block, content: undefined, cache_control: undefined } : block
    );
  }
  return digest(identity);
}

function toolLinks(value: unknown): string[] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return [];
  const item = value as Record<string, unknown>;
  const nested = claudeResults(item);
  if (nested.length) {
    const ids = nested.map((block) => block.tool_use_id);
    return ids.every((id) => typeof id === "string" && id) ? ids.map((id) => `call:${id}`) : [];
  }
  const link = item.tool_call_id ?? item.call_id ?? item.tool_use_id ?? item.id;
  if (typeof link === "string" && link.length > 0) return [`call:${link}`];
  return item.role === "function" && typeof item.name === "string" && item.name.length > 0
    ? [`function:${item.name}`]
    : [];
}

function makeKey(options: LiveZoneOptions, field: string): string | null {
  const principal = options.principalId?.trim();
  const session = options.sessionId?.trim();
  const variant = digest(withoutVariantCacheMarkers(options.variant));
  if (!principal || !session || !variant) return null;
  // A raw-prefix baseline must never reuse an older entry that transformed its prefix.
  return `${principal}:${session}:${field}:${variant}${options.preserveRawPrefixOnMiss ? ":raw-prefix" : ""}`;
}

function deleteEntry(key: string): void {
  const existing = entries.get(key);
  if (!existing) return;
  totalBytes -= existing.bytes;
  entries.delete(key);
}

function prune(now: number): void {
  for (const [key, entry] of entries) {
    if (now >= entry.expiresAt) deleteEntry(key);
  }
  while (entries.size > MAX_ENTRIES || totalBytes > MAX_TOTAL_BYTES) {
    const oldest = entries.keys().next().value as string | undefined;
    if (!oldest) break;
    deleteEntry(oldest);
  }
}

function exceedsEntryBudget(bytes: number): boolean {
  if (bytes <= MAX_ENTRY_BYTES) return false;
  log.debug("Skipped oversized LiveZone prefix", { bytes, limitBytes: MAX_ENTRY_BYTES });
  return true;
}

function makePrefixPatch(index: number, value: unknown, changed: boolean): PrefixPatch | undefined {
  if (changed) return { index, value };
  const textBlockOrder = itemTextBlockOrder(value);
  return textBlockOrder ? { index, textBlockOrder } : undefined;
}

function collectPatches(
  items: unknown[],
  rawItemDigests: string[],
  baseBytes: number
): { patches: PrefixPatch[]; bytes: number } | null {
  let bytes = baseBytes;
  const patches: PrefixPatch[] = [];
  for (let index = 0; index < items.length; index++) {
    const value = withoutItemCacheMarkers(items[index]);
    const itemDigest = digest(formatItemTextContent(value));
    if (!itemDigest) return null;
    const patch = makePrefixPatch(index, value, itemDigest !== rawItemDigests[index]);
    if (!patch) continue;
    const encoded = serialize(patch);
    if (encoded === null) return null;
    bytes += Buffer.byteLength(encoded, "utf8") + (patches.length === 0 ? 0 : 1);
    if (exceedsEntryBudget(bytes)) return null;
    const snapshot = cloneValue(patch);
    if (!snapshot) return null;
    patches.push(snapshot);
  }
  return { patches, bytes };
}

/**
 * Keep only transformed items. The rest can be replayed from the next request once its
 * prefix digests match. Account per patch so oversized entries never copy the whole history.
 */
function store(
  ctx: LiveZoneContext,
  result: CompressionResult,
  preserveRawPrefixOnMiss: boolean
): boolean {
  const items = result.body[ctx.field];
  // A pass that inserts or drops messages has no positional correspondence to replay.
  if (!Array.isArray(items) || items.length !== ctx.rawItemDigests.length) return false;
  const stableFields = preserveRawPrefixOnMiss
    ? null
    : withoutStableFieldCacheMarkers(pickStableFields(result.body));
  const metadata = { transformedStableFields: stableFields, stats: result.stats };
  const serialized = serialize({ ...metadata, patches: [] });
  if (serialized === null) return false;
  const baseBytes =
    Buffer.byteLength(serialized, "utf8") + (ctx.rawItemDigests.length + 1) * DIGEST_BYTES;
  if (exceedsEntryBudget(baseBytes)) return false;
  const retained = collectPatches(items, ctx.rawItemDigests, baseBytes);
  if (!retained) return false;
  const snapshot = cloneValue(metadata);
  if (!snapshot) return false;

  deleteEntry(ctx.key);
  entries.set(ctx.key, {
    ...snapshot,
    ...retained,
    rawItemDigests: ctx.rawItemDigests,
    rawStableFieldsDigest: ctx.rawStableFieldsDigest,
    expiresAt: ctx.now + ctx.ttlMs,
  });
  totalBytes += retained.bytes;
  prune(ctx.now);
  return true;
}

/** Store an unmodified first-seen prefix so later turns can compress only newly appended tools. */
function storeRawPrefix(body: Record<string, unknown>, ctx: LiveZoneContext): CompressionResult {
  const result: CompressionResult = { body, compressed: false, stats: null };
  // If even the digest/patch metadata exceeds the cap, still send the raw body.
  store(ctx, result, true);
  return result;
}

function hasExactRawPrefix(rawItemDigests: string[], entry: LiveZoneEntry): boolean {
  if (rawItemDigests.length < entry.rawItemDigests.length) return false;
  for (let index = 0; index < entry.rawItemDigests.length; index++) {
    if (rawItemDigests[index] !== entry.rawItemDigests[index]) return false;
  }
  return true;
}

function withLiveZoneStats(
  body: Record<string, unknown>,
  result: CompressionResult,
  frozenItems: number,
  liveItems: number
): CompressionResult {
  const originalTokens = estimateCompressionTokens(body);
  const compressedTokens = estimateCompressionTokens(result.body);
  const savingsPercent =
    originalTokens > 0
      ? Math.max(
          0,
          Math.round(((originalTokens - compressedTokens) / originalTokens) * 10000) / 100
        )
      : 0;
  const base = result.stats;
  const stats: CompressionStats = {
    ...(base ?? {
      techniquesUsed: [],
      mode: "stacked",
      timestamp: Date.now(),
    }),
    originalTokens,
    compressedTokens,
    savingsPercent,
    techniquesUsed: [...new Set([...(base?.techniquesUsed ?? []), "live-zone-prefix-reuse"])],
    liveZone: {
      cacheHit: true,
      frozenItems,
      liveItems,
    },
  };
  return {
    ...result,
    compressed: result.compressed || compressedTokens < originalTokens,
    stats,
  };
}

function hasGlobalHardBudget(variant: unknown): boolean {
  if (!variant || typeof variant !== "object") return false;
  const config = (variant as Record<string, unknown>).config;
  if (!config || typeof config !== "object") return false;
  const record = config as Record<string, unknown>;
  return record.targetTokens != null || record.targetRatio != null;
}

function resolveLiveZoneContext(
  body: Record<string, unknown>,
  options: LiveZoneOptions
): LiveZoneContext | null {
  const field = sequenceField(body);
  const key = field ? makeKey(options, field) : null;
  if (!field || !key) return null;

  const rawItems = body[field] as unknown[];
  const rawItemDigests = rawItems.map(digestItem);
  if (rawItemDigests.some((value) => value === null)) return null;
  const rawStableFieldsDigest = digest(withoutStableFieldCacheMarkers(pickStableFields(body)));
  if (!rawStableFieldsDigest) return null;
  const ttlMinutes = hasHourlyRequestCacheMarker(body, rawItems)
    ? MAX_TTL_MINUTES
    : Math.min(MAX_TTL_MINUTES, Math.max(1, options.ttlMinutes ?? DEFAULT_TTL_MINUTES));
  const now = Date.now();
  return {
    field,
    key,
    rawItems,
    rawItemDigests: rawItemDigests as string[],
    rawStableFieldsDigest,
    ttlMs: ttlMinutes * 60_000,
    now,
  };
}

async function compressAndStore(
  body: Record<string, unknown>,
  context: LiveZoneContext,
  compress: (body: Record<string, unknown>) => Promise<CompressionResult>
): Promise<CompressionResult> {
  const result = await compress(body);
  // Start the TTL when the entry is stored, not when the request arrived: a slow
  // compression would otherwise store an entry that is already near expiry (#20621).
  store({ ...context, now: Date.now() }, result, false);
  return result;
}

/**
 * A stacked-pipeline post-pass (e.g. the CCR marker-protocol instruction) may
 * prepend a single leading `system` note. That note is per-request protocol
 * state, not part of the frozen/live history, so it must NOT be carried into
 * the live copy-back (which is spliced into the final body after the frozen
 * prefix). When present, the rest of the sequence still aligns 1:1 with the
 * context, shifted by one. Returns that shift (0 or 1).
 */
function leadingNoteOffset(transformed: unknown[], contextItems: unknown[]): number {
  if (transformed.length !== contextItems.length + 1) return 0;
  const leading = transformed[0];
  if (
    leading &&
    typeof leading === "object" &&
    (leading as Record<string, unknown>).role === "system"
  ) {
    return 1;
  }
  return 0;
}

/**
 * True when the transformed sequence lines up 1:1 with the context (up to the
 * leading-note shift) and every live tool slot was actually rewritten with a
 * resolvable linkage. Any mismatch means the copy-back must fail open to the
 * raw live items.
 */
function transformedMatchesContext(
  transformed: unknown[],
  noteOffset: number,
  liveOffset: number,
  contextItems: unknown[],
  identities: Array<string | null>,
  liveToolIndexes: number[],
  originalToolDigests: Array<string | null>,
  liveToolLinks: string[][],
  toolLinkCounts: Map<string, number>
): boolean {
  if (transformed.length !== contextItems.length + noteOffset) return false;
  for (let index = 0; index < contextItems.length; index++) {
    const identity = identities[index];
    if (identity === null || identity !== itemIdentity(transformed[noteOffset + index])) {
      return false;
    }
  }
  // An unchanged live tool is fine; a rewritten one needs a resolvable,
  // unambiguous linkage to copy it back.
  return !liveToolIndexes.some((liveIndex, index) => {
    const ti = noteOffset + liveOffset + liveIndex;
    if (digestItem(transformed[ti]) === originalToolDigests[index]) return false;
    const links = liveToolLinks[index];
    return !links.length || links.some((link) => toolLinkCounts.get(link) !== 1);
  });
}

async function compressLiveToolOutputs(
  body: Record<string, unknown>,
  field: "messages" | "input",
  liveItems: unknown[],
  contextItems: unknown[],
  previousStats: CompressionStats | null,
  compress: (body: Record<string, unknown>) => Promise<CompressionResult>
): Promise<{ liveResult: CompressionResult; transformedLive: unknown[] } | null> {
  const transformedLive = cloneItems(liveItems);
  if (!transformedLive) return null;
  const liveToolIndexes = liveItems.flatMap((item, index) =>
    isToolOutputItem(item) ? [index] : []
  );
  if (liveToolIndexes.length === 0) {
    return { liveResult: { body, compressed: false, stats: previousStats }, transformedLive };
  }

  // Engines need assistant/instruction boundaries to distinguish completed history from
  // current observations. Context is read-only input: only live tool slots are copied back.
  const compressionItems = cloneItems(contextItems);
  if (!compressionItems) return null;
  const liveOffset = contextItems.length - liveItems.length;
  // Snapshot identities before invoking a callback that may mutate its cloned input in place.
  const identities = Array.from(contextItems, itemIdentity);
  const toolLinkCounts = new Map<string, number>();
  for (const item of contextItems) {
    if (!isToolOutputItem(item)) continue;
    for (const link of toolLinks(item))
      toolLinkCounts.set(link, (toolLinkCounts.get(link) ?? 0) + 1);
  }
  const originalToolDigests = liveToolIndexes.map((index) => digestItem(transformedLive[index]));
  const liveToolLinks = liveToolIndexes.map((index) => toolLinks(transformedLive[index]));
  const liveResult = await compress({ ...body, [field]: compressionItems });
  const transformed = liveResult.body[field];
  if (!Array.isArray(transformed)) {
    return { liveResult: { body, compressed: false, stats: null }, transformedLive };
  }

  const noteOffset = leadingNoteOffset(transformed, contextItems);
  if (
    !transformedMatchesContext(
      transformed,
      noteOffset,
      liveOffset,
      contextItems,
      identities,
      liveToolIndexes,
      originalToolDigests,
      liveToolLinks,
      toolLinkCounts
    )
  ) {
    return { liveResult: { body, compressed: false, stats: null }, transformedLive };
  }
  for (let index = 0; index < liveToolIndexes.length; index++) {
    const liveIndex = liveToolIndexes[index];
    const restored = withCurrentItemCacheMarkers(
      transformed[noteOffset + liveOffset + liveIndex],
      transformedLive[liveIndex]
    );
    if (restored !== UNMAPPED_CACHE_MARKERS) transformedLive[liveIndex] = restored;
  }
  return { liveResult, transformedLive };
}

/** Rebuild only changed slots; unchanged source items retain their verified bytes. */
function restoreFrozenItem(
  raw: unknown,
  patch: PrefixPatch | undefined,
  preserveRaw: boolean
): unknown {
  if (patch && "value" in patch) {
    const snapshot = preserveRaw ? cloneValue(patch) : patch;
    return snapshot ? withCurrentItemCacheMarkers(snapshot.value, raw) : UNMAPPED_CACHE_MARKERS;
  }
  const order = patch && "textBlockOrder" in patch ? patch.textBlockOrder : undefined;
  const shaped = formatItemTextContent(raw, order);
  return shaped === raw ? raw : withCurrentItemCacheMarkers(shaped, raw);
}

function restoreFrozenPrefix(
  rawItems: unknown[],
  previous: LiveZoneEntry
): { items: unknown[]; changed: boolean } | null {
  if (rawItems.length < previous.rawItemDigests.length) return null;
  const frozenPrefix = rawItems.slice(0, previous.rawItemDigests.length);
  const preserveRaw = previous.transformedStableFields === null;
  let patchIndex = 0;
  let changed = false;
  for (let index = 0; index < frozenPrefix.length; index++) {
    const nextPatch = previous.patches[patchIndex];
    const patch = nextPatch?.index === index ? nextPatch : undefined;
    if (patch) patchIndex++;
    const raw = frozenPrefix[index];
    const restored = restoreFrozenItem(raw, patch, preserveRaw);
    if (restored === UNMAPPED_CACHE_MARKERS) return null;
    changed ||= restored !== raw && digest(restored) !== digest(raw);
    frozenPrefix[index] = restored;
  }
  const items = preserveRaw ? frozenPrefix : cloneItems(frozenPrefix);
  return items ? { items, changed } : null;
}

/** Keep the last assistant turn as read-only context for new tool outputs. */
function findLiveContextStart(rawItems: unknown[], frozenItems: number): number {
  for (let index = frozenItems - 1; index >= 0; index--) {
    const item = rawItems[index];
    if (
      item &&
      typeof item === "object" &&
      (item as Record<string, unknown>).role === "assistant"
    ) {
      return index;
    }
  }
  return frozenItems;
}

/** Freeze the raw tail if its transformed patches cannot be retained. */
function retainReusedLivePrefix(
  context: LiveZoneContext,
  previous: LiveZoneEntry,
  result: CompressionResult,
  preserveRawPrefixOnMiss: boolean,
  rawTailFallback: () => CompressionResult
): CompressionResult {
  if (entries.get(context.key) !== previous) return rawTailFallback();
  const now = Date.now();
  // An unmarked replay must not cut short a lifetime established by an earlier request.
  const ttlMs = Math.max(context.ttlMs, previous.expiresAt - now);
  const updatedContext = { ...context, now, ttlMs };
  if (store(updatedContext, result, preserveRawPrefixOnMiss)) return result;

  const fallback = rawTailFallback();
  if (!store(updatedContext, fallback, preserveRawPrefixOnMiss)) deleteEntry(context.key);
  return fallback;
}

async function reuseLiveZoneEntry(
  body: Record<string, unknown>,
  context: LiveZoneContext,
  previous: LiveZoneEntry,
  compress: (body: Record<string, unknown>) => Promise<CompressionResult>,
  preserveRawPrefixOnMiss = false
): Promise<CompressionResult> {
  const fallback = () => (preserveRawPrefixOnMiss ? storeRawPrefix(body, context) : compress(body));
  entries.delete(context.key);
  entries.set(context.key, previous);

  const frozenItems = previous.rawItemDigests.length;
  const liveItems = context.rawItems.slice(frozenItems);
  const restoredPrefix = restoreFrozenPrefix(context.rawItems, previous);
  if (!restoredPrefix) return fallback();
  const { items: frozenPrefix } = restoredPrefix;
  const rawStableFields = pickStableFields(body);
  const stableFields = cloneValue(
    withCurrentStableFieldCacheMarkers(
      previous.transformedStableFields ?? rawStableFields,
      rawStableFields
    )
  );
  if (!stableFields) return fallback();
  // Dispatchers use compressed to decide whether to send the restored wire body.
  const prefixChanged =
    restoredPrefix.changed ||
    (previous.transformedStableFields !== null && digest(stableFields) !== digest(rawStableFields));
  // The latest assistant may already be frozen (including on consecutive/parallel results).
  // Carry its raw tail as engine context, but never replace its cached transformation.
  const contextStart = findLiveContextStart(context.rawItems, frozenItems);
  const live = await compressLiveToolOutputs(
    body,
    context.field,
    liveItems,
    context.rawItems.slice(contextStart),
    previous.stats,
    compress
  );
  if (!live) return fallback();
  const combinedBody = {
    ...live.liveResult.body,
    ...stableFields,
    [context.field]: [...frozenPrefix, ...live.transformedLive],
  };
  const combinedResult = withLiveZoneStats(
    body,
    {
      ...live.liveResult,
      body: combinedBody,
      compressed: live.liveResult.compressed || prefixChanged,
    },
    frozenItems,
    liveItems.length
  );
  return retainReusedLivePrefix(context, previous, combinedResult, preserveRawPrefixOnMiss, () => {
    const replayBody = prefixChanged
      ? { ...body, ...stableFields, [context.field]: [...frozenPrefix, ...liveItems] }
      : body;
    return withLiveZoneStats(
      body,
      { body: replayBody, compressed: prefixChanged, stats: previous.stats },
      frozenItems,
      liveItems.length
    );
  });
}

/**
 * Reuses the byte-identical transformed prefix from the previous request in a session. Engines
 * receive the ordered live suffix with frozen turn context; only appended tool outputs are rewritten.
 * For regular live-zone mode, a cold/mismatched prefix falls back to full compression.
 * With preserveRawPrefixOnMiss enabled, it instead sends the original history unchanged
 * and uses it as the next stable baseline; only new tool outputs are eligible on a hit.
 * An explicitly configured global hard budget still takes precedence.
 */
export async function applyLiveZoneCompression(
  body: Record<string, unknown>,
  options: LiveZoneOptions,
  compress: (body: Record<string, unknown>) => Promise<CompressionResult>
): Promise<CompressionResult> {
  // A global hard budget needs the complete history to make correct keep/drop decisions.
  if (hasGlobalHardBudget(options.variant)) return compress(body);
  const context = resolveLiveZoneContext(body, options);
  if (!context) {
    return options.preserveRawPrefixOnMiss
      ? { body, compressed: false, stats: null }
      : compress(body);
  }
  prune(context.now);
  const previous = entries.get(context.key);

  if (
    !previous ||
    previous.rawStableFieldsDigest !== context.rawStableFieldsDigest ||
    !hasExactRawPrefix(context.rawItemDigests, previous)
  ) {
    return options.preserveRawPrefixOnMiss
      ? storeRawPrefix(body, context)
      : compressAndStore(body, context, compress);
  }
  return reuseLiveZoneEntry(body, context, previous, compress, options.preserveRawPrefixOnMiss);
}

export function resetLiveZoneCache(): void {
  entries.clear();
  totalBytes = 0;
}

export function getLiveZoneCacheStats(): { entries: number; bytes: number } {
  return { entries: entries.size, bytes: totalBytes };
}
