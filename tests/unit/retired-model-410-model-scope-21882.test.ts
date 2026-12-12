/**
 * Regression tests for #21882:
 *
 * A 410 (Gone / retired) or a 404 matching `MODEL_PERMANENTLY_UNAVAILABLE_PATTERNS`
 * on one model must lock ONLY that exact model (~24h model-scoped lockout) and leave
 * `provider_connections.rate_limited_until` untouched so sibling models on the same
 * connection keep working.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const DAY_MS = 24 * 60 * 60 * 1000;

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-21882-retired-410-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "retired-410-21882-test-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const auth = await import("../../src/sse/services/auth.ts");
const fallback = await import("../../open-sse/services/accountFallback.ts");
const { handleChat } = await import("../../src/sse/handlers/chat.ts");

const originalFetch = globalThis.fetch;

function resetStorage() {
  fallback.clearAllModelLockouts();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

async function seedConnection(provider: string, name: string) {
  return providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name,
    apiKey: `sk-${name}`,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
}

test.beforeEach(() => {
  globalThis.fetch = originalFetch;
  resetStorage();
});

test.after(() => {
  globalThis.fetch = originalFetch;
  fallback.clearAllModelLockouts();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("#21882: end-to-end handleChat — 410 on ollama-cloud model A locks A for ~24h while model B on the same connection returns 200", async () => {
  const conn = await seedConnection("ollama-cloud", "ollama-cloud-single");
  const modelA = "glm-5.1";
  const modelB = "glm-5.2";
  const upstreamModelsSeen: string[] = [];

  globalThis.fetch = (async (_input: unknown, init?: RequestInit) => {
    const rawBody = typeof init?.body === "string" ? init.body : "";
    const parsed = rawBody ? (JSON.parse(rawBody) as { model?: string }) : {};
    const requestedModel = String(parsed.model || "");
    upstreamModelsSeen.push(requestedModel);

    if (requestedModel === modelA) {
      return new Response(
        JSON.stringify({
          error: {
            message: `${modelA} was retired at 2026-09-25 00:00:00 -0700 PDT`,
            type: "invalid_request_error",
          },
        }),
        { status: 410, headers: { "content-type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({
        id: "chatcmpl-live-b",
        object: "chat.completion",
        created: Math.floor(Date.now() / 1000),
        model: requestedModel,
        choices: [
          {
            index: 0,
            message: { role: "assistant", content: "alive from model B" },
            finish_reason: "stop",
          },
        ],
        usage: { prompt_tokens: 4, completion_tokens: 4, total_tokens: 8 },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  }) as typeof fetch;

  // 1. Request retired model A -> upstream 410.
  const resA = await handleChat(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        model: `ollama-cloud/${modelA}`,
        stream: false,
        messages: [{ role: "user", content: "ping A" }],
      }),
    })
  );
  assert.equal(resA.status, 410);

  // Model A must be locked for ~24h.
  assert.equal(fallback.isModelLocked("ollama-cloud", conn.id, modelA), true);
  const lockA = fallback.getModelLockoutInfo("ollama-cloud", conn.id, modelA);
  assert.ok(lockA, "retired model A must hold an active lockout entry");
  assert.ok(
    lockA.remainingMs > DAY_MS - 60_000 && lockA.remainingMs <= DAY_MS,
    `expected ~24h model lock, got ${lockA.remainingMs}ms`
  );

  // Connection row must NOT be cooled down.
  const connAfterA = await providersDb.getProviderConnectionById(conn.id);
  assert.equal(
    connAfterA?.rateLimitedUntil ?? null,
    null,
    "410 on model A must leave connection rate_limited_until empty"
  );
  assert.equal(connAfterA?.testStatus, "active");

  // 2. Request live model B on the SAME connection right after -> 200.
  const resB = await handleChat(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        model: `ollama-cloud/${modelB}`,
        stream: false,
        messages: [{ role: "user", content: "ping B" }],
      }),
    })
  );
  assert.equal(resB.status, 200, "sibling model B on the same connection must still return 200");
  const bodyB = (await resB.json()) as { choices?: Array<{ message?: { content?: string } }> };
  assert.equal(bodyB.choices?.[0]?.message?.content, "alive from model B");
  assert.deepEqual(upstreamModelsSeen, [modelA, modelB]);
  assert.equal(
    fallback.isModelLocked("ollama-cloud", conn.id, modelA),
    true,
    "a 200 on sibling model B must not clear retired model A's 24h lock"
  );
});

test("#21882: permanent-deprecation 404 locks only the retired model for ~24h without cooling the connection", async () => {
  const conn = await seedConnection("ollama-cloud", "ollama-404-retired");
  const deadModel = "legacy-retired-7b";
  const liveModel = "live-sibling-70b";

  const result = await auth.markAccountUnavailable(
    conn.id,
    404,
    `[404]: This model ${deadModel} is no longer available to new users. Please update your code.`,
    "ollama-cloud",
    deadModel
  );

  assert.equal(result.shouldFallback, true);
  assert.equal(result.cooldownMs, DAY_MS);

  const after = await providersDb.getProviderConnectionById(conn.id);
  assert.equal(after?.rateLimitedUntil ?? null, null);
  assert.equal(after?.testStatus, "active");

  assert.equal(fallback.isModelLocked("ollama-cloud", conn.id, deadModel), true);
  assert.equal(fallback.isModelLocked("ollama-cloud", conn.id, liveModel), false);

  const liveCreds = await auth.getProviderCredentials("ollama-cloud", null, null, liveModel);
  assert.equal(liveCreds?.connectionId, conn.id);
});

test("#21882: 410 with a model locks exact model only (does not extend on re-mark); model-less 410 keeps connection cooldown", async () => {
  const conn = await seedConnection("gemini", "gemini-410-exact");
  const retired = "gemini-2.0-flash-exp";
  const sibling = "gemini-2.5-pro";

  const first = await auth.markAccountUnavailable(conn.id, 410, "Gone", "gemini", retired);
  assert.equal(first.shouldFallback, true);
  assert.equal(first.cooldownMs, DAY_MS);

  const lock1 = fallback.getModelLockoutInfo("gemini", conn.id, retired);
  assert.ok(lock1 && lock1.remainingMs > DAY_MS - 60_000);
  assert.equal(fallback.isModelLocked("gemini", conn.id, sibling), false);

  const afterFirst = await providersDb.getProviderConnectionById(conn.id);
  assert.equal(afterFirst?.rateLimitedUntil ?? null, null);
  assert.equal(afterFirst?.testStatus, "active");

  // Re-marking an already locked retired model returns remaining time without extending.
  await new Promise((resolve) => setTimeout(resolve, 15));
  const second = await auth.markAccountUnavailable(conn.id, 410, "Gone", "gemini", retired);
  assert.equal(second.shouldFallback, true);
  assert.ok(
    second.cooldownMs > 0 && second.cooldownMs < DAY_MS,
    `expected remaining time < 24h on re-mark, got ${second.cooldownMs}ms`
  );

  // Model-less 410 still cools the connection (cannot be scoped to a model).
  const noModelConn = await seedConnection("openai", "openai-410-no-model");
  const noModelRes = await auth.markAccountUnavailable(noModelConn.id, 410, "Gone", "openai", null);
  assert.equal(noModelRes.shouldFallback, true);
  const afterNoModel = await providersDb.getProviderConnectionById(noModelConn.id);
  assert.ok(afterNoModel?.rateLimitedUntil, "model-less 410 must retain connection cooldown");
  assert.equal(afterNoModel?.testStatus, "unavailable");
});
