import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createTranslator } from "next-intl";
import { FREE_MODEL_BUDGETS } from "@omniroute/open-sse/config/freeModelCatalog.ts";
import * as searchRegistry from "@omniroute/open-sse/config/searchRegistry.ts";
import * as fetchRegistry from "@omniroute/open-sse/config/webFetchProviders.ts";
import en from "@/i18n/messages/en.json" with { type: "json" };
import ptBR from "@/i18n/messages/pt-BR.json" with { type: "json" };
import { deepMergeFallback, getNormalizedLocaleMessages } from "@/i18n/request";
import { resetDbInstance } from "@/lib/db/core";
import { SearchProviderCatalogResponseSchema } from "@/shared/schemas/searchTools";
import { SEARCH_PROVIDERS } from "@/shared/constants/providers/search";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

const { SEARCH_PROVIDERS: SEARCH_REGISTRY } = searchRegistry;
const { WEB_FETCH_PROVIDERS } = fetchRegistry;

const SEARCH_OUT_OF_SUMMARY = [
  "brave-search",
  "google-pse-search",
  "jina-search",
  "linkup-search",
  "parallel-search",
  "searchapi-search",
  "serper-search",
  "zai-search",
];

test("the search registry records the revised recurring allowances", () => {
  const expected = {
    firecrawl: 500, // https://www.firecrawl.dev/pricing
    "keenable-search": 100_000, // https://docs.keenable.ai/pricing
    "exa-search": 1_000,
    "tavily-search": 1_000,
    "ollama-search": 1_000,
    "duckduckgo-free": 999_999,
    "searxng-search": 999_999,
    context7: 999_999,
  };
  for (const [id, quota] of Object.entries(expected)) {
    assert.equal(SEARCH_REGISTRY[id].freeMonthlyQuota, quota, id);
  }
  for (const id of SEARCH_OUT_OF_SUMMARY) {
    assert.equal(SEARCH_REGISTRY[id].freeMonthlyQuota, 0, id);
  }
});

test("search summary explains the countable quotas in descending order", () => {
  const entries = Object.values(SEARCH_REGISTRY);
  const { list, total } = searchRegistry.summarizeSearchFreeQuotas(entries);
  const expectedTotal = entries
    .filter(({ freeMonthlyQuota }) => freeMonthlyQuota > 0 && freeMonthlyQuota < 999_999)
    .reduce((sum, { freeMonthlyQuota }) => sum + freeMonthlyQuota, 0);

  assert.equal(total, expectedTotal);
  assert.equal(total, 105_700);
  assert.deepEqual(list.split(", "), [
    "Keenable Search (100,000/mo)",
    "Exa Search (1,000/mo)",
    "Tavily Search (1,000/mo)",
    "Ollama Search (1,000/mo)",
    "upAPI (1,000/mo)",
    "SerpSearch (1,000/mo)",
    "Firecrawl (500/mo)",
    "Outcrawl (200/mo)",
  ]);
  for (const id of [...SEARCH_OUT_OF_SUMMARY, "duckduckgo-free", "searxng-search", "context7"]) {
    assert.equal(list.includes(SEARCH_REGISTRY[id].name), false, id);
  }
});

test("fetch quotas cover the runtime inventory and preserve native units", () => {
  const { WEB_FETCH_FREE_QUOTA } = fetchRegistry;
  assert.ok(WEB_FETCH_FREE_QUOTA, "native fetch quota registry");
  assert.deepEqual(Object.keys(WEB_FETCH_FREE_QUOTA), WEB_FETCH_PROVIDERS);
  assert.deepEqual(WEB_FETCH_FREE_QUOTA.tinyfish, { monthly: 30_000, unit: "urls" });
  assert.equal(WEB_FETCH_FREE_QUOTA["jina-reader"].monthly, 0);

  const sharedBalances = {
    firecrawl: { monthly: 1_000, unit: "credits" }, // https://docs.firecrawl.dev/billing (2026-12-07)
    "keenable-search": { monthly: 100_000, unit: "requests" }, // https://docs.keenable.ai/credits (2026-12-07)
    outcrawl: { monthly: 1_000, unit: "credits" }, // https://outcrawl.ai/docs/billing/credits.md (2026-12-25)
    "tavily-search": { monthly: 1_000, unit: "credits" }, // https://docs.tavily.com/documentation/api-credits (2026-12-07)
  };
  for (const [id, quota] of Object.entries(sharedBalances)) {
    assert.deepEqual(WEB_FETCH_FREE_QUOTA[id], { ...quota, sharedWithSearch: true }, id);
    assert.ok(SEARCH_REGISTRY[id].freeMonthlyQuota > 0, id);
  }
  // Shared as well, but granted once, so neither side has a monthly figure.
  // https://docs.fastcrw.com/credit-costs/ (2026-12-25)
  assert.deepEqual(WEB_FETCH_FREE_QUOTA.fastcrw, {
    monthly: 0,
    unit: "credits",
    sharedWithSearch: true,
  });
  assert.equal(SEARCH_REGISTRY.fastcrw.freeMonthlyQuota, 0);
  for (const id of WEB_FETCH_PROVIDERS) {
    if (id in sharedBalances || id === "tinyfish" || id === "fastcrw") continue;
    assert.equal(WEB_FETCH_FREE_QUOTA[id].monthly, 0, id);
    assert.equal(WEB_FETCH_FREE_QUOTA[id].sharedWithSearch, undefined, id);
  }
});

