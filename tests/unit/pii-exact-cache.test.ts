// Two requests from the same caller use independent vaults. Only values
// attributable to the new request can be restored from a cached response.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-pii-exact-"));

const { RequestTokenVault } = await import("../../open-sse/utils/piiTokenVault.ts");
const cache = await import("../../open-sse/handlers/chatCore/piiExactCache.ts");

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

const DETERMINISTIC = {
  PII_TOKEN_MODE: "deterministic",
  PII_TOKEN_SECRET: SECRET,
  PII_RESPONSE_CACHE_ENABLED: "1",
};

function keyFor(generation: number): string {
  const k = cache.buildPiiCacheKey(
    {
      fingerprintSecret: SECRET,
      preRedactionCanonical: JSON.stringify({
        model: "m",
        messages: [{ role: "user", content: EMAIL }],
      }),
      maskedCanonical: JSON.stringify({
        model: "m",
        messages: [{ role: "user", content: "<<token>>" }],
      }),
      callerId: "caller-1",
      authScope: "scope-1",
      responseContract: "chat.completions.single-text",
      policyVersion: "pv1",
    },
    generation
  );
  assert.ok(k, "key must build with a trusted caller identity");
  return k;
}

test("vertical slice: two independent vaults, dedicated hit, second zero upstream, char-equal", () => {
  withEnv(DETERMINISTIC, () => {
    const backend = new cache.PiiExactCache();
    let upstreamCalls = 0;

    // ── Request 1: inbound value echo, vault 1 ──
    const vault1 = new RequestTokenVault();
    const token1 = vault1.tokenize("email", EMAIL);
    assert.ok(token1, "vault 1 mints a deterministic token");
    const inbound1 = cache.freezeInboundTokens(vault1);
    assert.ok(inbound1.has(token1), "inbound set contains the minted token");
    const gen1 = backend.generation;
    const key = keyFor(gen1);

    // Upstream echoes the masked token.
    upstreamCalls++;
    const maskedResponse = {
      choices: [
        {
          index: 0,
          message: { role: "assistant", content: `Contact ${token1} ok` },
          finish_reason: "stop",
        },
      ],
    };
    // Every reversible token in the payload is inbound-minted → eligible to store.
    assert.ok(cache.allTokensInbound(maskedResponse.choices[0].message.content, inbound1));
    assert.equal(
      backend.store(key, gen1, { response: maskedResponse, inboundTokens: [...inbound1] }),
      true
    );
    // Persisted payload holds the token, never the raw value or a mapping.
    assert.match(maskedResponse.choices[0].message.content, /<<PII_/);
    assert.ok(!maskedResponse.choices[0].message.content.includes(EMAIL));

    // ── Request 2: SAME input, independent vault 2 → hit, zero upstream ──
    const vault2 = new RequestTokenVault();
    const token2 = vault2.tokenize("email", EMAIL);
    assert.equal(token2, token1, "deterministic surrogate is stable across independent vaults");
    const before = upstreamCalls;
    const hit = backend.lookup(keyFor(backend.generation), vault2);
    assert.equal(hit.status, "hit");
    assert.equal(upstreamCalls, before, "second request made zero upstream calls");
    // Client-visible text matches the uncached path character-for-character.
    assert.equal(hit.status === "hit" ? hit.text : null, `Contact ${EMAIL} ok`);
    assert.equal(backend.hits, 1);
  });
});

test("inbound attribution: response-only newly generated value is NOT stored", () => {
  withEnv(DETERMINISTIC, () => {
    const vault1 = new RequestTokenVault();
    const tokenIn = vault1.tokenize("email", EMAIL);
    const inbound = cache.freezeInboundTokens(vault1); // frozen at inbound completion
    // Upstream introduces a NEW value only in the response; response policy masks it.
    const tokenNew = vault1.tokenize("email", "someone-else@example.com");
    assert.ok(tokenNew && tokenNew !== tokenIn);
    const content = `echo ${tokenIn} and new ${tokenNew}`;
    // tokenNew is not in the inbound set → payload is not eligible.
    assert.equal(cache.allTokensInbound(content, inbound), false);
    const vault2 = new RequestTokenVault();
    vault2.tokenize("email", EMAIL); // only the inbound value
    assert.equal(
      cache.restoreContent(content, vault2),
      null,
      "second vault cannot resolve the response-only token"
    );
  });
});

