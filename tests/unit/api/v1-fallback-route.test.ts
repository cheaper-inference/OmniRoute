import { after, before, describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SignJWT, exportJWK, generateKeyPair, type CryptoKey } from "jose";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "v1-fallback-route-test-"));
const ORIGINAL_ENV = {
  DATA_DIR: process.env.DATA_DIR,
  DISABLE_SQLITE_AUTO_BACKUP: process.env.DISABLE_SQLITE_AUTO_BACKUP,
  APP_LOG_TO_FILE: process.env.APP_LOG_TO_FILE,
  API_KEY_SECRET: process.env.API_KEY_SECRET,
  JWT_SECRET: process.env.JWT_SECRET,
  REQUIRE_API_KEY: process.env.REQUIRE_API_KEY,
  OMNIROUTE_V1_FALLBACK_SECRET: process.env.OMNIROUTE_V1_FALLBACK_SECRET,
};

const FALLBACK_SECRET = "test-v1-fallback-secret-0123456789";

process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "v1-fallback-test-api-secret";
process.env.JWT_SECRET = process.env.JWT_SECRET || "v1-fallback-test-jwt-secret";
process.env.REQUIRE_API_KEY = "true";
process.env.OMNIROUTE_V1_FALLBACK_SECRET = FALLBACK_SECRET;

const { resetDbInstance } = await import("../../../src/lib/db/core.ts");
const { resetApiKeyState } = await import("../../../src/lib/db/apiKeys.ts");
const { createKeyGroup } = await import("../../../src/lib/db/apiKeyGroups.ts");
const { getSsoIdentity } = await import("../../../src/lib/db/ssoIdentities.ts");
const { updateSettings } = await import("../../../src/lib/db/settings.ts");
const { invalidateDbCache } = await import("../../../src/lib/db/readCache.ts");
const {
  AUTHZ_HEADER_AUTH_ID,
  AUTHZ_HEADER_AUTH_KIND,
  AUTHZ_HEADER_AUTH_LABEL,
  AUTHZ_HEADER_AUTH_SCOPES,
} = await import("../../../src/server/authz/headers.ts");
const { clientApiPolicy } = await import("../../../src/server/authz/policies/clientApi.ts");
const fallbackRoute = await import("../../../src/app/api/internal/v1-fallback/[...path]/route.ts");

function paramsFor(...segments: string[]) {
  return { params: Promise.resolve({ path: segments }) };
}

function makeFallbackRequest(
  pathSegments: string[],
  options: {
    method?: string;
    query?: string;
    headers?: Record<string, string>;
    body?: string;
  } = {}
): Request {
  const method = options.method ?? "POST";
  const query = options.query ? `?${options.query}` : "";
  const url = `http://127.0.0.1:20128/api/internal/v1-fallback/${pathSegments.join("/")}${query}`;
  return new Request(url, {
    method,
    headers: options.headers ?? {},
    ...(options.body !== undefined && method !== "GET" && method !== "HEAD"
      ? { body: options.body }
      : {}),
  });
}

