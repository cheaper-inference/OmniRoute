import test from "node:test";
import assert from "node:assert/strict";

// The Codex connection test (also run by the scheduled credential health check) used a
// hard-coded identity of its own: `codex-cli/1.0.18 (macOS; arm64)`, `originator: codex-cli`,
// no Version and no chatgpt-account-id. Real requests for the same account send the executor's
// identity, so the backend saw one account as two different clients. The probe must now build
// its identity with the request path's helpers.

const { buildCodexProbe, OAUTH_TEST_CONFIG } =
  await import("../../src/app/api/providers/[id]/test/oauthTestConfig.ts");
const { testOAuthConnection } = await import("../../src/app/api/providers/[id]/test/route.ts");
const { CodexExecutor } = await import("../../open-sse/executors/codex.ts");
const { applyConfiguredUserAgent } = await import("../../open-sse/executors/base/headers.ts");
const { setCliVersionOverrides } = await import("../../open-sse/config/cliVersions.ts");
const { CODEX_CLI_RS_ORIGINATOR, getCodexClientVersion, getCodexUserAgent } =
  await import("../../open-sse/config/codexClient.ts");

const IDENTITY_HEADERS = [
  "User-Agent",
  "Version",
  "originator",
  "chatgpt-account-id",
  "X-OpenAI-Fedramp",
] as const;

function identityOf(headers: Record<string, string>) {
  // Every header name is compared case-insensitively: a duplicate spelling would reach the
  // wire as a second value.
  const lowered = new Map<string, string[]>();
  for (const [name, value] of Object.entries(headers)) {
    const key = name.toLowerCase();
    lowered.set(key, [...(lowered.get(key) ?? []), value]);
  }
  return Object.fromEntries(
    IDENTITY_HEADERS.map((name) => [name, lowered.get(name.toLowerCase()) ?? []])
  );
}

/** The identity a real Codex request carries: executor headers, then the configured UA (base.ts). */
function requestPathIdentity(providerSpecificData: Record<string, unknown>) {
  const credentials = { accessToken: "synthetic-access", providerSpecificData };
  const headers = new CodexExecutor().buildHeaders(credentials, true, null);
  applyConfiguredUserAgent(headers, providerSpecificData);
  return identityOf(headers);
}

async function withEnv(name: string, value: string | undefined, fn: () => void | Promise<void>) {
  const previous = process.env[name];
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
  try {
    await fn();
  } finally {
    if (previous === undefined) delete process.env[name];
    else process.env[name] = previous;
  }
}

test.afterEach(() => {
  setCliVersionOverrides({});
});

test("codex probe sends the canonical Codex identity instead of a hard-coded one", () => {
  const probe = buildCodexProbe({ providerSpecificData: {} }, "synthetic-access");

  assert.equal(probe.headers["User-Agent"], getCodexUserAgent());
  assert.equal(probe.headers.Version, getCodexClientVersion());
  assert.equal(probe.headers.originator, CODEX_CLI_RS_ORIGINATOR);
  assert.notEqual(probe.headers["User-Agent"], "codex-cli/1.0.18 (macOS; arm64)");
  assert.notEqual(probe.headers.originator, "codex-cli");
  assert.equal(probe.headers["chatgpt-account-id"], undefined);
});

test("codex probe keeps its endpoint, method, auth and invalid body", () => {
  const probe = buildCodexProbe({ providerSpecificData: {} }, "synthetic-access");

  assert.equal(probe.url, "https://chatgpt.com/backend-api/codex/responses");
  assert.equal(probe.method, "POST");
  assert.equal(probe.headers.Authorization, "Bearer synthetic-access");
  assert.equal(probe.headers["Content-Type"], "application/json");
  assert.deepEqual(JSON.parse(probe.body ?? ""), {
    model: "gpt-5.5",
    input: [],
    stream: false,
    store: false,
  });
  assert.deepEqual(OAUTH_TEST_CONFIG.codex.acceptStatuses, [400]);
  assert.equal(OAUTH_TEST_CONFIG.codex.refreshable, true);
  assert.equal(OAUTH_TEST_CONFIG.codex.buildProbe, buildCodexProbe);
});

