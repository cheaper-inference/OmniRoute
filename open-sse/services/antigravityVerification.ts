/**
 * Antigravity / Google Cloud Code "verify your account" challenge & appeal links.
 *
 * Google answers some Antigravity requests with `403 VALIDATION_REQUIRED`
 * ("Verify your account to continue") or `403 PERMISSION_DENIED (TOS_VIOLATION)`
 * ("This service has been disabled in this account for violation of Terms of Service")
 * and ships the URL that unlocks or appeals the account in the error body —
 * `error.details[].metadata.validation_url`, `error.details[].metadata.appeal_url`,
 * `error.details[].links[].url`, `ineligibleTiers[].validationUrl` or free text.
 * A `RESTRICTED_AGE` refusal can omit the URL, so use Google's age verification page.
 * errorClassifier.ts already handles classification; this module extracts the
 * URL so the dashboard can offer it to the operator.
 *
 * Pure (no DB, no logging): the URL may carry a continuation token, so callers
 * must never log it or echo it into a client-facing error body.
 */

import { redactGoogleMyAccountUrls } from "../utils/googleMyAccountRedaction.ts";
import { isAntigravityQuotaProvider } from "./antigravityQuotaFamily.ts";

type JsonRecord = Record<string, unknown>;

const GOOGLE_ACCOUNTS_HOST = "accounts.google.com";
const GOOGLE_MYACCOUNT_HOST = "myaccount.google.com";
const GOOGLE_FORMS_HOST = "forms.gle";
const GOOGLE_DOCS_HOST = "docs.google.com";
const GOOGLE_AGE_VERIFICATION_PATH = "/age-verification";
export const GOOGLE_AGE_VERIFICATION_URL = `https://${GOOGLE_MYACCOUNT_HOST}${GOOGLE_AGE_VERIFICATION_PATH}`;
const VERIFICATION_WORDING =
  /validation|verif|appeal|tos_violation|violation of terms|restricted_age/i;
const AGE_VERIFICATION_WORDING =
  /\brestricted_age\b|\bage verification\b|\bverif(?:y|ied) your age\b|\bmust be (?:at least )?18 years old\b/i;
