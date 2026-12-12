// Opaque Codex access tokens (prefix at-) are validated with the account whoami
// endpoint before a connection is stored. A rejected token must not be persisted
// or echoed, and a stored token must not enter the OAuth refresh exchange.

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-codex-opaque-pat-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.CODEX_CLIENT_VERSION = "0.165.0";

const WHOAMI_URL = "https://auth.openai.com/api/accounts/v1/user-auth-credential/whoami";
const OAUTH_TOKEN_URL = "https://auth.openai.com/oauth/token";
const PAT = "at-opaque-pat-secret-value-2985";

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const importTokenRoute = await import("../../src/app/api/oauth/codex/import-token/route.ts");
const importRoute = await import("../../src/app/api/oauth/codex/import/route.ts");
const { CodexExecutor } = await import("../../open-sse/executors/codex.ts");
const discovery = await import("../../src/app/api/providers/[id]/models/discovery/codex.ts");
const usage = await import("../../open-sse/services/usage/codex.ts");
const resetCredits = await import("../../src/lib/usage/codexResetCredits.ts");
const providerLimits = await import("../../src/lib/usage/providerLimits.ts");

type FetchCall = { url: string; init: RequestInit | undefined };

function whoamiBody(email: string | null) {
  return {
    email,
    chatgpt_user_id: "user-pat-1",
    chatgpt_account_id: "acct-pat-1",
    chatgpt_plan_type: "enterprise",
    chatgpt_account_is_fedramp: true,
  };
}

function headerRecord(headers: RequestInit["headers"]): Record<string, string> {
  if (!headers) return {};
  if (headers instanceof Headers) return Object.fromEntries(headers.entries());
  if (Array.isArray(headers)) return Object.fromEntries(headers);
  return headers;
}

async function withFetch(
  impl: (url: string, init: RequestInit | undefined, calls: FetchCall[]) => Promise<Response>,
  fn: (calls: FetchCall[]) => Promise<void>
) {
  const calls: FetchCall[] = [];
  const original = globalThis.fetch;
  const logs: string[] = [];
  const originalError = console.error;
  const originalWarn = console.warn;
  const pushLog = (...args: unknown[]) => {
    logs.push(args.map((arg) => (typeof arg === "string" ? arg : JSON.stringify(arg))).join(" "));
  };
  console.error = pushLog;
  console.warn = pushLog;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url =
      typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
    calls.push({ url, init });
    return impl(url, init, calls);
  }) as typeof fetch;
  try {
    await fn(calls);
    assert.equal(
      logs.join("\n").includes(PAT),
      false,
      "logs must not contain the raw access token"
    );
  } finally {
    globalThis.fetch = original;
    console.error = originalError;
    console.warn = originalWarn;
  }
}

function oauthTokenCalls(calls: FetchCall[]) {
  return calls.filter((call) => call.url.startsWith(OAUTH_TOKEN_URL));
}

test.before(async () => {
  await settingsDb.updateSettings({ requireLogin: false });
});

