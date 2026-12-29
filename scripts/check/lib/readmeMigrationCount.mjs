import fs from "node:fs";
import path from "node:path";
import { parseFragment } from "parse5";
import { inDigitsOf } from "./derivedClaims.mjs";

function normalizeDigits(value) {
  return value.replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) % 16));
}

function readTextContent(node) {
  if (node.nodeName === "#text") return node.value;
  return (node.childNodes ?? []).map(readTextContent).join("");
}

// Digit runs of the raw HTML that are visible text: tags (`<code>`) and character references
// (`&#160;`) are skipped, so the runs line up one-to-one with the digits parse5 reads.
const RAW_TOKEN = /<[^>]*>|&#?\w+;|[0-9٠-٩۰-۹]+/g;

function visibleDigitRuns(raw) {
  const runs = [];
  for (const m of raw.matchAll(RAW_TOKEN)) {
    if (m[0].startsWith("<") || m[0].startsWith("&")) continue;
    runs.push({ text: m[0], start: m.index, end: m.index + m[0].length });
  }
  return runs;
}

// The order of the row's two counts.
const MODULES = 0;
const MIGRATIONS = 1;

/**
 * Locates one count (`MODULES` or `MIGRATIONS`) of a translated README's database row.
 *
 * All README translations retain this table's stable product names and em dash. The prose
 * after it has exactly two counts: domain modules, then migrations. Wording and numeral
 * placement within each phrase vary across languages.
 *
 * Returns `{ error, claims }`: `error` is the release-mode failure detail when the row is not
 * where it must be (the claim is required in every mirror), else `claims` holds the one claim
 * with the span of its digits (`start === -1` when the visible digits could not be mapped back
 * to the raw HTML, which makes the claim unrewritable but still comparable).
 */
function locateDatabaseRowCount(content, position) {
  const rows = [...content.matchAll(/<tr\b[^>]*>[\s\S]*?<\/tr>/g)].filter(([row]) =>
    row.includes("better-sqlite3")
  );
  if (rows.length !== 1) {
    return { error: "expected one translated database table row", claims: [] };
  }
  const row = rows[0];
  const dash = row[0].match(/—([\s\S]*?)<\/td>/);
  const tail = dash?.[1] ?? "";
  const counts = normalizeDigits(readTextContent(parseFragment(tail))).match(/\d+/g) ?? [];
  if (counts.length !== 2) {
    return { error: "expected module and migration counts in database row", claims: [] };
  }
  const value = Number(counts[position]);
  let span = { start: -1, end: -1, raw: counts[position] };
  if (dash) {
    const tailStart = row.index + dash.index + 1; // "—" is one UTF-16 unit
    const runs = visibleDigitRuns(tail);
    const run = runs[position];
    if (runs.length === 2 && Number(normalizeDigits(run.text)) === value) {
      span = { start: tailStart + run.start, end: tailStart + run.end, raw: run.text };
    }
  }
  return {
    error: null,
    claims: [{ value, text: span.raw, start: span.start, end: span.end }],
  };
}

/** The plan that rewrites one located count in the mirror's own digits. */
function planDatabaseRowCount({ error, claims }, actual, noun) {
  if (error) return { edits: [], manual: [error] };
  const claim = claims[0];
  if (claim.value === actual) return { edits: [], manual: [] };
  if (claim.start < 0) {
    return {
      edits: [],
      manual: [`${noun} count ${claim.value} could not be located in the raw row`],
    };
  }
  return {
    edits: [{ start: claim.start, end: claim.end, to: inDigitsOf(claim.text, String(actual)) }],
    manual: [],
  };
}

/** The checks over the translated database row: its migration count, then its module count. */
export function buildReadmeDatabaseRowChecks(root, { migrations, dbModules }) {
  const config = JSON.parse(fs.readFileSync(path.join(root, "config/i18n.json"), "utf8"));
  const files = config.locales
    .filter(({ code }) => code !== "en")
    .map(({ code }) => `docs/i18n/${code}/README.md`);
  const rowCheck = ({ position, actual, noun, counted, ...check }) => ({
    ...check,
    actual,
    strict: true,
    // Derived: the count comes from the tree. PR mode diffs the row against the base; the
    // release refresh rewrites it in the mirror's own digits.
    scope: "derived",
    files,
    validate: (content) => {
      const { error, claims } = locateDatabaseRowCount(content, position);
      if (error) return { ok: false, detail: error };
      const found = claims[0].value;
      return {
        ok: found === actual,
        detail: `translated database row: ${found} ${noun}s; ${counted}: ${actual}`,
      };
    },
    extract: (content) => locateDatabaseRowCount(content, position).claims,
    plan: (content) =>
      planDatabaseRowCount(locateDatabaseRowCount(content, position), actual, noun),
  });
  return [
    rowCheck({
      label: "DB migrations count (README mirrors)",
      claimId: "database-migrations",
      docKey: "migrations",
      requireClaim: true,
      position: MIGRATIONS,
      actual: migrations,
      noun: "migration",
      counted: "SQL files",
    }),
    rowCheck({
      label: "DB modules count (README mirrors)",
      claimId: "database-modules",
      docKey: "db modules",
      // the same row: the migrations check already reports a missing one
      requireClaim: false,
      position: MODULES,
      actual: dbModules,
      noun: "module",
      counted: "src/lib/db files",
    }),
  ];
}
