import assert from "node:assert/strict";
import test, { after } from "node:test";
import { getRegistryEntry } from "../../open-sse/config/providerRegistry.ts";
import { getExecutor } from "../../open-sse/executors/index.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { APIKEY_PROVIDERS, resolveProviderId } from "../../src/shared/constants/providers.ts";

const VALID_KEY = "gm_live_valid_test_key";
const INVALID_KEY = "gm_live_invalid_test_key";
const USAGE_URL = "https://genmagic.co/api/v1/usage";
const MODELS_URL = "https://genmagic.co/api/v1/models?category=text";
const CHAT_URL = "https://genmagic.co/api/v1/chat/completions";

after(() => resetDbInstance());

test("GenMagic rejects an invalid key even when its model catalog is public", async (t) => {
  const requests: Array<{ url: string; method: string; authorization: string | null }> = [];
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    const authorization = new Headers(init.headers).get("authorization");
    requests.push({ url, method: init.method ?? "GET", authorization });

    if (url === MODELS_URL) return Response.json({ data: [{ id: "deepseek/deepseek-v3.2" }] });
    assert.equal(url, USAGE_URL);
    if (authorization === `Bearer ${VALID_KEY}`) return Response.json({ balance_usd: 10 });
    return Response.json({ error: { message: "Invalid API key" } }, { status: 401 });
  });

  const rejected = await validateProviderApiKey({ provider: "genmagic", apiKey: INVALID_KEY });
  assert.equal(rejected.valid, false);
  assert.equal(rejected.error, "Invalid API key");

  const accepted = await validateProviderApiKey({ provider: "genmagic", apiKey: VALID_KEY });
  assert.equal(accepted.valid, true, JSON.stringify(accepted));
  assert.deepEqual(requests, [
    { url: USAGE_URL, method: "GET", authorization: `Bearer ${INVALID_KEY}` },
    { url: USAGE_URL, method: "GET", authorization: `Bearer ${VALID_KEY}` },
  ]);
});

test("GenMagic is registered as a passthrough API-key gateway provider", () => {
  assert.equal(resolveProviderId("genmagic"), "genmagic");
  assert.equal(APIKEY_PROVIDERS.genmagic?.alias, "genmagic");
  const entry = getRegistryEntry("genmagic");
  assert.equal(entry?.passthroughModels, true);
  assert.equal(entry?.modelsUrl, MODELS_URL);
});

test("GenMagic sends chat completions with Bearer credentials", async (t) => {
  const model = "deepseek/deepseek-v3.2";
  const messages = [{ role: "user", content: "Hello" }];
  const request = t.mock.method(globalThis, "fetch", async (_url: string, _init: RequestInit) =>
    Response.json({ id: "chatcmpl-test", choices: [{ message: { content: "Hi" } }] })
  );
  const executor = await getExecutor("genmagic");
  const result = await executor.execute({
    model,
    body: { model, messages },
    stream: false,
    credentials: { apiKey: VALID_KEY },
  });

  assert.ok("response" in result);
  assert.equal(result.response.status, 200);
  assert.equal(request.mock.callCount(), 1);
  const [url, options] = request.mock.calls[0].arguments;
  assert.equal(url, CHAT_URL);
  assert.equal(options.method, "POST");
  assert.equal(new Headers(options.headers).get("authorization"), `Bearer ${VALID_KEY}`);
  assert.equal(JSON.parse(String(options.body)).model, model);
});

test("GenMagic preserves valid credentials when usage lookup returns 429", async (t) => {
  t.mock.method(globalThis, "fetch", async (url: string) => {
    assert.equal(url, USAGE_URL);
    return Response.json({ error: { message: "Rate limit exceeded" } }, { status: 429 });
  });

  const result = await validateProviderApiKey({ provider: "genmagic", apiKey: VALID_KEY });
  assert.equal(result.valid, true, JSON.stringify(result));
  assert.equal(result.error, null);
  assert.match(String((result as { warning?: string }).warning ?? ""), /429|rate limited/i);
});
