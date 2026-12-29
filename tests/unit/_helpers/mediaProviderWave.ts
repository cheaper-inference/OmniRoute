import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  AUDIO_SPEECH_PROVIDERS,
  AUDIO_TRANSCRIPTION_PROVIDERS,
} from "@omniroute/open-sse/config/audioRegistry.ts";
import { EMBEDDING_PROVIDERS } from "@omniroute/open-sse/config/embeddingRegistry.ts";
import { RETIRED_LEDGER_SINCE } from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { IMAGE_PROVIDERS } from "@omniroute/open-sse/config/imageRegistryData.ts";
import { resolveProviderServiceKinds } from "@omniroute/open-sse/config/mediaServiceKinds.ts";
import { OCR_PROVIDERS } from "@omniroute/open-sse/config/ocrRegistry.ts";
import { RERANK_PROVIDERS } from "@omniroute/open-sse/config/rerankRegistry.ts";
import { SEARCH_PROVIDERS as SEARCH_REGISTRY } from "@omniroute/open-sse/config/searchRegistry.ts";
import { VIDEO_PROVIDERS } from "@omniroute/open-sse/config/videoRegistry.ts";
import * as webFetch from "@omniroute/open-sse/config/webFetchProviders.ts";
import { RUNTIME_RETIRED_PROVIDER_IDS } from "@/shared/constants/providerRetirement.ts";
import {
  APIKEY_PROVIDERS,
  AUDIO_ONLY_PROVIDERS,
  CLOUD_AGENT_PROVIDERS,
  LOCAL_PROVIDERS,
  NOAUTH_PROVIDERS,
  OAUTH_PROVIDERS,
  SEARCH_PROVIDERS,
  SYSTEM_PROVIDERS,
  UPSTREAM_PROXY_PROVIDERS,
  WEB_COOKIE_PROVIDERS,
  getProviderById,
  providerAllowsOptionalApiKey,
} from "@/shared/constants/providers.ts";
import type { ServiceKind } from "@/shared/constants/serviceKinds.ts";

import { parseProviderProvenance } from "../../../scripts/quality/providerProvenance.ts";
import { providerContribution } from "./freeProviderWave.ts";

export type MediaWaveKind =
  | "webSearch"
  | "webFetch"
  | "tts"
  | "stt"
  | "ocr"
  | "embedding"
  | "rerank"
  | "image"
  | "video"
  | "local-llm";

export interface MediaWaveEndpoint {
  url: string;
  authHeader: string;
  format?: string;
}

interface MediaQuota {
  amount: number;
  unit: string;
  period: "month" | "once" | "uncapped";
  gates?: string[];
}

interface CheckedQuota extends MediaQuota {
  kind?: string;
  checkedAt?: string;
}

/** The shape `WEB_FETCH_FREE_QUOTA` uses: a monthly allowance in the fetch's own unit. */
interface NativeFetchQuota {
  monthly: number;
  unit: string;
  sharedWithSearch?: boolean;
}

type FetchQuotaEntry = CheckedQuota | NativeFetchQuota;

/**
 * `WEB_FETCH_FREE_QUOTA` carries no per-entry date. Its values were checked against the
 * providers' pricing pages on this date (plan 05 W25 sources, 2026-12-07).
 */
export const WEB_FETCH_FREE_QUOTA_CHECKED_AT = "2026-12-07";

/** Reads a fetch quota in either the native `{ monthly, unit }` shape or the checked shape. */
export function readWebFetchQuota(entry: FetchQuotaEntry): CheckedQuota {
  if ("monthly" in entry) {
    return {
      amount: entry.monthly,
      unit: entry.unit,
      period: "month",
      checkedAt: WEB_FETCH_FREE_QUOTA_CHECKED_AT,
    };
  }
  return entry;
}

export interface MediaWaveExpectation {
  id: string;
  alias: string;
  collection: "SEARCH_PROVIDERS" | "AUDIO_ONLY_PROVIDERS" | "APIKEY_PROVIDERS" | "LOCAL_PROVIDERS";
  endpoints: Partial<Record<MediaWaveKind, MediaWaveEndpoint>>;
  hasFree: boolean;
  quota?: MediaQuota | Array<MediaQuota & { kind: string }>;
  keyless?: boolean;
}

