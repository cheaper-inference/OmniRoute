import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-shared-context-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET ||= "shared-context-resolution-secret";

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const comboContext = await import("../../src/lib/combos/comboContext.ts");
const { buildAliasMaps } = await import("../../src/app/api/v1/models/catalogProviderMaps.ts");

const SIX_MODELS = [
  "glm/glm-5.2",
  "glm/glm-4.5",
  "openai/gpt-4o-mini",
  "openai/o3",
  "openai/gpt-4.1",
  "gemini/gemini-2.5-pro",
];

// Registry windows used by the exclusion cases below (open-sse/config/providers/registry).
const GLM_45 = "glm/glm-4.5"; // 128000
const GLM_52 = "glm/glm-5.2"; // 1000000
const CODESTRAL = "mistral/codestral-latest"; // 131072
// Live no-auth provider seat (no DB connection, not in blockedProviders):
// routable because a no-auth provider needs no credentials, exactly as
// /v1/models marks it routable (#4627: routable = !isNoAuthProviderBlocked).
const NOAUTH = "cloudflare-playground/kimi-k2.7-code"; // 262144, no-auth provider

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("listing many combos over few models builds the alias tables once with identical values", async () => {
  let buildCount = 0;
  const resolution = comboContext.createComboContextResolution(() => {
    buildCount += 1;
    return buildAliasMaps();
  });

  const createdNames: string[] = [];
  try {
    for (let i = 0; i < 90; i += 1) {
      const name = `shared-context-bulk-${i}`;
      createdNames.push(name);
      await combosDb.createCombo({
        name,
        strategy: "priority",
        models: [SIX_MODELS[i % SIX_MODELS.length]],
      });
    }
    const allCombos = await combosDb.getCombos();

    const shared = allCombos.map((combo) =>
      comboContext.computeComboContextLength(combo, allCombos, resolution)
    );
    const isolated = allCombos.map((combo) =>
      comboContext.computeComboContextLength(combo, allCombos)
    );

    assert.equal(buildCount, 1);
    assert.deepEqual(shared, isolated);
  } finally {
    for (const name of createdNames) {
      await combosDb.deleteComboByName(name);
    }
  }
});

test("a nested combo resolves to the same value with a shared resolution", async () => {
  let created = false;
  try {
    await combosDb.createCombo({
      name: "shared-context-inner",
      strategy: "priority",
      models: ["glm/glm-5.2", "not-a-real-provider/no-such-model"],
    });
    await combosDb.createCombo({
      name: "shared-context-wrapper",
      strategy: "priority",
      models: [{ kind: "combo-ref", comboName: "shared-context-inner" }],
    });
    created = true;
    const allCombos = await combosDb.getCombos();
    const wrapper = allCombos.find((combo) => combo.name === "shared-context-wrapper");
    assert.ok(wrapper);

    const resolution = comboContext.createComboContextResolution();
    assert.equal(
      comboContext.computeComboContextLength(wrapper, allCombos, resolution),
      comboContext.computeComboContextLength(wrapper, allCombos)
    );
  } finally {
    if (created) {
      await combosDb.deleteComboByName("shared-context-wrapper");
      await combosDb.deleteComboByName("shared-context-inner");
    }
  }
});

test("a combo with a fixed context returns it without building alias tables", () => {
  let buildCount = 0;
  const resolution = comboContext.createComboContextResolution(() => {
    buildCount += 1;
    return buildAliasMaps();
  });

  const result = comboContext.computeComboContextLength(
    { name: "shared-context-fixed", models: SIX_MODELS, context_length: 64000 },
    [],
    resolution
  );

  assert.equal(result, 64000);
  assert.equal(buildCount, 0);
});

test("an isolated call without a resolution is unchanged", () => {
  const combo = { name: "shared-context-isolated", models: ["glm/glm-5.2"] };
  assert.equal(comboContext.computeComboContextLength(combo, []), 1000000);
});

// The two endpoints must agree on a combo's window. /v1/models drops hidden
// members (catalog.ts getVisibleComboTargets) and seats with no active
// connection (catalogHelpers.ts selectComboLimitPool); /api/combos used to
// take the minimum over every member and so reported the smaller number.
test("a hidden member does not shrink the computed window, matching /v1/models", async () => {
  const modelsDb = await import("../../src/lib/db/models.ts");
  const { getHiddenChatModels } = await import("../../src/lib/hiddenChatModels.ts");
  const { isComboModelVisible } =
    await import("@omniroute/open-sse/services/combo/comboVisibility.ts");
  const combo = { name: "shared-context-hidden", models: [GLM_45, GLM_52] };

  // Baseline: without exclusions the hidden 128k member still bounds the combo.
  assert.equal(comboContext.computeComboContextLength(combo, []), 128000);

  modelsDb.mergeModelCompatOverride("glm", "glm-4.5", { isHidden: true });
  try {
    const hidden = await getHiddenChatModels();
    assert.equal(isComboModelVisible(GLM_45, "glm", hidden), false, "glm-4.5 is hidden");
    assert.equal(isComboModelVisible(GLM_52, "glm", hidden), true, "glm-5.2 stays visible");

    const result = comboContext.computeComboContextLength(combo, [], undefined, {
      isHidden: (target) => !isComboModelVisible(target.modelStr ?? "", target.providerId, hidden),
    });
    assert.equal(result, 1000000, "the hidden member must not bound the window");
  } finally {
    modelsDb.mergeModelCompatOverride("glm", "glm-4.5", { isHidden: null });
  }
});

