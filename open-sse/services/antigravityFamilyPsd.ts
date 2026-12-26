/**
 * Persisted Antigravity family cooldown deadlines in `providerSpecificData`
 * (`antigravityFamilyRateLimitedUntil`). Split out of
 * antigravityFamilyCooldown.ts (which also installs in-memory model locks via
 * accountFallback.lockModel) so accountFallback can persist the PSD deadline
 * without importing the lock-installing module — that back-edge closed the
 * accountFallback ↔ antigravityFamilyCooldown import cycle.
 */
import {
  type AntigravityQuotaFamily,
  getAntigravityQuotaFamily,
  isAntigravityQuotaProvider,
} from "./antigravityQuotaFamily.ts";
import { getRegisteredConnectionStore } from "../utils/registeredConnectionStore.ts";

type JsonRecord = Record<string, unknown>;

const FAMILY_PSD_KEY = "antigravityFamilyRateLimitedUntil";

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

function parseUntilMs(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim()) {
    const ms = /^\d+(\.\d+)?$/.test(value.trim()) ? Number(value) : Date.parse(value);
    return Number.isFinite(ms) ? ms : NaN;
  }
  return NaN;
}

export async function persistAntigravityFamilyCooldown(params: {
  connectionId: string;
  model: string;
  rateLimitedUntil: string;
}): Promise<JsonRecord | null> {
  if (!params.model.trim()) return null;
  const family = getAntigravityQuotaFamily(params.model);
  if (family === "other") return null;

  const store = getRegisteredConnectionStore();
  const updateProviderConnection = store?.updateProviderConnection;
  const getProviderConnectionById = store?.getProviderConnectionById;
  if (!store || !updateProviderConnection || !getProviderConnectionById) return null;
  const conn = (await getProviderConnectionById(params.connectionId)) as {
    provider?: string;
    providerSpecificData?: JsonRecord | null;
  } | null;
  if (!conn || !isAntigravityQuotaProvider(conn.provider ?? null)) return null;

  const psd = asRecord(conn.providerSpecificData);
  const untils = asRecord(psd[FAMILY_PSD_KEY]);
  const existingMs = parseUntilMs(untils[family]);
  const nextMs = parseUntilMs(params.rateLimitedUntil);
  if (!Number.isFinite(nextMs)) return psd;
  if (Number.isFinite(existingMs) && existingMs > Date.now() && existingMs >= nextMs) {
    return psd;
  }

  const nextPsd: JsonRecord = {
    ...psd,
    [FAMILY_PSD_KEY]: { ...untils, [family]: params.rateLimitedUntil },
  };
  await updateProviderConnection(params.connectionId, { providerSpecificData: nextPsd });
  return nextPsd;
}

/**
 * Drop one family's SAVED deadline. The family locks are rehydrated from
 * `providerSpecificData` on the next credential read (`auth.ts`), so clearing only
 * the in-memory lock would park the family again on the very next request: a probe
 * that proved the quota is back has to release both records.
 *
 * Returns true only when a stored deadline was actually removed.
 */
export async function clearAntigravityFamilyCooldown(
  connectionId: string,
  family: AntigravityQuotaFamily
): Promise<boolean> {
  if (family === "other" || !connectionId) return false;

  const store = getRegisteredConnectionStore();
  const updateProviderConnection = store?.updateProviderConnection;
  const getProviderConnectionById = store?.getProviderConnectionById;
  if (!store || !updateProviderConnection || !getProviderConnectionById) return false;
  const conn = (await getProviderConnectionById(connectionId)) as {
    provider?: string;
    providerSpecificData?: JsonRecord | null;
  } | null;
  if (!conn || !isAntigravityQuotaProvider(conn.provider ?? null)) return false;

  const psd = asRecord(conn.providerSpecificData);
  const untils = asRecord(psd[FAMILY_PSD_KEY]);
  if (!(family in untils)) return false;

  const nextUntils = { ...untils };
  delete nextUntils[family];
  const nextPsd: JsonRecord = { ...psd, [FAMILY_PSD_KEY]: nextUntils };
  // Never leave an empty record behind: an absent key and `{}` read the same, and the
  // absent one keeps the row clean.
  if (Object.keys(nextUntils).length === 0) delete nextPsd[FAMILY_PSD_KEY];
  await updateProviderConnection(connectionId, { providerSpecificData: nextPsd });
  return true;
}

/** Fire-and-forget family PSD write. RPM/burst 429s must pass reason !== quota_exhausted. */
export function persistAntigravityFamilyCooldownIfQuota(params: {
  provider?: string | null;
  connectionId: string;
  model?: string | null;
  cooldownMs: number;
  reason?: string | null;
}): void {
  if (!isAntigravityQuotaProvider(params.provider)) return;
  if (!params.model?.trim() || params.cooldownMs <= 0) return;
  if (params.reason != null && params.reason !== "quota_exhausted") return;
  void persistAntigravityFamilyCooldown({
    connectionId: params.connectionId,
    model: params.model,
    rateLimitedUntil: new Date(Date.now() + params.cooldownMs).toISOString(),
  }).catch(() => {});
}

/** Read the saved deadline without installing any process-local model locks. */
// Accept every family persistAntigravityFamilyCooldown() can write, not just the
// gemini/claude pair this reader's sibling loop happens to rehydrate. argon is a
// real bucket (gemini-4*), so narrowing the parameter here made the reader
// disagree with both the writer and its callers.
export function getAntigravityFamilyCooldownUntil(
  providerSpecificData: unknown,
  family: AntigravityQuotaFamily,
  now = Date.now()
): number | null {
  const untils = asRecord(asRecord(providerSpecificData)[FAMILY_PSD_KEY]);
  const untilMs = parseUntilMs(untils[family]);
  return family !== "other" && Number.isFinite(untilMs) && untilMs > now ? untilMs : null;
}