test.after(async () => {
  usage.setCodexUsageFetchForTests(null);
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function postImportToken(body: unknown) {
  const request = new Request("http://localhost:20128/api/oauth/codex/import-token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const response = await importTokenRoute.POST(request);
  return { status: response.status, body: await response.json() };
}

test("opaque PAT import stores whoami identity and does not refresh", async () => {
  await withFetch(
    async (url, init) => {
      assert.equal(url, WHOAMI_URL);
      assert.equal(init?.method ?? "GET", "GET");
      assert.equal(headerRecord(init?.headers).Authorization, `Bearer ${PAT}`);
      return Response.json(whoamiBody("pat-user@example.com"));
    },
    async (calls) => {
      const before = await providersDb.getProviderConnections({ provider: "codex" });
      const { status, body } = await postImportToken({ accessToken: PAT });
      assert.equal(status, 200);
      assert.equal(JSON.stringify(body).includes(PAT), false);
      assert.equal(oauthTokenCalls(calls).length, 0);

      const rows = await providersDb.getProviderConnections({ provider: "codex" });
      assert.equal(rows.length, before.length + 1);
      const created = rows.find((row) => row.id === body.connection.id);
      assert.equal(created?.authType, "access_token");
      assert.equal(created?.email, "pat-user@example.com");
      assert.equal(created?.refreshToken ?? null, null);
      const data = created?.providerSpecificData as Record<string, unknown>;
      assert.equal(data.authMethod, "personal_access_token");
      assert.equal(data.chatgptUserId, "user-pat-1");
      assert.equal(data.chatgptAccountId, "acct-pat-1");
      assert.equal(data.workspaceId, "acct-pat-1");
      assert.equal(data.chatgptPlanType, "enterprise");
      assert.equal(data.chatgptAccountIsFedramp, true);
    }
  );
});

test("opaque PAT import accepts a whoami payload without an email", async () => {
  await withFetch(
    async () => Response.json(whoamiBody(null)),
    async () => {
      const { status, body } = await postImportToken({ accessToken: PAT });
      assert.equal(status, 200);
      assert.equal(JSON.stringify(body).includes(PAT), false);
      const created = (await providersDb.getProviderConnections({ provider: "codex" })).find(
        (row) => row.id === body.connection.id
      );
      assert.ok(!created?.email);
      assert.equal(created?.name, "user-pat-1");
      assert.equal(
        (created?.providerSpecificData as Record<string, unknown> | undefined)?.chatgptUserId,
        "user-pat-1"
      );
    }
  );
});

test("a rejected or malformed whoami response stores nothing and asks for re-import", async () => {
  for (const upstream of [
    new Response(JSON.stringify({ error: `revoked ${PAT}` }), { status: 401 }),
    Response.json({ email: "only-email@example.com" }),
  ]) {
    await withFetch(
      async () => upstream,
      async () => {
        const before = await providersDb.getProviderConnections({ provider: "codex" });
        const { status, body } = await postImportToken({ accessToken: PAT, name: "Labeled PAT" });
        assert.notEqual(status, 200);
        assert.match(JSON.stringify(body), /replacement|re-import/i);
        assert.equal(JSON.stringify(body).includes(PAT), false);
        const after = await providersDb.getProviderConnections({ provider: "codex" });
        assert.equal(after.length, before.length);
      }
    );
  }
});

test("bulk import classifies a PAT beside an OAuth record and hides the token", async () => {
  await withFetch(
    async (url, init) => {
      if (url === WHOAMI_URL) return Response.json(whoamiBody("pat-user@example.com"));
      if (url.startsWith(OAUTH_TOKEN_URL)) {
        const body = String(init?.body ?? "");
        assert.equal(body.includes(PAT), false);
        return Response.json({
          access_token: "oauth-access-rotated",
          refresh_token: "oauth-refresh-rotated",
          expires_in: 3600,
        });
      }
      return new Response("unexpected", { status: 500 });
    },
    async (calls) => {
      const request = new Request("http://localhost:20128/api/oauth/codex/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          accounts: [
            {
              access_token: "oauth-access-seed",
              refresh_token: "oauth-refresh-seed",
              email: "oauth-user@example.com",
            },
            { access_token: PAT, refresh_token: "pat-refresh-must-not-be-sent" },
          ],
        }),
      });
      const response = await importRoute.POST(request);
      const body = await response.json();
      assert.equal(response.status, 200);
      assert.equal(JSON.stringify(body).includes(PAT), false);
      assert.equal(body.results[1].ok, true);
      const rows = await providersDb.getProviderConnections({ provider: "codex" });
      const pat = rows.find((row) => row.accessToken === PAT);
      assert.equal(pat?.authType, "access_token");
      assert.equal(pat?.refreshToken ?? null, null);
      assert.equal(
        (pat?.providerSpecificData as Record<string, unknown> | undefined)?.authMethod,
        "personal_access_token"
      );
      const oauth = rows.find((row) => row.email === "oauth-user@example.com");
      assert.equal(oauth?.authType, "oauth");
      assert.equal(calls.filter((call) => call.url === WHOAMI_URL).length > 0, true);
      assert.equal(
        calls.some((call) =>
          String(call.init?.body ?? "").includes("pat-refresh-must-not-be-sent")
        ),
        false
      );
    }
  );
});

