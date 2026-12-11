import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import dns from "node:dns";

import { getExecutor } from "../../open-sse/executors/index.ts";
import { getQwenworkCatalog } from "../../open-sse/services/qwenworkCatalog.ts";
import { getUsageForProvider } from "../../open-sse/services/usage.ts";
import { getAccessToken } from "../../open-sse/services/tokenRefresh.ts";
import { GET as getModels } from "../../src/app/api/providers/[id]/models/route.ts";
import { createProviderConnection, getProviderConnectionById } from "../../src/lib/db/providers.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { setSafeOutboundPinnedFetchTestOverride } from "../../src/shared/network/safeOutboundFetch.ts";

import { pollForToken, requestDeviceCode } from "../../src/lib/oauth/providers.ts";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

test.after(resetDbInstance);

function mockGateway(
  t: test.TestContext,
  handler: (url: URL, init?: RequestInit) => Promise<Response>
) {
  t.mock.method(dns.promises, "lookup", async () => [{ address: "93.184.216.34", family: 4 }]);
  const fetchImpl: typeof fetch = async (input, init) => {
    assert.equal(init?.redirect, "manual");
    return handler(new URL(String(input)), init);
  };
  t.mock.method(globalThis, "fetch", fetchImpl);
  setSafeOutboundPinnedFetchTestOverride(() => fetchImpl);
  t.after(() => setSafeOutboundPinnedFetchTestOverride(undefined));
}

const domain = "acme.vpc.qwenwork.cn";

for (const provider of ["qwenwork", "qwenwork-enterprise"]) {
  test(`${provider} binds device authorization and polling to the same gateway`, async (t) => {
    const enterprise = provider === "qwenwork-enterprise";
    const host = enterprise ? domain : "gateway.qwenwork.cn";
    const requests: URL[] = [];
    mockGateway(t, async (url, init) => {
      requests.push(url);
      assert.equal(url.hostname, host);
      if (url.pathname.endsWith("/poll")) {
        return Response.json({
          token: "device-token",
          refresh_token: "refresh-token",
          user_id: "42",
          expires_in: 3600,
        });
      }
      assert.equal(new Headers(init?.headers).get("authorization"), "Bearer device-token");
      return Response.json({ data: { user: { email: "account@example.com", name: "Account" } } });
    });

    const device = await requestDeviceCode(
      provider,
      null,
      enterprise ? { enterpriseDomain: `https://${domain}/` } : null
    );
    const verification = new URL(device.verification_uri_complete);
    assert.equal(verification.hostname, host);
    assert.equal(
      verification.searchParams.get("redirect_uri"),
      enterprise ? null : "qwenwork-cn://"
    );
    assert.ok(verification.searchParams.get("client_id"));
    assert.equal(
      verification.searchParams.get("challenge"),
      createHash("sha256").update(device.codeVerifier).digest("base64url")
    );

    const result = await pollForToken(provider, device.device_code, device.codeVerifier, {
      enterpriseDomain: "other.example.com",
    });
    assert.ok(result.success && "tokens" in result);
    assert.equal(result.tokens.accessToken, "device-token");
    assert.equal(result.tokens.providerSpecificData.userId, "42");
    assert.equal(
      result.tokens.providerSpecificData.enterpriseHost,
      enterprise ? domain : undefined
    );
    assert.deepEqual(
      requests.map((url) => url.pathname),
      ["/api/v1/deviceToken/poll", "/api/v1/adapter/user/account-context"]
    );
  });
}

