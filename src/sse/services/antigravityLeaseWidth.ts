/**
 * `providerSpecificData.antigravityLeaseWidth` parsing and validation.
 *
 * This is a trust boundary, not a formatter: the value is operator-written JSON
 * from the database, so every read is own-property only, every number is clamped
 * at one shared cap, and every rejected value is reported instead of silently
 * disabling the knob. The cap arithmetic and the warning channel live here alone
 * so the resolver and the lease helpers cannot drift apart.
 */

/**
 * Upper bound for the per-(connection, model) in-flight width, whatever the
 * operator writes into `antigravityLeaseWidth`. Subscription accounts do not
 * document a concurrent-request allowance, so the knob is deliberately capped:
 * the point is to stop serialising traffic the upstream already accepts, not to
 * build a burst that reads as abuse.
 */
export const ANTIGRAVITY_LEASE_MAX_WIDTH = 4;
/** Width used when nothing usable is configured; also the fail-closed default. */
export const ANTIGRAVITY_LEASE_DEFAULT_WIDTH = 1;
/** Distinct warning signatures retained before the least-recently-used is forgotten. */
const MAX_WIDTH_WARNINGS = 64;
const widthWarnings = new Set<string>();

function clampAntigravityLeaseWidth(value: unknown): number | null {
  const n = typeof value === "string" && value.trim() !== "" ? Number(value) : value;
  if (typeof n !== "number" || !Number.isFinite(n)) return null;
  const rounded = Math.floor(n);
  if (rounded < 1) return null;
  return Math.min(rounded, ANTIGRAVITY_LEASE_MAX_WIDTH);
}

/**
 * Clamp a caller-supplied width at the API boundary too, not only in the config
 * resolver: an exported helper that trusted its argument would let any caller
 * exceed the cap the knob is documented to enforce. An absent argument means the
 * default, never "whatever the entry happened to hold".
 */
export function normalizeAntigravityLeaseWidthArgument(width: unknown): number {
  return clampAntigravityLeaseWidth(width) ?? ANTIGRAVITY_LEASE_DEFAULT_WIDTH;
}

function describeValue(raw: unknown): string {
  // String() is not total: an object whose `toString` is not callable throws,
  // and that exception would escape account selection instead of falling back.
  // Length is included so truncation alone cannot merge two different values.
  try {
    const text = String(raw);
    return `${typeof raw}:${text.length}:${text.slice(0, 80)}`;
  } catch {
    return typeof raw;
  }
}

/** Warn once per distinct bad setting, so a mistyped knob is never silent. */
/** Strip log-forging characters and bound dynamic text before it reaches a log. */
function sanitizeLogText(text: string, max = 160): string {
  return text
    .replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "?")
    .slice(0, max);
}

function warnAntigravityLeaseWidth(
  reason: string,
  detail: string,
  applied: number,
  raw: unknown
): void {
  // The offending value belongs in the signature: keying only on the label would
  // hide a second, different mistype under the same label. The message names the
  // width actually applied, which is not always the default.
  const signature = `${reason}|${detail}|${applied}|${describeValue(raw)}`;
  if (widthWarnings.has(signature)) {
    // LRU refresh: a hot misconfiguration must not be evicted and then reported
    // all over again on every later request.
    widthWarnings.delete(signature);
    widthWarnings.add(signature);
    return;
  }
  // Bounded, not a permanent shutdown: past the cap the least-recently-used
  // signature is forgotten, so a NEW misconfiguration is still reported.
  if (widthWarnings.size >= MAX_WIDTH_WARNINGS) {
    const oldest = widthWarnings.values().next();
    if (oldest.done === false) widthWarnings.delete(oldest.value);
  }
  widthWarnings.add(signature);
  console.warn(
    `[antigravity-lease] ${sanitizeLogText(reason)}: ${sanitizeLogText(detail)}; using width ${applied} instead`
  );
}

