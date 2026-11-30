import assert from "node:assert/strict";
import test from "node:test";

import { KiroExecutor } from "../../open-sse/executors/kiro.ts";
import { opaqueTokenFingerprint } from "../../open-sse/utils/opaqueTokenFingerprint.ts";
import {
  clearKiroModelCache,
  fetchKiroAvailableModels,
} from "../../open-sse/services/kiroModels.ts";
import { discoverKiroProfileArnAcrossRegions } from "../../open-sse/services/kiroRegion.ts";
import { buildProviderHeaders } from "../../open-sse/services/provider.ts";
import { discoverKiroProfileArn, getKiroUsage } from "../../open-sse/services/usage/kiro.ts";
import {
  __getDispatcherOptionsForTest,
  __getProxyDispatcherOptionsForTest,
} from "../../open-sse/utils/proxyDispatcher.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { KiroService } from "../../src/lib/oauth/services/kiro.ts";
import { validateKiroApiKeyRuntimeProbe } from "../../src/lib/providers/validation/kiro.ts";

const account = {
  authMethod: "idc",
  clientId: "example-kiro-client",
  profileArn: "arn:aws:codewhisperer:eu-central-1:123456789012:profile/test",
};
const accessToken = "example-access-token";
const apiKey = "example-api-key";

test.after(() => resetDbInstance());

function identityMatches(
  headersInit: HeadersInit | undefined,
  seed: string,
  client: "streaming" | "runtime"
): boolean {
  const headers = new Headers(headersInit);
  const machineId = opaqueTokenFingerprint(seed);
  const identity = `KiroIDE-1.4.154-${machineId}`;
  const metrics = client === "streaming" ? "E" : "N,E";
  const agent = headers.get("user-agent") ?? "";
  return (
    headers.get("x-amz-user-agent") === `aws-sdk-js/1.0.0 ${identity}` &&
    agent.startsWith("aws-sdk-js/1.0.0 ua/2.1 ") &&
    agent.endsWith(`api/codewhisperer${client}#1.0.0 m/${metrics} ${identity}`) &&
    !agent.includes(seed) &&
    !agent.includes(accessToken)
  );
}

function outdatedClient(): Response {
  return Response.json({ message: "This version of Kiro is no longer supported" }, { status: 400 });
}

test("inference and translator send the streaming identity for the authenticated account", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (_url, init?: RequestInit) => {
    if (!identityMatches(init?.headers, account.clientId, "streaming")) return outdatedClient();
    const headers = new Headers(init?.headers);
    assert.equal(headers.get("authorization"), `Bearer ${accessToken}`);
    assert.equal(headers.get("tokentype"), null);
    return new Response(new Uint8Array());
  });
  const credentials = { accessToken, providerSpecificData: account };
  const executor = new KiroExecutor();
  const result = await executor.execute({ model: "auto", body: {}, stream: true, credentials });
  assert.equal(result.response.status, 200);
  await result.response.body?.cancel();
  assert.equal(fetchMock.mock.callCount(), 1);
  assert.equal(
    identityMatches(buildProviderHeaders("kiro", credentials), account.clientId, "streaming"),
    true
  );
  assert.equal(
    identityMatches(
      executor.buildHeaders({ ...credentials, accessToken: "rotated" }),
      account.clientId,
      "streaming"
    ),
    true
  );
});

test("the live catalog advertises the runtime identity", async (t) => {
  t.after(clearKiroModelCache);
  const fetchImpl: typeof fetch = async (_url, init) => {
    if (!identityMatches(init?.headers, account.clientId, "runtime")) return outdatedClient();
    return Response.json({ models: [{ modelId: "auto", modelName: "Auto" }] });
  };
  const result = await fetchKiroAvailableModels({
    accessToken,
    providerSpecificData: account,
    fetchImpl,
  });
  assert.equal(result.source, "api");
  assert.equal(result.models[0].id, "auto");
});

test("all three quota attempts carry the runtime identity and the external IdP token type", async (t) => {
  let accepted = 0;
  const fetchMock = t.mock.method(globalThis, "fetch", async (_url, init?: RequestInit) => {
    if (!identityMatches(init?.headers, account.clientId, "runtime")) return outdatedClient();
    const headers = new Headers(init?.headers);
    assert.equal(headers.get("authorization"), `Bearer ${accessToken}`);
    assert.equal(headers.get("tokentype"), "EXTERNAL_IDP");
    accepted += 1;
    if (accepted < 3) return new Response(null, { status: 404 });
    return Response.json({
      usageBreakdownList: [{ resourceType: "CREDIT", usageLimitWithPrecision: 50 }],
    });
  });
  const result = await getKiroUsage(accessToken, { ...account, authMethod: "external_idp" });
  assert.equal(fetchMock.mock.callCount(), 3);
  assert.equal(accepted, 3);
  assert.ok("quotas" in result);
  assert.deepEqual(result.quotas, {
    credit: { used: 0, total: 50, remaining: 50, resetAt: null, unlimited: false },
  });
});

test("API-key validation and inference use the key identity even when a profile is known", async (t) => {
  const operations: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: string, init?: RequestInit) => {
    const path = new URL(input).pathname;
    const client = path === "/generateAssistantResponse" ? "streaming" : "runtime";
    if (!identityMatches(init?.headers, apiKey, client)) return outdatedClient();
    const headers = new Headers(init?.headers);
    assert.equal(headers.get("authorization"), `Bearer ${apiKey}`);
    assert.equal(headers.get("tokentype"), "API_KEY");
    operations.push(path);
    return Response.json({ profiles: [{ arn: account.profileArn }] });
  });
  const credential = await new KiroService().validateApiKey(apiKey, "eu-central-1");
  assert.equal(credential.profileArn, account.profileArn);
  const probe = await validateKiroApiKeyRuntimeProbe({
    apiKey,
    region: credential.region,
    profileArn: credential.profileArn,
  });
  assert.equal(probe.method, "kiro_generate_assistant_response");
  assert.deepEqual(operations, ["/ListAvailableModels", "/", "/generateAssistantResponse"]);
  const executor = new KiroExecutor();
  for (const key of [{ accessToken: apiKey }, { apiKey }]) {
    const headers = executor.buildHeaders({
      ...key,
      providerSpecificData: { ...account, authMethod: "api_key" },
    });
    assert.equal(identityMatches(headers, apiKey, "streaming"), true);
  }
});

test("both profile discovery paths advertise the runtime identity", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (_url, init?: RequestInit) => {
    if (!identityMatches(init?.headers, accessToken, "runtime")) return outdatedClient();
    return Response.json({ profiles: [{ arn: account.profileArn }] });
  });
  const acrossRegions = await discoverKiroProfileArnAcrossRegions(accessToken, "eu-central-1");
  const regional = await discoverKiroProfileArn(
    accessToken,
    "https://q.eu-central-1.amazonaws.com",
    "eu-central-1"
  );
  assert.equal(acrossRegions, account.profileArn);
  assert.equal(regional, account.profileArn);
  assert.equal(fetchMock.mock.callCount(), 2);
});

test("direct and proxied requests use the TLS library's curve and certificate defaults", () => {
  const direct = __getDispatcherOptionsForTest("oidc.us-east-1.amazonaws.com");
  const proxied = __getProxyDispatcherOptionsForTest({});
  for (const options of [direct.connect, proxied.requestTls, proxied.proxyTls]) {
    assert.ok(options);
    assert.equal(Object.hasOwn(options, "ecdhCurve"), false);
    assert.equal(Object.hasOwn(options, "rejectUnauthorized"), false);
  }
});
