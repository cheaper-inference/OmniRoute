/**
 * An Anthropic-format upstream (a relay, a gateway, a plan) can refuse a beta the client negotiated:
 *   400 Unexpected value(s) `X` for the `anthropic-beta` header
 *   400 invalid beta flag
 *   400 ... long context beta is not yet available ...
 * Claude Code answers by sending the request again once without that beta. Same here, and the
 * rejection is remembered per connection so the next request leaves the beta out at once.
 *
 * Only a beta the client sent and OmniRoute forwards (FORWARDABLE_CLIENT_BETAS) can be dropped.
 * The betas OmniRoute adds for its own identity are never touched.
 */
import { readErrorBodyText } from "../../utils/error.ts";
import { lruMap } from "../../utils/lruMap.ts";
import { HTTP_STATUS } from "../../config/constants.ts";
import {
  FORWARDABLE_CLIENT_BETAS,
  SAFEGUARDS_PAIRED_BETAS,
} from "../../config/anthropicHeaders.ts";

const CONTEXT_1M = "context-1m-2025-08-07";
// Betas OmniRoute did not forward until recently. A refusal that names no beta takes these out
// first, and the resend is judged again: without them it is the request the upstream got before.
const NEWLY_FORWARDED = [
  "thinking-display-titles-2026-12-01",
  "fine-grained-tool-streaming-2025-05-14",
  "dangerous-tool-use-2026-10-15",
  "dangerous-tool-use-classifier-tool-calls-2026-11-23",
  "auto-mode-classifier-2026-07-16",
];
// Only the start of a 400 body is read for the refused betas.
const INSPECTED_PREFIX = 4096;
const OPENER = "unexpected value(s)";
const CLOSER = "for the";
const QUOTES = "`'\"";

// Keyed by provider and connection: one plan or relay rejecting a beta says nothing about another.
// shortcut: no TTL (like the learned max_tokens caps), a restart forgets it; add one if a plan
// that gains the beta later must pick it up without a restart.
const learned = lruMap<Set<string>>(500);
const learnKey = (provider: string, connectionId: string) => `${provider}::${connectionId}`;

export function __test_resetLearnedRejectedBetas(): void {
  learned.clear();
}

const isSpace = (ch: string | undefined) => ch !== undefined && /\s/.test(ch);

function skipSpaces(text: string, from: number): number {
  let at = from;
  while (isSpace(text[at])) at++;
  return at;
}

function skipQuote(text: string, at: number): number {
  return at < text.length && QUOTES.includes(text[at]) ? at + 1 : at;
}

/** Whether `text` (lower-cased) has `for the [quote]anthropic-beta[quote] header` at `at`. */
function isHeaderClause(text: string, at: number): boolean {
  const afterCloser = at + CLOSER.length;
  let cursor = skipSpaces(text, afterCloser);
  if (cursor === afterCloser) return false;
  cursor = skipQuote(text, cursor);
  const separator = text[cursor + "anthropic".length];
  if (
    !text.startsWith("anthropic", cursor) ||
    (separator !== "-" && separator !== "_") ||
    !text.startsWith("beta", cursor + "anthropic-".length)
  ) {
    return false;
  }
  cursor = skipQuote(text, cursor + "anthropic-beta".length);
  const afterName = cursor;
  cursor = skipSpaces(text, afterName);
  return cursor > afterName && text.startsWith("header", cursor);
}

/**
 * The values between "Unexpected value(s)" and "for the `anthropic-beta` header" (the same
 * wordings as before, case-insensitive), or null when the message does not name any.
 */
function namedRejection(text: string): string | null {
  const lower = text.replace(/[A-Z]/g, (ch) => ch.toLowerCase());
  let open = lower.indexOf(OPENER);
  while (open >= 0 && !isSpace(lower[open + OPENER.length])) {
    open = lower.indexOf(OPENER, open + 1);
  }
  if (open < 0) return null;
  const valuesStart = open + OPENER.length;
  for (let at = lower.indexOf(CLOSER, valuesStart); at >= 0; at = lower.indexOf(CLOSER, at + 1)) {
    if (at - 1 > valuesStart && isSpace(lower[at - 1]) && isHeaderClause(lower, at)) {
      return text.slice(valuesStart, at).trim();
    }
  }
  return null;
}

