"use strict";
/**
 * extract-free-providers.cjs — every free provider in OmniRoute's free-tier catalogs, sorted by
 * documented free tokens per month, as JSON and as a Markdown table. The same file runs under
 * Node on a Mac and in Scriptable on an iPhone.
 *
 * Mac (Node):
 *   node scripts/research/extract-free-providers.cjs                 # writes ./free-providers.{json,md}
 *   node scripts/research/extract-free-providers.cjs --out _artifacts
 *   node scripts/research/extract-free-providers.cjs --stdout --format md
 *   node extract-free-providers.cjs --root https://raw.githubusercontent.com/<owner>/OmniRoute/<branch>
 *   node scripts/research/extract-free-providers.cjs --install-scriptable   # sync it to the iPhone
 *
 * iPhone (Scriptable, iOS 15.4 or later): after --install-scriptable (or AirDrop) the script shows
 * up in Scriptable as "Extract Free Providers". Tapping it reads the public catalog over HTTPS,
 * saves both files to iCloud Drive/Scriptable/free-providers and shows the Markdown. From
 * Shortcuts, use "Run Script" with the options as the parameter, e.g. `--format json --stdout`,
 * and the report becomes the action's output; a failed run outputs "Error: …" instead. To read a
 * private fork, store a GitHub token once in Scriptable with `Keychain.set("GITHUB_TOKEN", "…")`
 * and pass `--root`.
 *
 * Sources (paths relative to the OmniRoute root, read as text):
 *   open-sse/config/freeModelCatalog.data.ts  FREE_MODEL_BUDGETS (per-model rows), FREE_CATALOG_CURATED_AT
 *   open-sse/config/freeModelCatalog.ts       FREE_REGIME_TRAITS, IDENTITY_OR_PAYMENT_GATES, SOCIAL_GATES,
 *                                             FREE_QUOTA_UNIT (unit each provider publishes its quota in)
 *   open-sse/config/freeTierCatalog.ts        FREE_TIER_TOS (provider-level ToS verdicts)
 *   src/shared/constants/providers.ts         provider display names (its ./providers/* imports)
 *
 * "Free tokens per month" counts the way the catalog's own computeFreeModelTotals() does: steady
 * regimes only (recurring-daily, recurring-monthly, keyless), rows behind an identity, payment or
 * social gate left out, and each shared pool (poolKey) counted once at its largest member. Credits,
 * gated quotas and "no published cap" access are reported next to it, never added to it. A pool two
 * providers share shows in both providers' figures but only once in the totals. A quota
 * published in requests or neurons is converted to tokens by the catalog (about 800 tokens per
 * request); `quotaUnit` says which providers that applies to.
 *
 * Portability: no dependencies, no TypeScript loader and no eval. The catalog files are read as
 * text and their literals parsed by the small parser below. The file is CommonJS with no import,
 * export or import.meta, which is also a valid Scriptable script; everything above "Runtime" is
 * plain ECMAScript, and Node or Scriptable APIs are touched only inside the runtime objects.
 */

/* global FileManager, Request, Script, Keychain, QuickLook, config, args */

const CATALOG_PATHS = Object.freeze({
  models: "open-sse/config/freeModelCatalog.data.ts",
  regimes: "open-sse/config/freeModelCatalog.ts",
  tos: "open-sse/config/freeTierCatalog.ts",
  providersBarrel: "src/shared/constants/providers.ts",
});

/** Only files under this folder are followed when collecting provider display names. */
const PROVIDER_NAMES_DIR = "src/shared/constants/providers";

/** Strictest verdict wins when a provider's rows (or its FREE_TIER_TOS entry) disagree. */
const TOS_SEVERITY = Object.freeze({
  ok: 0,
  unknown: 1,
  caution: 2,
  ambiguous: 3,
  avoid: 4,
});

const OUTPUT_FILES = Object.freeze({ json: "free-providers.json", md: "free-providers.md" });

// ─── Literal parser ─────────────────────────────────────────────────────────────────────────────
// Parses the JavaScript literal subset the catalogs use: strings, numbers (underscores allowed),
// true/false/null, arrays and objects (identifier or string keys, trailing commas), with // and
// /* */ comments. Anything else (template literals, identifiers, spreads, calls) is a SyntaxError,
// so a catalog that changes shape fails loudly instead of being misread.

function lineCol(src, index) {
  const before = src.slice(0, index);
  const line = before.split("\n").length;
  return `line ${line}, column ${index - before.lastIndexOf("\n")}`;
}

function fail(src, index, message) {
  throw new SyntaxError(`${message} at ${lineCol(src, index)}`);
}

function skipTrivia(src, start) {
  let i = start;
  for (;;) {
    while (i < src.length && /\s/.test(src[i])) i++;
    if (src.startsWith("//", i)) {
      const nl = src.indexOf("\n", i);
      i = nl === -1 ? src.length : nl + 1;
    } else if (src.startsWith("/*", i)) {
      const end = src.indexOf("*/", i + 2);
      if (end === -1) fail(src, i, "Unterminated block comment");
      i = end + 2;
    } else {
      return i;
    }
  }
}

const SIMPLE_ESCAPES = { n: "\n", r: "\r", t: "\t", b: "\b", f: "\f", v: "\v", 0: "\0" };

const CODE_ESCAPE_RE = /\\(?:x([0-9a-fA-F]{2})|u([0-9a-fA-F]{4})|u\{([0-9a-fA-F]{1,6})\})/y;

