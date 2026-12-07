import assert from "node:assert/strict";
import { test } from "node:test";

import * as webFetch from "@omniroute/open-sse/config/webFetchProviders.ts";
import { SERVICE_KIND_VALUES } from "@/shared/constants/serviceKinds.ts";

import {
  assertMediaWave,
  MEDIA_WAVE_SERVICE_KIND,
  readWebFetchQuota,
  WEB_FETCH_FREE_QUOTA_CHECKED_AT,
  type MediaWaveExpectation,
  type MediaWaveFixtures,
} from "./_helpers/mediaProviderWave.ts";

const checkedAt = "2026-11-18";
const searchEndpoint = {
  url: "https://media.example.com/search",
  authHeader: "x-api-key",
};
const searchQuota = { amount: 1000, unit: "queries", period: "month" } as const;
const search: MediaWaveExpectation = {
  id: "wave-search",
  alias: "wave",
  collection: "SEARCH_PROVIDERS",
  endpoints: { webSearch: searchEndpoint },
  hasFree: true,
  quota: searchQuota,
};

function fixture(expectation: MediaWaveExpectation = search): MediaWaveFixtures {
  const { id, alias, collection, endpoints, hasFree } = expectation;
  const collections: MediaWaveFixtures["collections"] = {
    SEARCH_PROVIDERS: {},
    AUDIO_ONLY_PROVIDERS: {},
    APIKEY_PROVIDERS: {},
    LOCAL_PROVIDERS: {},
  };
  collections[collection][id] = {
    id,
    alias,
    hasFree,
    serviceKinds: Object.keys(endpoints).filter((kind) => kind !== "rerank"),
  };

  return {
    collections,
    registries: {
      webSearch: {
        [id]: {
          baseUrl: searchEndpoint.url,
          authHeader: searchEndpoint.authHeader,
          freeMonthlyQuota: searchQuota.amount,
          checkedAt,
        },
      },
      webFetch: {},
      tts: {},
      stt: {},
      ocr: {},
      embedding: {},
      rerank: {},
      image: {},
      video: {},
      "local-llm": {},
    },
    rerankIds: new Set(),
    provenance: {
      added: [{ providerId: id, addedOn: checkedAt, checkedAt }],
    },
    removed: [],
    contribution: (ids) => {
      assert.deepEqual(ids, new Set([id]));
      return { real: 0, publishedPools: 0 };
    },
  };
}

test("accepts a search provider with matching metadata, quota and provenance", () => {
  assertMediaWave([search], fixture());
});

test("rejects a different search endpoint URL", () => {
  assert.throws(
    () =>
      assertMediaWave(
        [
          {
            ...search,
            endpoints: { webSearch: { ...searchEndpoint, url: "https://wrong.example.com" } },
          },
        ],
        fixture()
      ),
    /wave-search.*webSearch.*URL/
  );
});

test("rejects an alias that is another provider's ID", () => {
  const expected = { ...search, alias: "keenable-search" };
  const injected = fixture(expected);
  injected.collections.SEARCH_PROVIDERS["keenable-search"] = {
    id: "keenable-search",
    alias: "keenable",
  };
  assert.throws(() => assertMediaWave([expected], injected), /wave-search.*alias.*keenable-search/);
});

test("rejects a quota checked before the retired ledger cutoff", () => {
  const injected = fixture();
  injected.registries.webSearch[search.id] = {
    baseUrl: searchEndpoint.url,
    authHeader: searchEndpoint.authHeader,
    freeMonthlyQuota: searchQuota.amount,
    checkedAt: "2026-11-17",
  };
  assert.throws(() => assertMediaWave([search], injected), /wave-search.*quota.*checkedAt/);
});

test("requires a provenance addition", () => {
  assert.throws(
    () => assertMediaWave([search], { ...fixture(), provenance: { added: [] } }),
    /wave-search.*provenance/
  );
});

test("rejects an ID listed in the removed providers table", () => {
  const expected = { ...search, id: "suno" };
  const injected = { ...fixture(expected), removed: [{ id: "suno", alias: "suno" }] };
  assert.throws(() => assertMediaWave([expected], injected), /suno.*removed/);
  const { removed: _removed, ...defaults } = injected;
  assert.throws(() => assertMediaWave([expected], defaults), /suno.*removed/);
});

test("rejects a nonzero free catalog contribution", () => {
  const injected = { ...fixture(), contribution: () => ({ real: 0, publishedPools: 1 }) };
  assert.throws(() => assertMediaWave([search], injected), /contribution.*publishedPools/);
});

test("rerank is checked in RERANK_PROVIDERS, never in serviceKinds", () => {
  const expected: MediaWaveExpectation = {
    id: "wave-rerank",
    alias: "wr",
    collection: "APIKEY_PROVIDERS",
    endpoints: { rerank: { url: "https://media.example.com/rerank", authHeader: "bearer" } },
    hasFree: false,
  };
  assert.equal(MEDIA_WAVE_SERVICE_KIND.rerank, null);
  for (const kind of Object.values(MEDIA_WAVE_SERVICE_KIND)) {
    if (kind !== null) assert.ok(SERVICE_KIND_VALUES.includes(kind));
  }

  const injected = fixture(expected);
  injected.collections.APIKEY_PROVIDERS[expected.id] = {
    id: expected.id,
    alias: expected.alias,
    serviceKinds: [],
  };
  assertMediaWave([expected], { ...injected, rerankIds: new Set([expected.id]) });
  assert.throws(() => assertMediaWave([expected], injected), /wave-rerank.*RERANK_PROVIDERS/);
});

