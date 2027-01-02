import test from "node:test";
import assert from "node:assert/strict";
import { getExecutor } from "../../open-sse/executors/index.ts";
import {
  clearFreeWindowState,
  recordFreeWindowAttempt,
  resolveAccountKey,
} from "../../open-sse/services/openrouterFreeWindow.ts";
import { getQuotaFetcher } from "../../open-sse/services/quotaPreflight.ts";
import { getUsageForProvider, USAGE_FETCHER_PROVIDERS } from "../../open-sse/services/usage.ts";
import { FIXED_ADDRESS, usesCustomAddress } from "../../open-sse/services/usage/customAddress.ts";
import { registerQuotaFetchers } from "../../src/instrumentation-node.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

const GATEWAY = "gateway.example.net";
const keyOf = (label: string) => `sk-usage-test-${label}-end`;

/** Every request made during the test: where it went and which key it carried. */
const sent: Array<{ host: string; content: string }> = [];

globalThis.fetch = async (input, init) => {
  const url = input instanceof Request ? input.url : String(input);
  const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : {}));
  const body = typeof init?.body === "string" ? init.body : "";
  sent.push({
    host: new URL(url).hostname,
    content: `${url} ${JSON.stringify([...headers])} ${body}`,
  });
  return Response.json({}, { status: 401 });
};

const hostsThatReceived = (key: string) => [
  ...new Set(sent.filter(({ content }) => content.includes(key)).map(({ host }) => host)),
];

function connectionFor(
  provider: string,
  key: string,
  baseUrl: string,
  consoleCredential: Record<string, string> = {}
) {
  return {
    id: `usage-test-${key}`,
    provider,
    apiKey: key,
    accessToken: key,
    providerSpecificData: { baseUrl, ...consoleCredential },
  };
}

/** Reads the balance the way the usage page and the routing check do. */
async function readBalance(
  provider: string,
  key: string,
  baseUrl: string,
  consoleCredential?: Record<string, string>
): Promise<void> {
  const connection = connectionFor(provider, key, baseUrl, consoleCredential);
  await getUsageForProvider(connection, { forceRefresh: true }).catch(() => null);
  await getQuotaFetcher(provider)?.(`${connection.id}-routing`, connection).catch(() => null);
}

async function sendsRequestsToTheGateway(provider: string): Promise<boolean> {
  const connection = connectionFor(provider, "unused", `https://${GATEWAY}/v1`);
  try {
    const executor = await getExecutor(provider);
    return new URL(executor.buildUrl("model", false, 0, connection)).hostname === GATEWAY;
  } catch {
    return false;
  }
}

test.before(registerQuotaFetchers);
test.after(() => resetDbInstance());

test("a connection with its own address asks the provider for no balance", async () => {
  const providers: string[] = [];
  for (const provider of USAGE_FETCHER_PROVIDERS) {
    if (await sendsRequestsToTheGateway(provider)) providers.push(provider);
  }
  assert.ok(providers.length > 40, `only ${providers.length} providers follow the address`);

  await Promise.all(
    providers.map((provider) => readBalance(provider, keyOf(provider), `https://${GATEWAY}/v1`))
  );

  const elsewhere = providers.flatMap((provider) =>
    hostsThatReceived(keyOf(provider))
      .filter((host) => host !== GATEWAY)
      .map((host) => `${provider} -> ${host}`)
  );
  assert.deepEqual(elsewhere, []);
});

test("the usage page says why the balance is not shown", async () => {
  const usage = await getUsageForProvider(
    connectionFor("mistral", keyOf("message"), `https://${GATEWAY}/v1`)
  );
  assert.match(String(Reflect.get(usage, "message")), /uses its own address/);
});

test("a self-hosted instance keeps its own message", async () => {
  for (const provider of ["firecrawl", "tavily-search"]) {
    const usage = await getUsageForProvider(
      connectionFor(provider, keyOf(`self-${provider}`), `https://${GATEWAY}`)
    );
    assert.match(String(Reflect.get(usage, "message")), /self-hosted/, provider);
  }
});

test("an address of the provider itself keeps the balance", async () => {
  const cases: Array<[string, string, string]> = [
    ["mistral", "https://api.mistral.ai/v1", "api.mistral.ai"],
    ["glm", "https://open.bigmodel.cn/api/paas/v4", "api.z.ai"],
    ["minimax", "https://www.minimax.io/v1", "www.minimax.io"],
    ["jina-ai", "https://api.jina.ai/v1", "dash.jina.ai"],
    ["deepseek", "https://API.DeepSeek.com:443/v1", "api.deepseek.com"],
    ["openrouter", "https://openrouter.ai/api/v1", "openrouter.ai"],
    ["kimi-coding-apikey", "https://api.kimi.ai/coding/v1", "api.kimi.ai"],
    ["moonshot", "https://api.moonshot.cn/v1", "api.moonshot.cn"],
  ];
  for (const [provider, baseUrl, host] of cases) {
    const key = keyOf(`own-${provider}`);
    await readBalance(provider, key, baseUrl);
    assert.ok(hostsThatReceived(key).includes(host), `${provider} did not read ${host}`);
  }
});

