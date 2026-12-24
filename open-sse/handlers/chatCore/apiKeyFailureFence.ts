import { AsyncLocalStorage } from "node:async_hooks";
import { runWithCodexResponseFence } from "../../services/codexAccount/fences.ts";
import { selectedApiKeyMaterial } from "../../utils/selectedApiKeyMaterial.ts";

interface DispatchedKey {
  readonly connectionId: string;
  readonly provider: string | undefined;
  readonly keyId: string;
  readonly sequence: number;
  readonly material: string;
  /** This response itself rejected the key, not a model, plan or endpoint. */
  readonly rejectsKey?: boolean;
}

type CredentialRow = {
  authType?: unknown;
  provider?: unknown;
  apiKey?: unknown;
  providerSpecificData?: unknown;
};

/** A server-side fence: never serialize credential material into a response. */
const responses = new WeakMap<Response, DispatchedKey>();
const writes = new AsyncLocalStorage<DispatchedKey | null>();

// One bounded process-local watermark for both key and account writes. Keep it
// separate from the rotator entries so replacing or evicting health cannot reset order.
const latestSettledDispatch = new Map<string, number>();
const MAX_TRACKED_DISPATCH_SLOTS = 10_000;
let evictedThroughSequence = 0;

export function apiKeyDispatchWatermark(connectionId: string, keyId: string): number {
  return latestSettledDispatch.get(`${connectionId}:${keyId}`) ?? evictedThroughSequence;
}

export function noteSettledApiKeyDispatch(
  connectionId: string,
  keyId: string,
  sequence: number
): void {
  const scopedKey = `${connectionId}:${keyId}`;
  latestSettledDispatch.delete(scopedKey);
  latestSettledDispatch.set(scopedKey, sequence);
  if (latestSettledDispatch.size <= MAX_TRACKED_DISPATCH_SLOTS) return;
  const oldest = latestSettledDispatch.keys().next().value;
  if (oldest !== undefined) {
    // Responses older than an evicted watermark cannot prove their order.
    evictedThroughSequence = Math.max(
      evictedThroughSequence,
      latestSettledDispatch.get(oldest) ?? 0
    );
    latestSettledDispatch.delete(oldest);
  }
}

export function bindApiKeyFailureFence(response: Response, key: DispatchedKey): void {
  responses.set(response, Object.freeze(key));
}

export function inheritApiKeyFailureFence(from: Response, to: Response): Response {
  const key = responses.get(from);
  if (key) responses.set(to, key);
  return to;
}

export function runWithApiKeyFailureFence<T>(response: Response, work: () => T): T {
  return writes.run(responses.get(response) ?? null, work);
}

/** Run an account write under both the Codex and the API-key fence of its response. */
export function runWithResponseFences<T>(response: Response, work: () => T): T {
  return runWithCodexResponseFence(response, () => runWithApiKeyFailureFence(response, work));
}

export function apiKeyFailureFenceFor(id: string): DispatchedKey | undefined {
  const key = writes.getStore();
  return key?.connectionId === id ? key : undefined;
}

/**
 * A replaced key always discards the response. A later settlement of the same key discards
 * its account writes, but a model-only lock only when this response rejected the key itself:
 * a success on another model says nothing about the model that was refused here.
 */
export function matchesApiKeyFailureFence(
  key: DispatchedKey,
  row: CredentialRow | null,
  scope: "account" | "model" = "account"
): boolean {
  // This response can itself have advanced the per-key watermark; only a
  // strictly later settlement supersedes it.
  const superseded = key.sequence < apiKeyDispatchWatermark(key.connectionId, key.keyId);
  if (superseded && (scope === "account" || key.rejectsKey)) return false;
  // An environment key has no stored row, so there is nothing that could have replaced it.
  if (!row && key.connectionId.startsWith("env:")) return true;
  if (!row || row.authType !== "apikey" || (key.provider && row.provider !== key.provider))
    return false;
  const data = row.providerSpecificData as Record<string, unknown> | undefined;
  return selectedApiKeyMaterial(row.apiKey, data, key.keyId) === key.material;
}
