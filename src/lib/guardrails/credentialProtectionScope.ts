/**
 * Request-scoped credential protection policy and lifecycle.
 *
 * The policy is resolved once per request scope (environment predicate first, then the saved
 * settings row) and carried through nested dispatch with AsyncLocalStorage. A retry or a nested
 * call inside the same async context reuses that decision instead of re-reading the database; a
 * self-hop crosses a socket and therefore starts a scope of its own, which is why the caller — not
 * this module — decides whether the hop owns an audit row.
 *
 * No header, body field or API-key attribute can supply a policy: the only inputs are the
 * process environment and the server-side settings reader.
 */
import { AsyncLocalStorage } from "node:async_hooks";

import {
  CredentialProtectionFailure,
  isCredentialProtectionFailure,
  type CredentialPolicy,
} from "@omniroute/open-sse/utils/credentialProtectionTypes.ts";
import { protectCredentialContent } from "@omniroute/open-sse/utils/credentialStructuredScanner.ts";
import { getSettings } from "@/lib/db/settings";
import { logClientRawRequestRedacted, redactPendingBody } from "./videoBridgeSnapshotRedaction";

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
  requestSignal: AbortSignal | null;
  loggedScans: WeakMap<object, Promise<unknown>>;
};

const storage = new AsyncLocalStorage<ScopeState>();

/**
 * Resolve the effective policy.
 *
 * The environment predicate wins because it is what an operator sets to force protection on
 * for a deployment. Otherwise the saved row decides, and the default is off: a value that is not
 * a boolean, an unset row and a settings read that fails all mean "not enabled" rather than an
 * error. Chat must keep serving while the feature is off — refusing every request because a
 * setting could not be read turns an optional protection into an outage. Once the policy is on,
 * a failure inside the scan is still reported as a failure.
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
  } catch {
    console.warn("[credential-protection] settings unavailable; using the disabled default");
    return { enabled: false, source: "default" };
  }
  const raw = settings.credentialRedactionEnabled;
  if (raw === true) return { enabled: true, source: "saved" };
  return { enabled: false, source: "default" };
}

export function resolveCredentialPolicy(): Promise<CredentialPolicy> {
  return resolveCredentialPolicyFrom(async () => (await getSettings()) as Record<string, unknown>);
}

export function currentState(): ScopeState {
  const state = storage.getStore();
  if (!state) throw new CredentialProtectionFailure("state_missing");
  return state;
}

/**
 * Establish the protection scope for one original request.
 *
 * A retry inside the same request reuses the outer carrier: it must not re-resolve the policy and
 * must not finalize the outer request's audit. A nested call in the same async context gets the same
 * carrier for the same reason. An HTTP self-hop does not: it crosses a socket, so the handler on the
 * far side starts a scope of its own and decides its own ownership from the self-hop header.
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
    requestSignal: null,
    loggedScans: new WeakMap(),
  };
  return storage.run(state, run);
}

export async function runWithCredentialProtection<T>(
  run: () => Promise<T>,
  resolve: () => Promise<CredentialPolicy> = resolveCredentialPolicy
): Promise<T> {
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
  noteRequestSignal(state, signal);
  if (!state.policy.enabled) return body;
  // Only the first call scans: a second entry point in the same request must not double the
  // counts or redact already-masked markers again.
  if (state.initialProtected) return body;
  state.initialProtected = true;
  const result = await protectCredentialContent(body, {
    signal,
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
export async function expandAndRescanCredentialBody<T extends { messages?: unknown[] }>(
  body: T,
  signal: AbortSignal | null,
  expand: (body: T) => T | Response
): Promise<T | Response> {
  const expanded = expand(body);
  if (expanded instanceof Response || expanded === body) return expanded;
  const messages = expanded.messages;
  if (!Array.isArray(messages) || !currentState().policy.enabled) return expanded;
  // The expander preserves the identity of untouched messages. Scan the
  // replacements in one batch, without revisiting tools or metadata.
  const inserted: unknown[] = [];
  const indexes: number[] = [];
  for (const [index, message] of messages.entries()) {
    if (message === body.messages?.[index]) continue;
    inserted.push(message);
    indexes.push(index);
  }
  if (!inserted.length) return expanded;
  const scanned = await protectDerivedCredentialBody(inserted, signal);
  if (scanned === inserted) return expanded;
  if (!Array.isArray(scanned) || scanned.length !== indexes.length)
    throw new CredentialProtectionFailure();
  const copy = messages.slice();
  indexes.forEach((index, offset) => {
    copy[index] = scanned[offset];
  });
  return { ...expanded, messages: copy };
}

/**
 * Scan the two fields a client snapshot exposes: the raw body and the post-reconstruction input.
 * The snapshot object itself stays raw for the continuation lookup; only these copies are scanned.
 * A scan that fails returns null, so the exposed copy is omitted rather than stored raw.
 */