for (const provider of ["qwenwork", "qwenwork-enterprise"]) {
  test(`${provider} rotates the device token at its own gateway`, async (t) => {
    const host = provider === "qwenwork" ? "gateway.qwenwork.cn" : domain;
    let hits = 0;
    mockGateway(t, async (url, init) => {
      hits++;
      assert.equal(url.href, `https://${host}/api/v1/deviceToken/refresh`);
      assert.deepEqual(JSON.parse(String(init?.body)), {
        refresh_token: "old-refresh",
        target: "c",
      });
      return Response.json({ token: "rotated", refresh_token: "next-refresh", expires_in: 600 });
    });
    const result = await getAccessToken(
      provider,
      { refreshToken: "old-refresh", providerSpecificData: { enterpriseHost: domain } },
      null
    );
    assert.ok(result && "accessToken" in result);
    assert.equal(result.accessToken, "rotated");
    assert.equal(result?.refreshToken, "next-refresh");
    assert.equal(hits, 1);
  });

  test(`${provider} discovers only its qwork catalog`, async (t) => {
    const host = provider === "qwenwork" ? "gateway.qwenwork.cn" : domain;
    mockGateway(t, async (url, init) => {
      assert.equal(url.href, `https://${host}/algo/api/v2/model/list`);
      const headers = new Headers(init?.headers);
      assert.equal(headers.get("cosy-scene"), "qwork");
      assert.equal(headers.get("cosy-clienttype"), "6");
      assert.match(headers.get("authorization") ?? "", /^Bearer COSY\./);
      return Response.json({
        chat: [{ key: "other-edition" }],
        qwork: [
          { key: "auto" },
          { key: "qwen4-max", display_name: "Qwen4-Max", max_input_tokens: 131072 },
        ],
      });
    });
    const { id } = await createProviderConnection({
      provider,
      authType: "oauth",
      accessToken: "catalog-token",
      email: `${provider}@example.com`,
      providerSpecificData: { enterpriseHost: domain, userId: "42", machineId: "test-machine" },
    });
    const response = await getModels(
      new Request(`http://localhost/api/providers/${id}/models?refresh=true`),
      { params: { id: String(id) } }
    );
    const payload = await response.json();
    assert.equal(response.status, 200, JSON.stringify(payload));
    assert.deepEqual(
      payload.models.map((model: { id: string }) => model.id),
      ["qwen4-max"]
    );
  });
}

test("enterprise OAuth identity keeps the same email separate between deployments", async () => {
  const input = {
    provider: "qwenwork-enterprise",
    authType: "oauth",
    email: "tenant-test@example.com",
  };
  const account = (enterpriseHost: string, accessToken: string) =>
    createProviderConnection({
      ...input,
      accessToken,
      providerSpecificData: { userId: "same-id", enterpriseHost },
    });
  const first = await account(domain, "token-one");
  const second = await account("other.example.com", "token-two");
  const firstAgain = await account(domain, "token-three");
  assert.notEqual(first.id, second.id);
  assert.equal(first.id, firstAgain.id);
});

test("enterprise credentials fail closed when the stored hostname is missing and redirects are refused", async (t) => {
  let hits = 0;
  mockGateway(t, async (url) => {
    hits++;
    assert.equal(url.hostname, domain);
    return new Response(null, { status: 307, headers: { Location: "https://other.example.com" } });
  });
  const provider = "qwenwork-enterprise";
  const credentials = { refreshToken: "redirect-refresh" };
  assert.equal(await getAccessToken(provider, credentials, null), null);
  assert.equal(hits, 0);
  assert.equal(
    await getAccessToken(
      provider,
      { ...credentials, providerSpecificData: { enterpriseHost: domain } },
      null
    ),
    null
  );
  assert.equal(hits, 1);
});

test("enterprise rotation cannot reuse an identical token from another deployment", async (t) => {
  const requests: string[] = [];
  mockGateway(t, async (url) => {
    requests.push(url.hostname);
    return Response.json({
      token: `token-${url.hostname}`,
      refresh_token: `refresh-${url.hostname}`,
    });
  });
  const refreshAt = (enterpriseHost: string) =>
    getAccessToken(
      "qwenwork-enterprise",
      {
        refreshToken: "shared-test-token",
        providerSpecificData: { enterpriseHost },
      },
      null
    );
  const first = await refreshAt(domain);
  const second = await refreshAt("other.example.com");
  assert.ok(first && "accessToken" in first);
  assert.ok(second && "accessToken" in second);
  assert.equal(first.accessToken, `token-${domain}`);
  assert.equal(second.accessToken, "token-other.example.com");
  assert.deepEqual(requests, [domain, "other.example.com"]);
});

