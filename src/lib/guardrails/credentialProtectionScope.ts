/**
 * Request-scoped credential protection policy and lifecycle.
 *
 * The policy is resolved once per original request (environment predicate first, then the
 * saved settings row) and carried through nested dispatch with AsyncLocalStorage, so a
 * self-hop or a retry reuses the outer decision instead of re-reading the database.
 *
 * No header, body field or API-key attribute can supply a policy: the only inputs are the
 * process environment and the server-side settings reader.
 */
import { AsyncLocalStorage } from "node:async_hooks";

import {
  CredentialProtectionFailure,
  type CredentialCarrier,
  type CredentialPolicy,
} from "@omniroute/open-sse/utils/credentialProtectionTypes.ts";
import { protectCredentialContent } from "@omniroute/open-sse/utils/credentialStructuredScanner.ts";
export { buildCredentialProtectionError } from "@omniroute/open-sse/utils/credentialProtectionTypes.ts";
import { getSettings } from "@/lib/db/settings";

type ProtectionOutcome = "unchanged" | "redacted" | "failed";

type ScopeState = {
  policy: CredentialPolicy;
  requestId: string | null;
  initialCounts: Map<string, number>;
  additionalCategories: Set<string>;
  countsSaturated: boolean;
  initialProtected: boolean;
  outcome: ProtectionOutcome;
  finalized: boolean;
};

const storage = new AsyncLocalStorage<ScopeState>();

/**
 * Resolve the effective policy.
 *
 * The environment predicate wins because it is what an operator sets to force protection on
 * for a deployment. Otherwise the saved row decides. `getSettings()` spreads its own boolean
 * default into the record before applying stored rows, so a `false` here means "not enabled,
 * possibly by default" and is labelled `default`. Protection is opt-in: malformed values and
 * settings-reader failures also resolve to disabled, preserving the existing chat path.
 */
export async function resolveCredentialPolicyFrom(
  readSettings: () => Promise<Record<string, unknown>>,
  env: Record<string, string | undefined> = process.env
): Promise<CredentialPolicy> {
  if (env.CREDENTIAL_REDACTION_ENABLED === "true") {
    return { enabled: true, source: "environment" };
  }
  try {
    const settings = await readSettings();
    if (settings.credentialRedactionEnabled === true) {
      return { enabled: true, source: "saved" };
    }
  } catch {
    // Protection is opt-in; an unavailable setting leaves the existing path unchanged.
  }
  return { enabled: false, source: "default" };
}

export function resolveCredentialPolicy(): Promise<CredentialPolicy> {
  return resolveCredentialPolicyFrom(async () => (await getSettings()) as Record<string, unknown>);
}

/**
 * Establish the protection scope for one original request.
 *
 * A nested dispatch (a combo calling this process's own listener, or a retry inside the same
 * request) reuses the outer carrier: it must not re-resolve the policy and must not finalize
 * the outer request's audit.
 */
export function runWithCredentialPolicy<T>(
  policy: CredentialPolicy,
  run: () => Promise<T>
): Promise<T> {
  const state: ScopeState = {
    policy,
    requestId: null,
    initialCounts: new Map<string, number>(),
    additionalCategories: new Set<string>(),
    countsSaturated: false,
    initialProtected: false,
    outcome: "unchanged",
    finalized: false,
  };
  return storage.run(state, run);
}

/**
 * Record the server-generated request id the audit row will carry. Only the first call wins, so a
 * nested dispatch cannot relabel the outer request's history.
 */
export function setCredentialProtectionRequestId(requestId: string): void {
  const state = storage.getStore();
  if (state && state.requestId === null) state.requestId = requestId;
}

/** The request id captured for this scope, or null. */
export function getCredentialProtectionRequestId(): string | null {
  return storage.getStore()?.requestId ?? null;
}

/** The policy of the current request, or null outside an established scope. */
export function getCredentialPolicy(): CredentialPolicy | null {
  return storage.getStore()?.policy ?? null;
}

/** Counts and outcome gathered so far; read by the audit adapter, never sent to a client. */
export function getCredentialProtectionState(): Readonly<{
  initialCounts: ReadonlyMap<string, number>;
  additionalCategories: ReadonlySet<string>;
  countsSaturated: boolean;
  outcome: ProtectionOutcome;
}> {
  const state = storage.getStore();
  if (!state) throw new CredentialProtectionFailure();
  return {
    initialCounts: state.initialCounts,
    additionalCategories: state.additionalCategories,
    countsSaturated: state.countsSaturated,
    outcome: state.outcome,
  };
}

/** Claim the single finalization slot for this request. */
export function claimCredentialProtectionFinalization(): boolean {
  const state = storage.getStore();
  if (!state || state.finalized) return false;
  state.finalized = true;
  return true;
}