test("a console credential reads the balance, and the connection's key stays home", async () => {
  const cases: Array<[string, string, string]> = [
    ["agentrouter", "consoleApiKey", "agentrouter.org"],
    ["qwen-cloud-token-plan", "consoleApiKey", "modelstudio.console.alibabacloud.com"],
    ["volcengine-agent-plan", "volcConsoleCookie", "console.volcengine.com"],
    ["volcengine-coding-plan", "volcConsoleCookie", "console.volcengine.com"],
    ["qwen-cloud-token-plan", "alibabaConsoleCookie", "modelstudio.console.alibabacloud.com"],
    ["ollama-cloud", "ollamaCloudCookie", "ollama.com"],
  ];
  for (const [provider, field, host] of cases) {
    const key = keyOf(`own-key-${provider}-${field}`);
    const credential = keyOf(`console-${provider}-${field}`);
    await readBalance(provider, key, `https://${GATEWAY}/v1`, {
      [field]: credential,
      newApiUserId: "7",
    });
    assert.ok(hostsThatReceived(credential).includes(host), `${provider} did not read ${host}`);
    assert.deepEqual(hostsThatReceived(key), [], `${provider} ${field}`);
  }
});

test("a provider on the fixed list never sends a request to the connection's address", async () => {
  for (const provider of FIXED_ADDRESS) {
    const executor = await getExecutor(provider);
    for (const requestEndpointPath of [undefined, "/v1/responses", "/v1/responses/compact"]) {
      const connection = {
        ...connectionFor(provider, "unused", `https://${GATEWAY}/v1`),
        requestEndpointPath,
      };
      const { hostname } = new URL(executor.buildUrl("model", true, 0, connection));
      assert.notEqual(hostname, GATEWAY, `${provider} ${requestEndpointPath}`);
    }
    assert.equal(
      usesCustomAddress(provider, connectionFor(provider, "unused", `https://${GATEWAY}/v1`)),
      false,
      provider
    );
  }
});

test("usesCustomAddress compares sites, not text", () => {
  const custom = (provider: string, baseUrl: unknown) =>
    usesCustomAddress(provider, { providerSpecificData: { baseUrl } });

  for (const baseUrl of [undefined, "", "  ", 1, "https://codestral.mistral.ai/v1"]) {
    assert.equal(custom("mistral", baseUrl), false, String(baseUrl));
  }
  for (const baseUrl of [
    "https://api.mistral.ai.example.net/v1",
    "https://api.mistral.ai@example.net/v1",
    "https://api.mistral.ai\t.example.net/v1",
    "https://example.net/api.mistral.ai",
    "api.mistral.ai/v1",
    "http://127.0.0.1:4000/v1",
    "http://[::1]:4000/v1",
    "http://localhost:4000",
  ]) {
    assert.equal(custom("mistral", baseUrl), true, baseUrl);
  }
  assert.equal(usesCustomAddress("mistral", undefined), false);
  assert.equal(usesCustomAddress(undefined, { providerSpecificData: { baseUrl: "x" } }), false);
});

test("a balance address chosen by the operator is still read", () => {
  const connection = { providerSpecificData: { baseUrl: `https://${GATEWAY}/v1` } };
  for (const [provider, setting] of [
    ["opencode-go", "OMNIROUTE_OPENCODE_QUOTA_URL"],
    ["kilocode", "KILO_API_URL"],
  ]) {
    assert.equal(usesCustomAddress(provider, connection), true, provider);
    process.env[setting] = `https://${GATEWAY}/usage`;
    try {
      assert.equal(usesCustomAddress(provider, connection), false, setting);
    } finally {
      delete process.env[setting];
    }
  }
});

test("the daily limit of OpenRouter's free models does not stop a connection to a gateway", async (t) => {
  t.after(clearFreeWindowState);
  const check = (baseUrl: string) => {
    const connection = {
      ...connectionFor("openrouter", keyOf("free"), baseUrl),
      requestedModel: "vendor/model:free",
    };
    return getQuotaFetcher("openrouter")?.(connection.id, connection);
  };
  const account = connectionFor("openrouter", keyOf("free"), "");
  const accountKey = resolveAccountKey(account.id, account);
  for (let request = 0; request < 50; request++) recordFreeWindowAttempt(accountKey);

  assert.equal((await check("https://openrouter.ai/api/v1"))?.percentUsed, 1);
  assert.equal(await check(`https://${GATEWAY}/v1`), null);
});
