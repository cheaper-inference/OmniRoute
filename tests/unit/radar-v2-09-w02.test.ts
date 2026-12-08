import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { FREE_MODEL_BUDGETS } from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import { DefaultExecutor } from "@omniroute/open-sse/executors/default.ts";
import { getExecutor } from "@omniroute/open-sse/executors/index.ts";
import { isValidModel } from "@/shared/constants/models.ts";
import {
  APIKEY_PROVIDERS,
  getProviderById,
  NOAUTH_PROVIDERS,
} from "@/shared/constants/providers.ts";

import { parseProviderProvenance } from "../../scripts/quality/providerProvenance.ts";
import {
  assertCatalogWave,
  assertContributionsMatch,
  assertRegistryWave,
  assertRiskNoticeWave,
} from "./_helpers/freeProviderWave.ts";

const providers = [
  {
    id: "ifm",
    base: "https://api.ifm.ai/v1",
    source: "https://docs.ifm.ai/limits/",
    excerpt:
      "Every API key gets 10,000,000 tokens per day, counting prompt and completion tokens together. The counter resets at 00:00 UTC.",
    terms: "https://platform.ifm.ai/terms",
  },
  {
    id: "ospreyai",
    base: "https://open.ospreyai.cn/v1",
    source: "https://docs.ospreyai.cn/en/docs/api/ai-model/chat/openai/createchatcompletion",
    excerpt: "Compatible with OpenAI Chat Completions API.",
    terms: "https://docs.ospreyai.cn/zh/docs/apps/claude-code",
  },
  {
    id: "refuseless",
    base: "https://api.refuseless.com/v1",
    source: "https://docs.refuseless.com/quickstart",
    excerpt:
      "Create a key in the console. It goes in the `Authorization` header as a bearer token.",
    terms: "https://api.refuseless.com/terms",
  },
  {
    id: "cubence",
    base: "https://api-lb.cubence.ai/v1",
    source: "https://docs.cubence.ai/en/docs/guides/endpoints",
    excerpt: "Cubence offers two API routes.",
    terms: "https://cubence.ai/en/legal/acceptable-use-policy",
  },
  {
    id: "fenno",
    base: "https://api.fenno.ai/v1",
    source: "https://fenno.ai/docs/en/reference/openai/",
    excerpt:
      "Use `https://api.fenno.ai/v1` as the OpenAI SDK base URL and pass your Fenno key explicitly.",
    terms: "https://fenno.ai/docs/en/ai/terms/",
  },
  {
    id: "packycode",
    base: "https://cf.api.fan/v1",
    source: "https://docs.packyapi.ai/docs/cli/7-kimi-code.html",
    excerpt: "适用于支持 OpenAI Chat Completions 协议的模型，请求路径为 `/v1/chat/completions`。",
    terms: "https://docs.packyapi.com/docs/tos/TOS.html",
  },
  {
    id: "closeai-proxy",
    base: "https://api.openai-proxy.org/v1",
    source: "https://doc.closeai-asia.com/tutorial/api/openai.html",
    excerpt: "注意一定要替换为我们的api base和api key，差一个都是不对的。",
    terms: "https://doc.closeai-asia.com/tutorial/introduction.html",
  },
  {
    id: "dmxapi",
    base: "https://www.dmxapi.cn/v1",
    source: "https://doc.dmxapi.cn/openai-chat.html",
    excerpt: "OpenAI Chat Completions 非流式调用",
    terms: "https://doc.dmxapi.cn/jichu.html",
  },
] as const;
const ids = providers.map(({ id }) => id);
const avoidIds = new Set(["closeai-proxy", "dmxapi"]);
const withoutNotice = new Set(["ifm", "refuseless"]);
const checkedAt = "2026-12-07";

test.after(async () => {
  const { resetDbInstance } = await import("@/lib/db/core.ts");
  resetDbInstance();
});

test("W02 registers eight Bearer providers with the specified chat and model URLs", async () => {
  const registry = providers.map(({ id, base }) => {
    const chatUrl = `${base}/chat/completions`;
    return {
      id,
      alias: id,
      chatUrl,
      modelsUrl: `${base}/models`,
      executor: "default",
      aggregator: id !== "ifm",
      endpoint: chatUrl,
    };
  });
  assertRegistryWave(registry);
  for (const { id, chatUrl } of registry) {
    assert.equal(APIKEY_PROVIDERS[id].id, id);
    assert.ok(!(id in NOAUTH_PROVIDERS), id);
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

test("W02 registration never grants a free quota or adds a catalog row", () => {
  assertCatalogWave(ids);
  assertContributionsMatch(ids);
  for (const id of ids) {
    assert.equal(getProviderById(id)?.hasFree, false, id);
    assert.ok(!FREE_MODEL_BUDGETS.some((row) => row.provider === id), id);
  }
});

test("W02 shows the required risk notices and excludes avoid providers from one-click setup", () => {
  assertRiskNoticeWave(
    ids.map((id) => ({
      id,
      tos: avoidIds.has(id) ? "avoid" : "caution",
      riskNotice: withoutNotice.has(id) ? undefined : "unofficial-service",
    }))
  );
  for (const id of withoutNotice) {
    assert.equal(getProviderById(id)?.subscriptionRisk, undefined, id);
    assert.equal(getProviderById(id)?.riskNoticeVariant, undefined, id);
  }
});

test("W02 records official sources, literal excerpts, and terms verdicts", () => {
  const provenance = parseProviderProvenance(
    JSON.parse(
      readFileSync(
        new URL("../../config/quality/provider-provenance.json", import.meta.url),
        "utf8"
      )
    )
  );
  for (const { id, source, excerpt, terms } of providers) {
    const records = provenance.added.filter((record) => record.providerId === id);
    assert.equal(records.length, 1, id);
    assert.deepEqual(
      records[0],
      {
        providerId: id,
        discoveredVia: "provider-page",
        sourceUrl: source,
        checkedExcerpt: excerpt,
        checkedAt,
        addedOn: checkedAt,
        tos: { verdict: avoidIds.has(id) ? "avoid" : "caution", url: terms, checkedAt },
      },
      id
    );
  }
});
