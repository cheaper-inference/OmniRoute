"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { getSpeechProviderForConnection } from "@omniroute/open-sse/config/audioRegistry.ts";
import { PROVIDER_ID_TO_ALIAS } from "@omniroute/open-sse/config/providerModels.ts";
import { getVideoProvider } from "@omniroute/open-sse/config/videoRegistry.ts";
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

function indexVisibility(
  rows: CatalogModelRow[],
  provider: string,
  alias: string,
  display: string
) {
  const prefixes = new Set([
    provider,
    alias,
    display,
    PROVIDER_ID_TO_ALIAS[provider],
    getVideoProvider(provider)?.alias,
  ]);
  function bareId(value: string, owner?: string) {
    const slash = value.indexOf("/");
    const prefix = value.slice(0, slash);
    return slash > 0 && (prefix === owner || prefixes.has(prefix)) ? value.slice(slash + 1) : value;
  }
  const index = new Map<string, { id: string; row: CatalogModelRow }>();
  for (const row of rows) {
    const id = bareId(row.id, row.providerId);
    const key = `${serviceKind(row)}:${id}`;
    const previous = index.get(key)?.row;
    if (!previous || (previous.hidden && !row.hidden)) {
      index.set(key, { id, row });
    } else if (
      previous.visibility &&
      row.visibility &&
      Boolean(previous.hidden) === Boolean(row.hidden)
    ) {
      // A canonical and an alias listing can have separate stored hide keys.
      // groupVisibilityPatches deduplicates the targets before writing them.
      const targets = [...previous.visibility.targets, ...row.visibility.targets];
      index.set(key, { id, row: { ...previous, visibility: { ...previous.visibility, targets } } });
    }
  }
  return { index, bareId };
}

// Management metadata may restore a hidden row, but never supply a visible
// model missing from the provider-scoped catalog or turn a service into chat.
function mergeVisibility(
  models: ProviderModel[],
  { index, bareId }: ReturnType<typeof indexVisibility>
): ManagedService[] {
  const result: ManagedService[] = models.map((model) => {
    const kind = serviceKind(model);
    if (!kind || kind === "webFetch" || kind === "webSearch") return model;
    // Both reads expose the published ID, even when sync kept an alias in
    // the stored root. Strip one listing prefix on each side; any remaining
    // prefix is part of the model name. Never fall back to another row's key.
    const id = model.qualifiedId ? bareId(model.qualifiedId, model.owned_by) : model.id;
    const key = `${kind}:${id}`;
    const match = index.get(key);
    if (!match) return id === model.id ? model : { ...model, id };
    index.delete(key);
    return { ...model, id, management: match.row };
  });
  for (const { id, row } of index.values()) {
    if (!row.hidden) continue;
    result.push({
      id,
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
  catalog: ReturnType<typeof useProviderModels>,
  refreshMeta: () => Promise<void>
) {
  const t = useTranslations("providers");
  const { visibilityBusy, applyVisibility } = useCatalogVisibility(() => {
    catalog.retry();
    return refreshMeta();
  }, t("codexVisibilityError"));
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
    if (!source) return [];
    const rows = result?.source === source ? result.rows : [];
    return mergeVisibility(source, indexVisibility(rows, provider, alias, display));
  }, [source, result, provider, alias, display]);
  return { models, visibilityBusy, applyVisibility, retry: catalog.retry };
}