test("enterprise OAuth rejects invalid hostnames and DNS pointing to private addresses", async (t) => {
  const provider = "qwenwork-enterprise";
  for (const host of [
    "",
    "http://example.com",
    "https://example.com:443",
    "example.com/path",
    "127.0.0.1",
    "demo.internal",
  ]) {
    await assert.rejects(
      requestDeviceCode(provider, null, { enterpriseDomain: host }),
      /valid HTTPS enterprise hostname/
    );
  }
  let hits = 0;
  mockGateway(t, async () => {
    hits++;
    return new Response();
  });
  t.mock.method(dns.promises, "lookup", async () => [{ address: "127.0.0.1", family: 4 }]);
  const device = await requestDeviceCode(provider, null, { enterpriseDomain: domain });
  const result = await pollForToken(provider, device.device_code, device.codeVerifier, undefined);
  assert.equal(result.success, false);
  assert.equal(hits, 0);
});

test("enterprise catalog falls back on 503 while other errors stay visible", async (t) => {
  let responseStatus = 503;
  mockGateway(t, async (url) => {
    assert.equal(url.hostname, domain);
    return new Response(null, { status: responseStatus });
  });
  const provider = "qwenwork-enterprise";
  const credentials = {
    accessToken: "unavailable-token",
    providerSpecificData: { enterpriseHost: domain, userId: "42", machineId: "device-42" },
  };
  const fallback = await getQwenworkCatalog(provider, credentials, { force: true });
  assert.equal(fallback?.source, "local_catalog");
  assert.deepEqual(
    fallback?.configs.map((model) => model.key),
    ["flash", "pro", "qwen3.8-max-preview"]
  );
  responseStatus = 500;
  assert.equal(await getQwenworkCatalog(provider, credentials, { force: true }), null);
});

test("catalog cache serves the same token and refetches after a token rotation", async (t) => {
  let listCalls = 0;
  mockGateway(t, async (url) => {
    assert.equal(url.hostname, domain);
    listCalls += 1;
    return Response.json({ qwork: [{ key: "qwen4-max", display_name: "Qwen4-Max" }] });
  });
  const provider = "qwenwork-enterprise";
  const account = {
    connectionId: "conn-cache-rotation",
    providerSpecificData: { enterpriseHost: domain, userId: "77", machineId: "device-77" },
  };
  const first = await getQwenworkCatalog(provider, { ...account, accessToken: "token-a" });
  assert.deepEqual(
    first?.configs.map((model) => model.key),
    ["qwen4-max"]
  );
  await getQwenworkCatalog(provider, { ...account, accessToken: "token-a" });
  assert.equal(listCalls, 1, "the same token is served from the cache");
  await getQwenworkCatalog(provider, { ...account, accessToken: "token-b" });
  assert.equal(listCalls, 2, "a rotated token never reads the previous token's entry");
  await getQwenworkCatalog(provider, { ...account, accessToken: "token-b" });
  assert.equal(listCalls, 2, "the rotated token's catalog is cached in turn");
});