export const MEDIA_WAVE_SERVICE_KIND: Readonly<Record<MediaWaveKind, ServiceKind | null>> = {
  webSearch: "webSearch",
  webFetch: "webFetch",
  tts: "tts",
  stt: "stt",
  ocr: "ocr",
  embedding: "embedding",
  rerank: null,
  image: "image",
  video: "video",
  "local-llm": "llm",
};

export interface MediaWaveFixtures {
  collections: Record<MediaWaveExpectation["collection"], Record<string, unknown>>;
  registries: Record<MediaWaveKind, Record<string, unknown>>;
  rerankIds: ReadonlySet<string>;
  provenance: unknown;
  removed: ReadonlyArray<{ id: string; alias: string }>;
  contribution: (ids: ReadonlySet<string>) => Record<string, number>;
  webFetchFreeQuota?: Readonly<Record<string, FetchQuotaEntry>>;
  optionalApiKey?: (id: string) => boolean;
}

interface ProviderMetadata {
  id?: string;
  alias?: string;
  hasFree?: boolean;
  serviceKinds?: readonly ServiceKind[];
  localDefault?: string;
  freeQuotas?: CheckedQuota[];
  /** Voice providers record a single quota. */
  freeQuota?: CheckedQuota;
}

interface RegistryEntry extends Partial<MediaWaveEndpoint> {
  baseUrl?: string;
  authType?: string;
  checkedAt?: string;
  freeMonthlyQuota?: number | CheckedQuota;
  freeQuota?: CheckedQuota;
  freeQuotas?: CheckedQuota[];
}

interface ProvenanceAddition {
  providerId: string;
  addedOn: string;
  checkedAt: string;
}

const defaultCollections = {
  SEARCH_PROVIDERS,
  AUDIO_ONLY_PROVIDERS,
  APIKEY_PROVIDERS,
  LOCAL_PROVIDERS,
};
const otherCollections = {
  CLOUD_AGENT_PROVIDERS,
  NOAUTH_PROVIDERS,
  OAUTH_PROVIDERS,
  SYSTEM_PROVIDERS,
  UPSTREAM_PROXY_PROVIDERS,
  WEB_COOKIE_PROVIDERS,
};
const defaultRegistries: MediaWaveFixtures["registries"] = {
  webSearch: SEARCH_REGISTRY,
  // The runtime fetch inventory lists IDs. Inject endpoint details for URL and auth checks.
  webFetch: Object.fromEntries(webFetch.WEB_FETCH_PROVIDERS.map((id) => [id, {}])),
  tts: AUDIO_SPEECH_PROVIDERS,
  stt: AUDIO_TRANSCRIPTION_PROVIDERS,
  ocr: OCR_PROVIDERS,
  embedding: EMBEDDING_PROVIDERS,
  rerank: RERANK_PROVIDERS,
  image: IMAGE_PROVIDERS,
  video: VIDEO_PROVIDERS,
  "local-llm": LOCAL_PROVIDERS,
};
const defaultRerankIds = new Set(Object.keys(RERANK_PROVIDERS));
const defaultFetchQuota = (
  webFetch as typeof webFetch & {
    WEB_FETCH_FREE_QUOTA?: MediaWaveFixtures["webFetchFreeQuota"];
  }
).WEB_FETCH_FREE_QUOTA;