/** Betas the error names; the long-context beta when the wording does not name one; else none. */
export function parseRejectedBetas(errText: string): string[] {
  const text = errText.slice(0, INSPECTED_PREFIX);
  const named = namedRejection(text);
  if (named !== null) {
    return named
      .split(/[\s,]+/)
      .map((token) => token.replace(/^[`'"]+|[`'"]+$/g, "").toLowerCase())
      .filter(Boolean);
  }
  // Nameless wordings: Claude Code reads them as the long-context beta.
  return /invalid beta flag|long context beta/i.test(text) ? [CONTEXT_1M] : [];
}

/** Whether the error refuses a beta without saying which one. */
function refusesUnnamedBeta(errText: string): boolean {
  const text = errText.slice(0, INSPECTED_PREFIX);
  return (
    namedRejection(text) === null &&
    /invalid beta flag/i.test(text) &&
    !/long context beta/i.test(text)
  );
}

function betaKey(headers: Record<string, string>): string | undefined {
  return Object.keys(headers).find((key) => key.toLowerCase() === "anthropic-beta");
}

function betaTokens(headers: Record<string, string>): string[] {
  const key = betaKey(headers);
  if (!key) return [];
  return String(headers[key])
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

function dropBetas(headers: Record<string, string>, drop: Set<string>): string[] {
  const key = betaKey(headers);
  if (!key) return [];
  const tokens = betaTokens(headers);
  const removed = tokens.filter((t) => drop.has(t.toLowerCase()));
  if (removed.length === 0) return [];
  const kept = tokens.filter((t) => !drop.has(t.toLowerCase()));
  if (kept.length > 0) headers[key] = kept.join(",");
  else delete headers[key];
  return removed;
}

/** Leave out the betas this connection already refused. Mutates `headers`. */
export function stripLearnedRejectedBetas(
  headers: Record<string, string>,
  provider: string,
  connectionId: string | null | undefined
): void {
  const set = connectionId ? learned.get(learnKey(provider, connectionId)) : undefined;
  if (set) dropBetas(headers, set);
}

function safeguardsBetas(headers: Record<string, string>): string[] {
  const sent = betaTokens(headers).map((beta) => beta.toLowerCase());
  return sent.filter((beta) => SAFEGUARDS_PAIRED_BETAS.includes(beta));
}

/** Leave `safeguards` out when this connection refused every beta that would go with it. */
export function stripLearnedRejectedSafeguards(
  body: unknown,
  headers: Record<string, string>,
  provider: string,
  connectionId: string | null | undefined
): void {
  const set = connectionId ? learned.get(learnKey(provider, connectionId)) : undefined;
  const paired = safeguardsBetas(headers);
  if (!set || paired.length === 0 || !paired.every((beta) => set.has(beta))) return;
  if (body && typeof body === "object") delete (body as Record<string, unknown>).safeguards;
}

export interface BetaRejectionParams {
  response: Response;
  url: string;
  provider: string;
  connectionId?: string | null;
  /** Outbound headers (mutated: the refused betas are removed). */
  headers: Record<string, string>;
  /** The client's own `anthropic-beta` header value. */
  clientBeta: string | null | undefined;
  /** Live request body (mutated: `safeguards` goes with the last beta it is paired with). */
  body?: unknown;
  serializeBody?: (body: unknown) => Promise<string>;
  /** Mutated when the body changes, so a later recovery resends the same one. */
  fetchOptions: RequestInit;
  fetchFn: (url: string, options: RequestInit) => Promise<Response>;
  log?: { info?: (tag: string, message: string) => void } | null;
}

/** Take the refused betas out of the headers; returns what went. */
function removeRefusedBetas(p: BetaRejectionParams, errText: string): string[] {
  const sent = new Set(
    String(p.clientBeta ?? "")
      .split(",")
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean)
  );
  const forwardable = new Set(FORWARDABLE_CLIENT_BETAS.map((b) => b.toLowerCase()));
  const remove = (betas: string[]) =>
    dropBetas(
      p.headers,
      new Set(betas.filter((b) => forwardable.has(b) && (sent.has(b) || b === CONTEXT_1M)))
    );
  const suspects = refusesUnnamedBeta(errText) ? remove(NEWLY_FORWARDED) : [];
  return suspects.length > 0 ? suspects : remove(parseRejectedBetas(errText));
}

/** `safeguards` without a paired beta is a 400 of its own: take it out with the last of them. */
async function dropOrphanSafeguards(p: BetaRejectionParams, removed: string[]): Promise<void> {
  const body = p.body as Record<string, unknown> | null | undefined;
  if (!p.serializeBody || body?.safeguards === undefined) return;
  const wasPaired = removed.some((beta) => SAFEGUARDS_PAIRED_BETAS.includes(beta.toLowerCase()));
  if (!wasPaired || safeguardsBetas(p.headers).length > 0) return;
  delete body.safeguards;
  p.fetchOptions.body = await p.serializeBody(body);
}

/**
 * On a beta rejection, resend once without the refused betas; otherwise return `response` as is.
 * When only NEWLY_FORWARDED betas went, a second refusal gets the same treatment.
 */
export async function applyBetaRejectionRecovery(p: BetaRejectionParams): Promise<Response> {
  if (p.response.status !== HTTP_STATUS.BAD_REQUEST || !betaKey(p.headers)) return p.response;
  const errText = await readErrorBodyText(p.response.clone()).catch(() => "");
  const removed = removeRefusedBetas(p, errText);
  if (removed.length === 0) return p.response;
  await dropOrphanSafeguards(p, removed);

  p.log?.info?.(
    "ANTHROPIC_BETA",
    `Upstream 400 refused ${removed.join(", ")} on ${p.url} — resending once without it (${p.provider})`
  );
  // The refused response is discarded: release its body now, in parallel with the resend, as the
  // executor's own retries do (an error body that never closes would otherwise stay open).
  void p.response.body?.cancel().catch(() => undefined);
  const retried = await p.fetchFn(p.url, { ...p.fetchOptions, headers: p.headers });
  // A beta is remembered only when the resend was not refused too.
  if (retried.status !== HTTP_STATUS.BAD_REQUEST && p.connectionId) {
    const key = learnKey(p.provider, p.connectionId);
    const set = learned.get(key) ?? new Set<string>();
    for (const beta of removed) set.add(beta.toLowerCase());
    learned.set(key, set);
  }
  const onlyNew = removed.every((beta) => NEWLY_FORWARDED.includes(beta.toLowerCase()));
  return onlyNew ? applyBetaRejectionRecovery({ ...p, response: retried }) : retried;
}
