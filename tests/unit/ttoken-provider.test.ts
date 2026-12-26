import assert from "node:assert/strict";
import test from "node:test";

import "../_setup/isolateDataDir.ts";
import { getDefaultModel, getProviderModels } from "../../open-sse/config/providerModels.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import { ALIAS_TO_PROVIDER_ID } from "../../open-sse/services/providerAlias.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";

const API_URL = "https://api.ttoken.dev/v1";
const API_KEY = "sk-ttoken-v1-test";
const DEFAULT_MODEL = "deepseek/deepseek-v4.1-flash";
const LIVE_MODEL = "vendor/account-scoped-model";
const SEED_IDS = [
  DEFAULT_MODEL,
  "ttoken/auto",
  "z-ai/glm-5.3-flash",
  "qwen/qwen3.8-27b",
  "netra/deepseek-v4.1-flash-netra",
];

test("TTOken is a built-in API-key provider with one alias and vendor-prefixed model IDs", () => {
  const entry = (APIKEY_PROVIDERS as Record<string, { name: string }>).ttoken;
  assert.equal(entry?.name, "TTOken");
  assert.deepEqual(
    Object.keys(ALIAS_TO_PROVIDER_ID).filter((alias) => ALIAS_TO_PROVIDER_ID[alias] === "ttoken"),
    ["ttoken"]
  );
  assert.deepEqual(parseModel(`ttoken/${DEFAULT_MODEL}`), {
    provider: "ttoken",
    providerAlias: "ttoken",
    model: DEFAULT_MODEL,
    isAlias: false,
    extendedContext: false,
  });
  assert.deepEqual(
    getProviderModels("ttoken").map(({ id }) => id),
    SEED_IDS
  );
  assert.equal(getDefaultModel("ttoken"), DEFAULT_MODEL);
  assert.equal(parseModel("ttoken/ttoken/auto").model, "ttoken/auto");
  assert.equal(isValidModel("ttoken", LIVE_MODEL), true);
});

test("TTOken sends Chat Completions requests with Bearer auth and preserves the upstream model ID", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ choices: [] })
  );
  const executor = await getExecutor("ttoken");
  assert.ok(executor instanceof DefaultExecutor);

  const result = await executor.execute({
    model: LIVE_MODEL,
    body: { model: LIVE_MODEL, messages: [{ role: "user", content: "Hello" }] },
    stream: false,
    credentials: { apiKey: API_KEY },
  });

  assert.equal(result.response.status, 200);
  assert.deepEqual(await result.response.json(), { choices: [] });
  assert.equal(fetchMock.mock.callCount(), 1);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), `${API_URL}/chat/completions`);
  assert.equal(init?.method, "POST");
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${API_KEY}`);
  assert.equal(JSON.parse(String(init?.body)).model, LIVE_MODEL);
});

test("TTOken discovers key-scoped models and falls back to the registry catalog", async (t) => {
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  t.after(resetDbInstance);
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  const { GET } = await import("../../src/app/api/providers/[id]/models/route.ts");

  // Exercise the offline seed before successful discovery populates the provider cache.
  for (const { source, upstream, modelIds } of [
    { source: "local_catalog", upstream: new Response(null, { status: 502 }), modelIds: SEED_IDS },
    {
      source: "api",
      upstream: Response.json({ data: [{ id: LIVE_MODEL }] }),
      modelIds: [LIVE_MODEL],
    },
  ]) {
    const connection = await createProviderConnection({
      provider: "ttoken",
      authType: "apikey",
      name: `ttoken-${source}`,
      apiKey: API_KEY,
      providerSpecificData: { autoFetchModels: true },
    });
    assert.ok(typeof connection?.id === "string");
    const fetchMock = t.mock.method(
      globalThis,
      "fetch",
      async (..._args: Parameters<typeof fetch>) => upstream.clone()
    );
    const response = await GET(
      new Request(`http://localhost/api/providers/${connection.id}/models?refresh=true`),
      { params: { id: connection.id } }
    );

    fetchMock.mock.restore();
    assert.equal(response.status, 200);
    const body = (await response.json()) as { source: string; models: Array<{ id: string }> };
    assert.equal(body.source, source);
    assert.deepEqual(body.models.map(({ id }) => id).sort(), [...modelIds].sort());
    assert.equal(fetchMock.mock.callCount(), 1);
    const [url, init] = fetchMock.mock.calls[0].arguments;
    assert.equal(String(url), `${API_URL}/models`);
    assert.equal(init?.method, "GET");
    assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${API_KEY}`);
  }
});
