import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  computePublicFreeHeadline,
  FREE_MODEL_BUDGETS,
} from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import { getExecutor } from "@omniroute/open-sse/executors/index.ts";
import { DefaultExecutor } from "@omniroute/open-sse/executors/default.ts";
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
import { PROVIDER_EXPECTATIONS } from "./free-provider-coverage.expectations.ts";

const providers = [
  {
    id: "crazyrouter",
    base: "https://api.crazyrouter.com/v1",
    terms: "https://crazyrouter.com/user-agreement",
  },
  {
    id: "dreamprompting",
    base: "https://dreamprompting.com/api/v1",
    terms: "https://dreamprompting.com/terms",
  },
  { id: "rewind", base: "https://api.rewind.ai/v1", terms: "https://rewind.ai/terms/" },
  {
    id: "siliconflow-cn",
    base: "https://api.siliconflow.cn/v1",
    terms: "https://api-docs.siliconflow.cn/docs/legals/terms-of-service",
  },
  { id: "netwrck", base: "https://netwrck.com/v1", terms: "https://netwrck.com/terms" },
  { id: "amux", base: "https://gateway.amux.ai/v1", terms: "https://amux.ai/docs/legal/terms" },
  { id: "apimart", base: "https://api.apimart.ai/v1", terms: "https://apimart.ai/terms" },
] as const;
const ids = providers.map(({ id }) => id);

test.after(async () => {
  const { resetDbInstance } = await import("@/lib/db/core.ts");
  resetDbInstance();
});

test("W01 registers unique Bearer providers with the documented chat and model URLs", async () => {
  const registry = providers.map(({ id, base }) => {
    const chatUrl = `${base}/chat/completions${id === "rewind" ? "/" : ""}`;
    return {
      id,
      alias: id,
      chatUrl,
      modelsUrl: `${base}/models`,
      executor: "default",
      aggregator: id !== "siliconflow-cn",
      endpoint: chatUrl,
    };
  });
  assertRegistryWave(registry);
  for (const { id, chatUrl } of registry) {
    assert.equal(APIKEY_PROVIDERS[id].id, id);
    assert.ok(!(id in NOAUTH_PROVIDERS), id);
    assert.equal(Object.values(REGISTRY).filter((entry) => entry.id === id).length, 1, id);
    const executor = await getExecutor(id);
    assert.ok(executor instanceof DefaultExecutor, id);
    assert.equal(executor.buildUrl("model", false), chatUrl, id);
    assert.equal(
      executor.buildHeaders({ apiKey: "fixture-key" }, false).Authorization,
      "Bearer fixture-key",
      id
    );
    for (const { modelId } of PROVIDER_EXPECTATIONS[id].live) {
      assert.ok(isValidModel(id, modelId), `${id}/${modelId}`);
    }
  }
});

test("W01 counts recurring and signup offers according to their documented eligibility", () => {
  assertCatalogWave(ids);
  assertContributionsMatch(ids);
  for (const id of ["netwrck", "amux", "apimart"]) {
    assert.equal(
      FREE_MODEL_BUDGETS.some((row) => row.provider === id),
      false,
      id
    );
  }
  assert.ok(!computePublicFreeHeadline().uncappedProviders.includes("siliconflow-cn"));
});

const FIRST_PARTY = new Set(["rewind", "siliconflow-cn", "netwrck"]);

test("W01 records official terms and shows the required notices", () => {
  assertRiskNoticeWave(
    ids.map((id) => ({
      id,
      tos: "caution",
      // First-party platforms (rewind, siliconflow-cn, netwrck) carry their terms in freeNote;
      // only the gateways that resell other operators' models get the unofficial-service notice.
      riskNotice: FIRST_PARTY.has(id) ? undefined : "unofficial-service",
    }))
  );
  for (const id of FIRST_PARTY) {
    assert.equal(getProviderById(id)?.subscriptionRisk, undefined, id);
    assert.equal(getProviderById(id)?.riskNoticeVariant, undefined, id);
  }

  const provenance = parseProviderProvenance(
    JSON.parse(
      readFileSync(
        new URL("../../config/quality/provider-provenance.json", import.meta.url),
        "utf8"
      )
    )
  );
  for (const { id, terms } of providers) {
    const records = provenance.added.filter((record) => record.providerId === id);
    assert.equal(records.length, 1, id);
    const [record] = records;
    assert.equal(record.discoveredVia, "provider-page", id);
    assert.equal(record.checkedAt, "2026-12-04", id);
    assert.equal(record.addedOn, "2026-12-04", id);
    assert.deepEqual(record.tos, { verdict: "caution", url: terms, checkedAt: "2026-12-04" }, id);
  }
  assert.ok(
    provenance.factsByProvider.tencent?.evidence.some(
      ({ fact, source, sourceUrl, checkedAt }) =>
        fact.scope === "provider" &&
        fact.field === "baseUrl" &&
        source === "official-doc" &&
        sourceUrl === "https://cloud.tencent.com/announce/detail/2287" &&
        checkedAt === "2026-12-04"
    ),
    "Tencent's TokenHub migration announcement is recorded"
  );
});

test("W01 keeps the existing routes and scopes SiliconFlow credentials by region", async () => {
  assert.equal(REGISTRY.sensenova.baseUrl, "https://token.sensenova.cn/v1/chat/completions");
  assert.equal(
    REGISTRY.tencent.baseUrl,
    "https://api.hunyuan.cloud.tencent.com/v1/chat/completions"
  );
  assert.equal(REGISTRY.siliconflow.baseUrl, "https://api.siliconflow.com/v1/chat/completions");
  assert.equal(REGISTRY.siliconflow.alias, "siliconflow");
  assert.equal(REGISTRY["siliconflow-cn"]?.alias, "siliconflow-cn");
  assert.notEqual(await getExecutor("siliconflow"), await getExecutor("siliconflow-cn"));

  const { createProviderConnection, getProviderConnections } =
    await import("@/lib/db/providers.ts");
  for (const provider of ["siliconflow", "siliconflow-cn"]) {
    await createProviderConnection({
      provider,
      authType: "apikey",
      name: provider,
      apiKey: `fixture-${provider}`,
    });
  }
  for (const provider of ["siliconflow", "siliconflow-cn"]) {
    const connections = await getProviderConnections({ provider });
    assert.deepEqual(
      connections.map(({ apiKey }) => apiKey),
      [`fixture-${provider}`]
    );
  }
});
