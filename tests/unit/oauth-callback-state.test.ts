import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { isCallbackStateAcceptable } from "../../src/shared/components/oauthCallbackState.ts";
import { createZedNativeAuthData, decryptZedAccessToken } from "../../open-sse/shared/zedAuth.ts";

test("a relayed callback must echo the active attempt's state (GHSA-3fxv-j4h8-9mgg)", () => {
  assert.equal(isCallbackStateAcceptable("abc", "abc"), true);
  assert.equal(isCallbackStateAcceptable("abc", "other"), false);
  assert.equal(isCallbackStateAcceptable("abc", null), false);
  assert.equal(isCallbackStateAcceptable("abc", undefined), false);
  assert.equal(isCallbackStateAcceptable("abc", ""), false);
});

test("an attempt without a state has nothing to bind to", () => {
  assert.equal(isCallbackStateAcceptable(null, null), true);
  assert.equal(isCallbackStateAcceptable(undefined, "x"), true);
  assert.equal(isCallbackStateAcceptable("", null), true);
});

// #20580 (Zed Hosted): a provider whose redirect cannot echo state.
test("#20580: a stateless provider issues no state so a genuine relay is accepted", async () => {
  const { generateAuthData } = await import("../../src/lib/oauth/providers.ts");
  for (const id of ["zed-hosted"]) {
    const authData: { state?: string } = generateAuthData(id, "http://localhost:20128/callback");
    assert.equal(authData.state, undefined, `${id} issues no state`);
    assert.equal(isCallbackStateAcceptable(authData.state, null), true);
  }
});

test("#20576/#20580 negative: state-carrying providers still reject missing or wrong state", async () => {
  const { generateAuthData } = await import("../../src/lib/oauth/providers.ts");
  for (const id of ["github", "codex", "claude"]) {
    const authData: { state?: string } = generateAuthData(id, "http://localhost:20128/callback");
    assert.ok(authData.state, `${id} still issues a state`);
    assert.equal(isCallbackStateAcceptable(authData.state, null), false);
    assert.equal(isCallbackStateAcceptable(authData.state, undefined), false);
    assert.equal(isCallbackStateAcceptable(authData.state, "forged"), false);
    assert.equal(isCallbackStateAcceptable(authData.state, authData.state), true);
  }
});

// #20580: Zed Hosted needs no state because its access token is RSA-encrypted to the attempt's
// one-time key. A callback produced for a different key pair must never yield that token.
test("#20580: a Zed token encrypted to another attempt's key is never recovered", () => {
  const victim = createZedNativeAuthData();
  const { publicKey: attackerPublicKey } = crypto.generateKeyPairSync("rsa", {
    modulusLength: 2048,
    publicKeyEncoding: { type: "pkcs1", format: "pem" },
    privateKeyEncoding: { type: "pkcs1", format: "pem" },
  });
  const attackerToken = "zed_attacker_access_token";
  for (const padding of [
    crypto.constants.RSA_PKCS1_OAEP_PADDING,
    crypto.constants.RSA_PKCS1_PADDING,
  ]) {
    const foreign = crypto
      .publicEncrypt(
        { key: attackerPublicKey, padding, oaepHash: "sha256" },
        Buffer.from(attackerToken, "utf8")
      )
      .toString("base64url");
    let recovered: string | null = null;
    try {
      recovered = decryptZedAccessToken(foreign, victim.privateKeyVerifier);
    } catch {
      recovered = null; // rejected outright
    }
    // OpenSSL's PKCS#1 v1.5 implicit rejection may return random bytes instead of throwing;
    // either way the attacker's token must not come out.
    assert.notEqual(recovered, attackerToken);
  }
});
