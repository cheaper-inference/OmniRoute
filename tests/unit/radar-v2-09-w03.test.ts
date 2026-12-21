import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test, { describe } from "node:test";

import { FREE_MODEL_BUDGETS } from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { FREE_TIER_BUDGETS } from "@omniroute/open-sse/config/freeTierCatalog.ts";
import { getRegistryEntry, REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import { DefaultExecutor } from "@omniroute/open-sse/executors/default.ts";
import { getExecutor } from "@omniroute/open-sse/executors/index.ts";
import { prepareVirtualAutoComboInputs } from "@omniroute/open-sse/services/autoCombo/virtualFactory.ts";
import { expandAutoComboCandidatePool } from "@omniroute/open-sse/services/combo/autoStrategy.ts";
import { resolveComboTargets } from "@omniroute/open-sse/services/combo/comboStructure.ts";
import { getModelInfoCore, parseModel } from "@omniroute/open-sse/services/model.ts";
import { getWizardApiKeyProviderOptions } from "@/app/(dashboard)/dashboard/providers/components/onboarding/providerOnboardingCatalog.ts";
import { buildStaticProviderEntries } from "@/app/(dashboard)/dashboard/providers/providerPageUtils.ts";
import { resetDbInstance } from "@/lib/db/core.ts";
import {
  getActiveProvidersWithSyncedModel,
  replaceSyncedAvailableModelsForConnection,
} from "@/lib/db/models.ts";
import { createProviderConnection } from "@/lib/db/providers.ts";
import { getEligibleFreeOnboardingProviders } from "@/lib/providers/freeOnboarding.ts";
import { PROVIDER_ENDPOINTS } from "@/shared/constants/config.ts";
import { isValidModel } from "@/shared/constants/models.ts";
import {
  AGGREGATOR_PROVIDER_IDS,
  APIKEY_PROVIDERS,
  getProviderById,
  NOAUTH_PROVIDERS,
} from "@/shared/constants/providers.ts";
import { RESERVED_PROVIDER_PREFIXES } from "@/shared/constants/reservedProviderPrefixes.ts";

import { parseProviderProvenance } from "../../scripts/quality/providerProvenance.ts";
import {
  assertCatalogWave,
  assertContributionsMatch,
  assertRiskNoticeWave,
} from "./_helpers/freeProviderWave.ts";

const lightningModel = "deepseek-v4.1-flash";
const providers = [
  {
    id: "teamorouter",
    chatUrl: "https://api.teamorouter.com/v1/chat/completions",
    modelsUrl: "https://api.teamorouter.com/v1/models",
    format: "openai",
    aggregator: true,
    source: "https://teamorouter.com/terms",
    excerpt:
      "not resell, sublicense, or provide the Service to third parties as a competing offering without our prior written consent",
    terms: "https://teamorouter.com/terms",
    tos: "caution",
    riskNotice: "unofficial-service",
  },
  {
    id: "uncensored-chat",
    chatUrl: "https://uncensored.chat/api/v1/chat/completions",
    modelsUrl: "https://uncensored.chat/api/v1/models",
    format: "openai",
    aggregator: false,
    source: "https://uncensored.chat/docs/api",
    excerpt: "API access is part of a paid plan.",
    terms: "https://uncensored.chat/terms-and-conditions",
    tos: "caution",
    riskNotice: undefined,
  },
  {
    id: "lightning-ai",
    chatUrl: "https://lightning.ai/api/v1/chat/completions",
    modelsUrl: undefined,
    format: "openai",
    aggregator: false,
    source: "https://lightning.ai/docs/platform/inference/model-apis",
    excerpt: "Model keys are the exact model names from the model catalog",
    terms: "https://lightning.ai/legal/terms-and-conditions",
    tos: "caution",
    riskNotice: undefined,
  },
  {
    id: "apito",
    chatUrl: "https://gw.apito.ai/v1/messages",
    modelsUrl: "https://gw.apito.ai/v1/models",
    format: "claude",
    aggregator: true,
    source: "https://apito.ai/en/terms/",
    excerpt: "You may not package the Service as an external API relay",
    terms: "https://apito.ai/en/terms/",
    tos: "avoid",
    riskNotice: "unofficial-service",
  },
] as const;
const ids = providers.map(({ id }) => id);
const checkedAt = "2026-12-07";

test.after(() => resetDbInstance());

for (const { id, chatUrl, modelsUrl, format, aggregator } of providers) {
  test(`W03/W04 registers ${id} with the documented protocol and endpoints`, async () => {
    const entry = getRegistryEntry(id);
    assert.ok(entry, `${id}: missing registry entry`);
    assert.equal(entry.id, id);
    assert.equal(entry.alias, id);
    assert.equal(entry.format, format);
    assert.equal(entry.authType, "apikey");
    assert.equal(entry.authHeader, format === "claude" ? "x-api-key" : "bearer");
    assert.equal(entry.executor, "default");
    assert.equal(entry.baseUrl, chatUrl);
    assert.equal(entry.modelsUrl, modelsUrl);
    if (modelsUrl === undefined) assert.ok(!Object.hasOwn(entry, "modelsUrl"));

    assert.equal((PROVIDER_ENDPOINTS as Readonly<Record<string, string>>)[id], chatUrl);
    assert.equal(AGGREGATOR_PROVIDER_IDS.has(id), aggregator);
    assert.ok(id in APIKEY_PROVIDERS);
    assert.ok(getProviderById(id)?.serviceKinds?.includes("llm"));
    assert.ok(!(id in NOAUTH_PROVIDERS));
    assert.ok(RESERVED_PROVIDER_PREFIXES.has(id));
    assert.equal(
      Object.values(REGISTRY).filter((provider) => provider.id === id || provider.alias === id)
        .length,
      1
    );

    const model = id === "lightning-ai" ? lightningModel : "fixture-model";
    if (id === "lightning-ai") {
      assert.ok(entry.models.some(({ id: modelId }) => modelId === lightningModel));
      const parsed = parseModel(`${id}/${model}`);
      assert.equal(parsed.provider, id);
      assert.equal(parsed.model, model);
    } else {
      assert.deepEqual(entry.models, []);
    }
    assert.equal(entry.passthroughModels, true);
    assert.ok(isValidModel(id, model));

    const executor = await getExecutor(id);
    assert.ok(executor instanceof DefaultExecutor);
    assert.equal(executor.buildUrl(model, false), chatUrl);
    const headers = new Headers(executor.buildHeaders({ apiKey: "fixture-key" }, false));
    if (format === "claude") {
      assert.equal(headers.get("x-api-key"), "fixture-key");
      assert.equal(headers.get("anthropic-version"), "2023-06-01");
      assert.equal(headers.get("authorization"), null);
    } else {
      assert.equal(headers.get("authorization"), "Bearer fixture-key");
    }
  });
}

test("W03/W04 adds no free rows, budgets, or onboarding offers", () => {
  assertCatalogWave(ids);
  assertContributionsMatch(ids);
  const oneClickIds = new Set(getEligibleFreeOnboardingProviders().map(({ id }) => id));
  for (const id of ids) {
    assert.equal(getProviderById(id)?.hasFree, false, id);
    assert.ok(!FREE_MODEL_BUDGETS.some((row) => row.provider === id), id);
    assert.ok(!(id in FREE_TIER_BUDGETS), id);
    assert.ok(!oneClickIds.has(id), id);
  }
});

test("W03/W04 applies the required risk notices and avoid verdict", () => {
  assertRiskNoticeWave(providers);
  for (const { id, riskNotice } of providers) {
    if (riskNotice === undefined) {
      assert.equal(getProviderById(id)?.subscriptionRisk, undefined, id);
      assert.equal(getProviderById(id)?.riskNoticeVariant, undefined, id);
    }
  }
});

test("W03/W04 records official source excerpts and terms verdicts", () => {
  const provenance = parseProviderProvenance(
    JSON.parse(
      readFileSync(
        new URL("../../config/quality/provider-provenance.json", import.meta.url),
        "utf8"
      )
    )
  );
  for (const { id, source, excerpt, terms, tos } of providers) {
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
          tos: { verdict: tos, url: terms, checkedAt },
        },
      ]
    );
  }
});

