import {
  isFreeTierProviderRows,
  locateFreeTierProviderTable,
  renderFreeTierProviderTable,
} from "../docs/freeTierProviderTable.mjs";
import { frozenReadmeLines, isReadmeDigitEdit } from "./derived-refresh-digit-docs.mjs";

const MAX_ROWS = 500;
const TABLE_MARKER = "\0";

// formatFreeTierTokens prints whole thousands, whole millions or tenths below 10M,
// and billions with two fixed decimals. Positive amounts can round down to 0K.
const TOKEN_AMOUNT =
  /(?:0|[1-9][0-9]{0,2})K|[1-9][0-9]{0,2}M|[1-9]\.[1-9]M|[1-9][0-9]{0,20}\.[0-9]{2}B/.source;
const PER_MODEL_CAPS = / \([1-9][0-9]{0,9} per-model caps\)/.source;
const MONTHLY_LABEL = /uncapped\\\*|not counted|not counted \(`avoid`\)|—/.source;
const ACCESS_CHECK =
  /behind a (?:regional identity|card|deposit|KYC|phone|Telegram|Discord|region|invite|waitlist) check/
    .source;

export const FREE_TIER_PROVIDER_VOCABULARY = Object.freeze({
  provider: /^[a-z0-9][a-z0-9._-]{0,63}$/,
  freeType: /^(?:recurring|uncapped|credit \(rec\.\)|keyless|signup credit)$/,
  realTokensPerMonth: new RegExp(
    `^(?:~(?:${TOKEN_AMOUNT}|(?:${TOKEN_AMOUNT})${PER_MODEL_CAPS})|${MONTHLY_LABEL}|${ACCESS_CHECK})$`
  ),
  firstMonthCredit: new RegExp(`^(?:—|${TOKEN_AMOUNT})$`),
  tos: /^(?:avoid|caution|ambiguous|unknown|ok)$/,
  models: /^[1-9][0-9]{0,3}$/,
});

export function hasFreeTierProviderVocabulary(rows) {
  if (!Array.isArray(rows) || rows.length < 1 || rows.length > MAX_ROWS) return false;
  if (!isFreeTierProviderRows(rows)) return false;

  const vocabulary = Object.entries(FREE_TIER_PROVIDER_VOCABULARY);
  const providers = new Set();
  for (const row of rows) {
    if (providers.has(row.provider) || !vocabulary.every(([key, rule]) => rule.test(row[key]))) {
      return false;
    }
    providers.add(row.provider);
  }
  return true;
}

function maskTable(text, { start, end }) {
  return text.slice(0, start) + TABLE_MARKER + text.slice(end);
}

export function isFreeTierProviderTableRefresh(before, after, rows) {
  if (before === after || before.includes(TABLE_MARKER) || after.includes(TABLE_MARKER)) {
    return false;
  }
  if (!hasFreeTierProviderVocabulary(rows)) return false;
  const previous = locateFreeTierProviderTable(before);
  const current = locateFreeTierProviderTable(after);
  if (previous.error || current.error) return false;
  if (after.slice(current.start, current.end) !== renderFreeTierProviderTable(rows)) return false;

  const maskedBefore = maskTable(before, previous);
  const oldLines = maskedBefore.split("\n");
  const newLines = maskTable(after, current).split("\n");
  if (oldLines.length !== newLines.length) return false;

  // The table's pipe-prefixed lines do not open or close Markdown code fences.
  const frozenLines = frozenReadmeLines(maskedBefore);
  return oldLines.every(
    (line, index) =>
      line === newLines[index] ||
      (!frozenLines.has(index + 1) && isReadmeDigitEdit(line, newLines[index]))
  );
}
