/**
 * Passkey ceremony helpers that do not open SQLite: challenge lifetime,
 * origin/RP ID trust, and the WebAuthn seam defaulting to the real library.
 */
import test from "node:test";
import assert from "node:assert/strict";
import * as webauthn from "@simplewebauthn/server";
import { isPublicApiRoute } from "../../src/shared/constants/publicApiRoutes.ts";
import {
  PASSKEY_CHALLENGE_TTL_MS,
  consumePasskeyChallenge,
  issuePasskeyChallenge,
  passkeyCeremony,
  passkeyChallengeInternals,
  resetPasskeyChallengesForTests,
  resolvePasskeyRp,
} from "../../src/lib/auth/passkey.ts";

const ORIGIN_ENV = [
  "OMNIROUTE_PUBLIC_BASE_URL",
  "NEXT_PUBLIC_BASE_URL",
  "NEXT_PUBLIC_APP_URL",
  "OMNIROUTE_TRUST_PROXY",
  "OMNIROUTE_PEER_STAMP_TOKEN",
] as const;

const savedEnv = new Map<string, string | undefined>();
for (const name of ORIGIN_ENV) savedEnv.set(name, process.env[name]);

function restoreEnv() {
  for (const name of ORIGIN_ENV) {
    const saved = savedEnv.get(name);
    if (saved === undefined) delete process.env[name];
    else process.env[name] = saved;
  }
}

function clearOriginEnv() {
  for (const name of ORIGIN_ENV) delete process.env[name];
}

test.beforeEach(() => {
  clearOriginEnv();
  resetPasskeyChallengesForTests();
});

test.after(() => {
  restoreEnv();
  resetPasskeyChallengesForTests();
});

test("the ceremony seam starts as the installed WebAuthn library", () => {
  assert.equal(
    passkeyCeremony.generateAuthenticationOptions,
    webauthn.generateAuthenticationOptions
  );
  assert.equal(passkeyCeremony.generateRegistrationOptions, webauthn.generateRegistrationOptions);
  assert.equal(passkeyCeremony.verifyAuthenticationResponse, webauthn.verifyAuthenticationResponse);
  assert.equal(passkeyCeremony.verifyRegistrationResponse, webauthn.verifyRegistrationResponse);
});

test("a login challenge is single-use", () => {
  const issued = issuePasskeyChallenge({
    kind: "login",
    challenge: "challenge-1",
    origin: "http://localhost",
    rpID: "localhost",
    clientKey: "203.0.113.10",
  });
  assert.ok(issued);
  const first = consumePasskeyChallenge("login", issued.id);
  assert.equal(first?.challenge, "challenge-1");
  assert.equal(consumePasskeyChallenge("login", issued.id), null);
});

test("an expired challenge is rejected and cannot be replayed", () => {
  passkeyChallengeInternals.now = () => 1_000_000;
  const issued = issuePasskeyChallenge({
    kind: "login",
    challenge: "challenge-old",
    origin: "http://localhost",
    rpID: "localhost",
    clientKey: "203.0.113.11",
  });
  assert.ok(issued);
  passkeyChallengeInternals.now = () => 1_000_000 + PASSKEY_CHALLENGE_TTL_MS;
  assert.equal(consumePasskeyChallenge("login", issued.id), null);
  passkeyChallengeInternals.now = () => 1_000_000;
  assert.equal(consumePasskeyChallenge("login", issued.id), null);
});

test("a registration challenge is bound to the session id", () => {
  const issued = issuePasskeyChallenge({
    kind: "register",
    challenge: "challenge-reg",
    origin: "http://localhost",
    rpID: "localhost",
    clientKey: "203.0.113.12",
    sessionJti: "session-a",
  });
  assert.ok(issued);
  assert.equal(consumePasskeyChallenge("register", issued.id, "session-b"), null);
  assert.equal(consumePasskeyChallenge("register", issued.id, "session-a"), null);
});

test("one client cannot hold more than five live challenges", () => {
  const clientKey = "203.0.113.13";
  for (let i = 0; i < 5; i += 1) {
    assert.ok(
      issuePasskeyChallenge({
        kind: "login",
        challenge: `c-${i}`,
        origin: "http://localhost",
        rpID: "localhost",
        clientKey,
      })
    );
  }
  assert.equal(
    issuePasskeyChallenge({
      kind: "login",
      challenge: "overflow",
      origin: "http://localhost",
      rpID: "localhost",
      clientKey,
    }),
    null
  );
});

function request(origin: string, headers: Record<string, string> = {}) {
  return new Request("http://localhost/api/auth/passkey/login/options", {
    method: "POST",
    headers: { origin, ...headers },
  });
}

test("localhost http is an acceptable passkey origin", () => {
  assert.deepEqual(resolvePasskeyRp(request("http://localhost", { host: "localhost" })), {
    origin: "http://localhost",
    rpID: "localhost",
  });
});

test("an IP hostname and plain http on a public host are rejected", () => {
  assert.equal(resolvePasskeyRp(request("http://127.0.0.1", { host: "127.0.0.1" })), null);
  assert.equal(resolvePasskeyRp(request("http://example.com", { host: "example.com" })), null);
  assert.equal(
    resolvePasskeyRp(request("https://example.com/path", { host: "example.com" })),
    null
  );
  assert.equal(
    resolvePasskeyRp(request("https://user:pass@example.com", { host: "example.com" })),
    null
  );
});

test("https on the Host header is accepted", () => {
  assert.deepEqual(resolvePasskeyRp(request("https://example.com", { host: "example.com" })), {
    origin: "https://example.com",
    rpID: "example.com",
  });
});

test("a configured public base URL is trusted even when Host is localhost", () => {
  process.env.OMNIROUTE_PUBLIC_BASE_URL = "https://dash.example";
  assert.deepEqual(resolvePasskeyRp(request("https://dash.example", { host: "localhost:20128" })), {
    origin: "https://dash.example",
    rpID: "dash.example",
  });
});

test("x-forwarded-host is ignored unless the proxy stamp is already trusted", () => {
  const headers = {
    host: "localhost",
    "x-forwarded-host": "dash.example",
  };
  assert.equal(resolvePasskeyRp(request("https://dash.example", headers)), null);

  process.env.OMNIROUTE_TRUST_PROXY = "loopback";
  process.env.OMNIROUTE_PEER_STAMP_TOKEN = "passkey-stamp-token";
  assert.deepEqual(
    resolvePasskeyRp(
      request("https://dash.example", {
        ...headers,
        "x-omniroute-peer-ip": "passkey-stamp-token|127.0.0.1",
      })
    ),
    { origin: "https://dash.example", rpID: "dash.example" }
  );
});

test("passkey login routes are public exact paths and management routes are not", () => {
  assert.equal(isPublicApiRoute("/api/auth/passkey/login/options", "POST"), true);
  assert.equal(isPublicApiRoute("/api/auth/passkey/login/verify", "POST"), true);
  assert.equal(isPublicApiRoute("/api/auth/passkey/login/options/extra", "POST"), false);
  assert.equal(isPublicApiRoute("/api/auth/passkey/register/options", "POST"), false);
  assert.equal(isPublicApiRoute("/api/auth/passkey/register/verify", "POST"), false);
  assert.equal(isPublicApiRoute("/api/auth/passkey/credentials", "GET"), false);
});
