"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useTranslations } from "next-intl";
import { getConnectionExcludedModels } from "@/domain/connectionModelRules";
import { getDisabledMediaKinds } from "@/shared/constants/serviceKinds";

export interface ProviderModel {
  id: string;
  /** Display-friendly id (unprefixed) */
  displayId?: string;
  object?: string;
  owned_by?: string;
  /** Catalog model type, e.g. "chat", "audio", "image". */
  type?: string;
  /** Audio subtype, e.g. "transcription" or "speech". */
  subtype?: string;
  /** Provider-qualified id for requests and the dashboard clipboard. */
  qualifiedId?: string;
  name?: string;
  isFree?: boolean;
  supported_endpoints?: string[];
}

interface UseProviderModelsResult {
  models: ProviderModel[];
  loading: boolean;
  error: string | null;
  /** Re-runs the model fetch for the current provider. Useful for a Retry action. */
  retry: () => void;
}

interface ModelConnection {
  id: string;
  provider: string;
  isActive?: boolean;
  providerSpecificData?: { autoFetchModels?: boolean };
}

interface ServiceAccount {
  id?: string;
  provider?: string;
  providerSpecificData?: unknown;
}

// Keep each account's rules together across reordering. Project only the
// policy fields: the rest of the connection can contain credentials.
function servicePolicyKey(accounts: readonly ServiceAccount[]) {
  return accounts
    .map(({ id, provider, providerSpecificData }) =>
      JSON.stringify([
        provider,
        typeof id === "string" ? id : null,
        getConnectionExcludedModels(providerSpecificData).sort(),
        [...new Set(getDisabledMediaKinds(providerSpecificData))].sort(),
      ])
    )
    .sort()
    .join("\n");
}

function selectSyncConnection(connections: ModelConnection[] | undefined, providerId: string) {
  const active = connections?.filter(
    (c) => (c.provider === providerId || c.id === providerId) && c.isActive !== false
  );
  const first = active?.[0];
  if (
    !first ||
    !active.every((connection) => connection.providerSpecificData?.autoFetchModels === true)
  )
    return null;
  return first;
}

async function syncEmptyCatalog(
  providerId: string,
  catalogUrl: string,
  isCancelled: () => boolean,
  setModels: (models: ProviderModel[]) => void
) {
  try {
    if (isCancelled()) return;
    const connRes = await fetch("/api/providers");
    if (!connRes.ok || isCancelled()) return;
    const connData = (await connRes.json()) as { connections?: ModelConnection[] };
    if (isCancelled()) return;
    const providerConn = selectSyncConnection(connData.connections, providerId);
    if (!providerConn || isCancelled()) return;
    const syncRes = await fetch(
      `/api/providers/${encodeURIComponent(providerConn.id)}/sync-models?mode=sync`,
      { method: "POST" }
    );

    if (!syncRes.ok || isCancelled()) return;
    const refetchRes = await fetch(catalogUrl);
    if (!refetchRes.ok || isCancelled()) return;
    const refetchData = (await refetchRes.json()) as { data?: ProviderModel[] };
    if (!isCancelled()) setModels(refetchData.data ?? []);
  } catch (syncErr) {
    if (!isCancelled()) console.log("Auto-fetch models failed:", syncErr);
  }
}

/**
 * useProviderModels — fetch models for a specific provider via
 * GET /api/v1/providers/{providerId}/models.
 *
 * Falls back to an empty list on error so the playground is still usable.
 * Service views can pass active accounts to refresh server-filtered rows
 * when the account set, model exclusions or service switches change.
 */
export function useProviderModels(
  providerId: string,
  subtype?: "speech" | "services",
  activeAccounts?: readonly ServiceAccount[]
): UseProviderModelsResult {
  const t = useTranslations("providers");
  const policyKey =
    subtype === "services" && activeAccounts ? servicePolicyKey(activeAccounts) : "";
  const [result, setResult] = useState<{
    providerId: string;
    subtype?: string;
    policyKey: string;
    models: ProviderModel[];
  } | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [failure, setFailure] = useState<string | number | null>(null);
  // Cancels any in-flight load (component unmount or a retry superseding the
  // previous request) so a stale response never overwrites a newer one.
  const cleanupRef = useRef<(() => void) | null>(null);

  const load = useCallback(() => {
    if (!providerId) return;
    cleanupRef.current?.();
    let cancelled = false;
    const query =
      subtype === "speech" ? "?subtype=speech" : subtype === "services" ? "?view=services" : "";
    const catalogUrl = `/api/v1/providers/${encodeURIComponent(providerId)}/models${query}`;
    const run = async () => {
      const setModels = (models: ProviderModel[]) =>
        setResult({ providerId, subtype, policyKey, models });
      setLoading(true);
      setFailure(null);
      try {
        // Viewing additional service models must never trigger a model import.
        const res =
          subtype === "services"
            ? await fetch(catalogUrl, { headers: { "x-skip-model-sync": "1" } })
            : await fetch(catalogUrl);
        if (!res.ok) {
          const reason = await catalogError(res);
          if (!cancelled) setFailure(reason);
          return;
        }
        const data = (await res.json()) as { data?: ProviderModel[] };
        if (cancelled) return;

        const list = data.data ?? [];

        // Auto-sync from upstream if local catalog is empty
        if (!subtype && list.length === 0) {
          setTimeout(() => syncEmptyCatalog(providerId, catalogUrl, () => cancelled, setModels), 0);
        }

        setModels(list);
      } catch (err) {
        if (!cancelled) {
          setFailure(err instanceof Error ? err.message : "Failed to load models");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void run();
    cleanupRef.current = () => {
      cancelled = true;
    };
  }, [providerId, subtype, policyKey]);

  useEffect(() => {
    load();
    // The latest request may be a retry. Cancel it even when the view is disabled.
    return () => cleanupRef.current?.();
  }, [load]);

  // Without a providerId nothing ever loads, so the exposed loading flag is
  // derived instead of being reset synchronously inside the effect above.
  const current =
    result &&
    result.providerId === providerId &&
    result.subtype === subtype &&
    result.policyKey === policyKey;
  const error =
    typeof failure === "number" ? `${t("providerTestFailed")} (HTTP ${failure})` : failure;
  return {
    models: current && !error ? result.models : [],
    loading: providerId ? loading : false,
    error,
    retry: load,
  };
}

async function catalogError(res: Response) {
  const body = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
  return body?.error?.message ?? res.status;
}
