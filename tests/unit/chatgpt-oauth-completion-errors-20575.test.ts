import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { generateKeyPair, exportJWK, SignJWT } from "jose";
import { opaqueTokenFingerprint } from "../../open-sse/utils/opaqueTokenFingerprint.ts";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-siwc-20575-"));
process.env.DATA_DIR = dataDir;
process.env.STORAGE_ENCRYPTION_KEY = "siwc-20575-test-encryption-key";
process.env.JWT_SECRET = "siwc-20575-test-dashboard-secret";

const { createChatGptAttempt } = await import("../../src/lib/oauth/chatgptProtocol.ts");
const { saveChatGptAttempt } = await import("../../src/lib/oauth/chatgptAttempts.ts");
const { POST } = await import("../../src/app/api/oauth/chatgpt/session/route.ts");
const { mintDashboardSessionToken } =
  await import("../../src/shared/utils/dashboardSessionToken.ts");
const { CHATGPT_PLAN_SCOPE } = await import("../../open-sse/config/chatgpt.ts");
const db = await import("../../src/lib/db/providers.ts");
const core = await import("../../src/lib/db/core.ts");

test.after(() => {
  core.resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

async function makeSender() {
  const token = await mintDashboardSessionToken(new TextEncoder().encode(process.env.JWT_SECRET));
  const owner = opaqueTokenFingerprint(`auth_token=${token}`);
  const send = (body: object) =>
    POST(
      new Request("https://router.example/api/oauth/chatgpt/session", {
        method: "POST",
        headers: {
          host: "router.example",
          origin: "https://router.example",
          cookie: `auth_token=${token}`,
          "content-type": "application/json",
        },
        body: JSON.stringify(body),
      })
    );
  return { owner, send };
}

test("completeAttempt returns distinct, secret-free error codes for each failure stage", async (t) => {
  const { owner, send } = await makeSender();
  const logged: unknown[][] = [];
  t.mock.method(console, "error", (...args: unknown[]) => {
    logged.push(args);
  });

  // 1. Token exchange invalid_grant -> token_exchange_rejected (400)
  {
    const { attempt } = createChatGptAttempt("https://router.example", 1455, "host-1");
    saveChatGptAttempt(attempt, owner);
    const fetchMock = t.mock.method(globalThis, "fetch", async () =>
      Response.json(
        { error: "invalid_grant", error_description: "SECRET_CODE_DETAIL_DO_NOT_LEAK" },
        { status: 400 }
      )
    );
    const res = await send({
      action: "complete",
      state: attempt.state,
      code: "secret-auth-code-1",
      clientId: "oaiapp_test1",
    });
    fetchMock.mock.restore();
    assert.equal(res.status, 400);
    const text = await res.text();
    const json = JSON.parse(text);
    assert.equal(json.error.code, "token_exchange_rejected");
    assert.ok(!text.includes("SECRET_CODE_DETAIL_DO_NOT_LEAK"));
    assert.ok(!text.includes("secret-auth-code-1"));
    assert.ok(!text.includes("oaiapp_test1"));
    assert.ok(!/same account|expired|already used/i.test(json.error.message));
  }

  // 1b. Token exchange invalid payload (200 with malformed body) -> token_exchange_failed (502, not network error)
  {
    const { attempt } = createChatGptAttempt("https://router.example", 1455, "host-1b");
    saveChatGptAttempt(attempt, owner);
    const fetchMock = t.mock.method(globalThis, "fetch", async () =>
      Response.json({ unexpected: "payload" }, { status: 200 })
    );
    const res = await send({
      action: "complete",
      state: attempt.state,
      code: "secret-auth-code-1b",
      clientId: "oaiapp_test1b",
    });
    fetchMock.mock.restore();
    assert.equal(res.status, 502);
    const json = await res.json();
    assert.equal(json.error.code, "token_exchange_failed");
    assert.match(json.error.message, /invalid token response/i);
    assert.ok(!/network/i.test(json.error.message));
  }

  // 2. Token exchange upstream 503 -> token_exchange_failed (502)
  {
    const { attempt } = createChatGptAttempt("https://router.example", 1455, "host-2");
    saveChatGptAttempt(attempt, owner);
    const fetchMock = t.mock.method(globalThis, "fetch", async () =>
      Response.json({ error: "temporarily_unavailable" }, { status: 503 })
    );
    const res = await send({
      action: "complete",
      state: attempt.state,
      code: "secret-auth-code-2",
      clientId: "oaiapp_test2",
    });
    fetchMock.mock.restore();
    assert.equal(res.status, 502);
    const json = await res.json();
    assert.equal(json.error.code, "token_exchange_failed");
    assert.ok(!/same account/i.test(json.error.message));
  }

  // 3. Identity verification failure -> identity_verification_failed (400)
  {
    const { attempt } = createChatGptAttempt("https://router.example", 1455, "host-3");
    saveChatGptAttempt(attempt, owner);
    const fetchMock = t.mock.method(globalThis, "fetch", async () =>
      Response.json({
        access_token: "secret-access-token",
        refresh_token: "secret-refresh-token",
        id_token: "not-a-valid-jwt",
        token_type: "Bearer",
        expires_in: 3600,
        scope: CHATGPT_PLAN_SCOPE,
      })
    );
    const res = await send({
      action: "complete",
      state: attempt.state,
      code: "secret-auth-code-3",
      clientId: "oaiapp_test3",
    });
    fetchMock.mock.restore();
    assert.equal(res.status, 400);
    const text = await res.text();
    const json = JSON.parse(text);
    assert.equal(json.error.code, "identity_verification_failed");
    assert.ok(!text.includes("secret-access-token"));
    assert.ok(!text.includes("secret-refresh-token"));
    assert.ok(!/same account/i.test(json.error.message));
  }

  const { privateKey, publicKey } = await generateKeyPair("RS256");
  const jwk = await exportJWK(publicKey);

  // 4. Account mismatch on reconnect -> account_mismatch (409)
  {
    const { attempt } = createChatGptAttempt("https://router.example", 1455, "host-4", {
      clientId: "oaiapp_reauth4",
      subject: "original-subject",
      connectionId: "conn-4",
    });
    saveChatGptAttempt(attempt, owner);
    const idToken = await new SignJWT({ nonce: attempt.nonce })
      .setProtectedHeader({ alg: "RS256", kid: "kid-20575" })
      .setIssuer("https://auth.openai.com")
      .setAudience("oaiapp_reauth4")
      .setSubject("different-subject")
      .setIssuedAt()
      .setExpirationTime("5m")
      .sign(privateKey);
    const fetchMock = t.mock.method(globalThis, "fetch", async (url: string | URL) => {
      if (String(url).endsWith("/.well-known/jwks.json")) {
        return Response.json({ keys: [{ ...jwk, kid: "kid-20575", alg: "RS256" }] });
      }
      return Response.json({
        access_token: "secret-access-4",
        refresh_token: "secret-refresh-4",
        id_token: idToken,
        token_type: "Bearer",
        expires_in: 3600,
        scope: CHATGPT_PLAN_SCOPE,
      });
    });
    const res = await send({
      action: "complete",
      state: attempt.state,
      code: "secret-auth-code-4",
      clientId: "oaiapp_reauth4",
    });
    fetchMock.mock.restore();
    assert.equal(res.status, 409);
    const json = await res.json();
    assert.equal(json.error.code, "account_mismatch");
    assert.match(json.error.message, /original account/i);
  }

  // 5. Connection persistence failure (removed registration) -> connection_persistence_failed (500)
  {
    const { attempt } = createChatGptAttempt("https://router.example", 1455, "host-5", {
      clientId: "oaiapp_reauth5",
      subject: "same-subject",
      connectionId: "non-existent-connection-id",
    });
    saveChatGptAttempt(attempt, owner);
    const idToken = await new SignJWT({ nonce: attempt.nonce })
      .setProtectedHeader({ alg: "RS256", kid: "kid-20575" })
      .setIssuer("https://auth.openai.com")
      .setAudience("oaiapp_reauth5")
      .setSubject("same-subject")
      .setIssuedAt()
      .setExpirationTime("5m")
      .sign(privateKey);
    const fetchMock = t.mock.method(globalThis, "fetch", async (url: string | URL) => {
      if (String(url).endsWith("/.well-known/jwks.json")) {
        return Response.json({ keys: [{ ...jwk, kid: "kid-20575", alg: "RS256" }] });
      }
      return Response.json({
        access_token: "secret-access-5",
        refresh_token: "secret-refresh-5",
        id_token: idToken,
        token_type: "Bearer",
        expires_in: 3600,
        scope: CHATGPT_PLAN_SCOPE,
      });
    });
    const res = await send({
      action: "complete",
      state: attempt.state,
      code: "secret-auth-code-5",
      clientId: "oaiapp_reauth5",
    });
    fetchMock.mock.restore();
    assert.equal(res.status, 500);
    const json = await res.json();
    assert.equal(json.error.code, "connection_persistence_failed");
    assert.ok(!/same account/i.test(json.error.message));
  }

  // 6. complete-url with mismatched client_id -> client_id_mismatch (400) + sanitized log
  {
    const { attempt } = createChatGptAttempt("https://router.example", 1455, "host-6", {
      clientId: "oaiapp_expected6",
      subject: "subject-6",
      connectionId: "conn-6",
    });
    saveChatGptAttempt(attempt, owner);
    const callbackUrl = new URL(attempt.redirectUri);
    callbackUrl.searchParams.set("code", "secret-auth-code-6");
    callbackUrl.searchParams.set("state", attempt.state);
    callbackUrl.searchParams.set("client_id", "oaiapp_wrong6");
    const res = await send({
      action: "complete-url",
      state: attempt.state,
      callbackUrl: callbackUrl.toString(),
    });
    assert.equal(res.status, 400);
    const text = await res.text();
    const json = JSON.parse(text);
    assert.equal(json.error.code, "client_id_mismatch");
    assert.ok(!text.includes("secret-auth-code-6"));
    assert.ok(!text.includes("oaiapp_wrong6"));
    assert.ok(!text.includes("oaiapp_expected6"));
  }

  // 7. Out-of-range expires_in on a new connection -> token_exchange_failed (502), not account_mismatch
  {
    const { attempt } = createChatGptAttempt("https://router.example", 1455, "host-7");
    saveChatGptAttempt(attempt, owner);
    const idToken = await new SignJWT({ nonce: attempt.nonce })
      .setProtectedHeader({ alg: "RS256", kid: "kid-20575" })
      .setIssuer("https://auth.openai.com")
      .setAudience("oaiapp_test7")
      .setSubject("new-subject-7")
      .setIssuedAt()
      .setExpirationTime("5m")
      .sign(privateKey);
    const fetchMock = t.mock.method(globalThis, "fetch", async (url: string | URL) => {
      if (String(url).endsWith("/.well-known/jwks.json")) {
        return Response.json({ keys: [{ ...jwk, kid: "kid-20575", alg: "RS256" }] });
      }
      return Response.json({
        access_token: "secret-access-7",
        refresh_token: "secret-refresh-7",
        id_token: idToken,
        token_type: "Bearer",
        expires_in: 8_640_000_000_001,
        scope: CHATGPT_PLAN_SCOPE,
      });
    });
    const res = await send({
      action: "complete",
      state: attempt.state,
      code: "secret-auth-code-7",
      clientId: "oaiapp_test7",
    });
    fetchMock.mock.restore();
    assert.equal(res.status, 502);
    const json = await res.json();
    assert.equal(json.error.code, "token_exchange_failed");
    assert.match(json.error.message, /invalid token response/i);
  }

  // Verify server logs were emitted for each failure and contain no secrets
  assert.equal(logged.length, 8);
  const serializedLogs = JSON.stringify(logged);
  assert.ok(!serializedLogs.includes("secret-auth-code"));
  assert.ok(!serializedLogs.includes("secret-access"));
  assert.ok(!serializedLogs.includes("oaiapp_"));
  assert.ok(!serializedLogs.includes("SECRET_CODE_DETAIL_DO_NOT_LEAK"));
  assert.ok(serializedLogs.includes("invalid_grant"));
  assert.ok(serializedLogs.includes("client_id_mismatch"));
  void db;
});
