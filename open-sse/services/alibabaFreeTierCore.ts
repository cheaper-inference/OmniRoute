/**
 * @file alibabaFreeTierCore.ts
 * @description Pure Alibaba Model Studio free-tier billing/drain helpers shared by
 * alibabaFreeTier.ts (lock rehydration) and the discovery/quota modules. Leaf
 * module: no imports from the feature modules, so none of them import back
 * through alibabaFreeTier.ts (which re-exports their filters).
 */

export type AlibabaBillingMode = "free" | "paid";

/** ~10 years — free-tier drains are permanent until the operator clears connection state. */
export const ALIBABA_FREE_DRAINED_LOCK_MS = 10 * 365 * 24 * 60 * 60 * 1000;

const ALIBABA_FREE_QUOTA_EXHAUSTED_PATTERNS = [
  /\bfree quota has been exhausted\b/i,
  /\bfree tier of the model has been exhausted\b/i,
  /\buse free tier only\b/i,
] as const;

const ALIBABA_MODEL_STUDIO_PROVIDER_IDS = new Set(["alibaba", "alibaba-cn", "ali"]);

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

export function isAlibabaModelStudioProvider(provider: string | null | undefined): boolean {
  if (!provider) return false;
  const normalized = provider.toLowerCase();
  return ALIBABA_MODEL_STUDIO_PROVIDER_IDS.has(normalized);
}

export function isAlibabaFreeQuotaExhaustedError(errorText: string): boolean {
  const text = String(errorText || "");
  if (!text) return false;
  return ALIBABA_FREE_QUOTA_EXHAUSTED_PATTERNS.some((pattern) => pattern.test(text));
}

export function getAlibabaBillingMode(
  providerSpecificData: Record<string, unknown> | null | undefined
): AlibabaBillingMode {
  const raw = asRecord(providerSpecificData).alibabaBillingMode;
  return raw === "free" ? "free" : "paid";
}

export function getAlibabaFreeDrainedModels(
  providerSpecificData: Record<string, unknown> | null | undefined
): string[] {
  const raw = asRecord(providerSpecificData).alibabaFreeDrainedModels;
  if (!Array.isArray(raw)) return [];
  return raw.filter((entry): entry is string => typeof entry === "string" && entry.length > 0);
}

export function isAlibabaModelFreeDrained(
  provider: string | null | undefined,
  providerSpecificData: Record<string, unknown> | null | undefined,
  model: string | null | undefined
): boolean {
  if (!isAlibabaModelStudioProvider(provider) || !model) return false;
  return getAlibabaFreeDrainedModels(providerSpecificData).includes(model);
}

export function mergeAlibabaFreeDrainedModels(
  providerSpecificData: Record<string, unknown> | null | undefined,
  model: string
): Record<string, unknown> {
  const base = asRecord(providerSpecificData);
  const existing = new Set(getAlibabaFreeDrainedModels(base));
  existing.add(model);
  return {
    ...base,
    alibabaFreeDrainedModels: [...existing],
  };
}

export function shouldUseLiveAlibabaFreeModelDiscovery(
  providerSpecificData: Record<string, unknown> | null | undefined
): boolean {
  return getAlibabaBillingMode(providerSpecificData) === "free";
}

export function filterAlibabaFreeTierModels(
  modelIds: readonly string[],
  providerSpecificData: Record<string, unknown> | null | undefined
): string[] {
  const drained = new Set(getAlibabaFreeDrainedModels(providerSpecificData));
  return modelIds.filter((id) => !drained.has(id));
}