export async function scanExposedSnapshot<T extends { body?: unknown; effectiveInput?: unknown }>(
  snapshot: T | null | undefined,
  signal: AbortSignal | null = null
): Promise<T | null | undefined> {
  if (!snapshot) return snapshot;
  const signalForLog = signal ?? storage.getStore()?.requestSignal ?? null;
  return {
    ...snapshot,
    body: await protectLoggedCredentialBody(snapshot.body, undefined, signalForLog),
    effectiveInput: await protectLoggedCredentialBody(
      snapshot.effectiveInput,
      undefined,
      signalForLog
    ),
  };
}

type ClientRawSnapshot = {
  endpoint: unknown;
  body: unknown;
  headers?: unknown;
  effectiveInput?: unknown;
};

/**
 * Pending-request `clientRequest` value: credential scan under the request policy first (a failed
 * scan omits the body), then video-cue redaction on that scanned copy. Kept here so the size-frozen
 * chatCore.ts caller stays one call.
 */
export async function redactScannedPendingBody(
  body: unknown,
  videoBridgeObserved: boolean,
  signal: AbortSignal | null = null
): Promise<unknown> {
  const bodyForLog = await protectLoggedCredentialBody(body, undefined, signal);
  return redactPendingBody(bodyForLog, videoBridgeObserved);
}

/** Logged client raw request: scans `body` and `effectiveInput` before video-cue redaction. */
export async function logScannedClientRawRequest(
  reqLogger: {
    logClientRawRequest: (
      endpoint: unknown,
      body: unknown,
      headers?: unknown,
      effectiveInput?: unknown
    ) => void;
  },
  clientRawRequest: ClientRawSnapshot | null | undefined,
  videoBridgeObserved: boolean,
  signal: AbortSignal | null = null
): Promise<void> {
  const scanned = await scanExposedSnapshot(clientRawRequest, signal);
  if (!scanned) return;
  logClientRawRequestRedacted(reqLogger, scanned, videoBridgeObserved);
}

/**
 * Scan a body that is about to be written to a log. Inside a request scope this follows the same
 * switch as the request scan: a policy that resolved off keeps the body, so the log and the
 * request agree. Outside a scope, resolve the same setting before scanning. If a scan fails,
 * keep the log row but omit its body.
 */

function noteRequestSignal(state: ScopeState, signal: AbortSignal | null): void {
  if (signal && !state.requestSignal) state.requestSignal = signal;
}

async function runLoggedScan(
  body: unknown,
  signal: AbortSignal | null,
  scan: typeof protectCredentialContent
): Promise<unknown> {
  try {
    const result = await scan(body, { signal, carrier: "text" });
    return result.value;
  } catch (error) {
    if (!signal?.aborted) {
      const raw = isCredentialProtectionFailure(error) ? error.reason : undefined;
      const reason = typeof raw === "string" ? raw : "scan_failed";
      console.warn("[credential-protection] log body omitted: scan failed", { reason });
    }
    return null;
  }
}

const logScan = protectCredentialContent;

function scheduleLoggedScan(
  body: unknown,
  state: ScopeState | undefined,
  scan: typeof protectCredentialContent,
  signal: AbortSignal | null
): Promise<unknown> {
  const cache = state?.loggedScans;
  if (!cache || typeof body !== "object" || scan !== logScan) {
    return runLoggedScan(body, signal, scan);
  }
  const hit = cache.get(body);
  if (hit) return hit;
  const fresh = runLoggedScan(body, signal, scan);
  cache.set(body, fresh);
  return fresh;
}

export async function protectLoggedCredentialBody(
  body: unknown,
  scan: typeof protectCredentialContent = protectCredentialContent,
  signal?: AbortSignal | null
): Promise<unknown> {
  if (body === null || body === undefined) return body;
  const state = storage.getStore();
  const policy = state?.policy ?? (await resolveCredentialPolicy());
  if (!policy.enabled) return body;
  const signalForLog = signal !== undefined ? signal : (state?.requestSignal ?? null);
  return scheduleLoggedScan(body, state, scan, signalForLog);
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
  noteRequestSignal(state, signal);
  if (!state.policy.enabled) return body;
  // Derived content is the reconstructed input itself, not a request envelope. Scanning it as a
  // request would only descend the envelope keys, so an input array handed over directly would
  // have every message field skipped. "data" descends the content instead.
  const result = await protectCredentialContent(body, {
    signal,
    carrier: "text",
  });
  for (const detection of result.detections) state.additionalCategories.add(detection.type);
  state.countsSaturated ||= result.countsSaturated;
  // A redaction found only in restored history must still show as redacted. Leaving the outcome
  // at "unchanged" would record a row whose category set and status contradict each other.
  if (result.modified && state.outcome === "unchanged") state.outcome = "redacted";
  return result.value;
}

/** The fixed, content-free failure envelope. It carries no error text or request data. */
export function buildCredentialProtectionError(): Response {
  // Not `createErrorResponse`: the contract needs a `code` and a fixed `type` that the shared
  // builder cannot express, and tests pin both. Only the content type matches the rest of the API.
  return new Response(
    JSON.stringify({
      error: {
        message: "Credential protection could not complete",
        type: "credential_redaction_failed",
        code: "credential_redaction_failed",
      },
    }),
    { status: 503, headers: { "content-type": "application/json" } }
  );
}
