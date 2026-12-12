// #21941: the OAuth callback page relays code/state through localStorage as a fallback.
// Abandoned entries must not outlive the 30 s freshness window, and malformed relay data must
// not stay in storage either. The helper deletes both; a fresh entry is returned untouched so
// the waiting modal can handle it and then remove it.
import test from "node:test";
import assert from "node:assert/strict";

const { OAUTH_CALLBACK_MAX_AGE_MS, OAUTH_CALLBACK_STORAGE_KEY, readOAuthCallbackStorage } =
  await import("../../src/shared/utils/oauthCallbackStorage.ts");

function fakeStorage(initial: string | null) {
  let value = initial;
  let removed = 0;
  return {
    getItem: (_key: string) => value,
    removeItem: (_key: string) => {
      value = null;
      removed++;
    },
    get removed() {
      return removed;
    },
    get value() {
      return value;
    },
  };
}

const NOW = 1_800_000_000_000;
const freshEntry = (overrides: Record<string, unknown> = {}) =>
  JSON.stringify({
    code: "auth-code",
    state: "csrf-state",
    error: null,
    errorDescription: null,
    timestamp: NOW - 1_000,
    ...overrides,
  });

test("a fresh relayed callback is returned and left for the modal to remove", () => {
  const storage = fakeStorage(freshEntry());
  const data = readOAuthCallbackStorage(storage, NOW);

  assert.equal(data?.code, "auth-code");
  assert.equal(data?.state, "csrf-state");
  assert.equal(storage.removed, 0, "a fresh entry is handled, not deleted by the reader");
  assert.notEqual(storage.value, null);
});

test("an expired relayed callback is deleted and not returned", () => {
  const storage = fakeStorage(freshEntry({ timestamp: NOW - OAUTH_CALLBACK_MAX_AGE_MS }));
  assert.equal(readOAuthCallbackStorage(storage, NOW), null);
  assert.equal(storage.removed, 1);
  assert.equal(storage.value, null);
});

test("malformed or shapeless relay data is deleted", () => {
  for (const raw of [
    "{not json",
    "null",
    '"a string"',
    "[1,2,3]",
    JSON.stringify({ code: "auth-code", state: "csrf-state" }),
    JSON.stringify({ code: "auth-code", timestamp: "yesterday" }),
  ]) {
    const storage = fakeStorage(raw);
    assert.equal(readOAuthCallbackStorage(storage, NOW), null, raw);
    assert.equal(storage.removed, 1, `expected ${raw} to be removed`);
  }
});

test("a future timestamp is treated as fresh (small clock skew is tolerated)", () => {
  const storage = fakeStorage(freshEntry({ timestamp: NOW + 1_000 }));
  assert.equal(readOAuthCallbackStorage(storage, NOW)?.code, "auth-code");
  assert.equal(storage.removed, 0);
});

test("a missing entry is a no-op", () => {
  const storage = fakeStorage(null);
  assert.equal(readOAuthCallbackStorage(storage, NOW), null);
  assert.equal(storage.removed, 0);
});

test("the storage key stays the one the callback page writes", () => {
  assert.equal(OAUTH_CALLBACK_STORAGE_KEY, "oauth_callback");
});
