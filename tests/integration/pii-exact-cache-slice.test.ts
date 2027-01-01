// Send the same request through handleChatCore twice. The second response must
// restore the original text without another call to the upstream stub.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-pii-slice-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.REQUIRE_API_KEY = "false";
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "test-pii-slice-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { RequestTokenVault, runWithTokenVault } =
  await import("../../open-sse/utils/piiTokenVault.ts");
const { getSharedPiiExactCache } =
  await import("../../open-sse/handlers/chatCore/piiExactCache.ts");

const { captureHostPiiCacheInput } = await import("../../src/lib/pii/captureExactCacheInput.ts");
const { buildClientRawRequest } = await import("../../src/sse/handlers/chat/clientRawRequest.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { invalidateMemorySettingsCache } = await import("../../src/lib/memory/settings.ts");
const { setPiiSettings } = await import("../../src/lib/db/piiSettings.ts");
const leases = await import("../../src/lib/db/exclusiveConnectionLeases.ts");
const { parseManagedLeaseRequestContext } = await import("../../src/sse/services/leaseContext.ts");
const originalFetch = globalThis.fetch;
const SECRET = "fixture-".repeat(4);
const EMAIL = "minxi@example.com";
const provider = "openai";
const model = "gpt-4";

async function withEnv(
  env: Record<string, string | undefined>,
  fn: () => Promise<void> | void
): Promise<void> {
  const saved: Record<string, string | undefined> = {};
  for (const key of Object.keys(env)) {
    saved[key] = process.env[key];
    if (env[key] === undefined) delete process.env[key];
    else process.env[key] = env[key];
  }
  try {
    await fn();
  } finally {
    for (const key of Object.keys(saved)) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
  }
}

test.after(async () => {
  globalThis.fetch = originalFetch;
  const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
  assert.ok(await waitForCallLogSaves(30_000), "drain pending logs before closing the test DB");
  core.closeDbInstance();
  try {
    fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  } catch {}
});

function argsFor(body: unknown, connectionId: string, rawOriginal?: unknown, capture = true) {
  if (capture) captureHostPiiCacheInput(rawOriginal ?? body);
  return {
    body,
    modelInfo: { provider, model },
    credentials: { apiKey: "test-key" },
    apiKeyInfo: { id: "caller-1", name: "test-caller" },
    log: { debug: () => {}, info: () => {}, warn: () => {}, error: () => {} },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      headers: { "x-omniroute-no-memory": "true" },
      body: rawOriginal ?? body,
    },
    connectionId,
    onCredentialsRefreshed: () => {},
    onRequestSuccess: () => {},
    onStreamFailure: () => {},
    onDisconnect: () => {},
    userAgent: "test-agent",
    comboName: null,
  };
}

test("real-entry vertical slice: two independent vaults, second request hits dedicated cache with zero upstream", async () => {
  await withEnv(
    {
      PII_TOKEN_MODE: "deterministic",
      PII_TOKEN_SECRET: SECRET,
      PII_REDACTION_ENABLED: "true",
      PII_REVERSIBLE_VAULT_ENABLED: "true",
      PII_RESPONSE_CACHE_ENABLED: "1",
      PII_RESPONSE_SANITIZATION: "true",
    },
    async () => {
      const connection = await conn();
      let fetchCalls = 0;
      globalThis.fetch = async (_url: unknown, opts: { body?: string } = {}) => {
        fetchCalls += 1;
        const reqBody = JSON.parse(opts?.body ?? "{}");
        const echoed = reqBody?.messages?.[0]?.content ?? "echo";
        return new Response(
          JSON.stringify({
            id: "chatcmpl-1",
            object: "chat.completion",
            created: 1,
            model,
            choices: [
              { index: 0, message: { role: "assistant", content: echoed }, finish_reason: "stop" },
            ],
            usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
          }),
          { status: 200, headers: { "content-type": "application/json" } }
        );
      };

      // ── Request 1: masked input, goes upstream, response cached ──
      const vault1 = new RequestTokenVault();
      const token1 = vault1.tokenize("email", EMAIL);
      assert.ok(token1, "vault 1 mints a deterministic token for the synthetic PII");
      const body1 = {
        model,
        stream: false,
        messages: [{ role: "user", content: `contact ${token1}` }],
      };
      const rawOriginal1 = {
        model,
        stream: false,
        messages: [{ role: "user", content: `contact ${EMAIL}` }],
      };
      const result1 = await runWithTokenVault(vault1, () => {
        return handleChatCore(argsFor(body1, connection.id, rawOriginal1));
      });
      assert.equal(fetchCalls, 1, "first request reaches the upstream once");
      assert.ok(result1, "first request produced a result");
      const success1 = (result1 as { success?: boolean }).success;
      assert.equal(
        success1,
        true,
        "first request must SUCCEED (not an error that merely avoided upstream)"
      );
      // First (uncached) response body — masked content, the outer exit would detokenize it.

      // ── Request 2: independent vault, SAME original value -> same token, cache hit, zero upstream ──
      const vault2 = new RequestTokenVault();
      const token2 = vault2.tokenize("email", EMAIL);
      assert.equal(token2, token1, "deterministic surrogate is stable across independent vaults");
      const body2 = {
        model,
        stream: false,
        messages: [{ role: "user", content: `contact ${token2}` }],
      };
      const before = fetchCalls;
      const backend = getSharedPiiExactCache();
      const hitsBefore = backend.hits;
      const result2 = await runWithTokenVault(vault2, () =>
        handleChatCore(argsFor(body2, connection.id, rawOriginal1))
      );
      assert.equal(
        fetchCalls,
        before,
        "second request must make ZERO upstream calls (dedicated cache hit)"
      );
      assert.ok(
        backend.hits > hitsBefore,
        "the dedicated backend recorded a real HIT (not just an upstream skip)"
      );
      // A cache hit returns { success, response } — the SAME shape as a semantic-cache hit and the
      // normal upstream path (chat.ts destructures result.success / result.response).
      const r2 = result2 as { success?: boolean; response?: Response };
      assert.equal(r2.success, true, "second request succeeds with the normal result shape");
      assert.ok(r2.response instanceof Response, "second request is served by the dedicated cache");
      const text2 = await (r2.response as Response).text();
      // The cached (masked) body matches the uncached (masked) body, and restores with the CURRENT vault.
      assert.ok(
        text2.includes("<<PII_"),
        "cached response carries the masked token for the single exit to restore"
      );
      assert.ok(!text2.includes(EMAIL), "cached response never carries the raw PII value");
      const restored = vault2.replaceTokens(text2, "raw");
      assert.ok(
        restored.includes(EMAIL),
        "restoring with the CURRENT vault yields the original PII value"
      );
    }
  );
});

