import assert from "node:assert/strict";
import test, { after } from "node:test";
import { getRegistryEntry } from "../../open-sse/config/providerRegistry.ts";
import { getExecutor } from "../../open-sse/executors/index.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { APIKEY_PROVIDERS, resolveProviderId } from "../../src/shared/constants/providers.ts";

const VALID_KEY = "cgw-sk-valid-test-key";
const INVALID_KEY = "cgw-sk-invalid-test-key";
const ACCOUNT_URL = "https://cloudgpu.app/v1/gpu/account";
const MODELS_URL = "https://cloudgpu.app/v1/models";
const CHAT_URL = "https://cloudgpu.app/v1/chat/completions";

after(() => resetDbInstance());

test("CloudGPU rejects an invalid key even when its model catalog is public", async (t) => {
  const requests: Array<{ url: string; method: string; authorization: string | null }> = [];
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    const authorization = new Headers(init.headers).get("authorization");
    requests.push({ url, method: init.method ?? "GET", authorization });

    if (url === MODELS_URL) return Response.json({ data: [{ id: "kimi-k3" }] });
    assert.equal(url, ACCOUNT_URL);
    if (authorization === `Bearer ${VALID_KEY}`) return Response.json({ balance_usd: 0 });
    return Response.json({ error: { message: "Unknown API key" } }, { status: 401 });
  });

  const rejected = await validateProviderApiKey({ provider: "cloudgpu", apiKey: INVALID_KEY });
  assert.equal(rejected.valid, false);
  assert.equal(rejected.error, "Invalid API key");

  const accepted = await validateProviderApiKey({ provider: "cgpu", apiKey: VALID_KEY });
  assert.equal(accepted.valid, true, JSON.stringify(accepted));
  assert.deepEqual(requests, [
    { url: ACCOUNT_URL, method: "GET", authorization: `Bearer ${INVALID_KEY}` },
    { url: ACCOUNT_URL, method: "GET", authorization: `Bearer ${VALID_KEY}` },
  ]);
});

test("CloudGPU is registered as an API-key provider with six seed models", () => {
  assert.equal(resolveProviderId("cgpu"), "cloudgpu");
  assert.equal(APIKEY_PROVIDERS.cloudgpu?.alias, "cgpu");
  assert.deepEqual(
    getRegistryEntry("cgpu")?.models.map(({ id }) => id),
    ["deepseek-v4.1-flash", "deepseek-v4-pro", "kimi-k3", "kimi-k2.7-code", "glm-5.2", "minimax-m3"]
  );
});

test("CloudGPU sends chat completions with Bearer credentials", async (t) => {
  const model = "kimi-k3";
  const messages = [{ role: "user", content: "Hello" }];
  const request = t.mock.method(globalThis, "fetch", async (_url: string, _init: RequestInit) =>
    Response.json({ id: "chatcmpl-test", choices: [{ message: { content: "Hi" } }] })
  );
  const executor = await getExecutor("cloudgpu");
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