test("PAT inference, discovery, usage, and reset-credit send account headers and skip refresh", async () => {
  const metadata = {
    authMethod: "personal_access_token",
    chatgptAccountId: "acct-pat-1",
    chatgptPlanType: "enterprise",
    chatgptAccountIsFedramp: true,
  };
  const executor = new CodexExecutor();
  const headers = executor.buildHeaders(
    {
      accessToken: PAT,
      refreshToken: "pat-refresh-must-not-be-sent",
      providerSpecificData: metadata,
      expiresAt: new Date(Date.now() - 60_000).toISOString(),
    },
    true
  );
  assert.equal(headers.Authorization, `Bearer ${PAT}`);
  assert.equal(headers["chatgpt-account-id"], "acct-pat-1");
  assert.equal(headers["X-OpenAI-Fedramp"], "true");
  assert.equal(
    executor.needsRefresh({
      accessToken: PAT,
      refreshToken: "pat-refresh-must-not-be-sent",
      providerSpecificData: metadata,
      expiresAt: new Date(Date.now() - 60_000).toISOString(),
    }),
    false
  );

  await withFetch(
    async () => Response.json({ error: "nope" }, { status: 401 }),
    async (calls) => {
      const refreshed = await executor.refreshCredentials({
        accessToken: PAT,
        refreshToken: "pat-refresh-must-not-be-sent",
        providerSpecificData: metadata,
      });
      assert.equal(refreshed, null);
      assert.equal(oauthTokenCalls(calls).length, 0);
    }
  );

  const discoveryCalls: Array<{ url: string; headers: Record<string, string> }> = [];
  await discovery.fetchCodexDiscoveryModels({
    accessToken: PAT,
    providerSpecificData: metadata,
    fetchImpl: async (url, init) => {
      discoveryCalls.push({ url: String(url), headers: headerRecord(init.headers) });
      return Response.json({ models: [] });
    },
  });
  assert.equal(
    discoveryCalls.some((call) => call.url.startsWith(OAUTH_TOKEN_URL)),
    false
  );
  const modelCall = discoveryCalls.find((call) => call.url.includes("/codex/models"));
  assert.ok(modelCall);
  assert.equal(modelCall.headers.Authorization, `Bearer ${PAT}`);
  assert.equal(modelCall.headers["chatgpt-account-id"], "acct-pat-1");
  assert.equal(modelCall.headers["X-OpenAI-Fedramp"], "true");

  let usageHeaders: Record<string, string> = {};
  usage.setCodexUsageFetchForTests(async (url, init) => {
    assert.equal(String(url).startsWith(OAUTH_TOKEN_URL), false);
    usageHeaders = headerRecord(init.headers);
    return new Response("revoked", { status: 401 });
  });
  const usageResult = await usage.getCodexUsage(PAT, metadata, undefined);
  usage.setCodexUsageFetchForTests(null);
  assert.equal(usageHeaders.Authorization, `Bearer ${PAT}`);
  assert.equal(usageHeaders["chatgpt-account-id"], "acct-pat-1");
  assert.equal(usageHeaders["X-OpenAI-Fedramp"], "true");
  assert.match(String(usageResult.message), /replacement|re-import/i);
  assert.equal(String(usageResult.message).includes(PAT), false);

  assert.equal(
    providerLimits.isSupportedUsageConnection({
      id: "pat-conn",
      provider: "codex",
      authType: "access_token",
      providerSpecificData: metadata,
    }),
    true
  );

  const connection = await providersDb.createProviderConnection({
    provider: "codex",
    authType: "access_token",
    accessToken: PAT,
    name: "Reset PAT",
    providerSpecificData: metadata,
  });
  await withFetch(
    async (url, init) => {
      assert.equal(String(url).startsWith(OAUTH_TOKEN_URL), false);
      const sent = headerRecord(init?.headers);
      assert.equal(sent.Authorization, `Bearer ${PAT}`);
      assert.equal(sent["chatgpt-account-id"], "acct-pat-1");
      assert.equal(sent["X-OpenAI-Fedramp"], "true");
      return Response.json({ credits: [], available_count: 0 });
    },
    async () => {
      const listed = await resetCredits.listCodexResetCredits(String(connection.id));
      assert.equal(listed.availableCount, 0);
      assert.equal(JSON.stringify(listed).includes(PAT), false);
    }
  );
});