test("the authenticated catalog publishes the TinyFish quota", async () => {
  const { GET } = await import("../../src/app/api/search/providers/route.ts");
  const request = await makeManagementSessionRequest("http://localhost/api/search/providers");
  const response = await GET(request);
  assert.equal(response.status, 200);
  const { providers } = SearchProviderCatalogResponseSchema.parse(await response.json());
  const tinyfish = providers.find(({ id, kind }) => id === "tinyfish" && kind === "fetch");
  assert.equal(tinyfish?.freeMonthlyQuota, 30_000);
});

test.after(() => resetDbInstance());

test("search catalog free offers do not enter the LLM free-model catalog", () => {
  assert.equal(SEARCH_PROVIDERS["searchapi-search"].hasFree, true);
  assert.equal(SEARCH_PROVIDERS["youcom-search"].hasFree, true);
  const llmProviders = new Set(FREE_MODEL_BUDGETS.map(({ provider }) => provider));
  for (const provider of Object.values(SEARCH_PROVIDERS)) {
    if ("hasFree" in provider && provider.hasFree) {
      assert.equal(llmProviders.has(provider.id), false, provider.id);
    }
  }
});

test("search analytics interpolates the registry summary in the English message", () => {
  const source = readFileSync(
    new URL(
      "../../src/app/(dashboard)/dashboard/analytics/SearchAnalyticsTab.tsx",
      import.meta.url
    ),
    "utf8"
  );
  assert.match(source, /export default function SearchAnalyticsTab\(/);
  assert.match(source, /t\("searchAnalyticsFreeTierSummary"/);
  assert.doesNotMatch(source, /\d,\d{3}\/mo/);
  assert.doesNotMatch(source, /open-sse\/config\//);
  const summary = en.analytics.searchAnalyticsFreeTierSummary;
  assert.match(summary, /\{list\}/);
  assert.match(summary, /\{total\}/);
  assert.doesNotMatch(summary, /\d,\d{3}\/mo/);
  assert.doesNotMatch(summary, /\d/);
  const t = createTranslator({
    locale: "en",
    messages: en,
    namespace: "analytics",
    onError(error) {
      throw error;
    },
  });
  const rendered = t("searchAnalyticsFreeTierSummary", { list: "Example (500/mo)", total: "500" });
  assert.match(rendered, /Example \(500\/mo\)/);
  assert.match(rendered, /500 free searches/);
});

test("search analytics uses English when the locale has no free-tier summary", () => {
  // Build the locale without the summary instead of relying on pt-BR.json lacking it: the release
  // refresh translates every new en.json key, so the real catalog gains it.
  const locale = structuredClone(ptBR);
  delete (locale.analytics as Record<string, unknown>).searchAnalyticsFreeTierSummary;
  assert.equal(Object.hasOwn(locale.analytics, "searchAnalyticsFreeTierSummary"), false);
  const { searchAnalyticsFreeTier: legacy, searchAnalyticsTotalSearches } = ptBR.analytics;
  const messages = deepMergeFallback({ ...getNormalizedLocaleMessages(locale) }, en);
  assert.partialDeepStrictEqual(messages.analytics, {
    searchAnalyticsFreeTier: legacy,
    searchAnalyticsFreeTierSummary: en.analytics.searchAnalyticsFreeTierSummary,
    searchAnalyticsTotalSearches,
  });
  assert.equal(locale.analytics.searchAnalyticsFreeTier, legacy);

  const translation = "{list} oferecem {total} buscas grátis por mês.";
  const translated = { analytics: { searchAnalyticsFreeTierSummary: translation } };
  const translatedMessages = deepMergeFallback({ ...getNormalizedLocaleMessages(translated) }, en);
  assert.partialDeepStrictEqual(translatedMessages.analytics, {
    searchAnalyticsFreeTierSummary: translation,
  });
});