/** The escape sequence at `src[i]` (a backslash): its text and the index after it. */
function readEscape(src, i) {
  const e = src[i + 1];
  if (e === "x" || e === "u") {
    CODE_ESCAPE_RE.lastIndex = i;
    const m = CODE_ESCAPE_RE.exec(src);
    const code = m ? parseInt(m[1] ?? m[2] ?? m[3], 16) : NaN;
    if (!(code <= 0x10ffff)) fail(src, i, `Bad \\${e} escape`);
    return { text: String.fromCodePoint(code), next: i + m[0].length };
  }
  // Line continuations: \ followed by LF, CR, CRLF, LS or PS contributes nothing.
  if (e === "\r") return { text: "", next: src[i + 2] === "\n" ? i + 3 : i + 2 };
  if (e === "\n" || e === " " || e === " ") return { text: "", next: i + 2 };
  if (e === undefined || /[1-9]/.test(e)) fail(src, i, "Unsupported escape");
  return { text: Object.hasOwn(SIMPLE_ESCAPES, e) ? SIMPLE_ESCAPES[e] : e, next: i + 2 };
}

function parseString(src, start) {
  const quote = src[start];
  let out = "";
  let i = start + 1;
  while (i < src.length) {
    const c = src[i];
    if (c === quote) return { value: out, end: i + 1 };
    if (c === "\n" || c === "\r") fail(src, i, "Unterminated string");
    if (c === "\\") {
      const esc = readEscape(src, i);
      out += esc.text;
      i = esc.next;
    } else {
      out += c;
      i++;
    }
  }
  return fail(src, start, "Unterminated string");
}

const NUMBER_RE = /-?\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?/y;
const IDENT_RE = /[A-Za-z_$][\w$]*/y;
const KEYWORDS = { true: true, false: false, null: null };

function parseNumber(src, start) {
  NUMBER_RE.lastIndex = start;
  const m = NUMBER_RE.exec(src);
  if (!m) fail(src, start, "Bad number");
  return { value: Number(m[0].replaceAll("_", "")), end: start + m[0].length };
}

function parseArray(src, start) {
  const items = [];
  let i = skipTrivia(src, start + 1);
  while (src[i] !== "]") {
    if (i >= src.length) fail(src, start, "Unterminated array");
    const item = parseValue(src, i);
    items.push(item.value);
    i = skipTrivia(src, item.end);
    if (src[i] === ",") i = skipTrivia(src, i + 1);
    else if (src[i] !== "]") fail(src, i, "Expected , or ] in array");
  }
  return { value: items, end: i + 1 };
}

function parseKey(src, i) {
  if (src[i] === '"' || src[i] === "'") return parseString(src, i);
  IDENT_RE.lastIndex = i;
  const m = IDENT_RE.exec(src);
  if (!m) fail(src, i, "Expected an object key");
  return { value: m[0], end: i + m[0].length };
}

function parseObject(src, start) {
  // Null prototype: a "__proto__" key becomes an ordinary own property.
  const obj = Object.create(null);
  let i = skipTrivia(src, start + 1);
  while (src[i] !== "}") {
    if (i >= src.length) fail(src, start, "Unterminated object");
    const key = parseKey(src, i);
    i = skipTrivia(src, key.end);
    if (src[i] !== ":") fail(src, i, `Expected : after key "${key.value}"`);
    const val = parseValue(src, i + 1);
    obj[key.value] = val.value;
    i = skipTrivia(src, val.end);
    if (src[i] === ",") i = skipTrivia(src, i + 1);
    else if (src[i] !== "}") fail(src, i, "Expected , or } in object");
  }
  return { value: obj, end: i + 1 };
}

/** Parse one literal starting at `start` (leading whitespace/comments allowed). */
function parseValue(src, start = 0) {
  const i = skipTrivia(src, start);
  const c = src[i];
  if (c === '"' || c === "'") return parseString(src, i);
  if (c === "[") return parseArray(src, i);
  if (c === "{") return parseObject(src, i);
  if (c === "-" || (c >= "0" && c <= "9")) return parseNumber(src, i);
  IDENT_RE.lastIndex = i;
  const word = IDENT_RE.exec(src)?.[0];
  if (word !== undefined && Object.hasOwn(KEYWORDS, word)) {
    return { value: KEYWORDS[word], end: i + word.length };
  }
  return fail(src, i, `Unsupported literal ${JSON.stringify(src.slice(i, i + 24))}`);
}

/** True when `src` declares `export const NAME`. */
function hasConst(src, name) {
  return new RegExp(`export\\s+const\\s+${name}\\b`).test(src);
}

const STATEMENT_END_RE = /(?:(?:satisfies|as)\s[^;()=]*)?;/y;

/**
 * The literal must be the whole initializer: only `satisfies T` / `as T` and the `;` may follow,
 * so `[...].filter(...)` or `.concat(X)` fails instead of being silently dropped.
 */
function expectStatementEnd(src, end, name) {
  const i = skipTrivia(src, end);
  STATEMENT_END_RE.lastIndex = i;
  if (i < src.length && !STATEMENT_END_RE.test(src)) {
    fail(src, i, `${name}: unexpected ${JSON.stringify(src.slice(i, i + 24))} after the literal`);
  }
}

/** Value of `export const NAME[: Type] = <literal>`. */
function extractConst(src, name) {
  const m = new RegExp(`export\\s+const\\s+${name}\\b[^=]*=`).exec(src);
  if (!m) throw new Error(`export const ${name} not found`);
  const { value, end } = parseValue(src, m.index + m[0].length);
  expectStatementEnd(src, end, name);
  return value;
}

