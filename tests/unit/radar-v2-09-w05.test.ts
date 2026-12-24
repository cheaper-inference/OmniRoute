import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  FREE_MODEL_BUDGETS,
  FREE_QUOTA_UNIT,
} from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { FREE_TIER_BUDGETS, FREE_TIER_TOS } from "@omniroute/open-sse/config/freeTierCatalog.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import { DefaultExecutor } from "@omniroute/open-sse/executors/default.ts";
import { getExecutor } from "@omniroute/open-sse/executors/index.ts";
import { isValidModel } from "@/shared/constants/models.ts";
import { APIKEY_PROVIDERS, NOAUTH_PROVIDERS } from "@/shared/constants/providers.ts";
import { ProviderSchema } from "@/shared/validation/providerSchema.ts";

import { parseProviderProvenance } from "../../scripts/quality/providerProvenance.ts";
import {
  assertCatalogWave,
  assertContributionsMatch,
  assertRegistryWave,
  assertRiskNoticeWave,
} from "./_helpers/freeProviderWave.ts";

// Unauthenticated GET <base>/models on 2026-12-07 returned HTTP 200 with a model
// list for aicodewith and 401 for 88api, aigocode, and aicoming-top. aigc2d and
// api.alltokens.cc failed DNS resolution. On 2026-12-13 the AllTokens docs gave
// https://alltokens.cc/v1 as the base, and its /models answered 401 to a bad key.
// The configured model URLs follow the OpenAI path convention on the documented
// chat bases.
const providers = [
  {
    id: "88api",
    base: "https://api.88api.ai/v1",
    source: "https://88api.ai/business/partner/",
    excerpt:
      "可以以你自己的名义向终端用户提供服务；转售与终端用户资料处理等要求，以《用户协议》和双方约定为准，对接前请与商务确认。",
    terms: "https://88api.ai/user-agreement",
    verdict: "caution",
  },
  {
    id: "aicodewith",
    base: "https://api.aicodewith.ai/v1",
    source: "https://aicodewith.ai/en/terms",
    excerpt: "Sharing API keys with unauthorized third parties",
    terms: "https://aicodewith.ai/en/terms",
    verdict: "caution",
  },
  {
    id: "aigocode",
    base: "https://api.aigocode.dev/v1",
    source: "https://www.aigocode.com/en/terms-of-service",
    excerpt:
      "resell, rent, sublicense, aggregate, proxy, or publicly provide the service without authorization.",
    terms: "https://www.aigocode.com/en/terms-of-service",
    verdict: "avoid",
  },
  {
    id: "aigc2d",
    base: "https://api.aigc2d.com/v1",
    source: "https://docs.aigc2d.com/en/guide/what-is-aigc2d.html",
    excerpt:
      "only allowed for individual or team product prototype development, proof of concept (PoC), personal testing, and experimental learning applications.",
    terms: "https://docs.aigc2d.com/en/guide/what-is-aigc2d.html",
    verdict: "caution",
  },
  {
    id: "aicoming-top",
    base: "https://api.gptcoming.cn/v1",
    source: "https://aicoming.top/pricing",
    excerpt: "自由加价 / 套餐（最低 10%）",
    terms: "https://aicoming.top/legal.html",
    verdict: "caution",
  },
  {
    id: "alltokens",
    base: "https://alltokens.cc/v1",
    source: "https://alltokens.cc/",
    excerpt: "智能调度多个上游账号，自动切换与负载均衡",
    terms: "https://alltokens.cc/",
    verdict: "caution",
  },
] as const;
const ids = providers.map(({ id }) => id);
const checkedAt = "2026-12-07";

test.after(async () => {
  const { resetDbInstance } = await import("@/lib/db/core.ts");
  resetDbInstance();
});

test("W05 registers six Bearer aggregators with the specified chat and model URLs", async () => {
  const registry = providers.map(({ id, base }) => {
    const chatUrl = `${base}/chat/completions`;
    return {
      id,
      alias: id,
      chatUrl,
      modelsUrl: `${base}/models`,
      executor: "default",
      aggregator: true,
      endpoint: chatUrl,
    };
  });
  assertRegistryWave(registry);
  for (const { id, chatUrl } of registry) {
    assert.equal(ProviderSchema.parse(APIKEY_PROVIDERS[id]).id, id);
    assert.ok(!Object.hasOwn(NOAUTH_PROVIDERS, id), id);
    assert.equal(Object.values(REGISTRY).filter((entry) => entry.id === id).length, 1, id);
    assert.deepEqual(REGISTRY[id].models, [], id);
    assert.equal(REGISTRY[id].passthroughModels, true, id);
    assert.ok(isValidModel(id, "fixture-model"), id);

    const executor = await getExecutor(id);
    assert.ok(executor instanceof DefaultExecutor, id);
    assert.equal(executor.buildUrl("fixture-model", false), chatUrl, id);
    assert.equal(
      executor.buildHeaders({ apiKey: "fixture-key" }, false).Authorization,
      "Bearer fixture-key",
      id
    );
  }
});

test("W05 registration adds no catalog rows, quota units, or free budget", () => {
  assertCatalogWave(ids);
  assertContributionsMatch(ids);
  for (const id of ids) {
    assert.ok(!FREE_MODEL_BUDGETS.some((row) => row.provider === id), id);
    assert.ok(!Object.hasOwn(FREE_TIER_BUDGETS, id), id);
    assert.ok(!Object.hasOwn(FREE_QUOTA_UNIT, id), id);
  }
});

test("W05 shows risk notices and keeps AIGoCode out of free counts and one-click setup", () => {
  assertRiskNoticeWave(
    providers.map(({ id, verdict }) => ({ id, tos: verdict, riskNotice: "unofficial-service" }))
  );
  for (const { id, verdict } of providers) {
    if (verdict === "caution") {
      assert.ok(!Object.hasOwn(FREE_TIER_TOS, id), `${id}: no override in FREE_TIER_TOS`);
    }
  }
});

test("W05 records official sources, literal excerpts, and one avoid and five caution verdicts", () => {
  const provenance = parseProviderProvenance(
    JSON.parse(
      readFileSync(
        new URL("../../config/quality/provider-provenance.json", import.meta.url),
        "utf8"
      )
    )
  );
  for (const { id, source, excerpt, terms, verdict } of providers) {
    assert.deepEqual(
      provenance.added.filter((record) => record.providerId === id),
      [
        {
          providerId: id,
          discoveredVia: "provider-page",
          sourceUrl: source,
          checkedExcerpt: excerpt,
          checkedAt,
          addedOn: checkedAt,
          tos: { verdict, url: terms, checkedAt },
        },
      ],
      id
    );
  }
});