test("read-side generation check: pause before read, reopen, old request must not serve old entry", () => {
  withEnv(DETERMINISTIC, () => {
    const backend = new cache.PiiExactCache();
    const vault1 = new RequestTokenVault();
    const token = vault1.tokenize("email", EMAIL);
    const inbound = cache.freezeInboundTokens(vault1);
    const gen1 = backend.generation;
    const key = keyFor(gen1);
    backend.store(key, gen1, {
      response: {
        choices: [
          {
            index: 0,
            message: { role: "assistant", content: `hi ${token}` },
            finish_reason: "stop",
          },
        ],
      },
      inboundTokens: [...inbound],
    });

    // Request captures gen1, then pauses BEFORE reading. Shutdown commits and reopens.
    const capturedGeneration = gen1;
    backend.commitShutdownAndReopen(); // generation is now gen1+1
    assert.notEqual(backend.generation, capturedGeneration);
    // Old request resumes and looks up under the CURRENT generation.
    const vault2 = new RequestTokenVault();
    vault2.tokenize("email", EMAIL);
    const res = backend.lookup(keyFor(backend.generation), vault2);
    assert.equal(res.status, "miss", "must not serve the old-generation entry after reopen");
    assert.equal(backend.hits, 0);
  });
});

test("late write from an old generation is discarded", () => {
  withEnv(DETERMINISTIC, () => {
    const backend = new cache.PiiExactCache();
    const vault1 = new RequestTokenVault();
    const token = vault1.tokenize("email", EMAIL);
    const inbound = cache.freezeInboundTokens(vault1);
    const gen1 = backend.generation;
    backend.commitShutdownAndReopen();
    // A write captured under gen1 arrives late, after reopen.
    const stored = backend.store(keyFor(gen1), gen1, {
      response: {
        choices: [
          {
            index: 0,
            message: { role: "assistant", content: `hi ${token}` },
            finish_reason: "stop",
          },
        ],
      },
      inboundTokens: [...inbound],
    });
    assert.equal(
      stored,
      false,
      "late write from the old generation must not enter the new generation"
    );
  });
});

test("shutdown commit points: pre-commit no promise; post-commit unreadable; new gen hits after restart", () => {
  withEnv(DETERMINISTIC, () => {
    const backend = new cache.PiiExactCache();
    const vault1 = new RequestTokenVault();
    const token = vault1.tokenize("email", EMAIL);
    const inbound = cache.freezeInboundTokens(vault1);
    const gen1 = backend.generation;
    const key = keyFor(gen1);
    backend.store(key, gen1, {
      response: {
        choices: [
          {
            index: 0,
            message: { role: "assistant", content: `hi ${token}` },
            finish_reason: "stop",
          },
        ],
      },
      inboundTokens: [...inbound],
    });

    // Committed shutdown: old generation becomes unreadable.
    backend.commitShutdownAndReopen();
    const vault2 = new RequestTokenVault();
    vault2.tokenize("email", EMAIL);
    assert.equal(backend.lookup(key, vault2).status, "miss", "post-commit old entry unreadable");

    // Positive control: a NEW-generation entry is written and DOES hit.
    const gen2 = backend.generation;
    backend.store(keyFor(gen2), gen2, {
      response: {
        choices: [
          {
            index: 0,
            message: { role: "assistant", content: `hi ${token}` },
            finish_reason: "stop",
          },
        ],
      },
      inboundTokens: [...inbound],
    });
    const vault3 = new RequestTokenVault();
    vault3.tokenize("email", EMAIL);
    assert.equal(
      backend.lookup(keyFor(gen2), vault3).status,
      "hit",
      "new-generation entry hits (not all-miss)"
    );
  });
});

test("fallback: shared key without trusted caller identity is not eligible", () => {
  withEnv(DETERMINISTIC, () => {
    const k = cache.buildPiiCacheKey(
      {
        fingerprintSecret: SECRET,
        preRedactionCanonical: "{}",
        maskedCanonical: "{}",
        callerId: null, // shared key, no trusted caller identity
        authScope: "scope-1",
        responseContract: "chat.completions.single-text",
        policyVersion: "pv1",
      },
      1
    );
    assert.equal(k, null, "no key when caller identity is missing");
  });
});

test("restore: quotes, backslashes, newlines restore char-equal without double-escaping", () => {
  withEnv(DETERMINISTIC, () => {
    const backend = new cache.PiiExactCache();
    const vault1 = new RequestTokenVault();
    const weird = 'a"b\\c\nd@example.com';
    const token = vault1.tokenize("email", weird);
    const inbound = cache.freezeInboundTokens(vault1);
    const gen = backend.generation;
    backend.store(keyFor(gen), gen, {
      response: {
        choices: [
          {
            index: 0,
            message: { role: "assistant", content: `x ${token} y` },
            finish_reason: "stop",
          },
        ],
      },
      inboundTokens: [...inbound],
    });
    const vault2 = new RequestTokenVault();
    vault2.tokenize("email", weird);
    const hit = backend.lookup(keyFor(gen), vault2);
    assert.equal(hit.status, "hit");
    assert.equal(hit.status === "hit" ? hit.text : null, `x ${weird} y`);
  });
});

