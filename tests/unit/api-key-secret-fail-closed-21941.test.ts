// #21941: `encrypt()` falls back to the plaintext input when it cannot encrypt (missing key
// material, cipher failure). `encryptApiKeySecret()` must not treat that fallback as success:
// with encryption enabled, writing the plaintext secret into `api_keys.key` silently downgrades
// the deployment. The fail-closed branch is exercised through the injectable encrypt function
// so the real process-wide key cache and cipher stay untouched.
import test from "node:test";
import assert from "node:assert/strict";

const previousEncryptionKey = process.env.STORAGE_ENCRYPTION_KEY;
// Always a nonempty key: an exported empty STORAGE_ENCRYPTION_KEY would leave encryption
// disabled and make every assertion below test the wrong branch.
process.env.STORAGE_ENCRYPTION_KEY = "test-secret-with-enough-entropy-for-scrypt";

const { buildLegacyApiKeyUpdate, encryptApiKeySecret } =
  await import("../../src/lib/db/apiKeys/secretAtRest.ts");

test.after(() => {
  if (previousEncryptionKey === undefined) delete process.env.STORAGE_ENCRYPTION_KEY;
  else process.env.STORAGE_ENCRYPTION_KEY = previousEncryptionKey;
});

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

test("a legacy row keeps its plaintext value but gains a hash when encryption is unavailable", () => {
  const next = buildLegacyApiKeyUpdate(
    { id: 7, key: "sk-legacy-plaintext", key_hash: null, key_prefix: null },
    true,
    () => {
      throw new Error("encryption unavailable");
    }
  );

  assert.ok(next);
  assert.equal(next.key, "sk-legacy-plaintext", "no new plaintext value is written");
  assert.equal(next.encrypted, false);
  assert.match(next.keyHash, /^[0-9a-f]{64}$/, "the hash still makes the legacy key usable");
  assert.equal(next.keyPrefix, "sk-legacy-pl");
});

test("a legacy row is encrypted when the cipher works", () => {
  const next = buildLegacyApiKeyUpdate(
    { id: 8, key: "sk-legacy-plaintext", key_hash: null, key_prefix: null },
    true,
    encryptApiKeySecret
  );

  assert.ok(next);
  assert.equal(next.encrypted, true);
  assert.match(next.key, /^enc:v1:/);
});

test("a legacy row keeps a pre-existing hash and prefix", () => {
  const next = buildLegacyApiKeyUpdate(
    { id: 9, key: "sk-legacy-plaintext", key_hash: "stored-hash", key_prefix: "stored-pref" },
    true,
    () => {
      throw new Error("encryption unavailable");
    }
  );

  assert.equal(next?.keyHash, "stored-hash");
  assert.equal(next?.keyPrefix, "stored-pref");
});
