import { getRegistryEntry } from "../config/providerRegistry.ts";
import {
  adaptiveConnectionKey,
  resolveConnectionConcurrencyCap,
} from "./adaptiveConnectionConcurrency.ts";
import { getProviderDefaultConnectionConcurrency } from "./providerDefaultRateLimit.ts";

/** The per-account queue a provider declares in its registry entry (`accountQueue`). */
export type AccountQueuePolicy = { maxWaitMs: number; maxDepth: number };

let policyOverrides: Record<string, AccountQueuePolicy | null> | null = null;

/** Test hook: declare (or withhold) an account queue for the given provider ids. */
export function __setAccountQueuePoliciesForTests(
  map: Record<string, AccountQueuePolicy | null> | null
): void {
  policyOverrides = map;
}

export function getAccountQueuePolicy(provider: unknown): AccountQueuePolicy | null {
  if (typeof provider !== "string" || !provider) return null;
  if (policyOverrides && Object.hasOwn(policyOverrides, provider)) {
    return policyOverrides[provider];
  }
  return getRegistryEntry(provider)?.accountQueue ?? null;
}

export function hasAccountQueue(provider: unknown): provider is string {
  return getAccountQueuePolicy(provider) !== null;
}

/** A queued account serves one request at a time unless the connection or provider sets a cap. */
export function configuredQueuedAccountCap(
  provider: string,
  configured: number | null | undefined,
  providerDefault: number | null | undefined = getProviderDefaultConnectionConcurrency(provider)
): number {
  return configured ?? providerDefault ?? 1;
}

export function resolveQueuedAccountCap(
  provider: string,
  connectionId: string,
  configured: number | null | undefined,
  providerDefault: number | null | undefined = getProviderDefaultConnectionConcurrency(provider)
): number | null {
  // Preserve adaptive (-1), explicit caps and existing unlimited/default (0) semantics.
  return resolveConnectionConcurrencyCap(
    configuredQueuedAccountCap(provider, configured, providerDefault),
    providerDefault,
    adaptiveConnectionKey(provider, connectionId)
  );
}
