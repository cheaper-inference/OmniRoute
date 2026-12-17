import {
  isAntigravityQuotaProvider,
  selectAntigravityQuotaWindowNames,
} from "@omniroute/open-sse/services/antigravityQuotaFamily.ts";
import { ACTIVE_TTL_MS, parseDate, type QuotaCacheEntry, type QuotaInfo } from "./quotaCacheState";

function usableWindow(quota: QuotaInfo, fetchedAt: number, now: number): boolean {
  const age = now - (quota.observedAt ?? fetchedAt);
  return (
    quota.fractionReported !== false &&
    age >= 0 &&
    age < ACTIVE_TTL_MS &&
    (!quota.resetAt || (parseDate(quota.resetAt) ?? Infinity) > now)
  );
}

export function antigravityWindows(
  entry: QuotaCacheEntry,
  requestedModel: string | null
): string[] {
  const now = Date.now();
  // A missing or expired exact reading must not shadow a measured tiered bucket.
  const names = Object.keys(entry.quotas).filter((name) =>
    usableWindow(entry.quotas[name], entry.fetchedAt, now)
  );
  return selectAntigravityQuotaWindowNames(names, requestedModel);
}

export function retainAntigravityWindows(
  provider: string,
  quotas: Record<string, QuotaInfo>,
  prior: QuotaCacheEntry | null,
  complete: boolean
): Set<string> {
  const retained = new Set<string>();
  if (complete || !isAntigravityQuotaProvider(provider) || prior?.provider !== provider)
    return retained;
  const now = Date.now();
  for (const [name, previous] of Object.entries(prior.quotas)) {
    const current = quotas[name];
    if (current && current.fractionReported !== false) continue;
    if (current?.resetAt && current.resetAt !== previous.resetAt) continue;
    if (!usableWindow(previous, prior.fetchedAt, now)) continue;
    // Carrying a balance forward must not renew its timestamp in memory or in SQLite.
    quotas[name] = { ...previous, observedAt: previous.observedAt ?? prior.fetchedAt };
    retained.add(name);
  }
  return retained;
}
