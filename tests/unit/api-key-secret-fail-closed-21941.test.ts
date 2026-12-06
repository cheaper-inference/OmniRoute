// #21941: `encrypt()` falls back to the plaintext input when it cannot encrypt (missing key
// material, cipher failure). `encryptApiKeySecret()` must not treat that fallback as success:
// with encryption enabled, writing the plaintext secret into `api_keys.key` silently downgrades
// the deployment. The fail-closed branch is exercised through the injectable encrypt function
// so the real process-wide key cache and cipher stay untouched.
import test from "node:test";
import assert from "node:assert/strict";

process.env.STORAGE_ENCRYPTION_KEY =
  process.env.STORAGE_ENCRYPTION_KEY ?? "test-secret-with-enough-entropy-for-scrypt";

const { encryptApiKeySecret } = await import("../../src/lib/db/apiKeys/secretAtRest.ts");

test("an enabled deployment stores the API key inside an enc:v1 envelope", () => {
  const stored = encryptApiKeySecret("sk-live-test-key");
  assert.match(stored, /^enc:v1:/);
});

test("an encryption fallback to plaintext aborts the write", () => {
  assert.throws(
    () => encryptApiKeySecret("sk-live-test-key", (value) => value),
    /Refusing to store an API key in plaintext/
  );
});

test("a missing encryption result aborts the write", () => {
  assert.throws(
    () => encryptApiKeySecret("sk-live-test-key", () => null),
    /Refusing to store an API key in plaintext/
  );
  assert.throws(
    () => encryptApiKeySecret("sk-live-test-key", () => undefined),
    /Refusing to store an API key in plaintext/
  );
});

test("an already encrypted input is accepted unchanged", () => {
  const envelope = "enc:v1:00112233445566778899aabbccddeeff:deadbeef:cafebabe";
  assert.equal(
    encryptApiKeySecret(envelope, (value) => value),
    envelope
  );
});

test("an empty secret keeps the passthrough (nothing to encrypt)", () => {
  assert.equal(
    encryptApiKeySecret("", () => "would-not-be-used"),
    ""
  );
});
