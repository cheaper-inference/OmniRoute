import assert from "node:assert/strict";
import test from "node:test";

import { isSystemOneBuiltinPrefix } from "../../open-sse/config/systemOneRegistry.ts";
import { useDecollidedMigrationsDir } from "./helpers/decollidedMigrationsDir.ts";

useDecollidedMigrationsDir();
process.env.API_KEY_SECRET ||= "nace-systemone-test-secret";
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
const chat = await import("../../src/app/api/v1/chat/completions/handler.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { isChatSelectableModel } = await import("../../open-sse/services/modelEndpointPolicy.ts");

const MODEL = "nace/drex-max-v1.2";
const FINANCE_MODEL = "nace/drex-max-finance";
const BODY = {
  model: MODEL,
  state: "The order arrived after the expected delivery date.",
  questions: {
    eligible: { type: "noul", instructions: "Is the order late?" },
    remedy: { type: "choice", criteria: { credit: "Issue a credit", refund: "Issue a refund" } },
    urgency: { type: "score", criteria: ["Routine", "Urgent"] },
  },
};

test.before(async () => {
  await updateSettings({ autoRoutingEnabled: false });
});

test.after(async () => {
  await __flushCatalogBackgroundRefreshForTest();
  resetDbInstance();
});

function connect(name: string, apiKey: string) {
  return createProviderConnection({
    provider: "nace",
    authType: "apikey",
    name,
    apiKey,
    isActive: true,
    testStatus: "active",
  });
}

function decisionRequest(key: string, body: object = BODY) {
  return new Request("http://localhost/v1/systemone", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

test("Nace reserves its System One prefix", () => {
  assert.equal(isSystemOneBuiltinPrefix("nace"), true);
});

test("Nace forwards text and object decisions with the scoped account and preserves the response", async (t) => {
  await connect("Other Nace account", "test-other-nace");
  const allowedAccount = await connect("Allowed Nace account", "test-allowed-nace");
  const key = await createApiKey("Nace caller", "nace-test", [], {
    allowedConnections: [String(allowedAccount.id)],
    allowedModels: [MODEL, FINANCE_MODEL],
  });
  const upstream = {
    model: "drex-max-v1.2",
    answers: {
      eligible: { type: "noul", noul: 0.95, confidence: 0.95 },
      remedy: { type: "choice", choice: "credit", probabilities: { credit: 0.8, refund: 0.2 } },
      urgency: { type: "score", score: 1, legend: ["Routine", "Urgent"] },
    },
    usage: { input_tokens: 41, output_tokens: 9 },
    evaluation_time_ms: 52,
    request_id: "test-nace-request",
  };
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json(upstream)
  );

  const objectBody = { ...BODY, state: { expectedDays: 2, actualDays: 4 } };
  for (const [body, upstreamModel] of [
    [BODY, "drex-max-v1.2"],
    [{ ...objectBody, model: FINANCE_MODEL, images: ["not-forwarded"] }, "drex-max-finance"],
  ] as const) {
    const response = await systemOne.POST(decisionRequest(key.key, body));
    assert.equal(response.status, 200, await response.clone().text());
    assert.deepEqual(await response.json(), upstream);
    const call = fetchMock.mock.calls.at(-1);
    assert.ok(call);
    const [url, init] = call.arguments;
    assert.equal(String(url), "https://console.nace.ai/v1/systemone");
    assert.equal(init?.method, "POST");
    assert.equal(new Headers(init?.headers).get("authorization"), "Bearer test-allowed-nace");
    assert.deepEqual(JSON.parse(String(init?.body)), {
      model: upstreamModel,
      state: body.state,
      questions: body.questions,
    });
  }
  assert.equal(fetchMock.mock.callCount(), 2);

  const unrelated = await createProviderConnection({
    provider: "typesafe",
    authType: "apikey",
    name: "TypeSafe account",
    apiKey: "test-other-provider",
    isActive: true,
  });
  const disjointKey = await createApiKey("Outside Nace", "nace-test", [], {
    allowedConnections: [String(unrelated.id)],
  });
  const denied = await systemOne.POST(decisionRequest(disjointKey.key));
  assert.equal(denied.status, 403, await denied.clone().text());
  for (const model of ["drex-max-v1.2", "nace/drex-latest"]) {
    const unknown = await systemOne.POST(decisionRequest(disjointKey.key, { ...BODY, model }));
    assert.equal(unknown.status, 400, await unknown.clone().text());
  }
  assert.equal(fetchMock.mock.callCount(), 2);
});

test("Nace lists both Drex models in the System One catalogs", async () => {
  const account = await connect("Nace catalog account", "test-catalog-nace");
  const key = await createApiKey("Nace catalog caller", "nace-test", [], {
    allowedConnections: [String(account.id)],
    allowedModels: [MODEL, FINANCE_MODEL],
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
    for (const id of [MODEL, FINANCE_MODEL]) {
      const model = data.find((entry) => entry.id === id);
      assert.ok(model, `${id} is missing from ${path}`);
      assert.equal(model.type, "decisions");
      assert.equal(model.api_format, "systemone");
      assert.deepEqual(model.supported_endpoints, ["decisions"]);
    }
  }
});

test("Nace is excluded from chat and returns HTTP 400 with System One guidance", async () => {
  const account = await connect("Nace chat account", "test-chat-nace");
  const key = await createApiKey("Nace chat caller", "nace-test", [], {
    allowedConnections: [String(account.id)],
    allowedModels: [MODEL],
  });
  const response = await chat.POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key.key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: MODEL, messages: [{ role: "user", content: "Hello" }] }),
    })
  );
  assert.equal(response.status, 400, await response.clone().text());
  assert.match(await response.text(), /\/v1\/systemone/);
  assert.equal(isChatSelectableModel("nace", { id: "drex-max-v1.2" }), false);
  await assert.rejects(getExecutor("nace"), { status: 400, message: /\/v1\/systemone/ });
});