const defaultProvenance = parseProviderProvenance(
  JSON.parse(
    readFileSync(
      new URL("../../../config/quality/provider-provenance.json", import.meta.url),
      "utf8"
    )
  )
);
const removedDoc = readFileSync(
  new URL("../../../docs/reference/REMOVED_PROVIDERS.md", import.meta.url),
  "utf8"
);
const removedRow =
  /^\|[ \t]*\d{4}-\d{2}-\d{2}[ \t]*\|[ \t]*`([^`\r\n]+)`[ \t]*\|[ \t]*`([^`\r\n]+)`[ \t]*\|/gm;
const defaultRemoved = Array.from(removedDoc.matchAll(removedRow), ([, id, alias]) => ({
  id,
  alias,
}));

function ownEntry<T>(entries: Record<string, unknown>, id: string): T | undefined {
  return Object.hasOwn(entries, id) ? (entries[id] as T) : undefined;
}

function assertProvider(
  { id, alias, collection, hasFree }: MediaWaveExpectation,
  collections: Record<string, Record<string, unknown>>,
  injectedCollections: boolean
): ProviderMetadata {
  const memberships = Object.keys(collections).filter((name) =>
    Object.hasOwn(collections[name], id)
  );
  assert.deepEqual(memberships, [collection], `${id}: provider collection`);
  const provider = ownEntry<ProviderMetadata>(collections[collection], id);
  assert.ok(provider, `${id}: missing provider definition`);
  assert.equal(provider.alias, alias, `${id}: alias`);
  for (const entries of Object.values(collections)) {
    for (const [otherId, definition] of Object.entries(entries)) {
      if (otherId === id) continue;
      const other = definition as ProviderMetadata;
      assert.ok(
        alias !== otherId && alias !== other.id && alias !== other.alias,
        `${id}: alias "${alias}" collides with provider ${otherId}`
      );
    }
  }
  const lookup: ProviderMetadata | undefined = injectedCollections ? provider : getProviderById(id);
  assert.equal(lookup?.hasFree === true, hasFree, `${id}: hasFree`);
  return provider;
}

function assertEndpoint(
  kind: MediaWaveKind,
  expected: MediaWaveEndpoint,
  provider: ProviderMetadata,
  { id, keyless }: MediaWaveExpectation,
  registries: MediaWaveFixtures["registries"],
  localProviders: Record<string, unknown>,
  rerankIds: ReadonlySet<string>,
  optionalApiKey: (id: string) => boolean
): RegistryEntry | undefined {
  if (kind === "rerank") {
    assert.ok(rerankIds.has(id), `${id}: missing from RERANK_PROVIDERS`);
    return;
  }
  const serviceKind = MEDIA_WAVE_SERVICE_KIND[kind];
  // Voice definitions declare no kinds: the audio registries give them.
  const serviceKinds =
    kind === "tts" || kind === "stt"
      ? resolveProviderServiceKinds(id, provider.serviceKinds)
      : provider.serviceKinds;
  assert.ok(
    serviceKind && serviceKinds?.includes(serviceKind),
    `${id}: serviceKinds must include ${serviceKind}`
  );
  const label = `${id} ${kind}`;
  if (kind === "local-llm") {
    const local = ownEntry<ProviderMetadata>(localProviders, id);
    assert.equal(local?.localDefault, expected.url, `${label}: URL (localDefault)`);
    if (keyless !== undefined) assert.equal(optionalApiKey(id), keyless, `${label}: keyless`);
    return;
  }
  const entry = ownEntry<RegistryEntry>(registries[kind], id);
  assert.ok(entry, `${label}: missing registry entry`);
  assert.equal(entry.baseUrl ?? entry.url, expected.url, `${label}: URL`);
  assert.equal(entry.authHeader, expected.authHeader, `${label}: authHeader`);
  assert.equal(entry.format, expected.format, `${label}: format`);
  if (keyless !== undefined) {
    const acceptsAnonymous =
      entry.authType === "none" ||
      entry.authType === "optional" ||
      (entry.authType === undefined && entry.authHeader === "none");
    assert.equal(acceptsAnonymous, keyless, `${label}: keyless`);
  }
  return entry;
}

function registryQuotas(kind: MediaWaveKind, entry?: RegistryEntry): CheckedQuota[] {
  if (kind === "webSearch") {
    const quota = entry?.freeMonthlyQuota;
    if (typeof quota === "number") {
      return [{ amount: quota, unit: "queries", period: "month", checkedAt: entry?.checkedAt }];
    }
    return quota ? [quota] : [];
  }
  if (kind === "tts" || kind === "stt") return entry?.freeQuota ? [entry.freeQuota] : [];
  return entry?.freeQuotas ?? [];
}

function quotaFields({ amount, unit, period, gates }: MediaQuota) {
  return { amount, unit, period, gates: [...(gates ?? [])].sort() };
}

function assertQuotas(
  id: string,
  expected: NonNullable<MediaWaveExpectation["quota"]>,
  actual: ReadonlyArray<CheckedQuota>,
  label: string
): void {
  assert.ok(actual.length > 0, `${id} ${label}: missing quota`);
  for (const quota of actual) {
    assert.ok(
      typeof quota.checkedAt === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(quota.checkedAt) &&
        quota.checkedAt >= RETIRED_LEDGER_SINCE,
      `${id} ${quota.kind ?? label}: quota checkedAt must be on or after ${RETIRED_LEDGER_SINCE}`
    );
  }
  if (Array.isArray(expected)) {
    const byFields = (quota: CheckedQuota) =>
      JSON.stringify({ kind: quota.kind, ...quotaFields(quota) });
    assert.deepEqual(
      actual.map(byFields).sort(),
      expected.map(byFields).sort(),
      `${id} ${label}: quotas`
    );
  } else {
    for (const quota of actual) {
      assert.deepEqual(
        quotaFields(quota),
        quotaFields(expected),
        `${id} ${quota.kind ?? label}: quota`
      );
    }
  }
}

export function assertMediaWave(
  expect: readonly MediaWaveExpectation[],
  fixtures: Partial<MediaWaveFixtures> = {}
): void {
  const allCollections = fixtures.collections ?? { ...defaultCollections, ...otherCollections };
  const registries = fixtures.registries ?? defaultRegistries;
  const rerankIds = fixtures.rerankIds ?? defaultRerankIds;
  const provenance = (
    fixtures.provenance === undefined ? defaultProvenance : fixtures.provenance
  ) as { added?: readonly ProvenanceAddition[] } | null;
  const removed = fixtures.removed ?? defaultRemoved;
  const removedIds = new Set(removed.flatMap(({ id, alias }) => [id, alias]));
  const fetchQuota = fixtures.webFetchFreeQuota ?? defaultFetchQuota;
  const optionalApiKey = fixtures.optionalApiKey ?? providerAllowsOptionalApiKey;

  for (const item of expect) {
    const { id, alias, endpoints, quota } = item;
    const actualQuotas: CheckedQuota[] = [];
    if (quota && endpoints.webFetch) {
      if (fetchQuota === undefined) {
        throw new Error("WEB_FETCH_FREE_QUOTA is missing on this base: it lands with W25");
      }
      const entry = ownEntry<FetchQuotaEntry>(fetchQuota, id);
      assert.ok(entry, `${id} webFetch: missing quota`);
      const read = readWebFetchQuota(entry);
      actualQuotas.push({ ...read, kind: read.kind ?? "webFetch" });
    }

    for (const identifier of [id, alias]) {
      assert.ok(
        !RUNTIME_RETIRED_PROVIDER_IDS.has(identifier),
        `${id}: retired provider identifier ${identifier}`
      );
      assert.ok(!removedIds.has(identifier), `${id}: removed provider identifier ${identifier}`);
    }
    const provider = assertProvider(item, allCollections, fixtures.collections !== undefined);
    const addition = provenance?.added?.find((entry) => entry.providerId === id);
    assert.ok(addition, `${id}: missing provenance addition`);
    assert.ok(
      addition.checkedAt >= addition.addedOn,
      `${id}: provenance checkedAt precedes addedOn`
    );

    for (const [kind, endpoint] of Object.entries(endpoints) as [
      MediaWaveKind,
      MediaWaveEndpoint,
    ][]) {
      const entry = assertEndpoint(
        kind,
        endpoint,
        provider,
        item,
        registries,
        allCollections.LOCAL_PROVIDERS,
        rerankIds,
        optionalApiKey
      );
      if (!quota || kind === "webFetch") continue;
      actualQuotas.push(
        ...registryQuotas(kind, entry).map((actual) => ({ ...actual, kind: actual.kind ?? kind }))
      );
    }
    if (quota) {
      const declared = provider.freeQuotas ?? (provider.freeQuota ? [provider.freeQuota] : []);
      assertQuotas(id, quota, actualQuotas.length ? actualQuotas : declared, "media wave");
    }
  }

  const ids = new Set(expect.map(({ id }) => id));
  const contribution = fixtures.contribution?.(ids) ?? { ...providerContribution(ids) };
  for (const [name, value] of Object.entries(contribution)) {
    assert.equal(value, 0, `media wave contribution: ${name}`);
  }
}
