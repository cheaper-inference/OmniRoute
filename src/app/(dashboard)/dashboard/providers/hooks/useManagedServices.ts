"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { getSpeechProviderForConnection } from "@omniroute/open-sse/config/audioRegistry.ts";
import { flattenCatalog, type CatalogModelRow } from "../../models/modelCatalogUtils";
import { useCatalogVisibility } from "../../models/useCatalogVisibility";
import { serviceKind, type ManagedService } from "../providerServiceCatalog";
import type { ProviderModel, useProviderModels } from "./useProviderModels";

function managementRows(catalog: unknown, provider: string, alias: string, display: string) {
  const owners = new Set([provider, alias, display]);
  const speech = getSpeechProviderForConnection(provider)?.id;
  return flattenCatalog(catalog).filter((row) => {
    const kind = serviceKind(row);
    if (!row.visibility || !kind || kind === "webSearch" || kind === "webFetch") return false;
    return owners.has(row.providerId) || (kind === "tts" && row.providerId === speech);
  });
}

// Management metadata may restore a hidden row, but never supply a visible
// model missing from the provider-scoped catalog or turn a service into chat.
function mergeVisibility(models: ProviderModel[], rows: CatalogModelRow[]): ManagedService[] {
  const byValue = new Map(rows.map((row) => [`${serviceKind(row)}:${row.id}`, row]));
  const result: ManagedService[] = models.map((model) => {
    const value = model.qualifiedId ?? `${model.owned_by}/${model.id}`;
    const key = `${serviceKind(model)}:${value}`;
    const management = byValue.get(key);
    byValue.delete(key);
    return management ? { ...model, management } : model;
  });
  for (const row of byValue.values()) {
    if (!row.hidden) continue;
    const prefix = `${row.providerId}/`;
    result.push({
      id: row.id.startsWith(prefix) ? row.id.slice(prefix.length) : row.id,
      qualifiedId: row.id,
      owned_by: row.providerId,
      type: row.type,
      subtype: row.subtype,
      name: row.name,
      isFree: row.free,
      management: row,
    });
  }
  return result;
}

export function useManagedServices(
  provider: string,
  alias: string,
  display: string,
  catalog: ReturnType<typeof useProviderModels>
) {
  const t = useTranslations("modelCatalog");
  const { visibilityBusy, applyVisibility } = useCatalogVisibility(
    catalog.retry,
    t("visibilityUpdateFailed")
  );
  const source = provider && !catalog.loading && !catalog.error ? catalog.models : null;
  const [result, setResult] = useState<{ source: ProviderModel[]; rows: CatalogModelRow[] }>();
  useEffect(() => {
    if (!source) return;
    const controller = new AbortController();
    void fetch("/api/models/catalog?includeHidden=1&view=services", {
      signal: controller.signal,
      headers: { "x-skip-model-sync": "1" },
      cache: "no-store",
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((body) => {
        if (!controller.signal.aborted && body?.catalog) {
          setResult({ source, rows: managementRows(body.catalog, provider, alias, display) });
        }
      })
      .catch(() => {
        // Keep the scoped read-only list if management metadata is unavailable.
      });
    return () => controller.abort();
  }, [source, provider, alias, display]);
  const models = useMemo(() => {
    if (!source || result?.source !== source) return source ?? [];
    return mergeVisibility(source, result.rows);
  }, [source, result]);
  return { models, visibilityBusy, applyVisibility };
}
