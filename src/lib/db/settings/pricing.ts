import { canonicalKimiProvider } from "@omniroute/open-sse/config/kimiProvider.ts";
import { mergeKimiPricingTables, normalizeKimiPricingLayer } from "../../kimiPricing";
/**
 * db/settings/pricing.ts — Pricing data CRUD (user overrides, LiteLLM sync, models.dev sync,
 * prices from the providers' own model lists).
 */

import { getDbInstance } from "../core";
import { backupDbFile } from "../backup";
import { invalidateDbCache, pricingCache, registerDbReadCacheLoaders } from "../cacheInvalidation";
import {
  getSyncedCatalogPricing,
  pricingKeysOf,
  withPricingAliases,
} from "../models/syncedCatalogPricing";
import { getProviderNodeIdByPrefixSync, getProviderNodePrefixSync } from "../providers/nodePrefix";
import { PROVIDER_ID_TO_ALIAS } from "@omniroute/open-sse/config/providerModels.ts";
import { resolveRetiredModel } from "@omniroute/open-sse/services/modelDeprecation.ts";
import { invalidateUserPricingMemo } from "@/lib/catalogUserPricing";
import { remapHistoricalLitellmRows } from "@/lib/litellmProviderMap";
import { type JsonRecord, toRecord } from "./shared";
import {
  notifyTierCacheClear,
  registerTierCatalogPricingFn,
  registerTierDbPricingFn,
} from "@omniroute/open-sse/services/tierPricingBridge.ts";

type PricingModels = Record<string, JsonRecord>;
type PricingByProvider = Record<string, PricingModels>;
export type PricingSource = "default" | "litellm" | "modelsDev" | "catalog" | "user";
export type PricingSourceMap = Record<string, Record<string, PricingSource>>;

async function touchPricing(): Promise<void> {
  invalidateDbCache("pricing");
  invalidateUserPricingMemo();
  try {
    notifyTierCacheClear();
  } catch {
    // fail-open: a missed tier invalidation must never break a price write
  }
}

function readPricingNamespace(
  db: ReturnType<typeof getDbInstance>,
  namespace: string
): PricingByProvider {
  const rows = db.prepare("SELECT key, value FROM key_value WHERE namespace = ?").all(namespace);
  const pricing: PricingByProvider = {};

  for (const row of rows) {
    const record = toRecord(row);
    const key = typeof record.key === "string" ? record.key : null;
    const rawValue = typeof record.value === "string" ? record.value : null;
    if (!key || rawValue === null) continue;

    try {
      pricing[key] = toRecord(JSON.parse(rawValue)) as PricingModels;
    } catch {
      // Corrupted data — skip silently, fallback to lower layers
    }
  }

  return pricing;
}

function mergePricingLayers(layers: PricingByProvider[]): PricingByProvider {
  const mergedPricing: PricingByProvider = {};

  for (const layer of layers) {
    for (const [provider, models] of Object.entries(layer)) {
      if (!mergedPricing[provider]) {
        mergedPricing[provider] = { ...models };
        continue;
      }

      for (const [model, pricing] of Object.entries(models)) {
        mergedPricing[provider][model] = mergedPricing[provider][model]
          ? { ...(mergedPricing[provider][model] || {}), ...toRecord(pricing) }
          : pricing;
      }
    }
  }

  return mergedPricing;
}

interface PricingLayers {
  defaults: PricingByProvider;
  litellm: PricingByProvider;
  modelsDev: PricingByProvider;
  catalog: PricingByProvider;
  user: PricingByProvider;
}

/** defaults → LiteLLM → models.dev → provider catalog → user; each layer overrides the previous. */
function mergeLayers(layers: PricingLayers): PricingByProvider {
  return mergePricingLayers([
    layers.defaults,
    layers.litellm,
    layers.modelsDev,
    layers.catalog,
    layers.user,
  ]);
}

function buildPricingSourceMap(layers: PricingLayers): PricingSourceMap {
  const sourceMap: PricingSourceMap = {};
  const mergedPricing = mergeLayers(layers);

  for (const [provider, models] of Object.entries(mergedPricing)) {
    sourceMap[provider] = {};

    for (const model of Object.keys(models)) {
      if (layers.user[provider]?.[model]) {
        sourceMap[provider][model] = "user";
      } else if (layers.catalog[provider]?.[model]) {
        sourceMap[provider][model] = "catalog";
      } else if (layers.modelsDev[provider]?.[model]) {
        sourceMap[provider][model] = "modelsDev";
      } else if (layers.litellm[provider]?.[model]) {
        sourceMap[provider][model] = "litellm";
      } else {
        sourceMap[provider][model] = "default";
      }
    }
  }

  return sourceMap;
}

