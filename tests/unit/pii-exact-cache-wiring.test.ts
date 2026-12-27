// Check cache admission, storage and replay independently of idempotency.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const priorDataDir = process.env.DATA_DIR;
const testDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-pii-wiring-"));
process.env.DATA_DIR = testDataDir;
test.after(async () => {
  const { closeDbInstance } = await import("../../src/lib/db/core.ts");
  try {
    closeDbInstance();
  } finally {
    if (priorDataDir === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = priorDataDir;
    await fs.promises.rm(testDataDir, { recursive: true, force: true, maxRetries: 5 });
  }
});

const { RequestTokenVault, runWithTokenVault } =
  await import("../../open-sse/utils/piiTokenVault.ts");
const { captureHostPiiCacheInput } = await import("../../src/lib/pii/captureExactCacheInput.ts");
const wiring = await import("../../open-sse/handlers/chatCore/piiExactCache.ts");

const SECRET = "fixture-".repeat(4);
const EMAIL = "minxi@example.com";

function withEnv(
  env: Record<string, string | undefined>,
  fn: () => Promise<void> | void
): Promise<void> {
  const saved: Record<string, string | undefined> = {};
  for (const key of Object.keys(env)) {
    saved[key] = process.env[key];
    if (env[key] === undefined) delete process.env[key];
    else process.env[key] = env[key];
  }
  const done = () => {
    for (const key of Object.keys(saved)) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
  };
  // Await fn so async assertions inside it run to completion BEFORE the env is restored and
  // before the test ends (an un-awaited promise would silently pass under --test-force-exit).
  return Promise.resolve()
    .then(fn)
    .then(done, (err) => {
      done();
      throw err;
    }) as Promise<void>;
}

const DETERMINISTIC = {
  PII_TOKEN_MODE: "deterministic",
  PII_TOKEN_SECRET: SECRET,
  PII_RESPONSE_CACHE_ENABLED: "1",
  PII_RESPONSE_SANITIZATION: "true",
};

const approved = [
  {
    guardrail: "pii-masker",
    stage: "post" as const,
    blocked: false,
    skipped: false,
    modified: false,
  },
];

function readArgs(overrides: Record<string, unknown> = {}) {
  const input = { model: "m", messages: [{ role: "user", content: `contact ${EMAIL}` }] };
  captureHostPiiCacheInput(input);
  return {
    stream: false,
    piiTokensMinted: true,
    maskedBody: input,
    callerId: "caller-1",
    provider: "openai",
    model: "m",
    endpoint: "/v1/chat/completions",
    connectionId: "conn-1",
    lease: null,
    ...overrides,
  };
}

function maskedResponse(content: string) {
  return {
    choices: [{ index: 0, message: { role: "assistant", content }, finish_reason: "stop" }],
  };
}

test("wiring end-to-end: first request writes, second independent-vault request hits (masked body, resolvable)", async () => {
  await withEnv(DETERMINISTIC, async () => {
    // ── Request 1: miss → upstream → write ──
    const vault1 = new RequestTokenVault();
    const token1 = vault1.tokenize("email", EMAIL);
    assert.ok(token1);
    runWithTokenVault(vault1, () => {
      const miss = wiring.attemptPiiCacheRead(readArgs());
      assert.equal(miss, null, "first request misses (nothing cached yet)");
      // Upstream echoes the masked token; the write stores it.
      const stored = wiring.attemptPiiCacheWrite({
        stream: false,
        results: approved,
        translatedResponse: maskedResponse(`echo ${token1}`),
      });
      assert.equal(stored, true, "eligible masked response is stored");
    });

    // ── Request 2: independent vault → hit, zero upstream (the helper never calls upstream) ──
    const vault2 = new RequestTokenVault();
    const token2 = vault2.tokenize("email", EMAIL);
    assert.equal(token2, token1, "deterministic surrogate is stable across vaults");
    const second = runWithTokenVault(vault2, () => {
      const hit = wiring.attemptPiiCacheRead(readArgs());
      assert.ok(hit, "second request is served by the dedicated cache");
      return hit;
    });
    assert.ok(second?.response instanceof Response);
    assert.equal(second.response.headers.get("x-omniroute-pii-exact-cache"), "hit");
    const body = await second.response.json();
    const content = body.choices[0].message.content;
    assert.match(
      content,
      /<<PII_/,
      "cache returns the MASKED body for the single exit to detokenize"
    );
    assert.ok(!content.includes(EMAIL), "masked body never carries the raw value");
    // The single exit would restore it with the CURRENT vault; verify restorability here.
    assert.equal(vault2.replaceTokens(content, "raw"), `echo ${EMAIL}`);
  });
});

test("wiring: random mode masked request is NOT served by the dedicated cache (bypass)", async () => {
  await withEnv({ ...DETERMINISTIC, PII_TOKEN_MODE: "random" }, () => {
    const vault = new RequestTokenVault();
    vault.tokenize("email", EMAIL);
    const res = runWithTokenVault(vault, () => wiring.attemptPiiCacheRead(readArgs()));
    assert.equal(res, null, "random-mode masked turns never replay");
  });
});

test("wiring: response carrying a non-inbound token is NOT stored", async () => {
  await withEnv(DETERMINISTIC, () => {
    const vault2 = new RequestTokenVault();
    const in2 = vault2.tokenize("email", EMAIL);
    runWithTokenVault(vault2, () => {
      assert.ok(in2);
      const args = readArgs({ callerId: "response-only" });
      assert.equal(wiring.attemptPiiCacheRead(args), null);
      assert.ok(wiring.getPiiCacheContext(vault2), "eligible miss before response token is minted");
      const newToken = vault2.tokenize("email", "response-only@example.com"); // minted at response time
      assert.ok(newToken && newToken !== in2);
      const stored = wiring.attemptPiiCacheWrite({
        stream: false,
        results: approved,
        translatedResponse: maskedResponse(`echo ${in2} and ${newToken}`),
      });
      assert.equal(stored, false, "response with a response-only token is rejected");
    });
  });
});

test("wiring: explicit nonce overrides deterministic settings and skips backend access", async (t) => {
  await withEnv(DETERMINISTIC, () => {
    const vault = new RequestTokenVault({ nonce: "ABCDEFGH" });
    const backend = wiring.getSharedPiiExactCache();
    const reads = t.mock.method(backend, "lookupMasked");
    const writes = t.mock.method(backend, "store");
    const token = vault.tokenize("email", EMAIL);
    assert.ok(token);
    runWithTokenVault(vault, () => {
      const args = readArgs({ callerId: "nonce-case" });
      assert.equal(wiring.attemptPiiCacheRead(args), null);
      assert.equal(reads.mock.callCount(), 0, "explicit nonce must not enter the backend");
      assert.equal(
        wiring.attemptPiiCacheWrite({
          stream: false,
          translatedResponse: maskedResponse(token),
          results: approved,
        }),
        false
      );
      assert.equal(writes.mock.callCount(), 0);
    });
  });
});

test("wiring: streaming requests are skipped on both read and write", async () => {
  await withEnv(DETERMINISTIC, () => {
    const vault = new RequestTokenVault();
    const token = vault.tokenize("email", EMAIL);
    runWithTokenVault(vault, () => {
      assert.equal(wiring.attemptPiiCacheRead(readArgs({ stream: true })), null);
      assert.equal(
        wiring.attemptPiiCacheWrite({
          stream: true,
          results: approved,
          translatedResponse: maskedResponse(`x ${token}`),
        }),
        false
      );
    });
  });
});

test("wiring: missing caller identity is not eligible (no dedicated read)", async () => {
  await withEnv(DETERMINISTIC, () => {
    const vault = new RequestTokenVault();
    vault.tokenize("email", EMAIL);
    const res = runWithTokenVault(vault, () =>
      wiring.attemptPiiCacheRead(readArgs({ callerId: null }))
    );
    assert.equal(res, null, "shared key without trusted caller identity is not cached");
  });
});

test("wiring: switch off disables the dedicated read", async () => {
  await withEnv({ ...DETERMINISTIC, PII_RESPONSE_CACHE_ENABLED: "0" }, () => {
    const vault = new RequestTokenVault();
    vault.tokenize("email", EMAIL);
    const res = runWithTokenVault(vault, () => wiring.attemptPiiCacheRead(readArgs()));
    assert.equal(res, null, "feature switch off => no dedicated cache read");
  });
});

test("idempotency: skipReplay composes the key but does not read the replay", async () => {
  const { checkIdempotencyCache } = await import("../../open-sse/handlers/chatCore/idempotency.ts");
  const base = {
    clientRawRequest: { headers: { "idempotency-key": "abc123" } },
    provider: "p",
    model: "m",
    body: { messages: [{ role: "user", content: "x" }] },
    apiKeyId: "caller-1",
    effectiveServiceTier: undefined,
    startTime: Date.now(),
    log: null,
  };
  const withReplay = await checkIdempotencyCache({ ...base, skipReplay: false });
  const withoutReplay = await checkIdempotencyCache({ ...base, skipReplay: true });
  // Both compose the SAME key (the execution lock depends on it).
  assert.ok(withoutReplay.idempotencyKey, "key is still composed for the lock");
  assert.equal(
    withoutReplay.idempotencyKey,
    withReplay.idempotencyKey,
    "skipReplay does not change the key"
  );
  assert.equal(withoutReplay.hit, null, "skipReplay returns no replay hit");
});

test("idempotency: with a cached entry, skipReplay=true suppresses the hit that skipReplay=false returns", async () => {
  const { checkIdempotencyCache } = await import("../../open-sse/handlers/chatCore/idempotency.ts");
  const { saveIdempotency } = await import("../../src/lib/idempotencyLayer.ts");
  const base = {
    clientRawRequest: { headers: { "idempotency-key": "with-cache-1" } },
    provider: "p",
    model: "m",
    body: { messages: [{ role: "user", content: "x" }] },
    apiKeyId: "caller-1",
    effectiveServiceTier: undefined,
    startTime: Date.now(),
    log: null,
  };
  // Pre-populate the idempotency store under the composed key.
  const probe = await checkIdempotencyCache({ ...base, skipReplay: true });
  assert.ok(probe.idempotencyKey);
  saveIdempotency(probe.idempotencyKey, { choices: [{ message: { content: "cached" } }] }, 200);
  const withReplay = await checkIdempotencyCache({ ...base, skipReplay: false });
  assert.ok(
    withReplay.hit,
    "without skipReplay the cached entry replays (sanity: the entry exists)"
  );
  const withoutReplay = await checkIdempotencyCache({ ...base, skipReplay: true });
  assert.equal(
    withoutReplay.hit,
    null,
    "skipReplay suppresses the replay even though an entry exists"
  );
  assert.equal(
    withoutReplay.idempotencyKey,
    withReplay.idempotencyKey,
    "key is unchanged (lock preserved)"
  );
});

for (const shape of [
  "multiple",
  "duplicate zero indices",
  "tools",
  "legacy function",
  "no policy result",
  "skipped",
  "failed",
  "modified",
  "token in id",
  "token in model",
]) {
  test(`write refuses ${shape}`, async () => {
    await withEnv(DETERMINISTIC, () => {
      const vault = new RequestTokenVault();
      const token = vault.tokenize("email", EMAIL);
      assert.ok(token);
      runWithTokenVault(vault, () => {
        wiring.attemptPiiCacheRead(readArgs({ callerId: `case-${shape}` }));
        const reply = maskedResponse(`echo ${token}`);
        if (shape === "token in id") Object.assign(reply, { id: `chatcmpl-${token}` });
        if (shape === "token in model") Object.assign(reply, { model: `provider/${token}` });
        const choice = reply.choices[0];
        if (shape === "multiple") reply.choices.push({ ...choice, index: 1 });
        // Both choices are individually valid; only the number of choices should reject this.
        if (shape === "duplicate zero indices") reply.choices.push({ ...choice });
        const fn = { name: "example", arguments: "{}" };
        if (shape === "tools")
          Object.assign(choice.message, { tool_calls: [{ type: "function", function: fn }] });
        if (shape === "legacy function") Object.assign(choice.message, { function_call: fn });
        const results =
          shape === "no policy result"
            ? []
            : [
                {
                  guardrail: "pii-masker",
                  stage: "post" as const,
                  blocked: false,
                  skipped: shape === "skipped",
                  modified: shape === "modified",
                  error: shape === "failed" ? "failed open" : undefined,
                },
              ];
        const args = { stream: false, translatedResponse: reply, results };
        assert.equal(wiring.attemptPiiCacheWrite(args), false, `unexpected cache write: ${shape}`);
      });
    });
  });
}

test("disposed vault keeps mint history without exposing mappings", async () => {
  const { hasMintedPiiTokens, getActiveRequestTokenVault } =
    await import("../../open-sse/utils/piiTokenVault.ts");
  const vault = new RequestTokenVault();
  runWithTokenVault(vault, () => {
    assert.equal(hasMintedPiiTokens(), false);
    assert.ok(vault.tokenize("email", EMAIL));
    vault.dispose();
    assert.equal(hasMintedPiiTokens(), true);
    assert.equal(getActiveRequestTokenVault(), undefined);
  });
});
