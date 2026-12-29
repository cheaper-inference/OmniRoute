import { canonicalQuotaProviderGroup } from "./constants";

export const PROVIDER_ORDER_KEY = "omniroute:limits:providerOrder";
/** Fold legacy family aliases (e.g. kimi-coding-apikey -> kimi-coding) preserving first-seen order. */
export function canonicalizeProviderOrder(order: readonly string[]): string[] {
  return [...new Set(order.map(canonicalQuotaProviderGroup))];
}
/** The surrounding filters must not prevent the sortable overview from mounting without storage. */
export function readLimitsPreference(key: string, fallback = "all"): string {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}
export function readProviderOrder(
  storage: () => Pick<Storage, "getItem"> = () => localStorage
): string[] {
  try {
    const value: unknown = JSON.parse(storage().getItem(PROVIDER_ORDER_KEY) || "[]");
    return Array.isArray(value) && value.every((id) => typeof id === "string" && id.length > 0)
      ? canonicalizeProviderOrder(value)
      : [];
  } catch {
    return [];
  }
}
export function writeProviderOrder(
  order: string[],
  storage: () => Pick<Storage, "setItem" | "removeItem"> = () => localStorage
) {
  const canonical = canonicalizeProviderOrder(order);
  try {
    if (canonical.length) storage().setItem(PROVIDER_ORDER_KEY, JSON.stringify(canonical));
    else storage().removeItem(PROVIDER_ORDER_KEY);
  } catch {
    /* Storage is optional; the in-memory order remains usable. */
  }
}
export function applyProviderOrder(
  ids: string[],
  saved: string[],
  defaults: Record<string, number>
): string[] {
  const canonicalSaved = canonicalizeProviderOrder(saved);
  const available = new Set(ids);
  return [
    ...canonicalSaved.filter((id) => available.has(id)),
    ...[...available]
      .filter((id) => !canonicalSaved.includes(id))
      .sort((a, b) => (defaults[a] ?? Infinity) - (defaults[b] ?? Infinity) || a.localeCompare(b)),
  ];
}
/** Only replace visible slots. Missing and filtered IDs keep their exact slots and relative order. */
export function mergeVisibleProviderOrder(
  saved: string[],
  all: string[],
  visible: string[],
  defaults: Record<string, number>
): string[] {
  const canonicalSaved = canonicalizeProviderOrder(saved);
  const canonicalAll = canonicalizeProviderOrder(all);
  const canonicalVisible = canonicalizeProviderOrder(visible);
  const complete = [
    ...canonicalSaved,
    ...applyProviderOrder(canonicalAll, [], defaults).filter((id) => !canonicalSaved.includes(id)),
  ];
  const shown = new Set(canonicalVisible);
  let next = 0;
  return complete.map((id) => (shown.has(id) ? canonicalVisible[next++] : id));
}
