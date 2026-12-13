// scripts/i18n/lib/wrong-text.mjs
// Wrong-text detector for the UI catalogs (KEA-10562).
//
// The ratio gate (check-translation-ratio.mjs) counts a value as untranslated only when it is
// identical to today's en.json, a `__MISSING__:` marker or absent. Three leftovers slip past it
// because they differ from today's English:
//
//   humanized-key  the key name turned into words: `providers.perModelQuotaLabel` =
//                  "Per Model Quota Label" (a placeholder generator's output, never translated)
//   raw-key        the identifier itself: `common.accountId` = "accountId"
//   stale-english  an English sentence en.json no longer has, shared verbatim by many locales:
//                  the old copy survived a rewrite of the English source
//
// Only the release-time translation wave fixes these (`sync-ui-keys --translate-markers`); a
// feature PR never edits a locale catalog. Inventory and rationale: docs/guides/I18N.md.

/** The leftover kinds, in the order a value is tested. */
export const WRONG_TEXT_KINDS = ["humanized-key", "raw-key", "stale-english"];

/** A value shared by this many locales, and gone from en.json, is old English, not a translation. */
export const DEFAULT_MIN_SHARED_LOCALES = 8;

const PLACEHOLDER_PREFIX = "__MISSING__:";

/** Splits a key segment at camelCase humps, digits and separators. */
export function keyWords(segment) {
  return segment
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .replace(/([A-Za-z])([0-9])/g, "$1 $2")
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean);
}

/** "perModelQuotaLabel" → "Per Model Quota Label": what a placeholder generator writes. */
export function humanizeKeySegment(segment) {
  return keyWords(segment)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

/** True for a segment that reads as an identifier (a hump, `-` or `_`), not as a plain word. */
function looksLikeIdentifier(segment) {
  return /[A-Z_-]/.test(segment.slice(1));
}

/**
 * True when the value, without ICU placeholders and URLs, is a sentence (15+ characters, 3+
 * words). Short labels ("Proxy MITM", "OK") can be the same real translation in many languages.
 */
export function isSentenceLength(value) {
  const bare = value
    .replace(/\{[^{}]*\}/g, " ")
    .replace(/https?:\/\/\S+/g, " ")
    .trim();
  return bare.length >= 15 && bare.split(/\s+/).length >= 3;
}

/** The value's words, lower-cased, without punctuation. */
function lowerWords(value) {
  return value
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

/**
 * True when the value has exactly today's English words in another order: "URL GitHub
 * Enterprise" for "GitHub Enterprise URL" is how French, Polish or Russian order the same proper
 * names, a translation that many locales share. The same words in the same order (only recased or
 * repunctuated) are still English.
 */
function rearrangesEnglish(value, enValue) {
  const words = lowerWords(value);
  const enWords = lowerWords(enValue);
  if (words.length !== enWords.length || words.join(" ") === enWords.join(" ")) return false;
  return sortedWords(words) === sortedWords(enWords);
}

/** The words in code-unit order, joined: equal for two lists with the same words. */
function sortedWords(words) {
  return [...words].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)).join(" ");
}

/**
 * What a placeholder generator could have written for a key: its humanized form (keys of two or
 * more words) and its raw form (identifier-like segments). Computed once per key.
 *
 * @param {string} key
 * @returns {{ humanized: string | null, raw: string | null }}
 */
export function keyShape(key) {
  const segment = key.split(".").pop() ?? key;
  return {
    humanized: keyWords(segment).length >= 2 ? humanizeKeySegment(segment) : null,
    raw: looksLikeIdentifier(segment) ? segment : null,
  };
}

/**
 * Classifies one locale value. Returns a kind from WRONG_TEXT_KINDS, or null for a value that is
 * a translation, identical to today's English (the ratio gate's job), or a `__MISSING__:` marker.
 *
 * @param {{ key: string, value: string, enValue: string, sharedLocales?: number, minSharedLocales?: number, shape?: ReturnType<typeof keyShape> }} args
 */
export function classifyWrongText({
  key,
  value,
  enValue,
  sharedLocales = 0,
  minSharedLocales = DEFAULT_MIN_SHARED_LOCALES,
  shape = keyShape(key),
}) {
  if (typeof value !== "string" || value === enValue || value.startsWith(PLACEHOLDER_PREFIX)) {
    return null;
  }
  if (value === shape.humanized) return "humanized-key";
  if (value === shape.raw) return "raw-key";
  if (
    sharedLocales >= minSharedLocales &&
    isSentenceLength(value) &&
    !rearrangesEnglish(value, enValue)
  ) {
    return "stale-english";
  }
  return null;
}

function emptyCounts() {
  return { "humanized-key": 0, "raw-key": 0, "stale-english": 0, total: 0 };
}