export function __resetAntigravityLeaseWidthWarningsForTests(): void {
  widthWarnings.clear();
}

function isConfigRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/**
 * Accept either a materialized object or the JSON text form. Connection config
 * reaches this layer from the database and from operator-supplied JSON, and
 * treating a JSON string as "not an object" would silently disable the knob.
 * The leading-brace check keeps ordinary strings off the JSON.parse path; the
 * catch is still required for truncated objects.
 */
export function asAntigravityConfigRecord(value: unknown): Record<string, unknown> | null {
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed.startsWith("{")) return null;
    try {
      const parsed: unknown = JSON.parse(trimmed);
      return asAntigravityConfigRecord(parsed);
    } catch {
      return null;
    }
  }
  return isConfigRecord(value) ? value : null;
}

/** Own-property read that never invokes a getter or lets a proxy trap escape. */
export function ownAntigravityConfigValue(record: Record<string, unknown>, key: string): unknown {
  try {
    // Accessor properties have no `.value`, so a hostile getter yields undefined
    // instead of executing; a throwing proxy degrades to "not configured".
    const descriptor: { value?: unknown } | undefined = Object.getOwnPropertyDescriptor(
      record,
      key
    );
    return descriptor?.value;
  } catch {
    return undefined;
  }
}

/** Shared per-value reader: clamp, warn on rejection, or warn when capped. */
export function readAntigravityLeaseWidth(value: unknown, label: string): number | null {
  if (value === null || value === undefined) return null;
  const clamped = clampAntigravityLeaseWidth(value);
  if (clamped === null) {
    warnAntigravityLeaseWidth(
      "unusable antigravityLeaseWidth",
      label,
      ANTIGRAVITY_LEASE_DEFAULT_WIDTH,
      value
    );
    return null;
  }
  // Compare using a value that is already known to be numeric: coercing an
  // arbitrary object here would re-introduce the throwing-toString path.
  const numeric =
    typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
  if (Number.isFinite(numeric) && numeric > ANTIGRAVITY_LEASE_MAX_WIDTH) {
    warnAntigravityLeaseWidth(
      `clamped antigravityLeaseWidth to ${ANTIGRAVITY_LEASE_MAX_WIDTH}`,
      label,
      clamped,
      value
    );
  }
  return clamped;
}

/**
 * The knob only works inside `providerSpecificData`; an operator who writes it
 * on the connection root would otherwise get the default with no hint why.
 */
/**
 * Read `providerSpecificData` off a connection without invoking a getter or
 * honouring an inherited value: selection must not run attacker-controlled code
 * just to learn the configured width.
 */
export function readConnectionProviderSpecificData(connection: unknown): unknown {
  const record = asAntigravityConfigRecord(connection);
  return record ? ownAntigravityConfigValue(record, "providerSpecificData") : undefined;
}

export function reportMisplacedAntigravityLeaseWidth(connection: unknown): void {
  const record = asAntigravityConfigRecord(connection);
  if (!record) return;
  const misplaced = ownAntigravityConfigValue(record, "antigravityLeaseWidth");
  if (misplaced === undefined) return;
  const nested = asAntigravityConfigRecord(
    ownAntigravityConfigValue(record, "providerSpecificData")
  );
  if (nested && ownAntigravityConfigValue(nested, "antigravityLeaseWidth") !== undefined) return;
  const id = ownAntigravityConfigValue(record, "id");
  // The id is server-generated, but it is still text going into a log line:
  // bound it and strip control characters so it cannot forge extra log entries.
  const safeId = typeof id === "string" ? sanitizeLogText(id, 64) : undefined;
  warnAntigravityLeaseWidth(
    "antigravityLeaseWidth belongs inside providerSpecificData, not on the connection root",
    safeId ? `connection ${safeId}` : "connection",
    ANTIGRAVITY_LEASE_DEFAULT_WIDTH,
    misplaced
  );
}