/** Members of `export const NAME[: Type] = new Set<T>([ ... ])`. */
function extractSetMembers(src, name) {
  const re = new RegExp(`export\\s+const\\s+${name}\\b[^=]*=\\s*new\\s+Set\\s*(?:<[^>]*>)?\\s*\\(`);
  const m = re.exec(src);
  if (!m) throw new Error(`export const ${name} = new Set(...) not found`);
  const { value, end } = parseValue(src, m.index + m[0].length);
  if (!Array.isArray(value)) throw new Error(`${name}: expected an array literal inside new Set()`);
  const close = skipTrivia(src, end);
  if (src[close] !== ")") fail(src, close, `${name}: expected ) after the Set's array`);
  expectStatementEnd(src, close + 1, name);
  return value;
}

// ─── Catalog ────────────────────────────────────────────────────────────────────────────────────

function check(condition, message) {
  if (!condition) throw new TypeError(`Free-tier catalog: ${message}`);
}

function isStringArray(v) {
  return Array.isArray(v) && v.every((x) => typeof x === "string");
}

function normalizeRegimes(raw) {
  check(raw && typeof raw === "object", "FREE_REGIME_TRAITS is not an object");
  const regimes = {};
  for (const [freeType, t] of Object.entries(raw)) {
    check(typeof t?.grantsFreeAccess === "boolean", `regime ${freeType}: grantsFreeAccess`);
    check(typeof t?.tokenBucket === "string", `regime ${freeType}: tokenBucket`);
    regimes[freeType] = { grantsFreeAccess: t.grantsFreeAccess, tokenBucket: t.tokenBucket };
  }
  return regimes;
}

function normalizeRow(r, index, regimes) {
  const where = `FREE_MODEL_BUDGETS[${index}]`;
  check(r && typeof r === "object" && !Array.isArray(r), `${where} is not an object`);
  for (const k of ["provider", "modelId", "displayName"]) {
    check(typeof r[k] === "string" && r[k] !== "", `${where}.${k} must be a non-empty string`);
  }
  const at = `${where} (${r.provider}/${r.modelId})`;
  for (const k of ["monthlyTokens", "creditTokens"]) {
    check(Number.isFinite(r[k]) && r[k] >= 0, `${at}.${k} must be a non-negative number`);
  }
  check(
    Object.hasOwn(regimes, r.freeType),
    `${at}: unknown freeType ${JSON.stringify(r.freeType)}`
  );
  check(
    r.poolKey === null || typeof r.poolKey === "string",
    `${at}.poolKey must be string or null`
  );
  check(Object.hasOwn(TOS_SEVERITY, r.tos), `${at}: unknown tos ${JSON.stringify(r.tos)}`);
  check(r.gates === undefined || isStringArray(r.gates), `${at}.gates must be a string array`);
  check(
    r.eligibilityGate === undefined || typeof r.eligibilityGate === "string",
    `${at}.eligibilityGate must be a string`
  );
  return {
    provider: r.provider,
    modelId: r.modelId,
    displayName: r.displayName,
    monthlyTokens: r.monthlyTokens,
    creditTokens: r.creditTokens,
    freeType: r.freeType,
    poolKey: r.poolKey,
    tos: r.tos,
    gates: r.gates ? [...r.gates] : [],
    eligibilityGate: r.eligibilityGate ?? null,
  };
}

// Older catalogs (before per-row gates and quota units, e.g. upstream main in 2026-11) lack these
// exports; absent means empty. As in the catalog, a gate outside both sets is informational only.
function optionalSet(src, name) {
  if (!hasConst(src, name)) return [];
  const members = extractSetMembers(src, name);
  check(isStringArray(members), `${name} must hold strings`);
  return members;
}

function optionalStringMap(src, name) {
  if (!hasConst(src, name)) return {};
  const raw = extractConst(src, name);
  check(raw && typeof raw === "object" && !Array.isArray(raw), `${name} is not an object`);
  const out = {};
  for (const [key, value] of Object.entries(raw)) {
    check(typeof value === "string", `${name}.${key} must be a string`);
    out[key] = value;
  }
  return out;
}

/**
 * Parse the three catalog sources into validated, plain data.
 * @param {{ models: string, regimes: string, tos: string }} texts source text of CATALOG_PATHS files
 */
function parseCatalog(texts) {
  const regimes = normalizeRegimes(extractConst(texts.regimes, "FREE_REGIME_TRAITS"));
  const identityGates = optionalSet(texts.regimes, "IDENTITY_OR_PAYMENT_GATES");
  const socialGates = optionalSet(texts.regimes, "SOCIAL_GATES");
  const quotaUnits = optionalStringMap(texts.regimes, "FREE_QUOTA_UNIT");

  const curatedAt = extractConst(texts.models, "FREE_CATALOG_CURATED_AT");
  check(typeof curatedAt === "string", "FREE_CATALOG_CURATED_AT must be a string");
  const rawRows = extractConst(texts.models, "FREE_MODEL_BUDGETS");
  check(Array.isArray(rawRows), "FREE_MODEL_BUDGETS is not an array");
  const rows = rawRows.map((r, i) => normalizeRow(r, i, regimes));

  const rawTos = extractConst(texts.tos, "FREE_TIER_TOS");
  check(rawTos && typeof rawTos === "object", "FREE_TIER_TOS is not an object");
  const tosMap = {};
  for (const [id, verdict] of Object.entries(rawTos)) {
    check(Object.hasOwn(TOS_SEVERITY, verdict), `FREE_TIER_TOS.${id}: unknown verdict ${verdict}`);
    tosMap[id] = verdict;
  }

  return { curatedAt, rows, regimes, identityGates, socialGates, tosMap, quotaUnits };
}

// ─── Provider display names ─────────────────────────────────────────────────────────────────────

