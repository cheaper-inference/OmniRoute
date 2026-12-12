import assert from "node:assert/strict";
import test from "node:test";

import "../_setup/isolateDataDir.ts";
import { getDefaultModel, getProviderModels } from "../../open-sse/config/providerModels.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import { ALIAS_TO_PROVIDER_ID } from "../../open-sse/services/providerAlias.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";

const API_URL = "https://api.lunomi.io/v1";
const API_KEY = "sk-lunomi-test-key";
const DEFAULT_MODEL = "deepseek-v4.1-flash-uncensored";
const LIVE_MODEL = "web3-poc";
const SEED_IDS = [
  DEFAULT_MODEL,
  "deepseek-v4.1-flash-uncensored-nothink",
  "qwen4-35b-a3b-uncensored",
  "qwen4-35b-a3b-uncensored-nothink",
];

test("Lunomi is a built-in API-key provider with one alias and offline seed models", () => {
  const entry = (APIKEY_PROVIDERS as Record<string, { name: string }>).lunomi;
  assert.equal(entry?.name, "Lunomi");
  assert.deepEqual(
    Object.keys(ALIAS_TO_PROVIDER_ID).filter((alias) => ALIAS_TO_PROVIDER_ID[alias] === "lunomi"),
    ["lunomi"]
  );
  assert.deepEqual(parseModel(`lunomi/${DEFAULT_MODEL}`), {
    provider: "lunomi",
    providerAlias: "lunomi",
    model: DEFAULT_MODEL,
    isAlias: false,
    extendedContext: false,
  });
  assert.deepEqual(
    getProviderModels("lunomi").map(({ id }) => id),
    SEED_IDS
  );
  assert.equal(getDefaultModel("lunomi"), DEFAULT_MODEL);
  assert.equal(isValidModel("lunomi", LIVE_MODEL), true);
});

test("Lunomi sends Chat Completions requests with Bearer auth and preserves the model ID", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ choices: [] })
  );
  const executor = await getExecutor("lunomi");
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

test("Lunomi preserves an upstream authentication error and its response body", async (t) => {
  const error = {
    error: { message: "Invalid or revoked API key.", type: "authentication_error", code: "401" },
  };
  const fetchMock = t.mock.method(globalThis, "fetch", async () =>
    Response.json(error, { status: 401 })
  );
  const executor = await getExecutor("lunomi");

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
