"use client";

/**
 * useProviderModels — Phase 1f extraction for Issue #3501.
 *
 * Owns model-metadata state and handlers that were previously inline in
 * ProviderDetailPageClient:
 *  - modelMeta (customModels + modelCompatOverrides)
 *  - syncedAvailableModels
 *  - modelAliases
 *  - fetchProviderModelMeta, fetchAliases, handleSetAlias, handleDeleteAlias
 *
 * Cycle-safe: imports only from leaf modules.
 */

import { useState, useCallback, useRef } from "react";
import { useTranslations } from "next-intl";
import { useNotificationStore } from "@/store/notificationStore";
import { readLiveCatalogGate, type LiveCatalogGate } from "@/lib/providers/liveCatalogAdmission";
import { providerText, type CompatModelRow } from "../providerPageHelpers";

// ──── types ─────────────────────────────────────────────────────────────────

export interface ModelMeta {
  customModels: CompatModelRow[];
  modelCompatOverrides: Array<CompatModelRow & { id: string }>;
  endpointAdapters: Record<string, "available" | "unavailable" | "unknown">;
}

export interface UseProviderModelsReturn {
  modelMeta: ModelMeta;
  syncedAvailableModels: any[];
  syncedCatalogAuthoritative: boolean;
  /** The runtime live-catalog gate (custom rows included), for the missing-model flag. */
  liveCatalog: LiveCatalogGate | undefined;
  modelAliases: Record<string, string>;
  fetchProviderModelMeta: () => Promise<void>;
  fetchAliases: () => Promise<void>;
  handleSetAlias: (modelId: string, alias: string, providerAlias?: string) => Promise<void>;
  handleDeleteAlias: (alias: string) => Promise<void>;
}

export function useProviderModels(
  providerId: string,
  isSearchProvider: boolean
): UseProviderModelsReturn {
  const t = useTranslations("providers");
  const notify = useNotificationStore();

  const [modelMeta, setModelMeta] = useState<ModelMeta>({
    customModels: [],
    modelCompatOverrides: [],
    endpointAdapters: {},
  });
  const [syncedCatalog, setSyncedCatalog] = useState({
    providerId: "",
    models: [] as any[],
    authoritative: false,
    liveCatalog: undefined as LiveCatalogGate | undefined,
  });
  const syncedAvailableModels = syncedCatalog.providerId === providerId ? syncedCatalog.models : [];
  const syncedCatalogAuthoritative =
    syncedCatalog.providerId === providerId && syncedCatalog.authoritative;
  const liveCatalog =
    syncedCatalog.providerId === providerId ? syncedCatalog.liveCatalog : undefined;
  const [modelAliases, setModelAliases] = useState<Record<string, string>>({});
  // Only the latest metadata read may land: a read started before a save can
  // resolve after the post-save refresh and must not bring back stale rows.
  const metaReadRef = useRef(0);

  const fetchAliases = useCallback(async () => {
    try {
      const res = await fetch("/api/models/alias");
      const data = await res.json();
      if (res.ok) {
        setModelAliases(data.aliases || {});
      }
    } catch (error) {
      console.log("Error fetching aliases:", error);
    }
  }, []);

  const handleSetAlias = useCallback(
    async (modelId: string, alias: string, providerAlias?: string) => {
      // The id is the upstream one: its first segment can be a vendor (`vendor/model`),
      // not a provider prefix, so it must stay in the alias target.
      const qualifiedModel = providerAlias ? `${providerAlias}/${modelId}` : modelId;
      try {
        const res = await fetch("/api/models/alias", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ model: qualifiedModel, alias }),
        });
        if (res.ok) {
          await fetchAliases();
          notify.success(t("setAliasSuccess", { alias }));
        } else {
          const data = await res.json().catch(() => ({}));
          notify.error(
            data?.error?.message || providerText(t, "failedSetAlias", "Failed to set alias")
          );
        }
      } catch (error) {
        console.log("Error setting alias:", error);
        notify.error(providerText(t, "networkErrorSettingAlias", "Network error setting alias"));
      }
    },
    [fetchAliases, t, notify]
  );

  const handleDeleteAlias = useCallback(
    async (alias: string) => {
      try {
        const res = await fetch(`/api/models/alias?alias=${encodeURIComponent(alias)}`, {
          method: "DELETE",
        });
        if (res.ok) {
          await fetchAliases();
          notify.success(t("deleteAliasSuccess", { alias }));
        } else {
          const data = await res.json().catch(() => ({}));
          notify.error(
            data?.error?.message || providerText(t, "failedDeleteAlias", "Failed to delete alias")
          );
        }
      } catch (error) {
        console.log("Error deleting alias:", error);
        notify.error(providerText(t, "networkErrorDeletingAlias", "Network error deleting alias"));
      }
    },
    [fetchAliases, t, notify]
  );

  const fetchProviderModelMeta = useCallback(async () => {
    if (isSearchProvider) return;
    const read = ++metaReadRef.current;
    try {
      const res = await fetch(`/api/provider-models?provider=${encodeURIComponent(providerId)}`, {
        cache: "no-store",
      });
      if (!res.ok) return;
      const data = await res.json();
      if (read !== metaReadRef.current) return;
      setModelMeta({
        customModels: data.models || [],
        modelCompatOverrides: data.modelCompatOverrides || [],
        endpointAdapters: data.endpointAdapters || {},
      });
      try {
        const syncRes = await fetch(
          `/api/synced-available-models?provider=${encodeURIComponent(providerId)}`,
          { cache: "no-store" }
        );
        if (syncRes.ok) {
          const syncData = await syncRes.json();
          if (Array.isArray(syncData.models)) {
            setSyncedCatalog({
              providerId,
              models: syncData.models,
              authoritative: syncData.authoritative === true,
              liveCatalog: readLiveCatalogGate(syncData.liveCatalog),
            });
          }
        }
      } catch {
        // A transient dashboard request failure must not resurrect retired static models.
      }
    } catch (e) {
      console.error("fetchProviderModelMeta", e);
    }
  }, [providerId, isSearchProvider]);

  return {
    modelMeta,
    syncedAvailableModels,
    syncedCatalogAuthoritative,
    liveCatalog,
    modelAliases,
    fetchProviderModelMeta,
    fetchAliases,
    handleSetAlias,
    handleDeleteAlias,
  };
}
