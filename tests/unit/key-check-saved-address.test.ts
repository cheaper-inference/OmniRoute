import test from "node:test";
import assert from "node:assert/strict";

const { REGISTRY } = await import("@omniroute/open-sse/config/providerRegistry.ts");
const { getExecutor } = await import("@omniroute/open-sse/executors/index.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");

const HOST = "gateway.example.com";
const ADDRESS = "https://" + HOST + "/v1";
const KEY = "gateway-key-for-tests";

type Request = { method: string; url: string; authorization: string | null };
type Answer = (request: Request) => Response | null;

const originalFetch = globalThis.fetch;
test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

const json = (status: number, body: unknown = {}) => Response.json(body, { status });

/** The gateway: accepts only KEY, on its model list and on its chat endpoint. */
const gateway: Answer = ({ authorization }) =>
  json(authorization === "Bearer " + KEY ? 200 : 401, { data: [] });

/** Checks a key and returns the verdict with the requests that were made. */
async function check(
  provider: string,
  {
    apiKey = KEY,
    baseUrl,
    answer = gateway,
  }: { apiKey?: string; baseUrl?: string; answer?: Answer }
) {
  const requests: Request[] = [];
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const sent = new Request(input as string, init);
    const request = {
      method: sent.method,
      url: sent.url,
      authorization: sent.headers.get("authorization"),
    };
    requests.push(request);
    return answer(request) ?? json(404);
  }) as typeof fetch;
  const result = await validateProviderApiKey({
    provider,
    apiKey,
    providerSpecificData: baseUrl ? { baseUrl } : {},
  });
  return { result, requests, urls: requests.map(({ url }) => url) };
}

// One provider per way of checking a key: its model list, a separate key endpoint, its own
// validator, and an executor of its own.
for (const provider of ["fireworks", "openrouter", "huggingface", "kie", "byteplus", "inf-code"]) {
  test(provider + ": a key is checked at the address saved in the connection", async () => {
    const accepted = await check(provider, { baseUrl: ADDRESS });
    assert.deepEqual(accepted.urls, [ADDRESS + "/models"]);
    assert.equal(accepted.result.valid, true);

    const refused = await check(provider, { baseUrl: ADDRESS, apiKey: "another-key" });
    assert.deepEqual(refused.urls, [ADDRESS + "/models"]);
    assert.equal(refused.result.valid, false);
    assert.equal(refused.result.error, "Invalid API key");
  });
}

test("an address without a model list is asked at the endpoint that answers the chat", async () => {
  const noList: Answer = (request) => (request.method === "GET" ? json(404) : gateway(request));
  for (const baseUrl of [ADDRESS, "https://" + HOST, "https://" + HOST + "/v1/chat/completions"]) {
    const { result, requests } = await check("fireworks", { baseUrl, answer: noList });
    assert.deepEqual(
      requests.map(({ method, url }) => method + " " + url),
      ["GET " + ADDRESS + "/models", "POST " + ADDRESS + "/chat/completions"]
    );
    assert.equal(result.valid, true);
  }
});

test("a region of the provider with its own accounts checks its own keys", async () => {
  const { result, urls } = await check("agnes", { baseUrl: "https://api.agnes-ai.cn/v1" });
  assert.deepEqual(urls, ["https://api.agnes-ai.cn/v1/models"]);
  assert.equal(result.valid, true);
});

test("the provider's own address keeps the provider's key check", async () => {
  for (const [provider, baseUrl] of [
    ["openrouter", "https://openrouter.ai/api/v1"],
    ["openrouter", "https://eu.openrouter.ai/api/v1"],
    ["huggingface", "https://router.huggingface.co/v1"],
    ["siliconflow", "https://api.siliconflow.com/v1"],
    ["moonshot", "https://api.moonshot.ai/v1"],
  ]) {
    const withDefault = await check(provider, {});
    const withAddress = await check(provider, { baseUrl });
    assert.ok(withDefault.urls.length > 0, provider);
    assert.deepEqual(withAddress.urls, withDefault.urls, provider + " at " + baseUrl);
  }
});

test("a saved address that is not an address is reported, not replaced", async () => {
  const { result, urls } = await check("fireworks", { baseUrl: "gateway.example.com/v1" });
  assert.deepEqual(urls, []);
  assert.equal(result.valid, false);
});

test("every OpenAI-format provider checks a key where it sends the chat", async () => {
  // GigaChat trades its key for a token at a login server, for the chat too.
  const skipped = new Set(["gigachat"]);
  const wrong: string[] = [];
  let checked = 0;
  for (const [provider, entry] of Object.entries(REGISTRY)) {
    if (entry.format !== "openai" || (entry.executor ?? "default") !== "default") continue;
    if (skipped.has(provider)) continue;
    const executor = await getExecutor(provider).catch(() => null);
    if (!executor) continue;
    const chatUrl = executor.buildUrl(entry.models?.[0]?.id ?? "model", true, 0, {
      apiKey: KEY,
      providerSpecificData: { baseUrl: ADDRESS },
    });
    if (new URL(chatUrl).host !== HOST) continue;
    const { requests } = await check(provider, { baseUrl: ADDRESS });
    checked += 1;
    const hosts = [...new Set(requests.map(({ url }) => new URL(url).host))];
    if (hosts.some((host) => host !== HOST)) wrong.push(provider + ": " + hosts.join(", "));
  }
  assert.ok(checked > 200, "only " + checked + " providers were checked");
  assert.deepEqual(wrong, []);
});
