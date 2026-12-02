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

import { useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { useNotificationStore } from "@/store/notificationStore";
import { getProviderAlias, getProviderConnectionFamilyIds } from "@/shared/constants/providers";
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
  });
  const syncedAvailableModels = syncedCatalog.providerId === providerId ? syncedCatalog.models : [];
  const syncedCatalogAuthoritative =
    syncedCatalog.providerId === providerId && syncedCatalog.authoritative;
  const [modelAliases, setModelAliases] = useState<Record<string, string>>({});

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
      const qualifiedModel = providerAlias
        ? modelId.includes("/")
          ? `${providerAlias}/${modelId.split("/").slice(1).join("/")}`
          : `${providerAlias}/${modelId}`
        : modelId;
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
    try {
      const res = await fetch(`/api/provider-models?provider=${encodeURIComponent(providerId)}`, {
        cache: "no-store",
      });
      if (!res.ok) return;
      const data = await res.json();
      setModelMeta({
        customModels: data.models || [],
        modelCompatOverrides: data.modelCompatOverrides || [],
        endpointAdapters: data.endpointAdapters || {},
      });
      try {
        // Dual-auth pages (higgsfield + higgsfield-oauth) keep one synced catalog
        // per connection provider id. Merge the whole family so Available Models
        // shows both hfld-api/* and hfld-mcp/* after Import.
        const familyIds = getProviderConnectionFamilyIds(providerId);
        const catalogIds = familyIds.length > 0 ? familyIds : [providerId];
        const catalogResults = await Promise.all(
          catalogIds.map(async (familyProviderId) => {
            const syncRes = await fetch(
              `/api/synced-available-models?provider=${encodeURIComponent(familyProviderId)}`,
              { cache: "no-store" }
            );
            if (!syncRes.ok) return null;
            const syncData = await syncRes.json();
            if (!Array.isArray(syncData.models)) return null;
            return {
              familyProviderId,
              models: syncData.models as Array<Record<string, unknown> & { id?: string }>,
              authoritative: syncData.authoritative === true,
            };
          })
        );

        const merged: Array<Record<string, unknown> & { id: string }> = [];
        const seen = new Set<string>();
        let authoritative = false;
        for (const entry of catalogResults) {
          if (!entry) continue;
          if (entry.authoritative) authoritative = true;
          const routingPrefix = getProviderAlias(entry.familyProviderId) || entry.familyProviderId;
          for (const model of entry.models) {
            if (typeof model?.id !== "string" || model.id.length === 0) continue;
            const dedupeKey = `${routingPrefix}/${model.id}`;
            if (seen.has(dedupeKey)) continue;
            seen.add(dedupeKey);
            merged.push({
              ...model,
              id: model.id,
              routingPrefix,
              sourceProviderId: entry.familyProviderId,
            });
          }
        }

        setSyncedCatalog({
          providerId,
          models: merged,
          authoritative,
        });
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
    modelAliases,
    fetchProviderModelMeta,
    fetchAliases,
    handleSetAlias,
    handleDeleteAlias,
  };
}