/** Relative module specifiers of every `import … from` / `export … from` in `src`. */
function relativeImports(src) {
  const specs = [];
  for (const m of src.matchAll(/\bfrom\s+["'](\.{1,2}\/[^"']+)["']/g)) specs.push(m[1]);
  return [...new Set(specs)];
}

/** POSIX-style join that resolves "." and ".." (works for repo paths and URL paths alike). */
function joinPath(dir, spec) {
  const out = [];
  for (const part of `${dir}/${spec}`.split("/")) {
    if (part === "" || part === ".") continue;
    if (part === "..") out.pop();
    else out.push(part);
  }
  return out.join("/");
}

function dirname(p) {
  const i = p.lastIndexOf("/");
  return i === -1 ? "" : p.slice(0, i);
}

/**
 * `id → name` for every provider entry in a constants file: an `id: "…"` line followed, at the same
 * indentation, by a `name: "…"` line (or `name:` with the string on the next line).
 */
function parseProviderNames(src) {
  const names = new Map();
  const lines = src.split("\n");
  let current = null;
  for (let i = 0; i < lines.length; i++) {
    const idMatch = /^(\s*)id:\s*"([^"\\]+)"/.exec(lines[i]);
    if (idMatch) {
      current = { id: idMatch[2], indent: idMatch[1].length };
      continue;
    }
    if (!current || names.has(current.id)) continue;
    const nameMatch = /^(\s*)name:\s*("(?:[^"\\]|\\.)*")?\s*,?\s*(?:\/\/.*)?$/.exec(lines[i]);
    if (!nameMatch || nameMatch[1].length !== current.indent) continue;
    const literal = nameMatch[2] ?? /^\s*("(?:[^"\\]|\\.)*")/.exec(lines[i + 1] ?? "")?.[1];
    if (literal) names.set(current.id, parseValue(literal).value);
  }
  return names;
}

/** Candidate files for a module specifier: "./x" is x.ts or x/index.ts. */
function moduleCandidates(fromFile, spec) {
  const base = joinPath(dirname(fromFile), spec).replace(/\.(ts|mts|js|mjs)$/, "");
  return [`${base}.ts`, `${base}/index.ts`];
}

async function readFirst(read, candidates) {
  const errors = [];
  for (const path of candidates) {
    try {
      return { path, text: await read(path) };
    } catch (err) {
      errors.push(`${path}: ${err.message}`);
    }
  }
  return { path: null, text: null, errors };
}

/**
 * Follow the provider barrel's relative imports (limited to PROVIDER_NAMES_DIR) and collect display
 * names. `read(relPath)` returns a file's text or throws; a provider without a name keeps its id.
 * @param {(relPath: string) => Promise<string>} read
 */
async function loadProviderNames(read, barrelPath = CATALOG_PATHS.providersBarrel) {
  const names = new Map();
  const warnings = [];
  const seen = new Set();
  const queue = [[barrelPath]];
  while (queue.length > 0) {
    const candidates = queue.shift();
    if (candidates.some((c) => seen.has(c))) continue;
    const found = await readFirst(read, candidates);
    if (found.path === null) {
      warnings.push(`could not read provider names from ${found.errors.join("; ")}`);
      continue;
    }
    seen.add(found.path);
    for (const [id, name] of parseProviderNames(found.text))
      if (!names.has(id)) names.set(id, name);
    for (const spec of relativeImports(found.text)) {
      const next = moduleCandidates(found.path, spec);
      if (next[0].startsWith(`${PROVIDER_NAMES_DIR}/`)) queue.push(next);
    }
  }
  return { names, warnings };
}

// ─── Report ─────────────────────────────────────────────────────────────────────────────────────

/** Sum `pick` over rows that pass `include`, counting each shared pool once at its largest member. */
function dedupedSum(rows, pick, include) {
  const poolMax = new Map();
  let loose = 0;
  for (const r of rows) {
    if (!include(r)) continue;
    if (r.poolKey) poolMax.set(r.poolKey, Math.max(poolMax.get(r.poolKey) ?? 0, pick(r)));
    else loose += pick(r);
  }
  for (const v of poolMax.values()) loose += v;
  return loose;
}

function strictestTos(verdicts) {
  return verdicts.reduce((a, b) => (TOS_SEVERITY[b] > TOS_SEVERITY[a] ? b : a), "ok");
}

function compareProviders(a, b) {
  return (
    b.freeTokensPerMonth - a.freeTokensPerMonth ||
    b.recurringCreditTokens - a.recurringCreditTokens ||
    b.oneTimeCreditTokens - a.oneTimeCreditTokens ||
    b.gatedTokensPerMonth - a.gatedTokensPerMonth ||
    a.id.localeCompare(b.id)
  );
}

function compareModels(a, b) {
  return (
    b.monthlyTokens - a.monthlyTokens || b.creditTokens - a.creditTokens || a.id.localeCompare(b.id)
  );
}

function summarizeProvider(id, free, ctx) {
  const { bucket, isOut, tosMap, quotaUnits, names } = ctx;
  const steady = (r) => bucket(r) === "steady-monthly";
  const tosVerdicts = free.map((r) => r.tos);
  if (Object.hasOwn(tosMap, id)) tosVerdicts.push(tosMap[id]);
  const gates = free.flatMap((r) =>
    r.eligibilityGate ? [...r.gates, r.eligibilityGate] : r.gates
  );
  const credit = (name) =>
    dedupedSum(
      free,
      (r) => r.creditTokens,
      (r) => bucket(r) === name && !isOut(r)
    );
  return {
    id,
    name: names.get(id) ?? id,
    freeTokensPerMonth: dedupedSum(
      free,
      (r) => r.monthlyTokens,
      (r) => steady(r) && !isOut(r)
    ),
    tos: strictestTos(tosVerdicts),
    quotaUnit: Object.hasOwn(quotaUnits, id) ? quotaUnits[id] : null,
    uncapped: free.some((r) => bucket(r) === "uncapped" && !isOut(r)),
    recurringCreditTokens: credit("recurring-credit"),
    oneTimeCreditTokens: credit("one-time-credit"),
    gatedTokensPerMonth: dedupedSum(
      free,
      (r) => r.monthlyTokens,
      (r) => steady(r) && isOut(r)
    ),
    gates: [...new Set(gates)].sort(),
    regimes: [...new Set(free.map((r) => r.freeType))].sort(),
    freeModels: free
      .map((r) => ({
        id: r.modelId,
        name: r.displayName,
        freeType: r.freeType,
        monthlyTokens: r.monthlyTokens,
        creditTokens: r.creditTokens,
        gated: isOut(r),
      }))
      .sort(compareModels),
  };
}