describe("internal v1-fallback route", () => {
  const realFetch = globalThis.fetch;

  before(async () => {
    await updateSettings({ requireLogin: false });
  });

  after(() => {
    mock.restoreAll();
    globalThis.fetch = realFetch;
    resetApiKeyState();
    resetDbInstance();
    for (const [key, value] of Object.entries(ORIGINAL_ENV)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
  });

  it("fails closed with 401 when secret is missing, mismatched, or unset", async () => {
    const missingRes = await fallbackRoute.POST(
      makeFallbackRequest(["chat", "completions"], {
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ model: "gpt-4o", messages: [] }),
      }),
      paramsFor("chat", "completions")
    );
    assert.equal(missingRes.status, 401);
    const missingBody = (await missingRes.json()) as { error?: { code?: string } };
    assert.equal(missingBody.error?.code, "unauthorized");

    const mismatchedRes = await fallbackRoute.GET(
      makeFallbackRequest(["models"], {
        method: "GET",
        headers: { "x-omniroute-v1-fallback-secret": "wrong-secret" },
      }),
      paramsFor("models")
    );
    assert.equal(mismatchedRes.status, 401);

    const headMissing = await fallbackRoute.HEAD(
      makeFallbackRequest(["models"], { method: "HEAD" }),
      paramsFor("models")
    );
    assert.equal(headMissing.status, 401);

    const optionsMissing = await fallbackRoute.OPTIONS(
      makeFallbackRequest(["models"], { method: "OPTIONS" }),
      paramsFor("models")
    );
    assert.equal(optionsMissing.status, 401);

    const prevSecret = process.env.OMNIROUTE_V1_FALLBACK_SECRET;
    process.env.OMNIROUTE_V1_FALLBACK_SECRET = "";
    try {
      const unsetRes = await fallbackRoute.POST(
        makeFallbackRequest(["chat", "completions"], {
          headers: { "x-omniroute-v1-fallback-secret": FALLBACK_SECRET },
          body: "{}",
        }),
        paramsFor("chat", "completions")
      );
      assert.equal(unsetRes.status, 401);
    } finally {
      process.env.OMNIROUTE_V1_FALLBACK_SECRET = prevSecret;
    }
  });

  it("returns 404 for unknown routes and 405 for unsupported methods", async () => {
    const unknownRes = await fallbackRoute.POST(
      makeFallbackRequest(["unknown", "endpoint"], {
        headers: { "x-omniroute-v1-fallback-secret": FALLBACK_SECRET },
        body: "{}",
      }),
      paramsFor("unknown", "endpoint")
    );
    assert.equal(unknownRes.status, 404);
    const unknownBody = (await unknownRes.json()) as { error?: { code?: string } };
    assert.equal(unknownBody.error?.code, "unknown_route");

    const unsupportedRes = await fallbackRoute.GET(
      makeFallbackRequest(["chat", "completions"], {
        method: "GET",
        headers: { "x-omniroute-v1-fallback-secret": FALLBACK_SECRET },
      }),
      paramsFor("chat", "completions")
    );
    assert.equal(unsupportedRes.status, 405);
    assert.equal(unsupportedRes.headers.get("allow"), "POST, OPTIONS");
  });

  it("rewrites request URL to /api/v1/{chat/completions,messages,models} and strips v1-fallback management_key stamp", async () => {
    const captured: Array<{
      url: string;
      normalizedPath: string;
      secretHeader: string | null;
      goFallbackHeader: string | null;
      authKind: string | null;
      authId: string | null;
      authLabel: string | null;
      authScopes: string | null;
    }> = [];

    const evalMock = mock.method(clientApiPolicy, "evaluate", async (ctx) => {
      captured.push({
        url: ctx.request.url ?? "",
        normalizedPath: ctx.classification.normalizedPath,
        secretHeader: ctx.request.headers.get("x-omniroute-v1-fallback-secret"),
        goFallbackHeader: ctx.request.headers.get("x-omniroute-go-fallback"),
        authKind: ctx.request.headers.get(AUTHZ_HEADER_AUTH_KIND),
        authId: ctx.request.headers.get(AUTHZ_HEADER_AUTH_ID),
        authLabel: ctx.request.headers.get(AUTHZ_HEADER_AUTH_LABEL),
        authScopes: ctx.request.headers.get(AUTHZ_HEADER_AUTH_SCOPES),
      });
      return {
        allow: false as const,
        status: 401,
        code: "AUTH_002",
        message: "Invalid API key",
      };
    });

    try {
      const managementStampHeaders = {
        "x-omniroute-v1-fallback-secret": FALLBACK_SECRET,
        "x-omniroute-go-fallback": "1",
        [AUTHZ_HEADER_AUTH_KIND]: "management_key",
        [AUTHZ_HEADER_AUTH_ID]: "v1-fallback",
        [AUTHZ_HEADER_AUTH_LABEL]: "v1-fallback-secret",
        [AUTHZ_HEADER_AUTH_SCOPES]: "manage",
        authorization: "Bearer sk-invalid-test-key",
        "content-type": "application/json",
      };

      const chatRes = await fallbackRoute.POST(
        makeFallbackRequest(["chat", "completions"], {
          query: "foo=bar",
          headers: managementStampHeaders,
          body: JSON.stringify({ model: "gpt-4o", messages: [] }),
        }),
        paramsFor("chat", "completions")
      );
      assert.equal(chatRes.status, 401);

      const messagesRes = await fallbackRoute.POST(
        makeFallbackRequest(["messages"], {
          headers: managementStampHeaders,
          body: JSON.stringify({ model: "claude-sonnet-4-6", messages: [] }),
        }),
        paramsFor("messages")
      );
      assert.equal(messagesRes.status, 401);
      // Anthropic error envelope only triggers when forwardedRequest.url pathname matches /api/v1/messages.
      const messagesBody = (await messagesRes.json()) as {
        type?: string;
        error?: { type?: string };
      };
      assert.equal(messagesBody.type, "error");
      assert.equal(messagesBody.error?.type, "authentication_error");

      const modelsRes = await fallbackRoute.GET(
        makeFallbackRequest(["models"], {
          method: "GET",
          query: "limit=1",
          headers: managementStampHeaders,
        }),
        paramsFor("models")
      );
      assert.equal(modelsRes.status, 200);

      assert.equal(captured.length, 3);
      assert.equal(captured[0].url, "http://127.0.0.1:20128/api/v1/chat/completions?foo=bar");
      assert.equal(captured[0].normalizedPath, "/api/v1/chat/completions");
      assert.equal(captured[1].url, "http://127.0.0.1:20128/api/v1/messages");
      assert.equal(captured[1].normalizedPath, "/api/v1/messages");
      assert.equal(captured[2].url, "http://127.0.0.1:20128/api/v1/models?limit=1");
      assert.equal(captured[2].normalizedPath, "/api/v1/models");

      for (const entry of captured) {
        assert.equal(entry.secretHeader, null);
        assert.equal(entry.goFallbackHeader, null);
        assert.equal(entry.authKind, null);
        assert.equal(entry.authId, null);
        assert.equal(entry.authLabel, null);
        assert.equal(entry.authScopes, null);
      }
    } finally {
      evalMock.mock.restore();
    }
  });

  it("preserves sso_user subject across v1-fallback scrubbing so handler reauthentication succeeds", async () => {
    const ssoIssuer = "https://auth.example.com/realms/v1-fallback-sso";
    const ssoJwksUri = `${ssoIssuer}/certs`;
    const ssoAudience = "omniroute-v1-fallback-test";
    const ssoRole = "v1-fallback-sso-role";
    const ssoKid = "v1-fallback-sso-key";

    const pair = await generateKeyPair("RS256", { extractable: true });
    const ssoSigningKey: CryptoKey = pair.privateKey;
    const publicJwk = {
      ...(await exportJWK(pair.publicKey)),
      kid: ssoKid,
      alg: "RS256",
      use: "sig",
    };

    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
      if (url === `${ssoIssuer}/.well-known/openid-configuration`) {
        return new Response(JSON.stringify({ issuer: ssoIssuer, jwks_uri: ssoJwksUri }), {
          status: 200,
        });
      }
      if (url === ssoJwksUri) {
        return new Response(JSON.stringify({ keys: [publicJwk] }), { status: 200 });
      }
      throw new Error(`Unexpected fetch in test: ${url}`);
    }) as typeof fetch;

    const group = createKeyGroup("v1-fallback-sso-group", "OIDC SSO v1-fallback test group");
    await updateSettings({
      entraSsoEnabled: false,
      oidcInferenceEnabled: true,
      oidcInferenceIssuer: ssoIssuer,
      oidcInferenceAudience: ssoAudience,
      oidcInferenceAllowedAzp: [],
      oidcInferenceRoleMappings: [{ role: ssoRole, keyGroupId: group.id }],
      oidcInferenceDefaultKeyGroupId: null,
    });
    invalidateDbCache("settings");

    const jwt = await new SignJWT({ realm_access: { roles: [ssoRole] } })
      .setProtectedHeader({ alg: "RS256", kid: ssoKid, typ: "at+jwt" })
      .setIssuer(ssoIssuer)
      .setAudience(ssoAudience)
      .setSubject("v1-fallback-sso-sub")
      .setIssuedAt()
      .setExpirationTime("5m")
      .sign(ssoSigningKey);

    const observed: Array<{
      requestId: string;
      url: string;
      authKind: string | null;
      authId: string | null;
      authLabel: string | null;
      authScopes: string | null;
      secretHeader: string | null;
      goFallbackHeader: string | null;
    }> = [];
    const originalEvaluate = clientApiPolicy.evaluate.bind(clientApiPolicy);
    const evalSpy = mock.method(clientApiPolicy, "evaluate", async (ctx) => {
      observed.push({
        requestId: ctx.requestId,
        url: ctx.request.url ?? "",
        authKind: ctx.request.headers.get(AUTHZ_HEADER_AUTH_KIND),
        authId: ctx.request.headers.get(AUTHZ_HEADER_AUTH_ID),
        authLabel: ctx.request.headers.get(AUTHZ_HEADER_AUTH_LABEL),
        authScopes: ctx.request.headers.get(AUTHZ_HEADER_AUTH_SCOPES),
        secretHeader: ctx.request.headers.get("x-omniroute-v1-fallback-secret"),
        goFallbackHeader: ctx.request.headers.get("x-omniroute-go-fallback"),
      });
      return originalEvaluate(ctx);
    });

    try {
      const ssoHeaders = {
        "x-omniroute-v1-fallback-secret": FALLBACK_SECRET,
        "x-omniroute-go-fallback": "1",
        [AUTHZ_HEADER_AUTH_KIND]: "management_key",
        [AUTHZ_HEADER_AUTH_ID]: "v1-fallback",
        [AUTHZ_HEADER_AUTH_LABEL]: "v1-fallback-secret",
        [AUTHZ_HEADER_AUTH_SCOPES]: "manage",
        authorization: `Bearer ${jwt}`,
        // Non-JSON Content-Type advances past enforceClientApiRouteAuth() to the 415 guard
        // without dispatching upstream inference, proving SSO re-auth succeeded.
        "content-type": "text/plain",
      };

      const chatRes = await fallbackRoute.POST(
        makeFallbackRequest(["chat", "completions"], {
          headers: ssoHeaders,
          body: "hello",
        }),
        paramsFor("chat", "completions")
      );
      assert.equal(
        chatRes.status,
        415,
        "SSO user passes enforceClientApiRouteAuth in chat/completions"
      );

      const messagesRes = await fallbackRoute.POST(
        makeFallbackRequest(["messages"], {
          headers: ssoHeaders,
          body: "hello",
        }),
        paramsFor("messages")
      );
      assert.equal(
        messagesRes.status,
        415,
        "SSO user passes enforceClientApiRouteAuth in messages"
      );

      // Each request evaluates clientApiPolicy twice: once in v1-fallback and once in reauthenticateSsoSubject.
      assert.equal(observed.length, 4);
      const chatReauth = observed[1];
      assert.equal(chatReauth.requestId, "route-sso-reauth");
      assert.equal(chatReauth.url, "http://127.0.0.1:20128/api/v1/chat/completions");
      assert.equal(chatReauth.authKind, "sso_user");
      assert.ok(chatReauth.authId && getSsoIdentity(chatReauth.authId));
      assert.equal(chatReauth.authLabel, null);
      assert.equal(chatReauth.authScopes, null);
      assert.equal(chatReauth.secretHeader, null);
      assert.equal(chatReauth.goFallbackHeader, null);

      const messagesReauth = observed[3];
      assert.equal(messagesReauth.requestId, "route-sso-reauth");
      assert.equal(messagesReauth.url, "http://127.0.0.1:20128/api/v1/messages");
      assert.equal(messagesReauth.authKind, "sso_user");
      assert.equal(messagesReauth.authId, chatReauth.authId);
      assert.equal(messagesReauth.secretHeader, null);
      assert.equal(messagesReauth.goFallbackHeader, null);
    } finally {
      evalSpy.mock.restore();
      await updateSettings({ oidcInferenceEnabled: false });
      invalidateDbCache("settings");
    }
  });

  it("stamps sso_user label and scopes onto forwardedRequest when present on outcome.subject", async () => {
    const calls: Array<{
      authKind: string | null;
      authId: string | null;
      authLabel: string | null;
      authScopes: string | null;
    }> = [];

    const evalMock = mock.method(clientApiPolicy, "evaluate", async (ctx) => {
      calls.push({
        authKind: ctx.request.headers.get(AUTHZ_HEADER_AUTH_KIND),
        authId: ctx.request.headers.get(AUTHZ_HEADER_AUTH_ID),
        authLabel: ctx.request.headers.get(AUTHZ_HEADER_AUTH_LABEL),
        authScopes: ctx.request.headers.get(AUTHZ_HEADER_AUTH_SCOPES),
      });
      return {
        allow: true as const,
        subject: {
          kind: "sso_user" as const,
          id: "oid-with-label",
          label: "alice@example.com",
          scopes: ["inference", "read"],
        },
      };
    });

    try {
      const res = await fallbackRoute.POST(
        makeFallbackRequest(["chat", "completions"], {
          headers: {
            "x-omniroute-v1-fallback-secret": FALLBACK_SECRET,
            [AUTHZ_HEADER_AUTH_KIND]: "management_key",
            [AUTHZ_HEADER_AUTH_ID]: "v1-fallback",
            [AUTHZ_HEADER_AUTH_LABEL]: "v1-fallback-secret",
            [AUTHZ_HEADER_AUTH_SCOPES]: "manage",
            "content-type": "text/plain",
          },
          body: "hello",
        }),
        paramsFor("chat", "completions")
      );
      // reauthenticateSsoSubject checks getSsoShadowSecret("oid-with-label"), which does not exist -> 401
      assert.equal(res.status, 401);
      assert.equal(calls.length, 2);
      assert.deepEqual(calls[0], {
        authKind: null,
        authId: null,
        authLabel: null,
        authScopes: null,
      });
      assert.deepEqual(calls[1], {
        authKind: "sso_user",
        authId: "oid-with-label",
        authLabel: "alice@example.com",
        authScopes: "inference,read",
      });
    } finally {
      evalMock.mock.restore();
    }
  });

  it("propagates SSO/OIDC policy rejections through buildErrorBody for chat/completions and models, and toAnthropicErrorResponse for messages", async () => {
    const evalMock = mock.method(clientApiPolicy, "evaluate", async () => ({
      allow: false as const,
      status: 401,
      code: "AUTH_OIDC_EXPIRED",
      message: "OIDC token expired",
    }));

    try {
      const modelsRes = await fallbackRoute.GET(
        makeFallbackRequest(["models"], {
          method: "GET",
          headers: {
            "x-omniroute-v1-fallback-secret": FALLBACK_SECRET,
            authorization: "Bearer expired.jwt.token",
          },
        }),
        paramsFor("models")
      );
      assert.equal(modelsRes.status, 401);
      const modelsBody = (await modelsRes.json()) as {
        type?: string;
        error?: { message?: string; type?: string; code?: string };
      };
      assert.equal(modelsBody.type, undefined);
      assert.equal(modelsBody.error?.code, "invalid_api_key");
      assert.equal(modelsBody.error?.type, "authentication_error");
      assert.match(modelsBody.error?.message ?? "", /expired/i);

      const chatRes = await fallbackRoute.POST(
        makeFallbackRequest(["chat", "completions"], {
          headers: {
            "x-omniroute-v1-fallback-secret": FALLBACK_SECRET,
            authorization: "Bearer expired.jwt.token",
            "content-type": "application/json",
          },
          body: JSON.stringify({ model: "gpt-4o", messages: [] }),
        }),
        paramsFor("chat", "completions")
      );
      assert.equal(chatRes.status, 401);
      const chatBody = (await chatRes.json()) as {
        type?: string;
        error?: { message?: string; type?: string; code?: string };
      };
      assert.equal(chatBody.type, undefined);
      assert.equal(chatBody.error?.code, "invalid_api_key");
      assert.equal(chatBody.error?.type, "authentication_error");
      assert.match(chatBody.error?.message ?? "", /expired/i);

      const messagesRes = await fallbackRoute.POST(
        makeFallbackRequest(["messages"], {
          headers: {
            "x-omniroute-v1-fallback-secret": FALLBACK_SECRET,
            authorization: "Bearer expired.jwt.token",
            "content-type": "application/json",
          },
          body: JSON.stringify({ model: "claude-sonnet-4-6", messages: [] }),
        }),
        paramsFor("messages")
      );
      assert.equal(messagesRes.status, 401);
      const messagesBody = (await messagesRes.json()) as {
        type?: string;
        error?: { message?: string; type?: string; code?: string };
      };
      assert.equal(messagesBody.type, "error");
      assert.equal(messagesBody.error?.type, "authentication_error");
      assert.equal(messagesBody.error?.code, "invalid_api_key");
      assert.match(messagesBody.error?.message ?? "", /expired/i);
    } finally {
      evalMock.mock.restore();
    }
  });

  it("wraps 403 policy rejections in Anthropic envelope for messages while keeping buildErrorBody for chat/completions", async () => {
    const evalMock = mock.method(clientApiPolicy, "evaluate", async () => ({
      allow: false as const,
      status: 403,
      code: "AUTH_FORBIDDEN",
      message: "Endpoint not allowed",
    }));

    try {
      const messagesRes = await fallbackRoute.POST(
        makeFallbackRequest(["messages"], {
          headers: {
            "x-omniroute-v1-fallback-secret": FALLBACK_SECRET,
            authorization: "Bearer sk-forbidden",
            "content-type": "application/json",
          },
          body: JSON.stringify({ model: "claude-sonnet-4-6", messages: [] }),
        }),
        paramsFor("messages")
      );
      assert.equal(messagesRes.status, 403);
      const messagesBody = (await messagesRes.json()) as {
        type?: string;
        error?: { message?: string; type?: string };
      };
      assert.equal(messagesBody.type, "error");
      assert.equal(messagesBody.error?.type, "permission_error");
      assert.match(messagesBody.error?.message ?? "", /Endpoint not allowed/i);

      const chatRes = await fallbackRoute.POST(
        makeFallbackRequest(["chat", "completions"], {
          headers: {
            "x-omniroute-v1-fallback-secret": FALLBACK_SECRET,
            authorization: "Bearer sk-forbidden",
            "content-type": "application/json",
          },
          body: JSON.stringify({ model: "gpt-4o", messages: [] }),
        }),
        paramsFor("chat", "completions")
      );
      assert.equal(chatRes.status, 403);
      const chatBody = (await chatRes.json()) as {
        type?: string;
        error?: { message?: string; type?: string };
      };
      assert.equal(chatBody.type, undefined);
      assert.equal(chatBody.error?.type, "permission_error");
      assert.match(chatBody.error?.message ?? "", /Endpoint not allowed/i);
    } finally {
      evalMock.mock.restore();
    }
  });

  it("returns buildErrorBody shapes for 405 (preserving Allow) and 404", async () => {
    const res405 = await fallbackRoute.GET(
      makeFallbackRequest(["chat", "completions"], {
        method: "GET",
        headers: { "x-omniroute-v1-fallback-secret": FALLBACK_SECRET },
      }),
      paramsFor("chat", "completions")
    );
    assert.equal(res405.status, 405);
    assert.equal(res405.headers.get("Allow"), "POST, OPTIONS");
    const body405 = (await res405.json()) as {
      error?: { message?: string; code?: string; type?: string };
    };
    assert.equal(body405.error?.message, "Method not allowed");
    assert.equal(body405.error?.type, "invalid_request_error");
    assert.equal(typeof body405.error?.code, "string");

    const res404 = await fallbackRoute.GET(
      makeFallbackRequest(["nonexistent"], {
        method: "GET",
        headers: { "x-omniroute-v1-fallback-secret": FALLBACK_SECRET },
      }),
      paramsFor("nonexistent")
    );
    assert.equal(res404.status, 404);
    const body404 = (await res404.json()) as {
      error?: { message?: string; code?: string; type?: string };
    };
    assert.equal(body404.error?.message, "Unknown fallback route");
    assert.equal(body404.error?.type, "not_found");
    assert.equal(typeof body404.error?.code, "string");
  });
});