test("enterprise QwenWork chat signs JSON and normalizes gateway SSE", async (t) => {
  const paths: string[] = [];
  mockGateway(t, async (url, init) => {
    assert.equal(url.hostname, domain);
    paths.push(url.pathname);
    if (url.pathname.endsWith("/model/list")) {
      return Response.json({ qwork: [{ key: "qwen4-max", display_name: "Qwen4-Max" }] });
    }
    assert.equal(url.pathname, "/algo/api/v2/service/pro/sse/agent_chat_generation");
    const wire = String(init?.body);
    const payload = JSON.parse(wire);
    assert.equal(payload.model_config.key, "qwen4-max");
    assert.equal(payload.system, "System instruction");
    assert.equal(payload.chat_context.text, "Hello");
    assert.equal(
      new Headers(init?.headers).get("cosy-bodylength"),
      String(Buffer.byteLength(wire))
    );
    const chunk = (body: unknown) => `data: ${JSON.stringify({ statusCodeValue: 200, body })}\n\n`;
    return new Response(
      chunk(JSON.stringify({ choices: [{ delta: { content: "Hi" } }] })) +
        chunk({ choices: [{ delta: { finish_reason: "stop" } }] }) +
        chunk("[DONE]")
    );
  });
  const executor = await getExecutor("qwenwork-enterprise");
  const result = await executor.execute({
    model: "qwen4-max",
    body: {
      messages: [
        { role: "system", content: "System instruction" },
        { role: "user", content: "Hello" },
      ],
    },
    stream: true,
    credentials: {
      accessToken: "chat-token",
      providerSpecificData: { enterpriseHost: domain, userId: "42", machineId: "chat-machine" },
    },
  });
  const response = result instanceof Response ? result : result.response;
  assert.equal(response.status, 200);
  const stream = await response.text();
  assert.match(stream, /"content":"Hi"/);
  assert.match(stream, /"finish_reason":"stop"/);
  assert.match(stream, /data: \[DONE\]/);
  assert.equal(paths.length, 2);
});

test("enterprise quota sends the device token to the account deployment", async (t) => {
  mockGateway(t, async (url, init) => {
    assert.equal(url.hostname, domain);
    assert.equal(new Headers(init?.headers).get("authorization"), "Bearer quota-token");
    return Response.json({
      data: { plan: { name: "Team" }, quota: { total: 100, used: 35, remaining: 65 } },
    });
  });
  assert.deepEqual(
    await getUsageForProvider({
      provider: "qwenwork-enterprise",
      accessToken: "quota-token",
      providerSpecificData: { enterpriseHost: domain },
    }),
    {
      plan: "Team",
      quotas: { Credits: { used: 35, total: 100, remaining: 65, resetAt: null, unlimited: false } },
    }
  );
});

test("the management OAuth route persists the hostname from the enterprise device grant", async (t) => {
  const { GET, POST } = await import("../../src/app/api/oauth/[provider]/[action]/route.ts");
  const provider = "qwenwork-enterprise";
  const context = (action: string) => ({ params: Promise.resolve({ provider, action }) });
  const route = `http://localhost/api/oauth/${provider}`;
  mockGateway(t, async (url) => {
    assert.equal(url.hostname, domain);
    return url.pathname.endsWith("/poll")
      ? Response.json({
          token: "route-access-token",
          refresh_token: "route-refresh-token",
          user_id: "route-user",
        })
      : Response.json({ data: { user: { email: "route-user@example.com" } } });
  });
  const invalid = await GET(
    await makeManagementSessionRequest(`${route}/device-code?domain=127.0.0.1`),
    context("device-code")
  );
  assert.equal(invalid.status, 400);
  const device = await GET(
    await makeManagementSessionRequest(`${route}/device-code?domain=${domain}`),
    context("device-code")
  );
  assert.equal(device.status, 200);
  const { device_code, codeVerifier } = await device.json();
  const complete = await POST(
    await makeManagementSessionRequest(`${route}/poll`, {
      method: "POST",
      body: {
        deviceCode: device_code,
        codeVerifier,
        extraData: { enterpriseDomain: "other.example.com" },
      },
    }),
    context("poll")
  );
  const payload = await complete.json();
  assert.equal(complete.status, 200, JSON.stringify(payload));
  assert.equal(payload.success, true, JSON.stringify(payload));
  const persisted = await getProviderConnectionById(payload.connection.id);
  assert.equal(persisted?.providerSpecificData?.enterpriseHost, domain);
  assert.equal(persisted?.accessToken, "route-access-token");
});