test("codex probe binds the account like real requests do", () => {
  const workspace = buildCodexProbe(
    { providerSpecificData: { workspaceId: "synthetic-workspace" } },
    "synthetic-access"
  );
  assert.equal(workspace.headers["chatgpt-account-id"], "synthetic-workspace");

  // Personal access tokens store the account id under chatgptAccountId.
  const imported = buildCodexProbe(
    {
      providerSpecificData: {
        chatgptAccountId: "synthetic-account",
        chatgptAccountIsFedramp: true,
      },
    },
    "synthetic-access"
  );
  assert.equal(imported.headers["chatgpt-account-id"], "synthetic-account");
  assert.equal(imported.headers["X-OpenAI-Fedramp"], "true");
});

test("codex probe uses the connection's custom User-Agent", () => {
  const probe = buildCodexProbe(
    { providerSpecificData: { customUserAgent: "  synthetic-client/2.0  " } },
    "synthetic-access"
  );
  assert.deepEqual(identityOf(probe.headers)["User-Agent"], ["synthetic-client/2.0"]);
});

test("codex probe follows the operator CLI-version override", () => {
  setCliVersionOverrides({ codex: "0.999.1" });
  const probe = buildCodexProbe({ providerSpecificData: {} }, "synthetic-access");
  assert.equal(probe.headers.Version, "0.999.1");
  assert.match(probe.headers["User-Agent"], /^codex-cli\/0\.999\.1 /);
});

test("codex probe identity matches the request path for the same connection", async () => {
  const cases: Record<string, unknown>[] = [
    {},
    { workspaceId: "synthetic-workspace" },
    { chatgptAccountId: "synthetic-account", chatgptAccountIsFedramp: true },
    { workspaceId: "synthetic-workspace", customUserAgent: "synthetic-client/2.0" },
  ];

  const compare = () => {
    for (const providerSpecificData of cases) {
      const probe = buildCodexProbe({ providerSpecificData }, "synthetic-access");
      assert.deepEqual(
        identityOf(probe.headers),
        requestPathIdentity(providerSpecificData),
        JSON.stringify(providerSpecificData)
      );
    }
  };

  compare();
  setCliVersionOverrides({ codex: "0.999.1" });
  compare();
  await withEnv("CODEX_USER_AGENT", "synthetic-env-client/1.0", compare);
});

test("the connection test sends the probe identity to the Codex backend", async () => {
  const originalFetch = globalThis.fetch;
  const calls: { url: string; init?: RequestInit }[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    calls.push({ url: String(input), init });
    return Response.json({ error: { message: "synthetic invalid body" } }, { status: 400 });
  }) as typeof fetch;

  try {
    const providerSpecificData = {
      workspaceId: "synthetic-workspace",
      customUserAgent: "synthetic-client/2.0",
    };
    const result = await testOAuthConnection(
      {
        provider: "codex",
        accessToken: "synthetic-access",
        refreshToken: "synthetic-refresh",
        expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
        providerSpecificData,
      },
      5000
    );

    assert.equal(result.valid, true);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, "https://chatgpt.com/backend-api/codex/responses");
    const sent = Object.fromEntries(new Headers(calls[0].init?.headers).entries());
    assert.equal(sent["user-agent"], "synthetic-client/2.0");
    assert.equal(sent.originator, CODEX_CLI_RS_ORIGINATOR);
    assert.equal(sent.version, getCodexClientVersion());
    assert.equal(sent["chatgpt-account-id"], "synthetic-workspace");
    assert.equal(sent.authorization, "Bearer synthetic-access");
    assert.equal(JSON.parse(String(calls[0].init?.body)).model, "gpt-5.5");
  } finally {
    globalThis.fetch = originalFetch;
  }
});