// Bounded quantifier keeps the scan linear on untrusted upstream text. A backslash ends the
// link unless it escapes a slash, so raw text like `...x=1\"` does not leak into the URL.
const FREE_TEXT_URL =
  /https:(?:\\\/\\\/|\/\/)(?:accounts\.google\.com|myaccount\.google\.com|forms\.gle|docs\.google\.com(?:\/|\\\/)forms)(?:\/|\\\/)(?:[^\s"'\\<>]|\\\/){1,2048}/i;

function asRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

/** Only Google account verification or official Google appeal forms are ever surfaced as a link. */
export function isGoogleVerificationUrl(candidate: unknown): candidate is string {
  if (typeof candidate !== "string" || candidate.length === 0) return false;
  try {
    const normalized = candidate.replace(/\\\//g, "/");
    const parsed = new URL(normalized);
    if (parsed.protocol !== "https:") return false;
    const hostname = parsed.hostname.toLowerCase();
    if (
      hostname === GOOGLE_ACCOUNTS_HOST ||
      hostname === GOOGLE_MYACCOUNT_HOST ||
      hostname === GOOGLE_FORMS_HOST
    ) {
      return true;
    }
    if (hostname === GOOGLE_DOCS_HOST && parsed.pathname.startsWith("/forms/")) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

function hasAgeVerificationWording(value: unknown): boolean {
  return typeof value === "string" && AGE_VERIFICATION_WORDING.test(value);
}

function isRestrictedAge(record: JsonRecord): boolean {
  return (
    record.reasonCode === "RESTRICTED_AGE" ||
    record.reason === "RESTRICTED_AGE" ||
    hasAgeVerificationWording(record.reasonMessage)
  );
}

function collectTierCandidates(json: JsonRecord, out: unknown[]): void {
  for (const tier of asArray(json.ineligibleTiers)) {
    const record = asRecord(tier);
    if (!record) continue;
    out.push(record.validationUrl, record.validation_url, record.appeal_url);
    if (isRestrictedAge(record)) out.push(GOOGLE_AGE_VERIFICATION_URL);
  }
  out.push(json.validationUrl, json.validation_url, json.appeal_url);
  if (isRestrictedAge(json)) out.push(GOOGLE_AGE_VERIFICATION_URL);
}

function collectDetailCandidates(details: JsonRecord[], out: unknown[]): void {
  for (const detail of details) {
    const meta = asRecord(detail.metadata);
    if (meta) out.push(meta.validation_url, meta.validationUrl, meta.appeal_url, meta.appealUrl);
    if (isRestrictedAge(detail) || (meta && isRestrictedAge(meta))) {
      out.push(GOOGLE_AGE_VERIFICATION_URL);
    }
  }
}

function collectJsonCandidates(json: JsonRecord, out: unknown[]): void {
  collectTierCandidates(json, out);

  const err = asRecord(json.error) ?? json;
  const details = asArray(err.details)
    .map(asRecord)
    .filter((d): d is JsonRecord => d !== null);
  collectDetailCandidates(details, out);

  if (isRestrictedAge(err) || hasAgeVerificationWording(err.message)) {
    out.push(GOOGLE_AGE_VERIFICATION_URL);
  }

  // Help links are generic (they also point at support pages), so only trust
  // them when the error itself is a verification challenge.
  const message = typeof err.message === "string" ? err.message : "";
  const isVerificationError =
    VERIFICATION_WORDING.test(message) ||
    details.some((d) => typeof d.reason === "string" && VERIFICATION_WORDING.test(d.reason));
  if (!isVerificationError) return;
  for (const detail of details) {
    for (const link of asArray(detail.links)) out.push(asRecord(link)?.url);
  }
}

function collectTextCandidates(text: string, out: unknown[]): void {
  if (!text || !VERIFICATION_WORDING.test(text)) return;
  const match = text.match(FREE_TEXT_URL);
  if (match) out.push(match[0]);
}

/**
 * Best-effort extraction of the Google account-verification URL from an upstream
 * payload (parsed JSON or raw text). Returns the normalized URL, or null.
 */
export function extractVerificationUrl(payload: unknown): string | null {
  if (payload === null || payload === undefined) return null;

  let json: unknown = payload;
  let text = "";
  if (typeof payload === "string") {
    text = payload;
    try {
      json = JSON.parse(payload);
    } catch {
      json = null;
    }
  }

  const candidates: unknown[] = [];
  const root = asRecord(Array.isArray(json) ? json[0] : json);
  if (root) collectJsonCandidates(root, candidates);

  collectTextCandidates(text, candidates);
  if (!root && hasAgeVerificationWording(text)) candidates.push(GOOGLE_AGE_VERIFICATION_URL);

  for (const candidate of candidates) {
    const normalized = typeof candidate === "string" ? candidate.replace(/\\\//g, "/") : candidate;
    if (isGoogleVerificationUrl(normalized)) return new URL(normalized).href;
  }
  return null;
}

// Unlike FREE_TEXT_URL this keeps going past a backslash: a raw JSON body may hold the
// continuation token behind a `\u0026`, and masking too much is the safe side for a log.
const ANY_ACCOUNTS_OR_APPEAL_URL =
  /https:(?:\\\/\\\/|\/\/)(?:accounts\.google\.com|forms\.gle|docs\.google\.com(?:\/|\\\/)forms(?:\/|\\\/))[^\s"'<>]{1,2048}/gi;
/** Masks Google account and appeal links before a raw upstream body is logged. */
export function redactVerificationUrls(text: string): string {
  return redactGoogleMyAccountUrls(text).replace(ANY_ACCOUNTS_OR_APPEAL_URL, "[verification-url]");
}

/** Reads the persisted link from a connection's providerSpecificData (validated). */
export function readStoredVerificationUrl(providerSpecificData: unknown): string | null {
  const url = asRecord(providerSpecificData)?.verificationUrl;
  return isGoogleVerificationUrl(url) ? url : null;
}

/** Build the dashboard action from the validated link stored on the connection. */
export function getGoogleVerificationAction(providerSpecificData: unknown, email?: string) {
  const href = readStoredVerificationUrl(providerSpecificData);
  if (!href) return null;

  const destination = new URL(href.replace(/\\\//g, "/"));
  if (destination.hostname !== GOOGLE_MYACCOUNT_HOST) return { href, isAgeVerification: false };

  const isAgeVerification = destination.pathname === GOOGLE_AGE_VERIFICATION_PATH;
  const accountEmail = email?.trim();
  if (!accountEmail?.includes("@")) return { href: destination.href, isAgeVerification };

  // My Account pages otherwise use the browser's default signed-in Google account.
  destination.searchParams.set("authuser", accountEmail);
  const chooser = new URL(`https://${GOOGLE_ACCOUNTS_HOST}/AccountChooser`);
  chooser.searchParams.set("Email", accountEmail);
  chooser.searchParams.set("continue", destination.href);
  return { href: chooser.href, isAgeVerification };
}

export function readVerificationCooldownUntil(providerSpecificData: unknown): string | null {
  const until = asRecord(providerSpecificData)?.verificationCooldownUntil;
  return typeof until === "string" && Number.isFinite(Date.parse(until)) ? until : null;
}

export function getActiveAntigravityVerificationCooldown(connection: {
  provider?: unknown;
  providerSpecificData?: unknown;
}): string | null {
  if (typeof connection.provider !== "string" || !isAntigravityQuotaProvider(connection.provider)) {
    return null;
  }
  const until = readVerificationCooldownUntil(connection.providerSpecificData);
  return until && Date.parse(until) > Date.now() ? until : null;
}