/** Note a redaction another guardrail performed under this request's policy. */
export function noteCredentialProtectionRedaction(categories: Iterable<string>): void {
  const state = storage.getStore();
  if (!state) return;
  let any = false;
  for (const category of categories) {
    state.additionalCategories.add(category);
    any = true;
  }
  if (any && state.outcome === "unchanged") state.outcome = "redacted";
}

/** Note that a later step failed, so the audit outcome overrides an earlier redaction. */
export function markCredentialProtectionFailure(): void {
  const state = storage.getStore();
  if (state) state.outcome = "failed";
}

/**
 * Protect the canonical client input once and record what it found. Only the first call scans;
 * later calls in the same request return the body unchanged, so the initial counts are never
 * inflated by a second pass.
 */
export async function protectInitialCredentialBody<T>(
  body: T,
  signal: AbortSignal | null
): Promise<T> {
  const state = storage.getStore();
  if (!state) throw new CredentialProtectionFailure();
  if (!state.policy.enabled) return body;
  // Only the first call scans: a second entry point in the same request must not double the
  // counts or redact already-masked markers again.
  if (state.initialProtected) return body;
  state.initialProtected = true;
  const result = await protectCredentialContent(body, {
    signal,
    carrier: "request",
  }).catch((error: unknown) => {
    // An interrupted initial scan never completed an unchanged/redacted audit.
    // Keep the original rejection so cancellation and the caller's error policy stay intact.
    state.outcome = "failed";
    throw error;
  });
  for (const detection of result.detections) {
    state.initialCounts.set(
      detection.type,
      (state.initialCounts.get(detection.type) ?? 0) + detection.count
    );
  }
  state.countsSaturated ||= result.countsSaturated;
  if (result.modified) state.outcome = "redacted";
  return result.value as T;
}

/**
 * Expand prompt templates, then scan whatever the expansion spliced in. The initial scan already
 * ran, so this pass counts as derived content and leaves the initial counts alone. A caller that
 * does not expand simply gets the body back unchanged.
 */
export async function expandAndRescanCredentialBody<T>(
  body: T,
  signal: AbortSignal | null,
  expand: (body: T) => T | Response
): Promise<T | Response> {
  const expanded = expand(body);
  if (expanded instanceof Response) return expanded;
  // A no-op expansion returned the same body the initial scan already covered. Scanning it
  // again descends tool declarations as data and rewrites schema defaults.
  if (expanded === body) return expanded;
  const carrier =
    expanded !== null && typeof expanded === "object" && !Array.isArray(expanded)
      ? "request"
      : "text";
  return (await protectDerivedCredentialBody(expanded, signal, carrier)) as T;
}

/**
 * Redact an exposed snapshot. Without a scope this fails open (the body was never scanned, so
 * there is nothing to protect); the request paths that reach here always establish one.
 */
export async function scanExposedSnapshot<T extends { body?: unknown; effectiveInput?: unknown }>(
  snapshot: T | null | undefined,
  signal: AbortSignal | null = null
): Promise<T | null | undefined> {
  if (!snapshot) return snapshot;
  if ((snapshot as { credentialProtectionLogState?: string }).credentialProtectionLogState)
    return snapshot;
  const state = storage.getStore();
  if (!state || !state.policy.enabled) return snapshot;
  // A snapshot body may still be a request envelope; scanning it as one keeps tool
  // declarations out, while the dispatched input is an array and stays on text semantics.
  const body = await protectCredentialContent(snapshot.body, {
    signal,
    carrier:
      snapshot.body !== null && typeof snapshot.body === "object" && !Array.isArray(snapshot.body)
        ? "request"
        : "text",
  });
  const effectiveInput = await protectCredentialContent(snapshot.effectiveInput, {
    signal,
    carrier: "text",
  });
  return { ...snapshot, body: body.value, effectiveInput: effectiveInput.value };
}

/**
 * Protect content this server inserted later (an injected handoff, a restored transcript). Only the
 * bounded additional-category set changes; the initial counts stay as captured.
 */
export async function protectDerivedCredentialBody<T>(
  body: T,
  signal: AbortSignal | null,
  carrier: CredentialCarrier = "text"
): Promise<T> {
  const state = storage.getStore();
  if (!state) throw new CredentialProtectionFailure();
  if (!state.policy.enabled) return body;
  // Derived content is usually the reconstructed input itself, not a request envelope. Scanning
  // it as a request would only descend the envelope keys, so an input array handed over directly
  // would have every message field skipped. "data" descends the content instead. An expanded
  // request keeps its envelope so tool declarations stay excluded.
  const result = await protectCredentialContent(body, {
    signal,
    carrier,
  });
  for (const detection of result.detections) state.additionalCategories.add(detection.type);
  state.countsSaturated ||= result.countsSaturated;
  // A redaction found only in restored history must still show as redacted. Leaving the outcome
  // at "unchanged" would record a row whose category set and status contradict each other.
  if (result.modified && state.outcome === "unchanged") state.outcome = "redacted";
  return result.value as T;
}