async function getPricingLayers(): Promise<PricingLayers> {
  const db = getDbInstance();

  // Layer 1: Hardcoded defaults (lowest priority)
  const { getDefaultPricing } = await import("@/shared/constants/pricing");
  const litellm = readPricingNamespace(db, "pricing_synced");
  remapHistoricalLitellmRows(litellm);
  return {
    defaults: normalizeKimiPricingLayer(getDefaultPricing()),
    litellm: withPricingAliases(normalizeKimiPricingLayer(litellm)),
    modelsDev: withPricingAliases(
      normalizeKimiPricingLayer(readPricingNamespace(db, "models_dev_pricing"))
    ),
    catalog: getSyncedCatalogPricing() as unknown as PricingByProvider,
    user: withPricingAliases(normalizeKimiPricingLayer(readPricingNamespace(db, "pricing"))),
  };
}

registerTierDbPricingFn((provider, model) => getPricingForModel(provider, model));
registerTierCatalogPricingFn(getSyncedCatalogPricing);
registerDbReadCacheLoaders({
  getPricing: () => getPricing(),
});

export async function getPricing() {
  return mergeLayers(await getPricingLayers());
}

export async function getPricingWithSources(): Promise<{
  pricing: PricingByProvider;
  sourceMap: PricingSourceMap;
}> {
  const layers = await getPricingLayers();
  return {
    pricing: mergeLayers(layers),
    sourceMap: buildPricingSourceMap(layers),
  };
}

/** The merged prices without the user's own: what each model costs before any override. */
export async function getUpstreamPricing(): Promise<PricingByProvider> {
  return mergeLayers({ ...(await getPricingLayers()), user: {} });
}

/** Case-insensitive key lookup; returns the first matching key in insertion order. */
type PricingKeyFinder = <T>(
  obj: Record<string, T> | undefined | null,
  key: string
) => T | undefined;

function findKeyInsensitive<T>(obj: Record<string, T> | undefined | null, key: string) {
  if (!obj || !key) return undefined;
  const lowerKey = key.toLowerCase();
  for (const [k, v] of Object.entries(obj)) {
    if (k.toLowerCase() === lowerKey) return v;
  }
  return undefined;
}

/**
 * Provider half of {@link getPricingForModel}: the provider's model table in a merged
 * pricing table, matched by id, alias, reverse alias, then without a `-cn` suffix.
 * Pure, so the `/v1/models` catalog can resolve prices with the same rules from one
 * in-memory table (`find` lets it pass an indexed finder with identical semantics).
 */
export function findProviderPricing(
  pricing: PricingByProvider,
  provider: string,
  find: PricingKeyFinder = findKeyInsensitive
): PricingModels | null {
  const pLower = canonicalKimiProvider((provider || "").toLowerCase());
  let providerPricing =
    pLower === "kimi"
      ? mergeKimiPricingTables(
          find<PricingModels>(pricing, "moonshot"),
          find<PricingModels>(pricing, "kimi")
        )
      : find<PricingModels>(pricing, pLower);

  if (!providerPricing) {
    const alias = find<string>(PROVIDER_ID_TO_ALIAS, pLower);
    if (alias) providerPricing = find(pricing, alias);
  }

  if (!providerPricing) {
    for (const [id, mappedAlias] of Object.entries(PROVIDER_ID_TO_ALIAS)) {
      if (typeof mappedAlias === "string" && mappedAlias.toLowerCase() === pLower) {
        providerPricing = find(pricing, id);
        if (providerPricing) break;
      }
    }
  }

  if (!providerPricing) {
    const np = pLower.replace(/-cn$/, "");
    if (np && np !== pLower) {
      providerPricing = find(pricing, np);
    }
  }

  return providerPricing || null;
}

/**
 * Model half of {@link getPricingForModel}: exact id, then dots replaced by hyphens. With a
 * `provider`, a name it retired that has no price of its own costs what its successor costs.
 */
export function findModelPricing(
  providerPricing: PricingModels,
  model: string,
  find: PricingKeyFinder = findKeyInsensitive,
  provider?: string
): JsonRecord | null {
  const mLower = (model || "").toLowerCase();
  const own =
    find<JsonRecord>(providerPricing, mLower) ||
    find<JsonRecord>(providerPricing, mLower.replace(/\./g, "-"));
  if (own) return own;
  const served = provider ? resolveRetiredModel(model, provider) : model;
  return served === model ? null : findModelPricing(providerPricing, served, find);
}

