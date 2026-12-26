import assert from "node:assert/strict";
import test from "node:test";

import { isSystemOneBuiltinPrefix } from "../../open-sse/config/systemOneRegistry.ts";
import { useDecollidedMigrationsDir } from "./helpers/decollidedMigrationsDir.ts";

useDecollidedMigrationsDir();
process.env.API_KEY_SECRET ||= "subq-systemone-test-secret";
process.env.CATALOG_BUILD_TIMEOUT_MS = "60000";
await import("../_helpers/offlineCatalogDiscovery.ts");

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { __flushCatalogBackgroundRefreshForTest } =
  await import("../../src/app/api/v1/models/catalog.ts");
const systemOne = await import("../../src/app/api/v1/systemone/route.ts");
const decisionCatalog = await import("../../src/app/api/v1/systemone/models/route.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { isChatSelectableModel } = await import("../../open-sse/services/modelEndpointPolicy.ts");

const MODEL = "subq/subq-snap-preview";
const BODY = {
  model: MODEL,
  state: "The order arrived after the expected delivery date.",
  questions: {
    eligible: { type: "noul", question: "Is the order late?" },
    remedy: { type: "choice", question: "Which remedy fits?", choices: ["credit", "refund"] },
    urgency: { type: "score", question: "How urgently should support respond?" },
  },
};

test.before(async () => {
  await updateSettings({ autoRoutingEnabled: false });
});

test.after(async () => {
  await __flushCatalogBackgroundRefreshForTest();
  resetDbInstance();
});

async function connect(name: string, apiKey: string) {
  return createProviderConnection({
    provider: "subq",
    authType: "apikey",
    name,
    apiKey,
    isActive: true,
    testStatus: "active",
  });
}

function decisionRequest(key: string) {
  return new Request("http://localhost/v1/systemone", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(BODY),
  });
}

test("SubQ has a reserved System One prefix", () => {
  assert.equal(isSystemOneBuiltinPrefix("subq"), true);
});

test("SubQ forwards typed decisions to the scoped account and preserves the response", async (t) => {
  const otherAccount = await connect("Other SubQ account", "test-other-subq");
  const allowedAccount = await connect("Allowed SubQ account", "test-allowed-subq");
  const key = await createApiKey("SubQ caller", "subq-test", [], {
    allowedConnections: [String(allowedAccount.id)],
    allowedModels: [MODEL],
  });
  const upstream = {
    model: "subq-snap-preview",
    answers: {
      eligible: { type: "noul", probability: 0.95 },
      remedy: { type: "choice", choice: "credit", probabilities: { credit: 0.8, refund: 0.2 } },
      urgency: { type: "score", score: 0.75 },
    },
    usage: { input_tokens: 41, output_tokens: 9, cost: 0.00008 },
  };
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json(upstream)
  );

  const response = await systemOne.POST(decisionRequest(key.key));
  assert.equal(response.status, 200, await response.clone().text());
  assert.deepEqual(await response.json(), upstream);

  assert.equal(fetchMock.mock.callCount(), 1);
  const {
    arguments: [url, init],
  } = fetchMock.mock.calls[0];
  assert.equal(String(url), "https://api.subq.ai/v1/systemone");
  assert.equal(init?.method, "POST");
  assert.equal(new Headers(init?.headers).get("authorization"), "Bearer test-allowed-subq");
  assert.deepEqual(JSON.parse(String(init?.body)), { ...BODY, model: "subq-snap-preview" });

  const unrelated = await createProviderConnection({
    provider: "typesafe",
    authType: "apikey",
    name: "TypeSafe account",
    apiKey: "test-other-provider",
    isActive: true,
  });
  const disjointKey = await createApiKey("Outside SubQ", "subq-test", [], {
    allowedConnections: [String(unrelated.id)],
  });
  const denied = await systemOne.POST(decisionRequest(disjointKey.key));
  assert.equal(denied.status, 403, await denied.clone().text());
  assert.equal(fetchMock.mock.callCount(), 1);
  assert.notEqual(allowedAccount.id, otherAccount.id);
});

test("SubQ appears in the System One catalogs as a decisions-only model", async () => {
  const account = await connect("SubQ catalog account", "test-catalog-subq");
  const key = await createApiKey("SubQ catalog caller", "subq-test", [], {
    allowedConnections: [String(account.id)],
    allowedModels: [MODEL],
  });
  const headers = { Authorization: `Bearer ${key.key}` };

  for (const [path, get] of [
    ["/v1/systemone", systemOne.GET],
    ["/v1/systemone/models", decisionCatalog.GET],
  ] as const) {
    const response = await get(new Request(`http://localhost${path}`, { headers }));
    assert.equal(response.status, 200, await response.clone().text());
    const { data } = (await response.json()) as {
      data: Array<{
        id: string;
        type?: string;
        api_format?: string;
        supported_endpoints?: string[];
      }>;
    };
    const model = data.find(({ id }) => id === MODEL);
    assert.ok(model, `${MODEL} is missing from ${path}`);
    assert.equal(model.type, "decisions");
    assert.equal(model.api_format, "systemone");
    assert.deepEqual(model.supported_endpoints, ["decisions"]);
  }

  assert.equal(isChatSelectableModel("subq", { id: "subq-snap-preview" }), false);
  await assert.rejects(getExecutor("subq"), /\/v1\/systemone/);
});