// ── Shared negative-matrix helpers ──────────────────────────────────────────────
function fakeUpstream(counter: { calls: number }) {
  return async (_url: unknown, opts: { body?: string } = {}) => {
    counter.calls += 1;
    const reqBody = JSON.parse(opts?.body ?? "{}");
    const echoed = reqBody?.messages?.[0]?.content ?? "echo";
    return new Response(
      JSON.stringify({
        id: "chatcmpl-1",
        object: "chat.completion",
        created: 1,
        model,
        choices: [
          { index: 0, message: { role: "assistant", content: echoed }, finish_reason: "stop" },
        ],
        usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  };
}

async function conn() {
  const { id } = await providersDb.createProviderConnection({
    provider,
    apiKey: "test-key",
    isActive: true,
  });
  assert.ok(typeof id === "string" && id.length > 0, "expected connection id");
  return { id };
}

test("negative: random mode does NOT replay a deterministic-era entry (goes upstream again)", async () => {
  const counter = { calls: 0 };
  globalThis.fetch = fakeUpstream(counter) as typeof fetch;
  const c = await conn();
  // Store under deterministic mode.
  await withEnv(
    {
      PII_TOKEN_MODE: "deterministic",
      PII_TOKEN_SECRET: SECRET,
      PII_RESPONSE_CACHE_ENABLED: "1",
      PII_RESPONSE_SANITIZATION: "true",
    },
    async () => {
      const v1 = new RequestTokenVault();
      const t = v1.tokenize("email", EMAIL);
      await runWithTokenVault(v1, () =>
        handleChatCore(
          argsFor(
            { model, stream: false, messages: [{ role: "user", content: `x random-marker ${t}` }] },
            c.id
          )
        )
      );
    }
  );
  const after1 = counter.calls;
  // Replay attempt in RANDOM mode: must NOT be served by the dedicated cache.
  await withEnv(
    {
      PII_TOKEN_MODE: "random",
      PII_TOKEN_SECRET: SECRET,
      PII_RESPONSE_CACHE_ENABLED: "1",
      PII_RESPONSE_SANITIZATION: "true",
    },
    async () => {
      const v2 = new RequestTokenVault();
      const t2 = v2.tokenize("email", EMAIL); // random token differs, but classification alone must bypass
      await runWithTokenVault(v2, () =>
        handleChatCore(
          argsFor(
            {
              model,
              stream: false,
              messages: [{ role: "user", content: `x random-marker ${t2}` }],
            },
            c.id
          )
        )
      );
    }
  );
  assert.ok(
    counter.calls > after1,
    "random mode goes upstream, never replays a deterministic-era entry"
  );
});

test("negative: feature switch OFF goes upstream (no dedicated cache)", async () => {
  const counter = { calls: 0 };
  globalThis.fetch = fakeUpstream(counter) as typeof fetch;
  const c = await conn();
  await withEnv(
    {
      PII_TOKEN_MODE: "deterministic",
      PII_TOKEN_SECRET: SECRET,
      PII_RESPONSE_CACHE_ENABLED: "1",
      PII_RESPONSE_SANITIZATION: "true",
    },
    async () => {
      const v1 = new RequestTokenVault();
      const t = v1.tokenize("email", EMAIL);
      await runWithTokenVault(v1, () =>
        handleChatCore(
          argsFor(
            { model, stream: false, messages: [{ role: "user", content: `x off-marker ${t}` }] },
            c.id
          )
        )
      );
    }
  );
  const after1 = counter.calls;
  await withEnv(
    { PII_TOKEN_MODE: "deterministic", PII_TOKEN_SECRET: SECRET, PII_RESPONSE_CACHE_ENABLED: "0" },
    async () => {
      const v2 = new RequestTokenVault();
      const t2 = v2.tokenize("email", EMAIL);
      await runWithTokenVault(v2, () =>
        handleChatCore(
          argsFor(
            { model, stream: false, messages: [{ role: "user", content: `x off-marker ${t2}` }] },
            c.id
          )
        )
      );
    }
  );
  assert.ok(counter.calls > after1, "switch OFF goes upstream, dedicated cache not consulted");
});

test("negative: response carrying a non-inbound token is NOT stored (second request goes upstream)", async () => {
  // Upstream echoes the inbound token AND a fabricated token the request never minted.
  const counter = { calls: 0 };
  globalThis.fetch = (async (_url: unknown, opts: { body?: string } = {}) => {
    counter.calls += 1;
    const reqBody = JSON.parse(opts?.body ?? "{}");
    const echoed = reqBody?.messages?.[0]?.content ?? "echo";
    return new Response(
      JSON.stringify({
        id: "chatcmpl-1",
        object: "chat.completion",
        created: 1,
        model,
        choices: [
          {
            index: 0,
            message: { role: "assistant", content: `${echoed} <<PII_EMAIL_NOTINBOUND_1>>` },
            finish_reason: "stop",
          },
        ],
        usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  }) as typeof fetch;
  const c = await conn();
  await withEnv(
    {
      PII_TOKEN_MODE: "deterministic",
      PII_TOKEN_SECRET: SECRET,
      PII_RESPONSE_CACHE_ENABLED: "1",
      PII_RESPONSE_SANITIZATION: "true",
    },
    async () => {
      const v1 = new RequestTokenVault();
      const t = v1.tokenize("email", EMAIL);
      await runWithTokenVault(v1, () =>
        handleChatCore(
          argsFor(
            {
              model,
              stream: false,
              messages: [{ role: "user", content: `x noninbound-marker ${t}` }],
            },
            c.id
          )
        )
      );
      const after1 = counter.calls;
      const v2 = new RequestTokenVault();
      const t2 = v2.tokenize("email", EMAIL);
      await runWithTokenVault(v2, () =>
        handleChatCore(
          argsFor(
            {
              model,
              stream: false,
              messages: [{ role: "user", content: `x noninbound-marker ${t2}` }],
            },
            c.id
          )
        )
      );
      assert.ok(
        counter.calls > after1,
        "response with a non-inbound token was not cached; second request goes upstream"
      );
    }
  );
});

test("negative: quotes, backslashes and newlines restore char-equal on a cache hit", async () => {
  const counter = { calls: 0 };
  globalThis.fetch = fakeUpstream(counter) as typeof fetch;
  const c = await conn();
  const weird = 'a"b\\c\nd@example.com';
  await withEnv(
    {
      PII_TOKEN_MODE: "deterministic",
      PII_TOKEN_SECRET: SECRET,
      PII_RESPONSE_CACHE_ENABLED: "1",
      PII_RESPONSE_SANITIZATION: "true",
    },
    async () => {
      const v1 = new RequestTokenVault();
      const t = v1.tokenize("email", weird);
      await runWithTokenVault(v1, () =>
        handleChatCore(
          argsFor(
            {
              model,
              stream: false,
              messages: [{ role: "user", content: `x special-marker ${t}` }],
            },
            c.id
          )
        )
      );
      const after1 = counter.calls;
      const v2 = new RequestTokenVault();
      const t2 = v2.tokenize("email", weird);
      const result2 = await runWithTokenVault(v2, () =>
        handleChatCore(
          argsFor(
            {
              model,
              stream: false,
              messages: [{ role: "user", content: `x special-marker ${t2}` }],
            },
            c.id
          )
        )
      );
      assert.equal(counter.calls, after1, "second request is a cache hit");
      const text2 = await ((result2 as { response?: Response }).response as Response).text();
      const restored = v2.replaceTokens(text2, "raw");
      assert.ok(restored.includes(weird), "restored content is char-equal, no double-escaping");
    }
  );
});

test("negative: missing caller identity is NOT cached (goes upstream)", async () => {
  const counter = { calls: 0 };
  globalThis.fetch = fakeUpstream(counter) as typeof fetch;
  const c = await conn();
  await withEnv(
    {
      PII_TOKEN_MODE: "deterministic",
      PII_TOKEN_SECRET: SECRET,
      PII_RESPONSE_CACHE_ENABLED: "1",
      PII_RESPONSE_SANITIZATION: "true",
    },
    async () => {
      const noCaller = (body: unknown) => ({ ...argsFor(body, c.id), apiKeyInfo: null });
      const v1 = new RequestTokenVault();
      const t = v1.tokenize("email", EMAIL);
      await runWithTokenVault(v1, () =>
        handleChatCore(
          noCaller({
            model,
            stream: false,
            messages: [{ role: "user", content: `x nocaller-marker ${t}` }],
          })
        )
      );
      const after1 = counter.calls;
      const v2 = new RequestTokenVault();
      const t2 = v2.tokenize("email", EMAIL);
      await runWithTokenVault(v2, () =>
        handleChatCore(
          noCaller({
            model,
            stream: false,
            messages: [{ role: "user", content: `x nocaller-marker ${t2}` }],
          })
        )
      );
      assert.ok(counter.calls > after1, "no trusted caller identity => never cached");
    }
  );
});

test("negative: masked turn replays via DEDICATED cache, not idempotency; idempotency store stays empty", async () => {
  const counter = { calls: 0 };
  globalThis.fetch = fakeUpstream(counter) as typeof fetch;
  const c = await conn();
  const { checkIdempotency } = await import("../../src/lib/idempotencyLayer.ts");
  const { composeIdempotencyKey } = await import("../../open-sse/handlers/chatCore/idempotency.ts");
  await withEnv(
    {
      PII_TOKEN_MODE: "deterministic",
      PII_TOKEN_SECRET: SECRET,
      PII_RESPONSE_CACHE_ENABLED: "1",
      PII_RESPONSE_SANITIZATION: "true",
    },
    async () => {
      const withKey = (body: unknown) => ({
        ...argsFor(body, c.id),
        clientRawRequest: {
          endpoint: "/v1/chat/completions",
          headers: { "idempotency-key": "shared-idem-1", "x-omniroute-no-memory": "true" },
        },
      });
      // First masked request with an idempotency key -> upstream (dedicated miss).
      const v1 = new RequestTokenVault();
      const t = v1.tokenize("email", EMAIL);
      const body1 = {
        model,
        stream: false,
        messages: [{ role: "user", content: `idem-marker ${t}` }],
      };
      await runWithTokenVault(v1, () => handleChatCore(withKey(body1)));
      const after1 = counter.calls;
      assert.equal(after1, 1, "first masked request goes upstream once");
      // The idempotency store must NOT hold a masked entry (write is skipped for masked turns).
      const composed = composeIdempotencyKey({
        rawKey: "shared-idem-1",
        provider,
        model,
        messages: body1.messages,
        body: body1,
        apiKeyId: "caller-1",
      });
      assert.ok(composed, "idempotency key is still composed for the execution lock");
      assert.equal(
        checkIdempotency(composed),
        null,
        "no masked entry in the idempotency store (write skipped)"
      );
      // Second masked request, same idempotency key -> served by the DEDICATED cache, not idempotency.
      const v2 = new RequestTokenVault();
      const t2 = v2.tokenize("email", EMAIL);
      const body2 = {
        model,
        stream: false,
        messages: [{ role: "user", content: `idem-marker ${t2}` }],
      };
      const r2 = await runWithTokenVault(v2, () => handleChatCore(withKey(body2)));
      assert.equal(counter.calls, after1, "second masked request makes zero upstream calls");
      assert.ok(
        (r2 as { response?: Response }).response instanceof Response,
        "second request served from cache"
      );
      const headers = ((r2 as { response?: Response }).response as Response).headers;
      assert.equal(
        headers.get("x-omniroute-pii-exact-cache"),
        "hit",
        "replay comes from the DEDICATED cache"
      );
      assert.notEqual(
        headers.get("x-omniroute-idempotent"),
        "true",
        "replay is NOT served by the idempotency cache"
      );
    }
  );
});

test("negative: same masked body but DIFFERENT raw input is NOT a hit (pre-redaction fingerprint binds)", async () => {
  const counter = { calls: 0 };
  globalThis.fetch = fakeUpstream(counter) as typeof fetch;
  const c = await conn();
  await withEnv(
    {
      PII_TOKEN_MODE: "deterministic",
      PII_TOKEN_SECRET: SECRET,
      PII_RESPONSE_CACHE_ENABLED: "1",
      PII_RESPONSE_SANITIZATION: "true",
    },
    async () => {
      // First request: raw EMAIL_A, masked with its token.
      const v1 = new RequestTokenVault();
      const t1 = v1.tokenize("email", EMAIL);
      await runWithTokenVault(v1, () =>
        handleChatCore(
          argsFor(
            { model, stream: false, messages: [{ role: "user", content: `bind-marker ${t1}` }] },
            c.id,
            { model, stream: false, messages: [{ role: "user", content: `bind-marker ${EMAIL}` }] }
          )
        )
      );
      const after1 = counter.calls;
      // Second request: SAME masked body (same token) but a DIFFERENT raw original -> must NOT hit.
      const v2 = new RequestTokenVault();
      const t2 = v2.tokenize("email", EMAIL);
      const differentRaw = {
        model,
        stream: false,
        messages: [{ role: "user", content: `bind-marker someone-else@example.com` }],
      };
      await runWithTokenVault(v2, () =>
        handleChatCore(
          argsFor(
            { model, stream: false, messages: [{ role: "user", content: `bind-marker ${t2}` }] },
            c.id,
            differentRaw
          )
        )
      );
      assert.ok(
        counter.calls > after1,
        "same masked body but different raw input must NOT hit (pre-redaction fingerprint differs)"
      );
    }
  );
});

test("negative: response with raw PII is NOT cached when response sanitization is OFF (policy gate)", async () => {
  const counter = { calls: 0 };
  // Upstream returns a response containing a NEW raw PII value (not in the request).
  globalThis.fetch = (async (_url: unknown, opts: { body?: string } = {}) => {
    counter.calls += 1;
    const reqBody = JSON.parse(opts?.body ?? "{}");
    const echoed = reqBody?.messages?.[0]?.content ?? "echo";
    return new Response(
      JSON.stringify({
        id: "chatcmpl-1",
        object: "chat.completion",
        created: 1,
        model,
        choices: [
          {
            index: 0,
            message: { role: "assistant", content: `${echoed} and raw new-pii@example.com` },
            finish_reason: "stop",
          },
        ],
        usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  }) as typeof fetch;
  const c = await conn();
  // Sanitization OFF: the response-side policy did not run, so we must NOT cache.
  await withEnv(
    {
      PII_TOKEN_MODE: "deterministic",
      PII_TOKEN_SECRET: SECRET,
      PII_RESPONSE_CACHE_ENABLED: "1",
      PII_RESPONSE_SANITIZATION: "false",
    },
    async () => {
      const v1 = new RequestTokenVault();
      const t = v1.tokenize("email", EMAIL);
      await runWithTokenVault(v1, () =>
        handleChatCore(
          argsFor(
            { model, stream: false, messages: [{ role: "user", content: `policy-marker ${t}` }] },
            c.id
          )
        )
      );
      const after1 = counter.calls;
      const v2 = new RequestTokenVault();
      const t2 = v2.tokenize("email", EMAIL);
      await runWithTokenVault(v2, () =>
        handleChatCore(
          argsFor(
            { model, stream: false, messages: [{ role: "user", content: `policy-marker ${t2}` }] },
            c.id
          )
        )
      );
      assert.ok(
        counter.calls > after1,
        "sanitization OFF: raw-PII response is not cached, second request goes upstream"
      );
    }
  );
});

test("negative: irreversible downgrade (vault rejects a value) bypasses ALL caches, goes upstream", async () => {
  const counter = { calls: 0 };
  globalThis.fetch = fakeUpstream(counter) as typeof fetch;
  const c = await conn();
  await withEnv(
    {
      PII_TOKEN_MODE: "deterministic",
      PII_TOKEN_SECRET: SECRET,
      PII_RESPONSE_CACHE_ENABLED: "1",
      PII_RESPONSE_SANITIZATION: "true",
    },
    async () => {
      // A vault that rejects the second value -> irreversible downgrade (a value left unmaskable).
      const v1 = new RequestTokenVault({ limits: { maxEntries: 1 } });
      const t = v1.tokenize("email", EMAIL);
      const rejected = v1.tokenize("email", "another@example.com");
      assert.equal(
        rejected,
        null,
        "second value exceeds the vault limit and is rejected (irreversible)"
      );
      assert.ok(v1.stats().rejected > 0, "vault recorded an irreversible rejection");
      await runWithTokenVault(v1, () =>
        handleChatCore(
          argsFor(
            {
              model,
              stream: false,
              messages: [{ role: "user", content: `downgrade-marker ${t}` }],
            },
            c.id
          )
        )
      );
      const after1 = counter.calls;
      assert.equal(after1, 1, "downgraded request goes upstream");
      // Second downgraded request must ALSO go upstream (bypass-all, not served by the dedicated cache).
      const v2 = new RequestTokenVault({ limits: { maxEntries: 1 } });
      const t2 = v2.tokenize("email", EMAIL);
      v2.tokenize("email", "another@example.com");
      await runWithTokenVault(v2, () =>
        handleChatCore(
          argsFor(
            {
              model,
              stream: false,
              messages: [{ role: "user", content: `downgrade-marker ${t2}` }],
            },
            c.id
          )
        )
      );
      assert.ok(
        counter.calls > after1,
        "irreversible downgrade bypasses the dedicated cache, second request goes upstream"
      );
    }
  );
});

test("negative: sanitization ON but MODE=warn does NOT mask, raw-PII response is NOT cached", async () => {
  const counter = { calls: 0 };
  globalThis.fetch = (async (_url: unknown, opts: { body?: string } = {}) => {
    counter.calls += 1;
    const reqBody = JSON.parse(opts?.body ?? "{}");
    const echoed = reqBody?.messages?.[0]?.content ?? "echo";
    return new Response(
      JSON.stringify({
        id: "chatcmpl-1",
        object: "chat.completion",
        created: 1,
        model,
        choices: [
          {
            index: 0,
            message: { role: "assistant", content: `${echoed} and raw new-pii@example.com` },
            finish_reason: "stop",
          },
        ],
        usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  }) as typeof fetch;
  const c = await conn();
  // Flag ON but MODE=warn: sanitizer only logs, returns raw text -> must NOT cache.
  await withEnv(
    {
      PII_TOKEN_MODE: "deterministic",
      PII_TOKEN_SECRET: SECRET,
      PII_RESPONSE_CACHE_ENABLED: "1",
      PII_RESPONSE_SANITIZATION: "true",
      PII_RESPONSE_SANITIZATION_MODE: "warn",
    },
    async () => {
      const v1 = new RequestTokenVault();
      const t = v1.tokenize("email", EMAIL);
      await runWithTokenVault(v1, () =>
        handleChatCore(
          argsFor(
            { model, stream: false, messages: [{ role: "user", content: `warn-marker ${t}` }] },
            c.id
          )
        )
      );
      const after1 = counter.calls;
      const v2 = new RequestTokenVault();
      const t2 = v2.tokenize("email", EMAIL);
      await runWithTokenVault(v2, () =>
        handleChatCore(
          argsFor(
            { model, stream: false, messages: [{ role: "user", content: `warn-marker ${t2}` }] },
            c.id
          )
        )
      );
      assert.ok(
        counter.calls > after1,
        "MODE=warn does not mask, raw-PII response is not cached, second request goes upstream"
      );
    }
  );
});

test("a lease owner in log headers bypasses dedicated cache reads and writes", async (t) => {
  await withEnv(active, async () => {
    const counter = { calls: 0 };
    globalThis.fetch = fakeUpstream(counter) as typeof fetch;
    const c = await conn();
    const backend = getSharedPiiExactCache();
    const reads = t.mock.method(backend, "lookupMasked");
    const writes = t.mock.method(backend, "store");
    async function invoke(headers: Record<string, string>) {
      const vault = new RequestTokenVault();
      const token = vault.tokenize("email", EMAIL);
      assert.ok(token);
      const body = {
        model,
        stream: false,
        messages: [{ role: "user", content: `lease-marker ${token}` }],
      };
      return runWithTokenVault(vault, () => {
        const base = argsFor(body, c.id);
        return handleChatCore({ ...base, clientRawRequest: { ...base.clientRawRequest, headers } });
      });
    }
    await invoke({ ...noMemory, "x-omniroute-lease-owner": "owner-A" });
    assert.equal(counter.calls, 1);
    assert.equal(reads.mock.callCount(), 0, "a log header is not a managed lease");
    assert.equal(writes.mock.callCount(), 0);
    await invoke(noMemory);
    await invoke(noMemory);
    assert.equal(counter.calls, 2, "without the header the same request can hit");
    assert.equal(reads.mock.callCount(), 2);
    assert.equal(writes.mock.callCount(), 1);
    await invoke({ ...noMemory, "X-OmniRoute-Lease-Owner": "owner-B" });
    assert.equal(counter.calls, 3, "a logged lease owner must not reuse the warm entry");
    assert.equal(reads.mock.callCount(), 2);
    assert.equal(writes.mock.callCount(), 1);
  });
});

const active = {
  PII_TOKEN_MODE: "deterministic",
  PII_TOKEN_SECRET: SECRET,
  PII_REDACTION_ENABLED: "true",
  PII_REVERSIBLE_VAULT_ENABLED: "true",
  PII_RESPONSE_CACHE_ENABLED: "1",
  PII_RESPONSE_SANITIZATION: "true",
};
const endpoint = "http://localhost/v1/chat/completions";
const noMemory = { "x-omniroute-no-memory": "true" };

async function memoryEnabled(enabled: boolean) {
  await updateSettings({ memoryEnabled: enabled, skillsEnabled: false });
  invalidateMemorySettingsCache();
}

async function exercise(marker: string) {
  const counter = { calls: 0 };
  const c = await conn();
  const requests: string[] = [];
  globalThis.fetch = (async (url: unknown, opts: { body?: string } = {}) => {
    requests.push(opts.body ?? "");
    return fakeUpstream(counter)(url, opts);
  }) as typeof fetch;
  async function invoke(
    headers: Record<string, string> = noMemory,
    rawText = EMAIL,
    capture = true,
    options: { logprobs?: boolean; requestedAlias?: string } = {}
  ) {
    const v = new RequestTokenVault();
    const token = v.tokenize("email", EMAIL);
    assert.ok(token);
    const body = {
      model,
      stream: false,
      ...(options.logprobs !== undefined ? { logprobs: options.logprobs } : {}),
      messages: [{ role: "user", content: `${marker} ${token}` }],
    };
    const raw = {
      ...body,
      model: options.requestedAlias ?? model,
      messages: [{ role: "user", content: `${marker} ${rawText}` }],
    };
    const request = new Request(endpoint, { headers });
    const clientRawRequest = buildClientRawRequest(request, raw);
    assert.equal(clientRawRequest.headers["x-omniroute-lease-owner"], undefined);
    const managedLease = request.headers.has("x-omniroute-lease-owner")
      ? { apiKeyId: "caller-1", context: parseManagedLeaseRequestContext(request.headers) }
      : null;
    return runWithTokenVault(v, () => {
      const base = argsFor(body, c.id, raw, capture);
      return handleChatCore({
        ...base,
        clientRawRequest,
        managedLease,
        apiKeyInfo: { ...base.apiKeyInfo, scopes: managedLease ? ["lease:exclusive"] : [] },
      });
    });
  }
  return { counter, requests, invoke, connectionId: c.id };
}

for (const disabledFlag of [undefined, "0"]) {
  for (const rejected of [false, true]) {
    const marker = `legacy-${disabledFlag ?? "unset"}-${rejected ? "rejected" : "minted"}`;
    test(`feature off preserves legacy admission: ${marker}`, async (t) => {
      await withEnv({ ...active, PII_RESPONSE_CACHE_ENABLED: disabledFlag }, async () => {
        const { processPII } = await import("../../src/shared/utils/inputSanitizer.ts");
        const { checkIdempotency, saveIdempotency } =
          await import("../../src/lib/idempotencyLayer.ts");
        const { composeIdempotencyKey } =
          await import("../../open-sse/handlers/chatCore/idempotency.ts");
        const { getInflightCount } = await import("../../open-sse/services/requestDedup.ts");
        const { getSemanticCacheManager } =
          await import("../../open-sse/services/cache/semanticCacheManager.ts");
        const manager = getSemanticCacheManager();
        const reads = t.mock.method(manager, "lookup");
        const writes = t.mock.method(manager, "store");
        const exactReads = t.mock.method(getSharedPiiExactCache(), "lookupMasked");
        const exactWrites = t.mock.method(getSharedPiiExactCache(), "store");
        const counter = { calls: 0 };
        const upstream = fakeUpstream(counter);
        const inflight: number[] = [];
        globalThis.fetch = async (input, init) => {
          inflight.push(getInflightCount());
          return upstream(input, init);
        };
        const c = await conn();
        const headers = { ...noMemory, "idempotency-key": marker };
        function createRequest() {
          const vault = new RequestTokenVault(rejected ? { limits: { maxValueLength: 1 } } : {});
          const { text } = processPII(EMAIL, true, { tokenize: vault.tokenize.bind(vault) });
          assert.notEqual(text, EMAIL);
          assert.equal(vault.stats().rejected, rejected ? 1 : 0);
          assert.equal(vault.mintedTotal, rejected ? 0 : 1);
          const body = {
            model,
            stream: false,
            temperature: 0,
            messages: [{ role: "user", content: `${marker} ${text}` }],
          };
          return { vault, body };
        }

        async function invoke({ vault, body }: ReturnType<typeof createRequest>) {
          const result = await runWithTokenVault(vault, () => {
            const base = argsFor(body, c.id);
            return handleChatCore({
              ...base,
              clientRawRequest: { ...base.clientRawRequest, headers },
            });
          });
          assert.ok(result && "response" in result && result.response instanceof Response);
          assert.equal(result.response.status, 200);
          return result.response;
        }

        const request = createRequest();
        const key = composeIdempotencyKey({
          rawKey: marker,
          provider,
          model,
          body: request.body,
          messages: request.body.messages,
          apiKeyId: "caller-1",
        });
        assert.ok(key);
        await invoke(request);
        assert.equal(counter.calls, 1);
        assert.equal(reads.mock.callCount(), 1, "legacy semantic lookup still runs");
        assert.deepEqual(inflight, [1], "legacy dedup still registers");
        assert.equal(writes.mock.callCount(), rejected ? 1 : 0, "legacy write guard unchanged");
        assert.equal(Boolean(checkIdempotency(key)), rejected, "legacy idempotency save unchanged");
        assert.equal(exactReads.mock.callCount(), 0);
        assert.equal(exactWrites.mock.callCount(), 0);

        // Seed only synthetic, non-PII text in the existing replay store.
        const cached = { choices: [{ message: { content: "ordinary replay fixture" } }] };
        saveIdempotency(key, cached, 200, 60_000);
        const legacyReply = await invoke(createRequest());
        assert.equal(legacyReply.headers.get("x-omniroute-idempotent"), "true");
        assert.equal(
          (await legacyReply.json()).choices[0].message.content,
          "ordinary replay fixture"
        );
        assert.equal(counter.calls, 1, "legacy replay avoids upstream");
        assert.equal(reads.mock.callCount(), 1);
        assert.equal(exactReads.mock.callCount(), 0);
        assert.equal(exactWrites.mock.callCount(), 0);

        // Same warmed legacy entry, but opt in. The dedicated policy must not use it.
        await withEnv(active, async () => {
          const dedicatedReply = await invoke(createRequest());
          assert.notEqual(dedicatedReply.headers.get("x-omniroute-idempotent"), "true");
          assert.equal(counter.calls, 2, "new policy bypasses the warmed legacy replay");
          assert.equal(reads.mock.callCount(), 1);
          assert.equal(writes.mock.callCount(), rejected ? 1 : 0);
          assert.deepEqual(inflight, [1, 0], "new policy does not register masked turns for dedup");
          assert.deepEqual(checkIdempotency(key)?.response, cached);
        });
      });
    });
  }
}

test("all PII values rejected: no shared cache, dedup or idempotency replay", async (t) => {
  await withEnv(active, async () => {
    const { processPII } = await import("../../src/shared/utils/inputSanitizer.ts");
    const { getIdempotencyStats } = await import("../../src/lib/idempotencyLayer.ts");
    const { getInflightCount } = await import("../../open-sse/services/requestDedup.ts");
    const { getSemanticCacheManager } =
      await import("../../open-sse/services/cache/semanticCacheManager.ts");
    const manager = getSemanticCacheManager();
    const reads = t.mock.method(manager, "lookup");
    const writes = t.mock.method(manager, "store");
    const counter = { calls: 0 };
    const upstream = fakeUpstream(counter);
    const inflight: number[] = [];
    globalThis.fetch = async (input, init) => {
      inflight.push(getInflightCount());
      return upstream(input, init);
    };
    const c = await conn();
    const initialKeys = (await getIdempotencyStats()).activeKeys;
    async function invoke(key: string, reject: boolean) {
      const vault = new RequestTokenVault({ limits: { maxValueLength: 1 } });
      const { text } = processPII(
        EMAIL,
        true,
        reject ? { tokenize: vault.tokenize.bind(vault) } : {}
      );
      assert.notEqual(text, EMAIL);
      assert.equal(vault.stats().rejected, reject ? 1 : 0);
      assert.equal(vault.mintedTotal, 0);
      const body = {
        model,
        stream: false,
        temperature: 0,
        messages: [{ role: "user", content: `no-token ${text}` }],
      };
      const result = await runWithTokenVault(vault, () => {
        const base = argsFor(body, c.id);
        const headers = { ...noMemory, "idempotency-key": key };
        return handleChatCore({ ...base, clientRawRequest: { ...base.clientRawRequest, headers } });
      });
      assert.ok(result && "response" in result && result.response instanceof Response);
      assert.equal(result.response.status, 200);
    }

    await invoke("cold", true);
    assert.equal((await getIdempotencyStats()).activeKeys, initialKeys, "no replay entry written");
    assert.deepEqual(inflight, [0], "not registered for in-flight sharing");
    assert.equal(reads.mock.callCount(), 0);
    assert.equal(writes.mock.callCount(), 0);

    // The same text as ordinary input can be cached and replayed.
    await invoke("warm", false);
    await invoke("warm", false);
    assert.equal((await getIdempotencyStats()).activeKeys, initialKeys + 1);
    assert.deepEqual(inflight, [0, 1]);
    assert.equal(reads.mock.callCount(), 1);
    assert.equal(writes.mock.callCount(), 1);
    await invoke("warm", true);
    assert.equal(counter.calls, 3, "rejection must skip both replay reads and the warm cache");
    assert.equal(reads.mock.callCount(), 1);
    assert.equal(writes.mock.callCount(), 1);
  });
});

test("PII cache read failure releases the pending request and preserves the error", async (t) => {
  await withEnv(active, async () => {
    const { getPendingById } = await import("../../src/lib/usage/usageHistory.ts");
    const { invoke, counter, connectionId } = await exercise("lookup-error");
    const pending = () =>
      [...getPendingById().values()].filter((p) => p.connectionId === connectionId);
    const failure = new Error("cache lookup failed");
    let registered = 0;
    t.mock.method(getSharedPiiExactCache(), "lookupMasked", () => {
      registered = pending().length;
      throw failure;
    });
    await assert.rejects(invoke(), (error: unknown) => error === failure);
    assert.equal(registered, 1, "one request registered before lookup");
    assert.equal(counter.calls, 0);
    assert.equal(
      pending().length,
      0,
      "failed pre-dispatch lookup must not leave a pending request"
    );
  });
});

test("ordinary request without memory opt-out hits; actual injected tools skip the backend", async (t) => {
  await withEnv(active, async () => {
    await memoryEnabled(false);
    const { counter, requests, invoke } = await exercise("ordinary");
    const backend = getSharedPiiExactCache();
    const reads = t.mock.method(backend, "lookupMasked");
    const writes = t.mock.method(backend, "store");
    await invoke({});
    await invoke({});
    assert.equal(counter.calls, 1, "unmodified request with owner must hit");
    assert.equal(reads.mock.callCount(), 2);
    assert.equal(writes.mock.callCount(), 1);
    await memoryEnabled(true);
    try {
      await invoke({});
      await invoke({});
      assert.equal(counter.calls, 3);
      assert.ok(JSON.parse(requests[2]).tools?.length > 0);
      assert.equal(reads.mock.callCount(), 2, "no lookup after injection");
      assert.equal(writes.mock.callCount(), 1, "no store after injection");
    } finally {
      await memoryEnabled(false);
    }
  });
});

test("plain-object no-cache bypasses cold and warm backend reads and writes", async (t) => {
  await withEnv(active, async () => {
    const { invoke, counter } = await exercise("header");
    const reads = t.mock.method(getSharedPiiExactCache(), "lookupMasked");
    const writes = t.mock.method(getSharedPiiExactCache(), "store");
    const bypass = { ...noMemory, "X-OmniRoute-No-Cache": "true" };
    await invoke(bypass);
    assert.equal(reads.mock.callCount(), 0, "cold opt-out");
    assert.equal(writes.mock.callCount(), 0);
    await invoke();
    await invoke();
    assert.equal(counter.calls, 2, "control hit");
    await invoke(bypass);
    assert.equal(counter.calls, 3, "warm opt-out");
    assert.equal(reads.mock.callCount(), 2);
    assert.equal(writes.mock.callCount(), 1);
  });
});

test("validated lease owners and generations stay separate after log header removal", async () => {
  await withEnv(active, async () => {
    const { invoke, connectionId, counter } = await exercise("leased");
    const apiKeyId = "caller-1";
    for (const [index, suffix] of ["a", "b", "a"].entries()) {
      const leaseOwnerId = `vlo_${suffix.repeat(43)}`;
      const result = leases.acquireExclusiveConnectionLease({
        apiKeyId,
        provider,
        connectionId,
        leaseOwnerId,
      });
      assert.equal(result.kind, "ACQUIRED");
      const { generation } = result.lease;
      const headers = {
        ...noMemory,
        "x-omniroute-lease-owner": leaseOwnerId,
        "x-omniroute-lease-generation": String(generation),
      };
      try {
        await invoke(headers);
        assert.equal(counter.calls, index + 1, "first call per lease must miss");
        await invoke(headers);
        assert.equal(counter.calls, index + 1, "same validated lease hits");
      } finally {
        assert.equal(
          leases.releaseExclusiveConnectionLease({ apiKeyId, leaseOwnerId, generation }).kind,
          "RELEASED"
        );
      }
    }
  });
});

test("log truncation cannot merge distinct originals with identical masked inputs", async () => {
  await withEnv(active, async () => {
    const { invoke, counter } = await exercise("long");
    const pad = "x".repeat(128 * 1024);
    const a = `${pad}A${pad}`;
    const b = `${pad}B${pad}`;
    const log = (value: string) =>
      buildClientRawRequest(new Request(endpoint), {
        model,
        stream: false,
        messages: [{ role: "user", content: `long ${value}` }],
      }).body;
    assert.deepEqual(log(a), log(b));
    await invoke(noMemory, a);
    await invoke(noMemory, a);
    assert.equal(counter.calls, 1);
    await invoke(noMemory, b);
    assert.equal(counter.calls, 2, "the complete pre-mask input differs");
  });
});

test("no inbound evidence means no lookup or store", async (t) => {
  await withEnv(active, async () => {
    const { invoke, counter } = await exercise("absent");
    const reads = t.mock.method(getSharedPiiExactCache(), "lookupMasked");
    const writes = t.mock.method(getSharedPiiExactCache(), "store");
    await invoke(noMemory, EMAIL, false);
    assert.equal(counter.calls, 1);
    assert.equal(reads.mock.callCount(), 0);
    assert.equal(writes.mock.callCount(), 0);
  });
});

test("PII policy changes invalidate a warm entry even when masked input stays the same", async () => {
  await withEnv(active, async () => {
    const { invoke, counter } = await exercise("rules");
    await invoke();
    await invoke();
    assert.equal(counter.calls, 1);
    try {
      setPiiSettings({ enabledTypes: ["email"] });
      await invoke();
      assert.equal(counter.calls, 2, "changed rules require a new response");
    } finally {
      setPiiSettings({ enabledTypes: null });
    }
  });
});

for (const scenario of ["skipped", "failed", "redacted", "id", "model", "approved"]) {
  test(`post-call registry: ${scenario}`, async (t) => {
    await withEnv(active, async () => {
      const { guardrailRegistry } = await import("../../src/lib/guardrails/registry.ts");
      const masker = guardrailRegistry.list().find((g) => g.name === "pii-masker");
      assert.ok(masker?.enabled);
      const { invoke, counter } = await exercise(`registry-${scenario}`);
      const writes = t.mock.method(getSharedPiiExactCache(), "store");
      const policy = t.mock.method(masker, "postCall");
      if (scenario === "failed")
        policy.mock.mockImplementation(async () => {
          throw new Error("test post-call failure");
        });
      if (scenario === "skipped") masker.enabled = false;
      const upstream = globalThis.fetch;
      const generated = `generated-${EMAIL}`;
      globalThis.fetch = async (input, init) => {
        const reply = await (await upstream(input, init)).json();
        if (scenario === "redacted") reply.choices[0].message.content = generated;
        if (scenario === "id" || scenario === "model") reply[scenario] = generated;
        return Response.json(reply);
      };
      try {
        const first = await invoke();
        assert.ok(first && "response" in first && first.response instanceof Response);
        assert.equal(first.response.status, 200);
        const body = await first.response.json();
        if (scenario === "redacted") assert.ok(!body.choices[0].message.content.includes(EMAIL));
        if (scenario === "id") assert.equal(body.id, generated);
        // The client sees the resolved model, but cache admission sees the upstream value.
        if (scenario === "model") assert.equal(body.model, model);
        assert.equal(policy.mock.callCount(), scenario === "skipped" ? 0 : 1);
        assert.equal(writes.mock.callCount(), scenario === "approved" ? 1 : 0, scenario);
        await invoke();
        assert.equal(counter.calls, scenario === "approved" ? 1 : 2);
      } finally {
        masker.enabled = true;
        globalThis.fetch = upstream;
      }
    });
  });
}

test("public chat handler masks, caches and restores ordinary authenticated text", async () => {
  await withEnv(active, async () => {
    await memoryEnabled(false);
    const { handleChat } = await import("../../src/sse/handlers/chat.ts");
    const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
    const { connectionId, counter, requests } = await exercise("public");
    const key = await createApiKey("slice", "local", [], { allowedConnections: [connectionId] });
    const send = (extra: Record<string, string> = {}) =>
      handleChat(
        new Request(endpoint, {
          method: "POST",
          headers: { "content-type": "application/json", "x-api-key": key.key, ...extra },
          body: JSON.stringify({
            model: `openai/${model}`,
            stream: false,
            messages: [{ role: "user", content: `public ${EMAIL}` }],
          }),
        })
      );
    const first = await send();
    assert.equal(first.status, 200);
    assert.equal((await first.json()).choices[0].message.content, `public ${EMAIL}`);
    assert.equal(counter.calls, 1);
    assert.ok(!requests[0].includes(EMAIL) && requests[0].includes("<<PII_"));
    const second = await send();
    assert.equal(second.status, 200);
    assert.equal((await second.json()).choices[0].message.content, `public ${EMAIL}`);
    assert.equal(counter.calls, 1, "no second upstream call");
    assert.equal(second.headers.get("x-omniroute-pii-exact-cache"), "hit");
    for (const header of ["x-session-id", "x-codex-session-id", "x-opencode-session"]) {
      const scoped = await send({ [header]: "explicit-session" });
      assert.equal(scoped.status, 200);
      assert.equal(scoped.headers.get("x-omniroute-pii-exact-cache"), null, header);
      assert.equal((await scoped.json()).choices[0].message.content, `public ${EMAIL}`);
    }
    assert.equal(counter.calls, 4, "explicit sessions never consume the plain text entry");
  });
});

test("turning on credential redaction cannot replay an older approval", async () => {
  await withEnv({ ...active, CREDENTIAL_REDACTION_ENABLED: undefined }, async () => {
    await memoryEnabled(false);
    await updateSettings({ credentialRedactionEnabled: false });
    try {
      const { invoke, counter } = await exercise("credential-state-change");
      assert.equal((await invoke()).success, true);
      assert.equal((await invoke()).response.headers.get("x-omniroute-pii-exact-cache"), "hit");
      assert.equal(counter.calls, 1);
      await updateSettings({ credentialRedactionEnabled: true });
      const result = await invoke();
      assert.equal(result.success, true);
      assert.equal(result.response.headers.get("x-omniroute-pii-exact-cache"), null);
      assert.equal(counter.calls, 2);
    } finally {
      await updateSettings({ credentialRedactionEnabled: false });
    }
  });
});

test("effective header changes miss without losing same-context hits", async () => {
  await withEnv(active, async () => {
    await memoryEnabled(false);
    const { invoke, counter } = await exercise("header-context-change");
    const firstHeaders = { ...noMemory, "user-agent": "CacheContract/1" };
    const nextHeaders = { ...noMemory, "user-agent": "CacheContract/2" };
    assert.equal((await invoke(firstHeaders)).success, true);
    assert.equal(
      (await invoke(firstHeaders)).response.headers.get("x-omniroute-pii-exact-cache"),
      "hit"
    );
    assert.equal(
      (await invoke(nextHeaders)).response.headers.get("x-omniroute-pii-exact-cache"),
      null
    );
    assert.equal(
      (await invoke(nextHeaders)).response.headers.get("x-omniroute-pii-exact-cache"),
      "hit"
    );
    assert.equal(counter.calls, 2);
  });
});

test("requests asking for token probabilities always go upstream", async () => {
  await withEnv(active, async () => {
    await memoryEnabled(false);
    const { invoke, counter } = await exercise("requested-logprobs");
    for (let i = 0; i < 2; i++) {
      const result = await invoke(noMemory, EMAIL, true, { logprobs: true });
      assert.equal(result.success, true);
      assert.equal(result.response.headers.get("x-omniroute-pii-exact-cache"), null);
    }
    assert.equal(counter.calls, 2);
  });
});

test("cache hit echoes the current caller model without crediting the breaker or probe", async () => {
  await withEnv(active, async () => {
    await memoryEnabled(false);
    await updateSettings({ echoRequestedModelName: false });
    try {
      const { invoke, counter } = await exercise("model-echo-change");
      const options = { requestedAlias: "client-alias" };
      const fresh = await invoke(noMemory, EMAIL, true, options);
      assert.equal(fresh.success, true);
      assert.equal((await fresh.response.json()).model, model);
      await updateSettings({ echoRequestedModelName: true });
      const replay = await invoke(noMemory, EMAIL, true, options);
      assert.equal(replay.response.headers.get("x-omniroute-pii-exact-cache"), "hit");
      assert.equal((await replay.response.json()).model, "client-alias");
      assert.equal(counter.calls, 1);
      const { classifyProviderBreakerResult } =
        await import("../../src/sse/handlers/chatPredicates.ts");
      const { classifyProviderProbeResult } =
        await import("../../src/sse/handlers/providerProbeClassification.ts");
      assert.equal(
        classifyProviderBreakerResult({ ...fresh, status: 200 }, false, false),
        "success"
      );
      assert.equal(
        classifyProviderBreakerResult({ ...replay, status: 200 }, false, false),
        "ignore"
      );
      assert.equal(classifyProviderProbeResult({ ...replay, status: 200 }, provider), "ignore");
    } finally {
      await updateSettings({ echoRequestedModelName: false });
    }
  });
});

test("provider preparation conflict keeps the same failure result with cache enabled", async () => {
  await withEnv(active, async () => {
    await memoryEnabled(false);
    const customProvider = "openai-compatible-cache-conflict";
    const { id } = await providersDb.createProviderConnection({
      provider: customProvider,
      apiKey: "test-key",
      isActive: true,
    });
    const { setParamFilterConfig, deleteParamFilterConfig } =
      await import("../../src/lib/db/paramFilters.ts");
    const upstream = { calls: 0 };
    globalThis.fetch = fakeUpstream(upstream) as typeof fetch;
    setParamFilterConfig(customProvider, {
      block: ["chat_template_kwargs"],
      allow: [],
      autoLearn: false,
    });
    async function run(enabled: string) {
      const vault = new RequestTokenVault();
      const token = vault.tokenize("email", EMAIL);
      const body = {
        model,
        stream: false,
        reasoning_effort: "none",
        messages: [{ role: "user", content: `ordinary request ${token}` }],
      };
      let response: Response | undefined;
      await withEnv({ PII_RESPONSE_CACHE_ENABLED: enabled }, async () => {
        const result = await runWithTokenVault(vault, () => {
          const args = argsFor(body, id);
          return handleChatCore({
            ...args,
            modelInfo: { provider: customProvider, model },
            credentials: {
              ...args.credentials,
              providerSpecificData: {
                reasoningControl: "chat-template",
                baseUrl: "http://127.0.0.1:9/v1",
              },
            },
          });
        });
        assert.equal(result.success, false);
        response = result.response;
      });
      assert.ok(response);
      return { status: response.status, body: await response.json() };
    }
    try {
      const live = await run("0");
      assert.equal(live.status, 502);
      assert.deepEqual(await run("1"), live);
      assert.equal(upstream.calls, 0);
    } finally {
      deleteParamFilterConfig(customProvider);
    }
  });
});