export async function getPricingForModel(provider: string, model: string) {
  // Hot path (sortModelsByCost calls once per target): reuse the shared 30s
  // pricing table cache invalidated by touchPricing, instead of re-reading all
  // pricing namespaces and re-merging per lookup.
  const pricing = (await pricingCache.load("pricing", () => getPricing())) as PricingByProvider;
  let providerPricing = findProviderPricing(pricing, provider);
  // #22027: a custom provider node is addressed by its internal id in usage and
  // execution, but operators often key pricing by the routing prefix they see in
  // model ids. Try both directions so a node priced under its prefix is not
  // reported as unpriced (and enforcement uses the same row).
  if (!providerPricing) {
    const prefix = getProviderNodePrefixSync(provider);
    if (prefix) providerPricing = findProviderPricing(pricing, prefix);
  }
  if (!providerPricing) {
    const nodeId = getProviderNodeIdByPrefixSync(provider);
    if (nodeId) providerPricing = findProviderPricing(pricing, nodeId);
  }
  return providerPricing ? findModelPricing(providerPricing, model, undefined, provider) : null;
}

export async function updatePricing(pricingData: PricingByProvider) {
  const db = getDbInstance();
  const insert = db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('pricing', ?, ?)"
  );

  const rows = db.prepare("SELECT key, value FROM key_value WHERE namespace = 'pricing'").all();
  const existing: PricingByProvider = {};
  for (const row of rows) {
    const record = toRecord(row);
    const key = typeof record.key === "string" ? record.key : null;
    const rawValue = typeof record.value === "string" ? record.value : null;
    if (!key || rawValue === null) continue;
    existing[key] = toRecord(JSON.parse(rawValue)) as PricingModels;
  }

  const nativeUpdate = Object.hasOwn(pricingData, "kimi") || Object.hasOwn(pricingData, "moonshot");
  const previous = nativeUpdate ? normalizeKimiPricingLayer(existing) : existing;
  const incoming = withPricingAliases(normalizeKimiPricingLayer(pricingData));
  const tx = db.transaction(() => {
    for (const [provider, models] of Object.entries(incoming)) {
      insert.run(provider, JSON.stringify({ ...(previous[provider] || {}), ...models }));
    }
    if (nativeUpdate) {
      db.prepare("DELETE FROM key_value WHERE namespace = 'pricing' AND key = 'moonshot'").run();
    }
  });
  tx();
  backupDbFile("pre-write");
  await touchPricing();
  const updated: PricingByProvider = {};
  const allRows = db.prepare("SELECT key, value FROM key_value WHERE namespace = 'pricing'").all();
  for (const row of allRows) {
    const record = toRecord(row);
    const key = typeof record.key === "string" ? record.key : null;
    const rawValue = typeof record.value === "string" ? record.value : null;
    if (!key || rawValue === null) continue;
    updated[key] = toRecord(JSON.parse(rawValue)) as PricingModels;
  }
  return updated;
}

export async function resetPricing(provider: string, model?: string) {
  const db = getDbInstance();

  const providers =
    canonicalKimiProvider(provider) === "kimi" ? ["kimi", "moonshot"] : pricingKeysOf(provider);
  db.transaction(() => {
    for (const targetProvider of providers) {
      if (model) {
        const row = db
          .prepare("SELECT value FROM key_value WHERE namespace = 'pricing' AND key = ?")
          .get(targetProvider);
        if (row) {
          const rowRecord = toRecord(row);
          const value = typeof rowRecord.value === "string" ? rowRecord.value : "{}";
          const models = toRecord(JSON.parse(value));
          delete models[model];
          if (Object.keys(models).length === 0) {
            db.prepare("DELETE FROM key_value WHERE namespace = 'pricing' AND key = ?").run(
              targetProvider
            );
          } else {
            db.prepare(
              "UPDATE key_value SET value = ? WHERE namespace = 'pricing' AND key = ?"
            ).run(JSON.stringify(models), targetProvider);
          }
        }
      } else {
        db.prepare("DELETE FROM key_value WHERE namespace = 'pricing' AND key = ?").run(
          targetProvider
        );
      }
    }
  })();

  backupDbFile("pre-write");
  await touchPricing();
  const allRows = db.prepare("SELECT key, value FROM key_value WHERE namespace = 'pricing'").all();
  const result: Record<string, unknown> = {};
  for (const row of allRows) {
    const record = toRecord(row);
    const key = typeof record.key === "string" ? record.key : null;
    const rawValue = typeof record.value === "string" ? record.value : null;
    if (!key || rawValue === null) continue;
    result[key] = JSON.parse(rawValue);
  }
  return result;
}

export async function resetAllPricing() {
  const db = getDbInstance();
  db.prepare("DELETE FROM key_value WHERE namespace = 'pricing'").run();
  backupDbFile("pre-write");
  await touchPricing();
  return {};
}
