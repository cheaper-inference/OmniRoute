import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createTranslator } from "next-intl";
import { FREE_MODEL_BUDGETS } from "@omniroute/open-sse/config/freeModelCatalog.ts";
import * as searchRegistry from "@omniroute/open-sse/config/searchRegistry.ts";
import * as fetchRegistry from "@omniroute/open-sse/config/webFetchProviders.ts";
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
  assert.equal(total, 103_500);
  assert.deepEqual(list.split(", "), [
    "Keenable Search (100,000/mo)",
    "Exa Search (1,000/mo)",
    "Tavily Search (1,000/mo)",
    "Ollama Search (1,000/mo)",
    "Firecrawl (500/mo)",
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
    "tavily-search": { monthly: 1_000, unit: "credits" }, // https://docs.tavily.com/documentation/api-credits (2026-12-07)
  };
  for (const [id, quota] of Object.entries(sharedBalances)) {
    assert.deepEqual(WEB_FETCH_FREE_QUOTA[id], { ...quota, sharedWithSearch: true }, id);
    assert.ok(SEARCH_REGISTRY[id].freeMonthlyQuota > 0, id);
  }
  for (const id of WEB_FETCH_PROVIDERS) {
    if (id in sharedBalances || id === "tinyfish") continue;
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
  const en = JSON.parse(
    readFileSync(new URL("../../src/i18n/messages/en.json", import.meta.url), "utf8")
  );
  assert.doesNotMatch(source, /\d,\d{3}\/mo/);
  assert.doesNotMatch(source, /open-sse\/config\//);
  assert.doesNotMatch(en.analytics.searchAnalyticsFreeTier, /\d/);
  const t = createTranslator({ locale: "en", messages: en, namespace: "analytics" });
  const rendered = t("searchAnalyticsFreeTier", { list: "Example (500/mo)", total: "500" });
  assert.match(rendered, /Example \(500\/mo\)/);
  assert.match(rendered, /500 free searches/);
});

test("search analytics uses the fallback until the localized quota message accepts both values", () => {
  const fallback = "{list} offer a combined {total} free searches per month.";
  const english = { analytics: { searchAnalyticsFreeTier: fallback } };
  const legacy = "<strong>Plano gratuito</strong> Serper (2.500/mês)";
  const locale = { analytics: { searchAnalyticsFreeTier: legacy, label: "Análises" } };
  const messages = deepMergeFallback({ ...getNormalizedLocaleMessages(locale) }, english);
  assert.deepEqual(messages.analytics, { searchAnalyticsFreeTier: fallback, label: "Análises" });
  assert.equal(locale.analytics.searchAnalyticsFreeTier, legacy);

  const translated = {
    analytics: { searchAnalyticsFreeTier: "{list} oferecem {total} buscas grátis por mês." },
  };
  assert.deepEqual(
    deepMergeFallback({ ...getNormalizedLocaleMessages(translated) }, english),
    translated
  );
});
