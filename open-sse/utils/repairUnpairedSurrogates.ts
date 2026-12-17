/**
 * Anthropic parses the Claude request with serde_json. JSON.stringify emits a
 * lone UTF-16 surrogate as `\ud800`, and serde_json rejects that complete
 * escape as 400 "unexpected end of hex escape". The agent turn then stops.
 * A paired surrogate (an emoji) is well-formed and stays. U+FFFD is a real
 * character, so the following stringify no longer emits a lone `\u` escape.
 */

const HAS_SURROGATE = /[\uD800-\uDFFF]/;

function repairString(value: string): string {
  if (!HAS_SURROGATE.test(value)) return value;
  return value.toWellFormed();
}

function isContainer(value: unknown): value is Record<string, unknown> {
  if (Array.isArray(value)) return true;
  if (value === null || typeof value !== "object") return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/**
 * A lone surrogate in a property name (a tool-input key) serializes to the same
 * rejected `\ud800` escape. Keys are rebuilt in their original order. Collision
 * policy: a key that was already well-formed keeps its value, and among
 * malformed keys that repair to the same name the first one wins; the others
 * are dropped. defineProperty keeps a `__proto__` own key an own key.
 */
function repairKeys(record: Record<string, unknown>): void {
  const keys = Object.keys(record);
  if (!keys.some((key) => HAS_SURROGATE.test(key) && repairString(key) !== key)) return;
  const wellFormed = new Set(keys.filter((key) => repairString(key) === key));
  const entries = keys.map((key) => [key, record[key]] as const);
  for (const key of keys) delete record[key];
  for (const [key, item] of entries) {
    const repaired = repairString(key);
    if (repaired !== key && (wellFormed.has(repaired) || Object.hasOwn(record, repaired))) {
      continue;
    }
    Object.defineProperty(record, repaired, {
      value: item,
      writable: true,
      enumerable: true,
      configurable: true,
    });
  }
}

function repairItem(container: Record<string, unknown>, key: string, seen: WeakSet<object>): void {
  const item = container[key];
  if (typeof item !== "string") {
    walk(item, seen);
    return;
  }
  const repaired = repairString(item);
  if (repaired !== item) container[key] = repaired;
}

function walk(value: unknown, seen: WeakSet<object>): void {
  if (!isContainer(value) || seen.has(value)) return;
  seen.add(value);
  if (!Array.isArray(value)) repairKeys(value);
  for (const key of Object.keys(value)) repairItem(value, key, seen);
}

/** Replace lone surrogates in string values and keys. Buffers and class instances stay. */
export function repairUnpairedSurrogates(value: unknown): void {
  walk(value, new WeakSet());
}
