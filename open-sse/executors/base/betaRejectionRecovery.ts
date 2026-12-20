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
import { FORWARDABLE_CLIENT_BETAS } from "../../config/anthropicHeaders.ts";

const CONTEXT_1M = "context-1m-2025-08-07";
const NAMED_RE =
  /Unexpected value\(s\)\s+([^]*?)\s+for the\s+[`'"]?anthropic[-_]beta[`'"]?\s+header/i;

// Keyed by provider and connection: one plan or relay rejecting a beta says nothing about another.
// shortcut: no TTL (like the learned max_tokens caps), a restart forgets it; add one if a plan
// that gains the beta later must pick it up without a restart.
const learned = lruMap<Set<string>>(500);
const learnKey = (provider: string, connectionId: string) => `${provider}::${connectionId}`;

export function __test_resetLearnedRejectedBetas(): void {
  learned.clear();
}

/** Betas the error names; the long-context beta when the wording does not name one; else none. */
export function parseRejectedBetas(errText: string): string[] {
  const named = NAMED_RE.exec(errText);
  if (named) {
    return named[1]
      .split(/[\s,]+/)
      .map((token) => token.replace(/^[`'"]+|[`'"]+$/g, "").toLowerCase())
      .filter(Boolean);
  }
  // Nameless wordings: Claude Code reads them as the long-context beta.
  return /invalid beta flag|long context beta/i.test(errText) ? [CONTEXT_1M] : [];
}

function betaKey(headers: Record<string, string>): string | undefined {
  return Object.keys(headers).find((key) => key.toLowerCase() === "anthropic-beta");
}

function dropBetas(headers: Record<string, string>, drop: Set<string>): string[] {
  const key = betaKey(headers);
  if (!key) return [];
  const tokens = String(headers[key])
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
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

export interface BetaRejectionParams {
  response: Response;
  url: string;
  provider: string;
  connectionId?: string | null;
  /** Outbound headers (mutated: the refused betas are removed). */
  headers: Record<string, string>;
  /** The client's own `anthropic-beta` header value. */
  clientBeta: string | null | undefined;
  fetchOptions: RequestInit;
  fetchFn: (url: string, options: RequestInit) => Promise<Response>;
  log?: { info?: (tag: string, message: string) => void } | null;
}

/** On a beta rejection, resend once without the refused betas; otherwise return `response` as is. */
export async function applyBetaRejectionRecovery(p: BetaRejectionParams): Promise<Response> {
  if (p.response.status !== HTTP_STATUS.BAD_REQUEST || !betaKey(p.headers)) return p.response;
  const errText = await readErrorBodyText(p.response.clone()).catch(() => "");
  const named = parseRejectedBetas(errText);
  if (named.length === 0) return p.response;

  const sent = new Set(
    String(p.clientBeta ?? "")
      .split(",")
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean)
  );
  const forwardable = new Set(FORWARDABLE_CLIENT_BETAS.map((b) => b.toLowerCase()));
  const drop = new Set(
    named.filter((b) => forwardable.has(b) && (sent.has(b) || b === CONTEXT_1M))
  );
  const removed = dropBetas(p.headers, drop);
  if (removed.length === 0) return p.response;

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
    for (const beta of drop) set.add(beta);
    learned.set(key, set);
  }
  return retried;
}
