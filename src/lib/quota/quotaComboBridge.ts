/**
 * Quota-pool <-> quota-combo bridge. quotaPools.ts (db) triggers combo
 * mint/prune via guarded dynamic imports; quotaCombos/quotaKey (lib/quota)
 * read pools via db/quotaPools. Registering the combo-sync functions here
 * lets db/quotaPools dispatch without importing lib/quota, and registering
 * the pool readers lets lib/quota avoid the static db edge where feasible.
 * Unregistered dispatch is a no-op (pool CRUD must never break on combo sync).
 */
export type QuotaComboSyncFn = (poolId: string) => Promise<void>;
export type QuotaProviderSyncFn = (providerId: string) => Promise<void>;
export type QuotaComboResolveFn = (allowedQuotas: string[]) => Promise<{ poolSlugs: string[] }>;

let syncFn: QuotaComboSyncFn | null = null;
let removeFn: QuotaComboSyncFn | null = null;
let resolveFn: QuotaComboResolveFn | null = null;
let providerSyncFn: QuotaProviderSyncFn | null = null;

export function registerQuotaComboSync(fns: {
  syncQuotaCombos?: QuotaComboSyncFn;
  removeQuotaCombosForPool?: QuotaComboSyncFn;
  resolveQuotaKeyScope?: QuotaComboResolveFn;
  syncQuotaCombosForProvider?: QuotaProviderSyncFn;
}): void {
  if (fns.syncQuotaCombos) syncFn = fns.syncQuotaCombos;
  if (fns.removeQuotaCombosForPool) removeFn = fns.removeQuotaCombosForPool;
  if (fns.resolveQuotaKeyScope) resolveFn = fns.resolveQuotaKeyScope;
  if (fns.syncQuotaCombosForProvider) providerSyncFn = fns.syncQuotaCombosForProvider;
}

export function getQuotaComboSync(): QuotaComboSyncFn | null {
  return syncFn;
}
export function getQuotaComboRemove(): QuotaComboSyncFn | null {
  return removeFn;
}
export function getQuotaKeyScopeResolver(): QuotaComboResolveFn | null {
  return resolveFn;
}

export function getQuotaProviderSync(): QuotaProviderSyncFn | null {
  return providerSyncFn;
}