/** Totals over a set of locale slots, as findWrongText reports them. */
function sumTotals(locales, keyCount) {
  const totals = { ...emptyCounts(), locales: 0, keys: keyCount };
  for (const { counts } of Object.values(locales)) {
    if (counts.total > 0) totals.locales += 1;
    for (const kind of WRONG_TEXT_KINDS) totals[kind] += counts[kind];
    totals.total += counts.total;
  }
  return totals;
}

/**
 * Runs the detector over every locale.
 *
 * @param {Map<string, string>} enFlat flattened en.json
 * @param {Map<string, Map<string, string>>} localeFlats locale code → flattened catalog (all
 *   locales: the stale-english test needs the whole set to count shared values)
 * @param {{ untranslatable?: Set<string>, minSharedLocales?: number }} [options]
 * @returns {{
 *   locales: Record<string, { counts: ReturnType<typeof emptyCounts>, entries: { key: string, kind: string, value: string, en: string }[] }>,
 *   keys: Record<string, { kinds: string[], locales: string[] }>,
 *   totals: ReturnType<typeof emptyCounts> & { locales: number, keys: number },
 * }}
 */
export function findWrongText(enFlat, localeFlats, options = {}) {
  const untranslatable = options.untranslatable ?? new Set();
  const minSharedLocales = options.minSharedLocales ?? DEFAULT_MIN_SHARED_LOCALES;
  const codes = [...localeFlats.keys()];
  const flats = codes.map((code) => localeFlats.get(code));
  const locales = Object.fromEntries(
    codes.map((code) => [code, { counts: emptyCounts(), entries: [] }])
  );
  const keys = {};

  // Key by key: the shape is computed once, and the shared-value count only spans one key.
  for (const [key, enValue] of enFlat) {
    if (untranslatable.has(key)) continue;
    const values = flats.map((flat) => flat.get(key));
    const shared = new Map();
    for (const value of values) {
      if (value !== undefined && value !== enValue) shared.set(value, (shared.get(value) ?? 0) + 1);
    }
    if (shared.size === 0) continue;
    const shape = keyShape(key);
    values.forEach((value, i) => {
      if (value === undefined) return;
      const kind = classifyWrongText({
        key,
        value,
        enValue,
        sharedLocales: shared.get(value) ?? 0,
        minSharedLocales,
        shape,
      });
      if (!kind) return;
      const slot = locales[codes[i]];
      slot.counts[kind] += 1;
      slot.counts.total += 1;
      slot.entries.push({ key, kind, value, en: enValue });
      const keySlot = (keys[key] ??= { kinds: [], locales: [] });
      if (!keySlot.kinds.includes(kind)) keySlot.kinds.push(kind);
      keySlot.locales.push(codes[i]);
    });
  }

  return { locales, keys, totals: sumTotals(locales, Object.keys(keys).length) };
}

/**
 * The result narrowed to the selected locales: their slots, the keys they carry (with only the
 * kinds found in them) and their totals. The classification itself always runs over every locale
 * (stale English is told apart by how many locales share a value); this only shapes a report.
 *
 * @param {ReturnType<typeof findWrongText>} result
 * @param {string[] | null} [only] locale codes; null keeps the whole result
 * @returns {ReturnType<typeof findWrongText>}
 */
export function selectLocales(result, only = null) {
  if (!only) return result;
  const locales = Object.fromEntries(
    Object.entries(result.locales).filter(([code]) => only.includes(code))
  );
  const found = {};
  for (const [code, slot] of Object.entries(locales)) {
    for (const { key, kind } of slot.entries) {
      const keySlot = (found[key] ??= { kinds: [], locales: [] });
      if (!keySlot.kinds.includes(kind)) keySlot.kinds.push(kind);
      keySlot.locales.push(code);
    }
  }
  // Same key order as the full result (en.json order).
  const keys = Object.fromEntries(
    Object.keys(result.keys)
      .filter((key) => found[key])
      .map((key) => [key, found[key]])
  );
  return { locales, keys, totals: sumTotals(locales, Object.keys(keys).length) };
}

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

/**
 * One advisory line for the ratio gate's output, or null when no locale has wrong text.
 * @param {ReturnType<typeof findWrongText>} result
 */
export function formatWrongTextAdvisory(result) {
  const t = result.totals;
  if (t.total === 0) return null;
  return (
    `WARN ${plural(t.total, "wrong-text cell")} in ${plural(t.locales, "locale")} ` +
    `(humanized key ${t["humanized-key"]}, raw key ${t["raw-key"]}, stale English ${t["stale-english"]}; ` +
    `${plural(t.keys, "key")}) — advisory, the translation wave fixes them; ` +
    "list: npm run i18n:check-wrong-text -- --list"
  );
}