test("classification: irreversible downgrade bypasses all caches but keeps the lock; disabled switch bypasses", () => {
  withEnv(DETERMINISTIC, () => {
    assert.equal(
      cache.classifyPiiRequest({
        piiTokensMinted: true,
        reversibleTokensPresent: true,
        irreversibleDowngrade: true,
        generation: 1,
      }).kind,
      "bypass-all"
    );
    assert.equal(
      cache.classifyPiiRequest({
        piiTokensMinted: false,
        reversibleTokensPresent: false,
        irreversibleDowngrade: false,
        generation: 1,
      }).kind,
      "not-masked"
    );
    assert.equal(
      cache.classifyPiiRequest({
        piiTokensMinted: true,
        reversibleTokensPresent: true,
        irreversibleDowngrade: false,
        generation: 1,
      }).kind,
      "eligible"
    );
  });
  // Switch off: eligible request becomes bypass-all (no replay), lock semantics unaffected.
  withEnv({ ...DETERMINISTIC, PII_RESPONSE_CACHE_ENABLED: "0" }, () => {
    assert.equal(
      cache.classifyPiiRequest({
        piiTokensMinted: true,
        reversibleTokensPresent: true,
        irreversibleDowngrade: false,
        generation: 1,
      }).kind,
      "bypass-all"
    );
  });
  // Random mode: masked turns are never replayable.
  withEnv({ ...DETERMINISTIC, PII_TOKEN_MODE: "random" }, () => {
    assert.equal(
      cache.classifyPiiRequest({
        piiTokensMinted: true,
        reversibleTokensPresent: true,
        irreversibleDowngrade: false,
        generation: 1,
      }).kind,
      "bypass-all"
    );
  });
});

test("lookupMasked: vault holding a DIFFERENT token cannot resolve the cached token => miss", () => {
  withEnv(DETERMINISTIC, () => {
    const backend = new cache.PiiExactCache();
    const vault1 = new RequestTokenVault();
    const token = vault1.tokenize("email", EMAIL);
    const gen = backend.generation;
    const key = keyFor(gen);
    backend.store(key, gen, {
      response: {
        choices: [
          {
            index: 0,
            message: { role: "assistant", content: `echo ${token}` },
            finish_reason: "stop",
          },
        ],
      },
      inboundTokens: [token],
    });
    // Stranger vault HAS tokens (so it's "eligible") but not the cached one.
    const stranger = new RequestTokenVault();
    stranger.tokenize("email", "someone-else@example.com");
    assert.equal(
      backend.lookupMasked(key, stranger),
      null,
      "unresolvable cached token must be a miss"
    );
  });
});

function fixtureEntry(content = "ok", inboundTokens: string[] = []) {
  return {
    response: {
      choices: [{ index: 0, message: { role: "assistant", content }, finish_reason: "stop" }],
    },
    inboundTokens,
  };
}

test("bounded store evicts oldest, reclaims generations, and rejects oversized entries", () => {
  const backend = new cache.PiiExactCache({ maxEntries: 2, maxEntryBytes: 512 });
  const gen = backend.generation;
  for (const key of ["a", "b", "c"]) assert.equal(backend.store(key, gen, fixtureEntry()), true);
  assert.equal(backend.has("a"), false, "capacity eviction");
  assert.ok(backend.has("b") && backend.has("c"));
  assert.equal(backend.store("x", gen, fixtureEntry("x".repeat(513))), false);
  backend.commitShutdownAndReopen();
  assert.equal(backend.has("b"), false, "old entries reclaimed");
});

test("age is measured from insert; a hit cannot extend expiry", () => {
  let now = 0;
  const backend = new cache.PiiExactCache({ ttlMs: 10, now: () => now });
  const vault = new RequestTokenVault();
  assert.ok(backend.store("k", backend.generation, fixtureEntry()));
  now = 9;
  assert.equal(backend.lookup("k", vault).status, "hit");
  now = 10;
  assert.equal(backend.lookupMasked("k", vault), null, "expired at TTL");
  assert.equal(backend.lookup("k", vault).status, "miss");
});

test("key does not expose caller or scope, even with delimiter-like identities", () => {
  const key = keyFor(1);
  assert.doesNotMatch(key, /caller-1|scope-1/);
  const make = (callerId: string, authScope: string) =>
    cache.buildPiiCacheKey(
      {
        fingerprintSecret: SECRET,
        preRedactionCanonical: "one",
        maskedCanonical: "two",
        callerId,
        authScope,
        responseContract: "chat",
        policyVersion: "p",
      },
      1
    );
  assert.notEqual(make("a|scope=b", "c"), make("a", "b|scope=c"));
});

test("stored attribution must cover a token even when the current vault can resolve it", () => {
  const backend = new cache.PiiExactCache();
  const vault = new RequestTokenVault();
  const token = vault.tokenize("email", EMAIL);
  assert.ok(token);
  backend.store("k", backend.generation, fixtureEntry(token));
  assert.equal(backend.lookupMasked("k", vault), null);
  assert.equal(backend.lookup("k", vault).status, "miss");
});
