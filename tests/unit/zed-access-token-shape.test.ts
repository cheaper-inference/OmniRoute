/**
 * decryptZedAccessToken must hand back a token only when the decrypted bytes look like one.
 * With OpenSSL 3 the PKCS#1 v1.5 fallback does not throw for a ciphertext made for another
 * key (it returns pseudo-random bytes), so the shape check is what tells a real token from
 * noise. All keys here are generated per run.
 */
import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";

import {
  decryptZedAccessToken,
  encodeZedPrivateKeyVerifier,
} from "../../open-sse/shared/zedAuth.ts";

const newPair = () =>
  crypto.generateKeyPairSync("rsa", {
    modulusLength: 2048,
    publicKeyEncoding: { type: "pkcs1", format: "pem" },
    privateKeyEncoding: { type: "pkcs1", format: "pem" },
  });

const PLACEHOLDER = "placeholder-token-0123456789";
const OAEP = crypto.constants.RSA_PKCS1_OAEP_PADDING;
const PKCS1 = crypto.constants.RSA_PKCS1_PADDING;

const encryptFor = (publicKey: string, padding: number, text: string | Buffer) =>
  crypto
    .publicEncrypt(
      { key: publicKey, padding, oaepHash: "sha256" },
      typeof text === "string" ? Buffer.from(text, "utf8") : text
    )
    .toString("base64url");

test("a ciphertext made for another key pair is rejected, never returned as a token", () => {
  const verifier = encodeZedPrivateKeyVerifier(newPair().privateKey);
  const returned: number[] = [];
  for (let i = 0; i < 12; i++) {
    const other = newPair();
    for (const padding of [OAEP, PKCS1]) {
      const ciphertext = encryptFor(other.publicKey, padding, PLACEHOLDER);
      try {
        returned.push(decryptZedAccessToken(ciphertext, verifier).length);
      } catch (error) {
        assert.match((error as Error).message, /Failed to decrypt Zed access token/);
      }
    }
  }
  assert.deepEqual(returned, [], `wrong-key decrypts returned a value (lengths ${returned})`);
});

test("a ciphertext made for the matching key still decrypts with either padding", () => {
  const mine = newPair();
  const verifier = encodeZedPrivateKeyVerifier(mine.privateKey);
  for (const padding of [OAEP, PKCS1]) {
    assert.equal(
      decryptZedAccessToken(encryptFor(mine.publicKey, padding, PLACEHOLDER), verifier),
      PLACEHOLDER
    );
  }
});

test("a PKCS#1 v1.5 plaintext of the minimum length, or with a space in it, is accepted", () => {
  const mine = newPair();
  const verifier = encodeZedPrivateKeyVerifier(mine.privateKey);
  for (const token of ["a".repeat(16), '{"id": 1, "token": "placeholder"}']) {
    assert.equal(decryptZedAccessToken(encryptFor(mine.publicKey, PKCS1, token), verifier), token);
  }
});

test("a PKCS#1 v1.5 plaintext that is not a plain visible-ASCII token is rejected", () => {
  const mine = newPair();
  const verifier = encodeZedPrivateKeyVerifier(mine.privateKey);
  const cases: Array<[string, string | Buffer]> = [
    ["too short", "short"],
    ["one char below the minimum", "a".repeat(15)],
    ["control character inside", "placeholder\u0000token-0123456789"],
    ["tab inside", "placeholder\ttoken-0123456789"],
    ["not ASCII", "placeholder-token-\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9"],
    ["invalid UTF-8", Buffer.alloc(16, 0xff)],
  ];
  for (const [label, plain] of cases) {
    assert.throws(
      () => decryptZedAccessToken(encryptFor(mine.publicKey, PKCS1, plain), verifier),
      /Failed to decrypt Zed access token/,
      label
    );
  }
});