/**
 * Every provider with at least one row whose regime grants free access, sorted by free tokens/month.
 * @param {ReturnType<typeof parseCatalog>} catalog
 * @param {Map<string, string>} [names] provider id → display name
 */
function buildFreeProviderReport(catalog, names = new Map()) {
  const { rows, regimes, tosMap, quotaUnits } = catalog;
  const identityGates = new Set(catalog.identityGates);
  const socialGates = new Set(catalog.socialGates);
  const countingGated = (r) =>
    r.eligibilityGate !== null || r.gates.some((g) => identityGates.has(g));
  const socialGated = (r) => !countingGated(r) && r.gates.some((g) => socialGates.has(g));
  const ctx = {
    bucket: (r) => regimes[r.freeType].tokenBucket,
    isOut: (r) => countingGated(r) || socialGated(r),
    tosMap,
    quotaUnits,
    names,
  };

  const free = rows.filter((r) => regimes[r.freeType].grantsFreeAccess);
  const byProvider = new Map();
  for (const r of free) byProvider.set(r.provider, [...(byProvider.get(r.provider) ?? []), r]);
  const providers = [...byProvider]
    .map(([id, providerRows]) => summarizeProvider(id, providerRows, ctx))
    .sort(compareProviders);

  const byTos = Object.fromEntries(Object.keys(TOS_SEVERITY).map((v) => [v, 0]));
  for (const p of providers) byTos[p.tos] += 1;

  // Totals run over the whole catalog, not the provider figures: a pool two providers share counts
  // once, and "avoid" drops rows, the way computeFreeModelTotals({ excludeTosAvoid }) does.
  const steadyOpen = (r) => ctx.bucket(r) === "steady-monthly" && !ctx.isOut(r);
  const monthly = (r) => r.monthlyTokens;
  return {
    catalogCuratedAt: catalog.curatedAt,
    totals: {
      providerCount: providers.length,
      freeModelCount: free.length,
      freeTokensPerMonth: dedupedSum(free, monthly, steadyOpen),
      freeTokensPerMonthExcludingAvoid: dedupedSum(
        free,
        monthly,
        (r) => steadyOpen(r) && r.tos !== "avoid"
      ),
      byTos,
    },
    providers,
  };
}

// ─── Rendering ──────────────────────────────────────────────────────────────────────────────────

/** 24000000 → "24M", 1440000 → "1.44M", 25000 → "25K", 0 → "0". */
function formatTokens(n) {
  const units = [
    [1e9, "B"],
    [1e6, "M"],
    [1e3, "K"],
  ];
  for (const [size, suffix] of units) {
    if (n >= size) return `${Number((n / size).toFixed(2))}${suffix}`;
  }
  return String(n);
}

const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;" };

/** Table-cell text: one line, Markdown punctuation escaped, no raw HTML. */
function cell(text) {
  return String(text)
    .replace(/\s*[\r\n]+\s*/g, " ")
    .replace(/[\\`*_[\]|]/g, "\\$&")
    .replace(/[&<>]/g, (c) => HTML_ESCAPES[c]);
}

/** Text inside a code span: no backticks or line breaks; GFM tables still need \| for pipes. */
function codeCell(text) {
  return String(text)
    .replace(/[`\r\n]/g, "")
    .replaceAll("|", "\\|");
}

function providerNotes(p) {
  const notes = [];
  if (p.freeTokensPerMonth > 0 && p.quotaUnit && p.quotaUnit !== "tokens") {
    notes.push(`estimated from a quota in ${p.quotaUnit}`);
  }
  if (p.regimes.includes("keyless")) notes.push("no API key needed");
  if (p.uncapped) notes.push("free with no published cap");
  if (p.recurringCreditTokens > 0) {
    notes.push(`${formatTokens(p.recurringCreditTokens)} recurring credit`);
  }
  if (p.oneTimeCreditTokens > 0)
    notes.push(`${formatTokens(p.oneTimeCreditTokens)} one-time credit`);
  if (p.gatedTokensPerMonth > 0) {
    notes.push(`${formatTokens(p.gatedTokensPerMonth)}/month behind a gate`);
  }
  if (p.gates.length > 0) notes.push(`gates: ${p.gates.join(", ")}`);
  const quantified =
    p.freeTokensPerMonth > 0 ||
    p.uncapped ||
    p.recurringCreditTokens > 0 ||
    p.oneTimeCreditTokens > 0 ||
    p.gatedTokensPerMonth > 0;
  if (!quantified) notes.push("no documented quota");
  return notes.join("; ");
}

/** The report as pretty-printed JSON (trailing newline). */
function renderJson(report) {
  return `${JSON.stringify(report, null, 2)}\n`;
}

