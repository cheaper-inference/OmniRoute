// Deterministic PII surrogates (owner design 2026-12-15): the same value must map to the same
// token across requests so prompt prefixes stay byte-stable, without ever exposing the value.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-pii-deterministic-"));

const {
  RequestTokenVault,
  PII_TOKEN_PATTERN,
  runWithTokenVault,
  getActiveRequestTokenVault,
  hasMintedPiiTokens,
} = await import("../../src/lib/pii/tokenVault.ts");

const SECRET = "fixture-".repeat(4);
const EMAIL = "minxi@example.com";

function withEnv(env: Record<string, string | undefined>, fn: () => void): void {
  const saved: Record<string, string | undefined> = {};
  for (const key of Object.keys(env)) {
    saved[key] = process.env[key];
    if (env[key] === undefined) delete process.env[key];
    else process.env[key] = env[key];
  }
  try {
    fn();
  } finally {
    for (const key of Object.keys(saved)) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
  }
}

function tokenFor(value: string): string {
  const vault = new RequestTokenVault();
  const token = vault.tokenize("email", value);
  vault.dispose();
  if (token === null) throw new Error("tokenize returned null");
  return token;
}

test("deterministic mode is stable across requests for the same value", () => {
  withEnv(
    { PII_TOKEN_MODE: "deterministic", PII_TOKEN_SECRET: SECRET, PII_TOKEN_SCOPE: undefined },
    () => {
      const first = tokenFor(EMAIL);
      const second = tokenFor(EMAIL);
      assert.equal(
        first,
        second,
        "the same value must yield the same surrogate on another request"
      );
      assert.match(first, PII_TOKEN_PATTERN);
      assert.match(
        first,
        /^<<PII_EMAIL_[A-Z]{12}_1>>$/,
        "12 uppercase letters plus a fixed suffix"
      );
      assert.ok(!first.includes(EMAIL), "the surrogate must not contain the raw value");
    }
  );
});

test("the default mode is random even when a secret is present", () => {
  withEnv({ PII_TOKEN_MODE: undefined, PII_TOKEN_SECRET: SECRET }, () => {
    assert.notEqual(tokenFor(EMAIL), tokenFor(EMAIL));
  });
});

test("off/false/0 select the legacy random mode", () => {
  for (const mode of ["off", "false", "0"]) {
    withEnv({ PII_TOKEN_MODE: mode, PII_TOKEN_SECRET: SECRET }, () => {
      assert.notEqual(tokenFor(EMAIL), tokenFor(EMAIL));
    });
  }
});

test("an explicit nonce wins over deterministic mode", () => {
  withEnv({ PII_TOKEN_MODE: "deterministic", PII_TOKEN_SECRET: SECRET }, () => {
    const vault = new RequestTokenVault({ nonce: "QWERTYUI" });
    assert.equal(vault.tokenize("email", EMAIL), "<<PII_EMAIL_QWERTYUI_1>>");
    vault.dispose();
  });
});

test("different values get different surrogates", () => {
  withEnv({ PII_TOKEN_MODE: "deterministic", PII_TOKEN_SECRET: SECRET }, () => {
    assert.notEqual(tokenFor(EMAIL), tokenFor("other@example.com"));
  });
});

test("a scope change changes the surrogate", () => {
  withEnv(
    { PII_TOKEN_MODE: "deterministic", PII_TOKEN_SECRET: SECRET, PII_TOKEN_SCOPE: "session-a" },
    () => {
      const a = tokenFor(EMAIL);
      withEnv({ PII_TOKEN_SCOPE: "session-b" }, () => {
        assert.notEqual(a, tokenFor(EMAIL));
      });
    }
  );
});

test("short or constant secrets fall back to per-request tokens", (t) => {
  const warn = t.mock.method(process, "emitWarning", () => {});
  for (const weak of ["ab".repeat(7), "z".repeat(32)]) {
    withEnv({ PII_TOKEN_MODE: "deterministic", PII_TOKEN_SECRET: weak }, () => {
      assert.notEqual(tokenFor(EMAIL), tokenFor(EMAIL));
    });
  }
  assert.equal(warn.mock.callCount(), 4);
});

test("without a secret the vault keeps the old random behaviour", () => {
  withEnv({ PII_TOKEN_MODE: "deterministic", PII_TOKEN_SECRET: undefined }, () => {
    assert.notEqual(tokenFor(EMAIL), tokenFor(EMAIL));
  });
});

test("random mode keeps producing per-request surrogates even with a secret", () => {
  withEnv({ PII_TOKEN_MODE: "random", PII_TOKEN_SECRET: SECRET }, () => {
    assert.notEqual(tokenFor(EMAIL), tokenFor(EMAIL));
  });
});

test("a redacted request body is byte-identical across requests", () => {
  withEnv({ PII_TOKEN_MODE: "deterministic", PII_TOKEN_SECRET: SECRET }, () => {
    const prompt = `Commit rules: author Minxi Hou <${EMAIL}>, GPG-signed.`;
    const render = () => {
      const vault = new RequestTokenVault();
      const token = vault.tokenize("email", EMAIL);
      assert.ok(token, "minting must not fail, otherwise this test would pass vacuously");
      const body = prompt.replace(EMAIL, token);
      vault.dispose();
      return body;
    };
    assert.equal(render(), render(), "the redacted body must be byte-identical between requests");
  });
});

test("restore returns the original value, including JSON-escaped fragments", () => {
  withEnv({ PII_TOKEN_MODE: "deterministic", PII_TOKEN_SECRET: SECRET }, () => {
    const vault = new RequestTokenVault();
    const token = vault.tokenize("email", EMAIL);
    assert.ok(token);
    assert.equal(vault.replaceTokens(`contact ${token}`), `contact ${EMAIL}`);
    assert.equal(vault.replaceTokens(token, "json"), EMAIL);
    vault.dispose();
  });
});

test("the same value inside one vault is only minted once", () => {
  withEnv({ PII_TOKEN_MODE: "deterministic", PII_TOKEN_SECRET: SECRET }, () => {
    const vault = new RequestTokenVault();
    const a = vault.tokenize("email", EMAIL);
    const b = vault.tokenize("email", EMAIL);
    assert.equal(a, b);
    assert.equal(vault.size, 1);
    vault.dispose();
  });
});

test("request mint history survives disposal without exposing a disposed vault", () => {
  assert.equal(hasMintedPiiTokens(), false);
  const vault = new RequestTokenVault();
  runWithTokenVault(vault, () => {
    assert.equal(hasMintedPiiTokens(), false);
    assert.ok(vault.tokenize("email", EMAIL));
    assert.equal(hasMintedPiiTokens(), true);
    vault.dispose();
    assert.equal(getActiveRequestTokenVault(), undefined);
    assert.equal(hasMintedPiiTokens(), true);
  });
  assert.equal(hasMintedPiiTokens(), false);
});

test("vault enforces cumulative UTF-8 byte budget after multiple inserts", () => {
  const vault = new RequestTokenVault({ limits: { maxTotalBytes: 6 } });
  try {
    assert.ok(vault.tokenize("PERSON", "王"));
    assert.ok(vault.tokenize("PERSON", "李"));
    assert.equal(vault.tokenize("PERSON", "A"), null);
  } finally {
    vault.dispose();
  }
});
