import assert from "node:assert/strict";
import dns from "node:dns";
import test from "node:test";

import "../_setup/isolateDataDir.ts";
import { getDefaultModel, getProviderModels } from "../../open-sse/config/providerModels.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import { ALIAS_TO_PROVIDER_ID } from "../../open-sse/services/providerAlias.ts";
import { getModelInfoCore, parseModel } from "../../open-sse/services/model.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";

const API_URL = "https://droprouter.com/v1";
const API_KEY = "sk-droprouter-test-key";
const DEFAULT_MODEL = "deepseek-v4.1-flash";
const LIVE_MODEL = "kimi-k3";
const SEED_IDS = [DEFAULT_MODEL, "glm-5.4"];

test.after(() => resetDbInstance());

test("DropRouter is a built-in API-key provider with one alias and offline seed models", () => {
  const entry = (APIKEY_PROVIDERS as Record<string, { name: string }>).droprouter;
  assert.equal(entry?.name, "DropRouter");
  assert.deepEqual(
    Object.keys(ALIAS_TO_PROVIDER_ID).filter(
      (alias) => ALIAS_TO_PROVIDER_ID[alias] === "droprouter"
    ),
    ["droprouter"]
  );
  assert.deepEqual(parseModel(`droprouter/${DEFAULT_MODEL}`), {
    provider: "droprouter",
    providerAlias: "droprouter",
    model: DEFAULT_MODEL,
    isAlias: false,
    extendedContext: false,
  });
  assert.deepEqual(
    getProviderModels("droprouter").map(({ id }) => id),
    SEED_IDS
  );
  assert.equal(getDefaultModel("droprouter"), DEFAULT_MODEL);
  assert.equal(isValidModel("droprouter", LIVE_MODEL), true);
});

test("a bare seed model name does not route to DropRouter", async () => {
  for (const id of SEED_IDS) {
    const bare = await getModelInfoCore(id, null);
    assert.notEqual(bare.provider, "droprouter", id);
    const candidates = "candidateProviders" in bare ? bare.candidateProviders : [];
    assert.ok(!candidates?.includes("droprouter"), id);

    const explicit = await getModelInfoCore(`droprouter/${id}`, null);
    assert.equal(explicit.provider, "droprouter");
    assert.equal(explicit.model, id);
  }
});

test("DropRouter sends Chat Completions requests with Bearer auth and preserves the model ID", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ choices: [] })
  );
  const executor = await getExecutor("droprouter");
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

test("DropRouter preserves an upstream authentication error and its response body", async (t) => {
  const error = {
    error: { message: "Invalid or revoked API key.", type: "authentication_error", code: "401" },
  };
  const fetchMock = t.mock.method(globalThis, "fetch", async () =>
    Response.json(error, { status: 401 })
  );
  const executor = await getExecutor("droprouter");

  const { response } = await executor.execute({
    model: DEFAULT_MODEL,
    body: { model: DEFAULT_MODEL, messages: [{ role: "user", content: "Hello" }] },
    stream: false,
    credentials: { apiKey: API_KEY },
  });

  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), error);
  assert.equal(fetchMock.mock.callCount(), 1);
});

test("DropRouter checks keys against the free status endpoint, never the public model list", async (t) => {
  t.mock.method(dns.promises, "lookup", async () => [{ address: "93.184.216.34", family: 4 }]);
  const calls: string[] = [];
  t.mock.method(globalThis, "fetch", async (...[url, init]: Parameters<typeof fetch>) => {
    calls.push(String(url));
    const valid = new Headers(init?.headers).get("authorization") === `Bearer ${API_KEY}`;
    return valid
      ? Response.json({ status: "ready" })
      : Response.json({ error: { message: "Check your API key." } }, { status: 401 });
  });

  const good = await validateProviderApiKey({ provider: "droprouter", apiKey: API_KEY });
  assert.equal(good.valid, true);
  const bad = await validateProviderApiKey({ provider: "droprouter", apiKey: "wrong-key" });
  assert.equal(bad.valid, false);
  assert.equal(bad.error, "Invalid API key");
  assert.deepEqual(calls, [`${API_URL}/key/status`, `${API_URL}/key/status`]);
});
