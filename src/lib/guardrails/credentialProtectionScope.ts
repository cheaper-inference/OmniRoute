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
  type CredentialPolicy,
  type CredentialProjectionKind,
} from "@omniroute/open-sse/utils/credentialProtectionTypes.ts";
import { protectCredentialContent } from "@omniroute/open-sse/utils/credentialStructuredScanner.ts";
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
 * possibly by default" and is labelled `default`; a non-boolean value (a malformed row the
 * decoder kept as a raw string, or a null) is a broken policy and fails closed instead of
 * silently reading as off. A storage failure from the reader is branded into the same fixed
 * failure, keeping the original error as its cause, so it reaches the same terminal path and the
 * same history row instead of escaping as an unrelated error.
 */
export async function resolveCredentialPolicyFrom(
  readSettings: () => Promise<Record<string, unknown>>,
  env: Record<string, string | undefined> = process.env
): Promise<CredentialPolicy> {
  if (env.CREDENTIAL_REDACTION_ENABLED === "true") {
    return { enabled: true, source: "environment" };
  }
  let settings: Record<string, unknown>;
  try {
    settings = await readSettings();
  } catch (error) {
    // A storage failure is a protection failure: it must reach the same terminal path and the
    // same history row as a malformed value, not escape as an unbranded error.
    throw new CredentialProtectionFailure(error);
  }
  const raw = settings.credentialRedactionEnabled;
  if (raw === true) return { enabled: true, source: "saved" };
  if (raw === false) return { enabled: false, source: "default" };
  throw new CredentialProtectionFailure();
}

export function resolveCredentialPolicy(): Promise<CredentialPolicy> {
  return resolveCredentialPolicyFrom(async () => (await getSettings()) as Record<string, unknown>);
}

export function currentState(): ScopeState {
  const state = storage.getStore();
  if (!state) throw new CredentialProtectionFailure();
  return state;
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

export async function runWithCredentialProtection<T>(
  request: Request,
  run: () => Promise<T>,
  resolve: () => Promise<CredentialPolicy> = resolveCredentialPolicy
): Promise<T> {
  void request;
  if (storage.getStore()) return run();
  return runWithCredentialPolicy(await resolve(), run);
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
  const state = currentState();
  return {
    initialCounts: state.initialCounts,
    additionalCategories: state.additionalCategories,
    countsSaturated: state.countsSaturated,
    outcome: state.outcome,
  };
}

/**
 * Take the single finalization slot for this request. Returns false when another path already
 * took it, which is what keeps a JSON body, a stream end and a `finally` from recording twice.
 */
export function claimCredentialProtectionFinalization(): boolean {
  const state = storage.getStore();
  if (!state || state.finalized) return false;
  state.finalized = true;
  return true;
}

/** Note that a later step failed, so the audit outcome overrides an earlier redaction. */
export function markCredentialProtectionFailure(): void {
  const state = storage.getStore();
  if (state) state.outcome = "failed";
}

/**
 * Protect the canonical client input once and record what it found. Repeated calls within one
 * request are a caller error: the initial counts must not be inflated by a second scan.
 */
export async function protectInitialCredentialBody(
  body: unknown,
  signal: AbortSignal | null
): Promise<unknown> {
  const state = currentState();
  if (!state.policy.enabled) return body;
  // Only the first call scans: a second entry point in the same request must not double the
  // counts or redact already-masked markers again.
  if (state.initialProtected) return body;
  state.initialProtected = true;
  const result = await protectCredentialContent(body, {
    signal,
    purpose: "initial",
    carrier: "request",
  });
  for (const detection of result.detections) {
    state.initialCounts.set(
      detection.type,
      (state.initialCounts.get(detection.type) ?? 0) + detection.count
    );
  }
  state.countsSaturated ||= result.countsSaturated;
  if (result.modified) state.outcome = "redacted";
  return result.value;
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
  return (await protectDerivedCredentialBody(expanded, signal)) as T;
}

/**
 * Scan the two fields a client snapshot exposes: the raw body and the post-reconstruction input.
 * The snapshot object itself stays raw for the continuation lookup; only these copies are scanned.
 * A scan that fails returns null, so the exposed copy is omitted rather than stored raw.
 */
export async function scanExposedSnapshot<T extends { body?: unknown; effectiveInput?: unknown }>(
  snapshot: T | null | undefined
): Promise<T | null | undefined> {
  if (!snapshot) return snapshot;
  return {
    ...snapshot,
    body: await protectLoggedCredentialBody(snapshot.body),
    effectiveInput: await protectLoggedCredentialBody(snapshot.effectiveInput),
  };
}

/**
 * Scan a body that is about to be written to a log. Inside a request scope this follows the same
 * switch as the request scan: a policy that resolved off keeps the body, so the log and the
 * request agree. Outside a scope the scan still runs, because that log was written somewhere the
 * request never established one. A scan that fails returns null rather than the body: the log row
 * is still written, only its body is omitted.
 */

export async function protectLoggedCredentialBody(
  body: unknown,
  scan: typeof protectCredentialContent = protectCredentialContent
): Promise<unknown> {
  if (body === null || body === undefined) return body;
  // Honour the same switch as the request scan. A scope that resolved the policy off means the
  // operator disabled redaction, so the log keeps the body as the request did. No scope means
  // this log is written somewhere the request never established one, and the scan still runs.
  const state = storage.getStore();
  if (state && !state.policy.enabled) return body;
  try {
    const result = await scan(body, { signal: null, purpose: "derived", carrier: "text" });
    return result.value;
  } catch (error) {
    console.warn("[credential-protection] log body omitted: scan failed", error);
    return null;
  }
}

/**
 * Protect content this server inserted later (a combo prompt, a restored transcript). Only the
 * bounded additional-category set changes; the initial counts stay as captured.
 */

export async function protectDerivedCredentialBody(
  body: unknown,
  signal: AbortSignal | null
): Promise<unknown> {
  const state = currentState();
  if (!state.policy.enabled) return body;
  // Derived content is the reconstructed input itself, not a request envelope. Scanning it as a
  // request would only descend the envelope keys, so an input array handed over directly would
  // have every message field skipped. "data" descends the content instead.
  const result = await protectCredentialContent(body, {
    signal,
    purpose: "derived",
    carrier: "text",
  });
  for (const detection of result.detections) state.additionalCategories.add(detection.type);
  state.countsSaturated ||= result.countsSaturated;
  // A redaction found only in restored history must still show as redacted. Leaving the outcome
  // at "unchanged" would record a row whose category set and status contradict each other.
  if (result.modified && state.outcome === "unchanged") state.outcome = "redacted";
  return result.value;
}

/**
 * Protect one finite projection (a stored turn, a diagnostic string, a tool payload) before it
 * is truncated or persisted. Projections never inflate the initial counts.
 */
export async function protectCredentialProjection(
  value: unknown,
  kind: CredentialProjectionKind,
  policy: CredentialPolicy,
  signal: AbortSignal | null
): Promise<unknown> {
  if (!policy.enabled) return value;
  const result = await protectCredentialContent(value, {
    signal,
    purpose: "projection",
    carrier: kind === "tool-data" ? "tool-data" : "text",
  });
  return result.value;
}

/** The fixed, content-free failure envelope. It carries no error text or request data. */
export function buildCredentialProtectionError(): Response {
  return new Response(
    JSON.stringify({
      error: {
        message: "Credential protection could not complete",
        type: "credential_redaction_failed",
        code: "credential_redaction_failed",
      },
    }),
    {
      status: 503,
      headers: { "content-type": "application/json; charset=utf-8" },
    }
  );
}