test("class N passes with hasFree false", () => {
  const expected = { ...search, hasFree: false, quota: undefined };
  assertMediaWave([expected], fixture(expected));
  assert.throws(() => assertMediaWave([expected], fixture(search)), /wave-search.*hasFree/);
});

const fetchQuota = { amount: 100, unit: "requests", period: "once" } as const;
const fetchEndpoint = { url: "https://media.example.com/extract", authHeader: "bearer" };
const fetchExpectation: MediaWaveExpectation = {
  id: "wave-fetch",
  alias: "wf",
  collection: "SEARCH_PROVIDERS",
  endpoints: { webFetch: fetchEndpoint },
  hasFree: true,
  quota: fetchQuota,
};
const fetchQuotaMissing = "WEB_FETCH_FREE_QUOTA is missing on this base: it lands with W25";

function fetchFixture(expected: MediaWaveExpectation): MediaWaveFixtures {
  const injected = fixture(expected);
  injected.registries.webFetch[expected.id] = fetchEndpoint;
  return injected;
}

test("checks an injected fetch quota against the expectation", () => {
  const injected = {
    ...fetchFixture(fetchExpectation),
    webFetchFreeQuota: { [fetchExpectation.id]: { ...fetchQuota, checkedAt } },
  };
  assertMediaWave([fetchExpectation], injected);
  assert.throws(
    () =>
      assertMediaWave([{ ...fetchExpectation, quota: { ...fetchQuota, amount: 99 } }], injected),
    /wave-fetch.*webFetch.*quota/
  );
});

test("reads a native { monthly, unit } fetch quota as a monthly quota", () => {
  const expected = {
    ...fetchExpectation,
    quota: { amount: 30_000, unit: "urls", period: "month" },
  };
  const injected = {
    ...fetchFixture(expected),
    webFetchFreeQuota: { [expected.id]: { monthly: 30_000, unit: "urls" } },
  } as MediaWaveFixtures;
  assertMediaWave([expected], injected);
  assert.throws(
    () =>
      assertMediaWave([{ ...expected, quota: { ...expected.quota, amount: 29_999 } }], injected),
    /wave-fetch.*webFetch.*quota/
  );
});

const defaultFetchQuota = (
  webFetch as typeof webFetch & {
    WEB_FETCH_FREE_QUOTA?: MediaWaveFixtures["webFetchFreeQuota"];
  }
).WEB_FETCH_FREE_QUOTA;

test("rejects a missing fetch quota with no fetch fixture", () => {
  const { collections, provenance, removed, contribution } = fixture(fetchExpectation);
  assert.throws(
    () => assertMediaWave([fetchExpectation], { collections, provenance, removed, contribution }),
    defaultFetchQuota === undefined ? { message: fetchQuotaMissing } : /wave-fetch.*webFetch.*quota/
  );
});

test(
  "reads the default web fetch quota from WEB_FETCH_FREE_QUOTA",
  {
    skip: defaultFetchQuota === undefined ? fetchQuotaMissing : false,
  },
  () => {
    const entry = Object.entries(defaultFetchQuota ?? {}).find(([id]) =>
      (webFetch.WEB_FETCH_PROVIDERS as readonly string[]).includes(id)
    );
    assert.ok(entry, "WEB_FETCH_FREE_QUOTA must list a web fetch provider");
    const [id, raw] = entry;
    const { amount, unit, period, gates, checkedAt: readAt } = readWebFetchQuota(raw);
    assert.equal(amount, (raw as { monthly: number }).monthly, `${id}: monthly allowance`);
    assert.equal(period, "month", `${id}: period`);
    assert.equal(readAt, WEB_FETCH_FREE_QUOTA_CHECKED_AT, `${id}: checkedAt`);
    const expected = { ...fetchExpectation, id, quota: { amount, unit, period, gates } };
    const injected = fetchFixture(expected);
    assertMediaWave([expected], injected);
    assert.throws(
      () =>
        assertMediaWave(
          [{ ...expected, quota: { ...expected.quota, amount: amount + 1 } }],
          injected
        ),
      /webFetch.*quota/
    );
  }
);

const localExpectation: MediaWaveExpectation = {
  id: "wave-local",
  alias: "wave-local",
  collection: "LOCAL_PROVIDERS",
  endpoints: { "local-llm": { url: "http://localhost:1234/v1", authHeader: "none" } },
  hasFree: false,
  keyless: true,
};

function localFixture(optionalApiKey: (id: string) => boolean): MediaWaveFixtures {
  const base = fixture(localExpectation);
  base.collections.LOCAL_PROVIDERS["wave-local"] = {
    id: "wave-local",
    alias: "wave-local",
    hasFree: false,
    serviceKinds: ["llm"],
    localDefault: "http://localhost:1234/v1",
  };
  return { ...base, optionalApiKey };
}

test("checks a local runtime's keyless flag against the provider's optional API key", () => {
  assertMediaWave(
    [localExpectation],
    localFixture(() => true)
  );
  assert.throws(
    () =>
      assertMediaWave(
        [localExpectation],
        localFixture(() => false)
      ),
    /wave-local local-llm: keyless/
  );
  assert.throws(
    () =>
      assertMediaWave(
        [{ ...localExpectation, keyless: false }],
        localFixture(() => true)
      ),
    /wave-local local-llm: keyless/
  );
});