/** The report as a Markdown document with one table row per provider. */
function renderMarkdown(report) {
  const t = report.totals;
  const lines = [
    "# Free providers in OmniRoute's catalog",
    "",
    `Catalog curated ${report.catalogCuratedAt}. ${t.providerCount} free providers and ` +
      `${t.freeModelCount} free models; ${formatTokens(t.freeTokensPerMonth)} documented free ` +
      `tokens per month (${formatTokens(t.freeTokensPerMonthExcludingAvoid)} without models whose ToS ` +
      `verdict is "avoid").`,
    "",
    "| # | Provider | Free tokens/month | ToS | Notes | Free models |",
    "|---:|---|---:|---|---|---|",
  ];
  report.providers.forEach((p, i) => {
    const models = p.freeModels.map((m) => m.name).join(", ");
    lines.push(
      `| ${i + 1} | ${cell(p.name)} (\`${codeCell(p.id)}\`) | ${formatTokens(p.freeTokensPerMonth)} | ` +
        `${p.tos} | ${cell(providerNotes(p))} | ${cell(models)} |`
    );
  });
  lines.push(
    "",
    "Free tokens/month is the documented recurring quota anyone can open, with each shared pool " +
      "counted once (a pool two providers share appears in both rows but once in the total). " +
      "Credits, gated quotas and uncapped access are listed under Notes and not added to it. ToS " +
      "verdicts come from the catalog (the strictest of a provider's models): ok, caution, " +
      "ambiguous, avoid (terms prohibit proxy or non-personal use), or unknown.",
    ""
  );
  return lines.join("\n");
}

// ─── CLI options ────────────────────────────────────────────────────────────────────────────────

const SCRIPTABLE_SCRIPT_NAME = "Extract Free Providers";
const SCRIPTABLE_OUTPUT_FOLDER = "free-providers";
const SCRIPTABLE_ICLOUD_ON_MAC = "Library/Mobile Documents/iCloud~dk~simonbs~Scriptable/Documents";

/** Read when no checkout is around (always on an iPhone); the owner's fork is private. */
const DEFAULT_REMOTE_ROOT = "https://raw.githubusercontent.com/cheaper-inference/OmniRoute/main";

/** A GITHUB_TOKEN, when set, is sent only to this host (it lets a phone read a private fork). */
const GITHUB_RAW_PREFIX = "https://raw.githubusercontent.com/";

const USAGE = `Usage: node extract-free-providers.cjs [options]
       (on an iPhone: run "${SCRIPTABLE_SCRIPT_NAME}" in Scriptable; pass options as the Shortcuts parameter)

  --root <path|url>     OmniRoute checkout, or a raw base URL such as
                        https://raw.githubusercontent.com/<owner>/OmniRoute/<branch>
                        (default: the nearest checkout above this script or the current
                        directory, else ${DEFAULT_REMOTE_ROOT})
  --out <dir>           where to write ${OUTPUT_FILES.json} and ${OUTPUT_FILES.md} (default: ., which is
                        iCloud Drive/Scriptable/${SCRIPTABLE_OUTPUT_FOLDER} on an iPhone)
  --format <f>          json, md or both (default: both)
  --stdout              print one format (--format json or md) instead of writing files
                        (on an iPhone: show it and hand it to Shortcuts)
  --install-scriptable  copy this file into Scriptable's iCloud folder so it syncs to your iPhone (Mac)
  -h, --help            show this help

A GITHUB_TOKEN (environment variable on a Mac, Scriptable Keychain entry on an iPhone) is sent to
raw.githubusercontent.com only, to read a private fork.
`;

class UsageError extends Error {}

function parseArgs(argv) {
  const opts = {
    root: null,
    out: ".",
    format: "both",
    stdout: false,
    installScriptable: false,
    help: false,
  };
  const valueAfter = (i, flag) => {
    const v = argv[i + 1];
    if (v === undefined || v.startsWith("--")) throw new UsageError(`${flag} needs a value`);
    return v;
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--root") opts.root = valueAfter(i++, a);
    else if (a === "--out") opts.out = valueAfter(i++, a);
    else if (a === "--format") opts.format = valueAfter(i++, a);
    else if (a === "--stdout") opts.stdout = true;
    else if (a === "--install-scriptable") opts.installScriptable = true;
    else if (a === "-h" || a === "--help") opts.help = true;
    else throw new UsageError(`unknown option ${a}`);
  }
  if (opts.help) return opts;
  if (!["json", "md", "both"].includes(opts.format)) {
    throw new UsageError(`--format must be json, md or both (got ${opts.format})`);
  }
  if (opts.stdout && opts.format === "both") {
    throw new UsageError("--stdout prints one format: add --format json or --format md");
  }
  return opts;
}

const FETCH_TIMEOUT_MS = 30_000;

/**
 * Splits a Shortcuts text parameter such as `--format md --out "my lists"` into argv tokens.
 * Straight and curly quotes (which iOS keyboards type) both group words.
 */
function splitArgString(text) {
  const tokens = [];
  for (const m of text.matchAll(/"([^"]*)"|'([^']*)'|“([^”]*)”|‘([^’]*)’|(\S+)/g)) {
    tokens.push(m[1] ?? m[2] ?? m[3] ?? m[4] ?? m[5]);
  }
  return tokens;
}

/** argv from Scriptable's `args`: a Shortcuts parameter, a `?args=` URL query, or shared text. */
function scriptableArgv(input) {
  if (!input) return [];
  const param = input.shortcutParameter;
  if (Array.isArray(param)) return param.map(String);
  if (typeof param === "string") return splitArgString(param);
  if (param !== null && typeof param === "object") {
    throw new UsageError("pass the options to Run Script as text, e.g. --format json --stdout");
  }
  const query = input.queryParameters ?? {};
  if (typeof query.args === "string") return splitArgString(query.args);
  return splitArgString((input.plainTexts ?? []).join(" "));
}

