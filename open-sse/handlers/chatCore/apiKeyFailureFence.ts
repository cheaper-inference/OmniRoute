import { AsyncLocalStorage } from "node:async_hooks";
import { selectedApiKeyMaterial } from "@/shared/utils/selectedApiKeyMaterial";

interface DispatchedKey {
  readonly connectionId: string;
  readonly provider: string | undefined;
  readonly keyId: string;
  readonly material: string;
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

export function apiKeyFailureFenceFor(id: string): DispatchedKey | undefined {
  const key = writes.getStore();
  return key?.connectionId === id ? key : undefined;
}

export function matchesApiKeyFailureFence(key: DispatchedKey, row: CredentialRow | null): boolean {
  if (!row || row.authType !== "apikey" || (key.provider && row.provider !== key.provider))
    return false;
  const data = row.providerSpecificData as Record<string, unknown> | undefined;
  return selectedApiKeyMaterial(row.apiKey, data, key.keyId) === key.material;
}