test("a non-routable seat does not shrink the window unless every seat is non-routable", async () => {
  const providersDb = await import("../../src/lib/db/providers.ts");
  const combo = { name: "shared-context-unroutable", models: [GLM_45, CODESTRAL] };

  // No connection at all: every seat is non-routable, so the conservative
  // minimum over all seats is kept (same fallback as selectComboLimitPool).
  assert.equal(
    comboContext.computeComboContextLength(combo, [], undefined, { connections: [] }),
    128000
  );

  // Only mistral has an active connection: the glm seat is never routed to,
  // so it must not bound the window.
  const connection = await providersDb.createProviderConnection({
    provider: "mistral",
    authType: "apikey",
    name: "shared-context-mistral",
    apiKey: "test-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  assert.equal(
    comboContext.computeComboContextLength(combo, [], undefined, {
      connections: [{ id: connection.id, provider: "mistral" }],
    }),
    131072,
    "a seat whose provider has no active connection must not bound the window"
  );
});

test("a blocked no-auth provider is not routable either", async () => {
  const providersDb = await import("../../src/lib/db/providers.ts");
  const combo = { name: "shared-context-blocked-noauth", models: [NOAUTH, GLM_52] };

  await providersDb.createProviderConnection({
    provider: "glm",
    authType: "apikey",
    name: "shared-context-glm",
    apiKey: "test-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  const connections = [{ provider: "glm" }];
  const glmOnly = { connections, blockedProviders: [] };
  assert.equal(comboContext.computeComboContextLength(combo, [], undefined, glmOnly), 262144);

  assert.equal(
    comboContext.computeComboContextLength(combo, [], undefined, {
      ...glmOnly,
      blockedProviders: ["cloudflare-playground"],
    }),
    1000000,
    "a blocked no-auth provider has no route, so it must not bound the window"
  );
});

// A compatible-node seat is written with the node's public prefix
// ("mygw/gpt-4o-mini"), while the node's connections are stored under the node
// id. /v1/models maps the prefix to the node id before it looks for those
// connections (getComboTargetModelId in catalog.ts); the computed window must do
// the same, or the seat counts as having no route and stops bounding the combo.
const NODE_ID = "openai-compatible-chat-shared-context-node";
const NODE_PREFIX = "mygw";
const NODE_SEAT = `${NODE_PREFIX}/gpt-4o-mini`;

test("a compatible-node seat next to a registry seat routes through its node id", () => {
  const exclusions = {
    connections: [{ provider: NODE_ID }, { provider: "glm" }],
    blockedProviders: [],
    providerNodeIdByPrefix: { [NODE_PREFIX]: NODE_ID },
  };
  const nodeOnly = comboContext.computeComboContextLength(
    { name: "shared-context-node-only", models: [NODE_SEAT] },
    [],
    undefined,
    exclusions
  );
  assert.ok(
    nodeOnly !== undefined && nodeOnly < 1000000,
    `the node seat must have a known window below glm-5.2's 1000000, got ${nodeOnly}`
  );

  assert.equal(
    comboContext.computeComboContextLength(
      { name: "shared-context-node-seat", models: [NODE_SEAT, GLM_52] },
      [],
      undefined,
      exclusions
    ),
    nodeOnly,
    "an active connection on the node keeps its seat routable, so the seat bounds the window"
  );
});

test("/api/combos reports the same window as /v1/models for a compatible-node seat", async () => {
  const providersDb = await import("../../src/lib/db/providers.ts");
  const combosRoute = await import("../../src/app/api/combos/route.ts");
  const v1ModelsCatalog = await import("../../src/app/api/v1/models/catalog.ts");
  const baseUrl = "https://gateway.example.com";
  await providersDb.createProviderNode({
    id: NODE_ID,
    type: "openai-compatible",
    name: "shared context gateway",
    prefix: NODE_PREFIX,
    baseUrl,
    chatPath: "/v1/chat/completions",
    modelsPath: "/v1/models",
  });
  for (const provider of [NODE_ID, "glm"]) {
    await providersDb.createProviderConnection({
      provider,
      authType: "apikey",
      name: `shared-context-node-${provider}`,
      apiKey: "test-key",
      isActive: true,
      testStatus: "active",
      providerSpecificData: provider === NODE_ID ? { baseUrl } : {},
    });
  }
  const name = "shared-context-node-mixed";
  await combosDb.createCombo({ name, strategy: "priority", models: [NODE_SEAT, GLM_52] });
  try {
    const listed = await combosRoute.GET(new Request("http://localhost/api/combos"));
    assert.equal(listed.status, 200);
    const { combos } = (await listed.json()) as {
      combos: Array<{ name: string; computed_context_length?: number }>;
    };
    const fromCombos = combos.find((combo) => combo.name === name)?.computed_context_length;

    const catalog = await v1ModelsCatalog.getUnifiedModelsResponse(
      new Request("http://localhost/api/v1/models")
    );
    assert.equal(catalog.status, 200);
    const { data } = (await catalog.json()) as {
      data: Array<{ id: string; context_length?: number }>;
    };
    const fromCatalog = data.find((entry) => entry.id === name)?.context_length;

    assert.ok(
      typeof fromCatalog === "number" && fromCatalog < 1000000,
      `/v1/models must let the node seat bound the combo, got ${fromCatalog}`
    );
    assert.equal(fromCombos, fromCatalog, "/api/combos must match /v1/models");
  } finally {
    await combosDb.deleteComboByName(name);
  }
});