describe("B15 Lightning AI opt-in", () => {
  const lightningSyncedModel = "radar-w03-lightning-chat-fixture";
  const openaiSyncedModel = "radar-w03-openai-chat-fixture";
  const openaiTarget = `openai/${openaiSyncedModel}`;
  let lightningConnectionId: string;
  let openaiConnectionId: string;

  async function seedActiveConnection(provider: string, model: string) {
    const connection = await createProviderConnection({
      provider,
      authType: "apikey",
      apiKey: `fixture-${provider}-key`,
      isActive: true,
    });
    assert.ok(typeof connection?.id === "string");
    const { id } = connection;
    await replaceSyncedAvailableModelsForConnection(provider, id, [
      { id: model, name: model, supportedEndpoints: ["chat"] },
    ]);
    return id;
  }

  test.before(async () => {
    lightningConnectionId = await seedActiveConnection("lightning-ai", lightningSyncedModel);
    openaiConnectionId = await seedActiveConnection("openai", openaiSyncedModel);
  });

  test("excludes Lightning AI from the unscoped automatic pool", async () => {
    const pool = await expandAutoComboCandidatePool([], {});
    assert.ok(
      pool.some(({ modelStr, connectionId }) => modelStr === openaiTarget && connectionId === null)
    );
    assert.deepEqual(
      pool.filter(({ provider }) => provider === "lightning-ai"),
      []
    );
  });

  test("excludes Lightning AI from the restricted automatic pool", async () => {
    const pool = await expandAutoComboCandidatePool([], {}, [
      lightningConnectionId,
      openaiConnectionId,
    ]);
    assert.ok(
      pool.some(
        ({ modelStr, connectionId }) =>
          modelStr === openaiTarget && connectionId === openaiConnectionId
      ),
      "restricted expansion binds the OpenAI target to its permitted connection"
    );
    assert.deepEqual(
      pool.filter(({ provider }) => provider === "lightning-ai"),
      []
    );
  });

  test("excludes Lightning AI from virtual auto-combo pools", async () => {
    const { regularCandidates, familyCandidates } = await prepareVirtualAutoComboInputs();
    for (const [poolName, pool] of Object.entries({ regularCandidates, familyCandidates })) {
      assert.ok(
        pool.some(({ provider }) => provider === "openai"),
        poolName
      );
      assert.deepEqual(
        pool.filter(({ provider }) => provider === "lightning-ai"),
        [],
        poolName
      );
    }
  });

  test("excludes Lightning AI from bare synced-model inference", async () => {
    // The fixture enters inference through the active synced catalog, independently
    // of the bundled model's requiresProviderPrefix flag.
    assert.deepEqual(await getActiveProvidersWithSyncedModel(lightningSyncedModel), [
      "lightning-ai",
    ]);
    const result = await getModelInfoCore(lightningSyncedModel, null);
    assert.partialDeepStrictEqual(result, { provider: null, errorType: "model_not_found" });
    assert.notEqual((await getModelInfoCore(lightningModel, null)).provider, "lightning-ai");
  });

  test("resolves explicitly prefixed Lightning AI models", async () => {
    for (const model of [lightningSyncedModel, lightningModel]) {
      const result = await getModelInfoCore(`lightning-ai/${model}`, null);
      assert.equal(result.provider, "lightning-ai");
      assert.equal(result.model, model);
    }
  });

  test("keeps an operator-selected Lightning AI model in both automatic pools", async () => {
    const modelStr = `lightning-ai/${lightningSyncedModel}`;
    const combo = { name: "explicit-lightning", strategy: "auto", config: {}, models: [modelStr] };
    const unscoped = await expandAutoComboCandidatePool(resolveComboTargets(combo, null), combo);
    const restricted = await expandAutoComboCandidatePool(resolveComboTargets(combo, null), combo, [
      lightningConnectionId,
      openaiConnectionId,
    ]);

    assert.deepEqual(
      unscoped.map((target) => [target.modelStr, target.connectionId]),
      [[modelStr, null]]
    );
    assert.deepEqual(
      restricted.map((target) => [target.modelStr, target.connectionId]),
      [[modelStr, lightningConnectionId]]
    );
  });

  test("keeps Lightning AI in manual API-key setup and out of the onboarding wizard", () => {
    const manualProviders = buildStaticProviderEntries("apikey", () => ({}));
    assert.ok(manualProviders.some(({ providerId }) => providerId === "lightning-ai"));
    assert.deepEqual(
      getWizardApiKeyProviderOptions().filter(({ id }) => id === "lightning-ai"),
      []
    );
  });

  test("still infers an unmarked provider from a bare synced model", async () => {
    const result = await getModelInfoCore(openaiSyncedModel, null);
    assert.equal(result.provider, "openai");
    assert.equal(result.model, openaiSyncedModel);
  });
});