// ─── Runtime: Node on a Mac, Scriptable on an iPhone ────────────────────────────────────────────
// Scriptable runs this same file as a plain script on JavaScriptCore, which has no import/export
// statements, import.meta, process, require, fetch or URL. Everything above this banner is plain
// ECMAScript; files, network, arguments and output go only through the runtime object below.

function detectRuntimeKind() {
  if (
    typeof FileManager !== "undefined" &&
    typeof Request !== "undefined" &&
    typeof Script !== "undefined"
  ) {
    return "scriptable";
  }
  if (typeof process !== "undefined" && process.versions?.node) return "node";
  return "unknown";
}

function createNodeRuntime() {
  const fs = require("node:fs");
  const fsp = require("node:fs/promises");
  const path = require("node:path");
  const os = require("node:os");
  return Object.freeze({
    kind: "node",
    argv: process.argv.slice(2),
    secret: (name) => process.env[name] || undefined,
    async fetchText(url, headers) {
      const res = await fetch(url, { headers, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
      return res.text();
    },
    readRepoFile: (root, rel) => fsp.readFile(path.join(root, ...rel.split("/")), "utf8"),
    findCheckout(marker) {
      for (const start of [__dirname, process.cwd()]) {
        for (let dir = start; ; dir = path.dirname(dir)) {
          if (fs.existsSync(path.join(dir, ...marker.split("/")))) return dir;
          if (path.dirname(dir) === dir) break;
        }
      }
      return null;
    },
    async writeOutput(dir, file, text) {
      await fsp.mkdir(dir, { recursive: true });
      const target = path.join(dir, file);
      await fsp.writeFile(target, text, "utf8");
      return target;
    },
    async installForScriptable() {
      const dir = path.join(os.homedir(), ...SCRIPTABLE_ICLOUD_ON_MAC.split("/"));
      if (!fs.existsSync(dir)) {
        throw new Error(
          `Scriptable's iCloud folder is not on this Mac (${dir}). Install Scriptable on the ` +
            "iPhone with iCloud Drive on, open it once, and let iCloud sync; or AirDrop this file " +
            `to the phone and save it in Scriptable as "${SCRIPTABLE_SCRIPT_NAME}".`
        );
      }
      const target = path.join(dir, `${SCRIPTABLE_SCRIPT_NAME}.js`);
      await fsp.copyFile(__filename, target);
      return target;
    },
    print: async (text) => {
      process.stdout.write(text);
    },
    present: async () => {},
    log: (message) => process.stderr.write(`${message}\n`),
    fail: async (message, exitCode) => {
      process.stderr.write(`extract-free-providers: ${message}\n`);
      process.exitCode = exitCode;
    },
    done: () => {},
  });
}

function scriptableFileManager() {
  try {
    return FileManager.iCloud();
  } catch {
    return FileManager.local(); // iCloud Drive is off on this phone
  }
}

function createScriptableRuntime() {
  const fm = scriptableFileManager();
  const outputBase = fm.joinPath(fm.documentsDirectory(), SCRIPTABLE_OUTPUT_FOLDER);
  // Relative paths live in iCloud Drive/Scriptable/free-providers; joinPath drops "." and "..".
  const resolveDir = (dir) =>
    `/${dir.startsWith("/") ? joinPath("", dir) : joinPath(outputBase, dir)}`;
  const present = async (text) => {
    Script.setShortcutOutput(text);
    if (config.runsInApp) await QuickLook.present(text, false);
  };
  return Object.freeze({
    kind: "scriptable",
    argv: scriptableArgv(typeof args === "undefined" ? undefined : args),
    secret: (name) => (Keychain.contains(name) ? Keychain.get(name) : undefined),
    async fetchText(url, headers) {
      const request = new Request(url);
      request.headers = headers;
      request.timeoutInterval = FETCH_TIMEOUT_MS / 1000; // Scriptable counts in seconds
      const body = await request.loadString();
      const status = request.response?.statusCode ?? 0;
      if (status < 200 || status >= 300) throw new Error(`HTTP ${status} for ${url}`);
      return body;
    },
    async readRepoFile(root, rel) {
      const full = `${resolveDir(root)}/${rel}`;
      if (!fm.fileExists(full)) throw new Error(`${full} not found`);
      if (fm.isFileStoredIniCloud(full) && !fm.isFileDownloaded(full)) {
        await fm.downloadFileFromiCloud(full);
      }
      return fm.readString(full);
    },
    findCheckout: () => null,
    async writeOutput(dir, file, text) {
      const target = resolveDir(dir);
      if (!fm.fileExists(target)) fm.createDirectory(target, true);
      const full = fm.joinPath(target, file);
      fm.writeString(full, text);
      return full;
    },
    async installForScriptable() {
      throw new UsageError(
        "--install-scriptable runs on the Mac; this copy is already in Scriptable"
      );
    },
    print: present,
    present,
    log: (message) => console.log(message),
    fail: async (message) => {
      console.error(`extract-free-providers: ${message}`);
      await present(`Error: ${message}`);
    },
    done: () => Script.complete(),
  });
}

function createRuntime() {
  const kind = detectRuntimeKind();
  if (kind === "scriptable") return createScriptableRuntime();
  if (kind === "node") return createNodeRuntime();
  throw new Error(
    "unsupported runtime: run this file with Node on a Mac or in Scriptable on an iPhone"
  );
}

// ─── CLI ────────────────────────────────────────────────────────────────────────────────────────

function remoteHeaders(url, runtime) {
  const token = url.startsWith(GITHUB_RAW_PREFIX) ? runtime.secret("GITHUB_TOKEN") : undefined;
  return token ? { Authorization: `token ${token}` } : {};
}

/** `read(relPath)` over a checkout path or a raw base URL. */
function makeReader(root, runtime) {
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(root)) {
    if (!/^https:\/\//i.test(root)) throw new UsageError(`--root URL must use https: ${root}`);
    const base = root.replace(/\/+$/, "");
    return async (rel) => {
      const url = `${base}/${rel}`;
      const headers = remoteHeaders(url, runtime);
      try {
        return await runtime.fetchText(url, headers);
      } catch (err) {
        const privateRepoHint =
          url.startsWith(GITHUB_RAW_PREFIX) &&
          !headers.Authorization &&
          /HTTP 404/.test(err.message);
        if (!privateRepoHint) throw err;
        throw new Error(`${err.message} (a private repository needs a GITHUB_TOKEN)`);
      }
    };
  }
  return (rel) => runtime.readRepoFile(root, rel);
}

/** Read every source under `root` (a checkout path or a raw base URL) and build the report. */
async function extractFreeProviders(root, runtime = createRuntime()) {
  const read = makeReader(root, runtime);
  const [models, regimes, tos] = await Promise.all([
    read(CATALOG_PATHS.models),
    read(CATALOG_PATHS.regimes),
    read(CATALOG_PATHS.tos),
  ]);
  const catalog = parseCatalog({ models, regimes, tos });
  const { names, warnings } = await loadProviderNames(read);
  const report = buildFreeProviderReport(catalog, names);
  const unnamed = report.providers.filter((p) => !names.has(p.id)).map((p) => p.id);
  if (unnamed.length > 0) warnings.push(`no display name found for: ${unnamed.join(", ")}`);
  return { report, warnings };
}

function resolveRoot(opts, runtime) {
  if (opts.root) return opts.root;
  const checkout = runtime.findCheckout(CATALOG_PATHS.models);
  if (checkout) return checkout;
  if (runtime.kind === "node") {
    runtime.log(
      `no OmniRoute checkout found; reading the public catalog at ${DEFAULT_REMOTE_ROOT}`
    );
  }
  return DEFAULT_REMOTE_ROOT;
}

async function main(argv, runtime = createRuntime()) {
  const opts = parseArgs(argv);
  if (opts.help) return runtime.print(USAGE);
  if (opts.installScriptable) {
    const target = await runtime.installForScriptable();
    runtime.log(`copied to ${target}; it shows up in Scriptable as "${SCRIPTABLE_SCRIPT_NAME}"`);
    return undefined;
  }

  const { report, warnings } = await extractFreeProviders(resolveRoot(opts, runtime), runtime);
  for (const w of warnings) runtime.log(`warning: ${w}`);

  const outputs = [];
  if (opts.format !== "md") outputs.push([OUTPUT_FILES.json, renderJson(report)]);
  if (opts.format !== "json") outputs.push([OUTPUT_FILES.md, renderMarkdown(report)]);
  if (opts.stdout) return runtime.print(outputs[0][1]); // parseArgs allows one format with --stdout

  const written = [];
  for (const [file, text] of outputs) written.push(await runtime.writeOutput(opts.out, file, text));
  runtime.log(`${report.totals.providerCount} free providers → ${written.join(", ")}`);
  return runtime.present(outputs[outputs.length - 1][1]);
}

/** Reports an error raised before a runtime exists (e.g. no usable FileManager on the phone). */
function reportStartupFailure(message, exitCode) {
  console.error(`extract-free-providers: ${message}`);
  if (detectRuntimeKind() === "scriptable") Script.setShortcutOutput(`Error: ${message}`);
  else if (typeof process !== "undefined") process.exitCode = exitCode;
}

/**
 * Runs the CLI and always finishes: on failure the error goes to stderr and the exit code (Node)
 * or to the Shortcuts output as "Error: …" (Scriptable), and Script.complete() runs either way.
 */
async function runCli(makeRuntime) {
  let runtime = null;
  try {
    runtime = makeRuntime();
    await main(runtime.argv, runtime);
  } catch (err) {
    const usage = err instanceof UsageError;
    const message = `${err.message}${usage ? `\n${USAGE}` : ""}`;
    if (runtime) await runtime.fail(message, usage ? 2 : 1);
    else reportStartupFailure(message, usage ? 2 : 1);
  } finally {
    if (runtime) runtime.done();
    else if (detectRuntimeKind() === "scriptable") Script.complete();
  }
}

// ─── Entry point ────────────────────────────────────────────────────────────────────────────────
// Node: `node extract-free-providers.cjs` runs the CLI, and require() returns the API below.
// Scriptable: running the script runs the CLI. Anywhere else, loading the file does nothing.

const API = Object.freeze({
  CATALOG_PATHS,
  DEFAULT_REMOTE_ROOT,
  OUTPUT_FILES,
  TOS_SEVERITY,
  UsageError,
  buildFreeProviderReport,
  createRuntime,
  extractConst,
  extractFreeProviders,
  extractSetMembers,
  formatTokens,
  hasConst,
  joinPath,
  loadProviderNames,
  main,
  parseArgs,
  parseCatalog,
  parseProviderNames,
  parseValue,
  relativeImports,
  renderJson,
  renderMarkdown,
  scriptableArgv,
  splitArgString,
});

switch (detectRuntimeKind()) {
  case "node":
    module.exports = API;
    if (require.main === module) runCli(createRuntime);
    break;
  case "scriptable":
    // Not awaited: CommonJS has no top-level await. Script.complete() in runCli ends the run.
    runCli(createRuntime);
    break;
  default:
    break;
}
