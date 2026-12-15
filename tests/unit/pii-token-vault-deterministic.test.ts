// Deterministic PII surrogate mode (#22920): the same value maps to the same surrogate on every
// request when PII_TOKEN_MODE=deterministic + PII_TOKEN_SECRET are set, preserving prompt caching.
import test from "node:test";
import assert from "node:assert/strict";

const { RequestTokenVault, PII_TOKEN_PATTERN } =
  await import("../../open-sse/utils/piiTokenVault.ts");

function withEnv<T>(env: Record<string, string | undefined>, fn: () => T): T {
  const prev = {
    PII_TOKEN_MODE: process.env.PII_TOKEN_MODE,
    PII_TOKEN_SECRET: process.env.PII_TOKEN_SECRET,
    PII_TOKEN_SCOPE: process.env.PII_TOKEN_SCOPE,
  };
  try {
    for (const [k, v] of Object.entries(env)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
    return fn();
  } finally {
    for (const [k, v] of Object.entries(prev)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  }
}

test("deterministic mode maps the same value to the same surrogate across vaults", () => {
  withEnv(
    {
      PII_TOKEN_MODE: "deterministic",
      PII_TOKEN_SECRET: "test-secret",
      PII_TOKEN_SCOPE: undefined,
    },
    () => {
      const a = new RequestTokenVault();
      const b = new RequestTokenVault();
      const ta = a.tokenize("email", "jane@example.com")!;
      const tb = b.tokenize("email", "jane@example.com")!;
      assert.equal(ta, tb);
      assert.match(ta, PII_TOKEN_PATTERN);
      assert.equal(a.resolve(ta), "jane@example.com");
      assert.equal(b.resolve(tb), "jane@example.com");
      // Different values derive different surrogates.
      const other = a.tokenize("email", "john@example.com")!;
      assert.notEqual(other, ta);
      a.dispose();
      b.dispose();
    }
  );
});

test("deterministic mode changes the surrogate when the scope changes", () => {
  withEnv(
    {
      PII_TOKEN_MODE: "deterministic",
      PII_TOKEN_SECRET: "test-secret",
      PII_TOKEN_SCOPE: "session-a",
    },
    () => {
      const a = new RequestTokenVault();
      const ta = a.tokenize("email", "jane@example.com")!;
      a.dispose();
      process.env.PII_TOKEN_SCOPE = "session-b";
      const b = new RequestTokenVault();
      const tb = b.tokenize("email", "jane@example.com")!;
      assert.notEqual(ta, tb);
      b.dispose();
    }
  );
});

test("deterministic mode without a secret keeps the random default", () => {
  withEnv(
    { PII_TOKEN_MODE: "deterministic", PII_TOKEN_SECRET: undefined, PII_TOKEN_SCOPE: undefined },
    () => {
      const a = new RequestTokenVault();
      const b = new RequestTokenVault();
      const ta = a.tokenize("email", "jane@example.com")!;
      const tb = b.tokenize("email", "jane@example.com")!;
      assert.notEqual(ta, tb);
      a.dispose();
      b.dispose();
    }
  );
});

test("surrogate collisions with a different value get a numeric suffix and restore exactly", () => {
  const vault = new RequestTokenVault({ deriveDeterministicNonce: () => "AAAAAAAA" });
  const first = vault.tokenize("email", "first@example.com")!;
  const second = vault.tokenize("email", "second@example.com")!;
  const firstAgain = vault.tokenize("email", "first@example.com")!;
  assert.equal(first, "<<PII_EMAIL_AAAAAAAA_1>>");
  assert.equal(second, "<<PII_EMAIL_AAAAAAAA_2>>");
  assert.equal(firstAgain, first);
  assert.equal(vault.resolve(first), "first@example.com");
  assert.equal(vault.resolve(second), "second@example.com");
  vault.dispose();
});
