import test from "node:test";
import assert from "node:assert/strict";

const headers = await import("../../open-sse/services/antigravityHeaders.ts");
const { applyAntigravityClientProfileHeaders } =
  await import("../../open-sse/services/antigravityClientProfile.ts");
const { clearAntigravityVersionCaches, seedAntigravityCliVersionCache } =
  await import("../../open-sse/services/antigravityVersion.ts");
const { parseAndValidateAgyToken } = await import("../../src/lib/oauth/utils/agyAuthImport.ts");

const {
  antigravityCliUserAgent,
  getAntigravityContentHeaders,
  getAntigravityOAuthUserAgent,
  resolveAntigravityUaAuthMethod,
} = headers;

test.beforeEach(() => seedAntigravityCliVersionCache("1.5.25"));
test.afterEach(() => clearAntigravityVersionCaches());

const authMethodOf = (userAgent: string) => /auth_method=([^;)]*)\)/.exec(userAgent)?.[1];

// token the agy binary writes into its UA (next to the format `auth_method=%s`) -> stored values that map to it
const UA_TOKENS: Array<[string, string[]]> = [
  ["consumer", ["consumer", "oauth-personal", " Consumer "]],
  ["business", ["business", "oauth-business", "BUSINESS"]],
  ["aicode", ["aicode"]],
  ["gemini_api_key", ["gemini_api_key", "gemini-api-key"]],
];

test("each agy UA token is sent for the stored auth method that maps to it", () => {
  for (const [token, stored] of UA_TOKENS) {
    for (const value of stored) {
      assert.equal(resolveAntigravityUaAuthMethod(value), token, value);
      const headersOut = getAntigravityContentHeaders("cli", "tok", value);
      assert.equal(authMethodOf(headersOut["User-Agent"]), token, value);
      assert.match(
        headersOut["User-Agent"],
        /^antigravity\/cli\/1\.5\.25 \(aidev_client; os_type=.+; arch=.+; auth_method=[a-z_]+\)$/
      );
      assert.equal(authMethodOf(getAntigravityOAuthUserAgent("cli", value)), token, value);
    }
  }
});

test("default and unknown stored values stay consumer", () => {
  for (const value of [
    undefined,
    null,
    "",
    "   ",
    "oauth",
    "oauth_callback",
    "imported",
    "x",
    7,
    {},
  ]) {
    assert.equal(resolveAntigravityUaAuthMethod(value), "consumer", String(value));
    assert.equal(
      authMethodOf(getAntigravityContentHeaders("cli", "tok", value)["User-Agent"]),
      "consumer"
    );
  }
  assert.equal(
    getAntigravityContentHeaders("cli", "tok")["User-Agent"],
    getAntigravityContentHeaders("cli", "tok", undefined)["User-Agent"]
  );
  assert.equal(
    authMethodOf(antigravityCliUserAgent("1.5.25")),
    "consumer",
    "the builder default is unchanged"
  );
});

test("a stored value that only exists on Object.prototype stays consumer", () => {
  for (const value of ["constructor", "__proto__", "toString", "hasOwnProperty", "valueOf"]) {
    assert.equal(resolveAntigravityUaAuthMethod(value), "consumer", value);
    assert.equal(authMethodOf(getAntigravityOAuthUserAgent("cli", value)), "consumer", value);
    assert.equal(
      authMethodOf(getAntigravityContentHeaders("cli", "token", value)["User-Agent"]),
      "consumer",
      value
    );
  }
});

test("the IDE profiles ignore the stored auth method", () => {
  const withBusiness = getAntigravityContentHeaders("ide", "tok", "business");
  assert.equal(
    withBusiness["User-Agent"],
    getAntigravityContentHeaders("ide", "tok")["User-Agent"]
  );
  assert.doesNotMatch(withBusiness["User-Agent"], /auth_method/);
  assert.equal(
    getAntigravityOAuthUserAgent("ide", "business"),
    getAntigravityOAuthUserAgent("ide")
  );
});

test("the content request path applies the connection's stored auth method", () => {
  for (const [token, stored] of UA_TOKENS) {
    const out: Record<string, string> = { Authorization: "Bearer t" };
    applyAntigravityClientProfileHeaders(
      out,
      {
        connectionId: `c-${token}`,
        providerSpecificData: { clientProfile: "cli", authMethod: stored[0] },
      },
      { project: "p" }
    );
    assert.equal(authMethodOf(out["User-Agent"]), token);
  }
  const noMethod: Record<string, string> = {};
  applyAntigravityClientProfileHeaders(
    noMethod,
    { connectionId: "c", providerSpecificData: { clientProfile: "cli" } },
    { project: "p" }
  );
  assert.equal(authMethodOf(noMethod["User-Agent"]), "consumer");
});

test("the executor sends the stored auth method on content requests and token refresh", async () => {
  const { AntigravityExecutor } = await import("../../open-sse/executors/antigravity.ts");
  const executor = new AntigravityExecutor();
  for (const [token, stored] of UA_TOKENS) {
    const built = executor.buildHeaders({
      accessToken: "tok",
      providerSpecificData: { clientProfile: "cli", authMethod: stored[0] },
    } as never);
    assert.equal(authMethodOf(built["User-Agent"]), token);
  }
  const plain = executor.buildHeaders({
    accessToken: "tok",
    providerSpecificData: { clientProfile: "cli" },
  } as never);
  assert.equal(authMethodOf(plain["User-Agent"]), "consumer");
});

test("the usage fetch sends the stored auth method", async () => {
  const { getAntigravityUsage } = await import("../../open-sse/services/usage/antigravity.ts");
  const seen = new Set<string>();
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    const ua = new Headers(init?.headers).get("User-Agent");
    if (ua?.startsWith("antigravity/cli/")) seen.add(String(authMethodOf(ua)));
    return new Response(JSON.stringify({}), { status: 200 });
  }) as typeof fetch;
  try {
    await getAntigravityUsage("agy", "usage-token-business", {
      clientProfile: "cli",
      authMethod: "oauth-business",
      projectId: "p-1",
    });
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepEqual([...seen], ["business"]);
});

test("the agy token import reads the file's auth_method and sends it on the project lookup", () => {
  const parsed = parseAndValidateAgyToken({
    auth_method: "gemini-api-key",
    token: { access_token: "a", refresh_token: "r" },
  });
  assert.equal(parsed.authMethod, "gemini-api-key");
  assert.equal(
    authMethodOf(getAntigravityContentHeaders("cli", "a", parsed.authMethod)["User-Agent"]),
    "gemini_api_key"
  );
});
