// Cloudflare Workers AI answers HTTP 403 + code 5035 when a Free-plan account
// calls a model gated to Workers Paid ("Model X is not available on the Workers
// Free plan"). The gate is per MODEL: the same token keeps serving every free
// model. Without a model-scoped classification the generic apikey-403 branch
// cools down the whole connection, so one request to a paid model blocks the
// free models of that account too.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cf-5035-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "cf-5035-test-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const auth = await import("../../src/sse/services/auth.ts");
const accountFallback = await import("../../open-sse/services/accountFallback.ts");
const { getProviderErrorRuleMatch } = await import("../../open-sse/config/providerErrorRules.ts");
const { handleChat } = await import("../../src/sse/handlers/chat.ts");

const originalFetch = globalThis.fetch;

const PAID_MODEL = "@cf/zai-org/glm-5.3";
const FREE_MODEL = "@cf/openai/gpt-oss-120b";
// Verbatim upstream body (2026-11-16, /ai/v1/chat/completions, HTTP 403).
const PAID_PLAN_403 = JSON.stringify({
  errors: [
    {
      message:
        "AiError: Model @cf/zai-org/glm-5.3 is not available on the Workers Free plan: Model @cf/zai-org/glm-5.3 is not available on the Workers Free plan. Upgrade to access this model: https://dash.cloudflare.com/?to=/:account/workers/plans (1c940681-4f1f-4f76-9c2b-354d706fe32b)",
      code: 5035,
    },
  ],
  success: false,
  result: {},
  messages: [],
});

async function resetStorage() {
  accountFallback.clearAllModelLockouts();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

async function seedConnection(): Promise<string> {
  const conn = await providersDb.createProviderConnection({
    provider: "cloudflare-ai",
    authType: "apikey",
    apiKey: "cloudflare-ai-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { accountId: "acc" },
  });
  return (conn as Record<string, unknown>).id as string;
}

test.after(() => {
  globalThis.fetch = originalFetch;
  accountFallback.clearAllModelLockouts();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("rule: 403 code 5035 matches as a model-scoped lock", () => {
  const match = getProviderErrorRuleMatch("cloudflare-ai", 403, {}, JSON.parse(PAID_PLAN_403));
  assert.ok(match, "expected the paid-plan rule to match");
  assert.equal(match!.scope, "model");
});

test("rule: an unrelated 403 does not match the paid-plan rule", () => {
  const match = getProviderErrorRuleMatch(
    "cloudflare-ai",
    403,
    {},
    { errors: [{ code: 10000, message: "Authentication error" }] }
  );
  assert.equal(match, null);
});

test("403 code 5035 -> model lockout, connection stays active for free models", async () => {
  await resetStorage();
  const connId = await seedConnection();

  const result = await auth.markAccountUnavailable(
    connId,
    403,
    PAID_PLAN_403,
    "cloudflare-ai",
    PAID_MODEL
  );
  assert.equal(result.shouldFallback, true);

  const after = await providersDb.getProviderConnectionById(connId);
  assert.equal(after.testStatus, "active");
  assert.ok(!after.rateLimitedUntil, "a paid-model 403 must not cool down the whole connection");

  const lockout = accountFallback.getModelLockoutInfo("cloudflare-ai", connId, PAID_MODEL);
  assert.ok(lockout, "the paid model must be locked on this connection");
  assert.equal(
    accountFallback.getModelLockoutInfo("cloudflare-ai", connId, FREE_MODEL),
    null,
    "free models of the same connection must stay routable"
  );
});

test("a non-5035 403 (real auth failure) still takes the connection out", async () => {
  await resetStorage();
  const connId = await seedConnection();

  await auth.markAccountUnavailable(
    connId,
    403,
    JSON.stringify({ errors: [{ code: 10000, message: "Authentication error" }], success: false }),
    "cloudflare-ai",
    FREE_MODEL
  );

  const after = await providersDb.getProviderConnectionById(connId);
  assert.notEqual(
    after.testStatus,
    "active",
    "an auth 403 must keep the connection-level handling"
  );
  assert.equal(accountFallback.getModelLockoutInfo("cloudflare-ai", connId, FREE_MODEL), null);
});

// The paid-plan error is recognized by its code, so a reworded message or an envelope that
// arrives wrapped still locks only the model.
const REWORDED_5035 = {
  errors: [{ code: 5035, message: "AiError: this model needs a paid Workers plan" }],
  success: false,
};

test("rule: code 5035 matches when the message wording changes", () => {
  const match = getProviderErrorRuleMatch("cloudflare-ai", 403, {}, REWORDED_5035);
  assert.equal(match?.scope, "model");
});

test("rule: code 5035 matches when the envelope arrives as text or nested under error", () => {
  const asText = getProviderErrorRuleMatch(
    "cloudflare-ai",
    403,
    {},
    `[403]: ${JSON.stringify(REWORDED_5035)}`
  );
  assert.equal(asText?.scope, "model");
  const nested = getProviderErrorRuleMatch("cloudflare-ai", 403, {}, { error: REWORDED_5035 });
  assert.equal(nested?.scope, "model");
});

test("rule: the English message without code 5035 does not match the paid-plan rule", () => {
  const match = getProviderErrorRuleMatch(
    "cloudflare-ai",
    403,
    {},
    { errors: [{ code: 10000, message: "Model X is not available on the Workers Free plan" }] }
  );
  assert.equal(match, null);
});

test("markAccountUnavailable reads code 5035 from the upstream error body", async () => {
  await resetStorage();
  const connId = await seedConnection();

  await auth.markAccountUnavailable(
    connId,
    403,
    "AiError: this model needs a paid Workers plan",
    "cloudflare-ai",
    PAID_MODEL,
    null,
    { upstreamErrorBody: REWORDED_5035 }
  );

  const after = await providersDb.getProviderConnectionById(connId);
  assert.equal(after.testStatus, "active");
  assert.ok(!after.rateLimitedUntil, "a paid-model 403 must not cool down the whole connection");
  assert.ok(accountFallback.getModelLockoutInfo("cloudflare-ai", connId, PAID_MODEL));
});

test("handleChat: a 5035 403 on one model leaves another model on the same connection working", async () => {
  await resetStorage();
  const connId = await seedConnection();
  const requested: string[] = [];
  globalThis.fetch = async (_input, init) => {
    const body = JSON.parse(typeof init?.body === "string" ? init.body : "{}") as {
      model?: string;
    };
    const model = String(body.model || "");
    requested.push(model);
    if (model === PAID_MODEL) {
      return new Response(PAID_PLAN_403, {
        status: 403,
        headers: { "content-type": "application/json" },
      });
    }
    return Response.json({
      id: "chatcmpl-cf",
      object: "chat.completion",
      created: 1,
      model,
      choices: [
        {
          index: 0,
          message: { role: "assistant", content: "free model ok" },
          finish_reason: "stop",
        },
      ],
      usage: { prompt_tokens: 3, completion_tokens: 3, total_tokens: 6 },
    });
  };
  const ask = (model: string) =>
    handleChat(
      new Request("http://localhost/v1/chat/completions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          model: `cloudflare-ai/${model}`,
          stream: false,
          messages: [{ role: "user", content: "ping" }],
        }),
      })
    );

  try {
    const paid = await ask(PAID_MODEL);
    assert.equal(paid.status, 403);
    assert.ok(accountFallback.getModelLockoutInfo("cloudflare-ai", connId, PAID_MODEL));
    const after = await providersDb.getProviderConnectionById(connId);
    assert.equal(after.testStatus, "active");
    assert.ok(!after.rateLimitedUntil, "the connection must not be cooled down");

    const free = await ask(FREE_MODEL);
    assert.equal(free.status, 200, "another model on the same connection must keep working");
    const json = (await free.json()) as { choices?: Array<{ message?: { content?: string } }> };
    assert.equal(json.choices?.[0]?.message?.content, "free model ok");
    assert.deepEqual(requested, [PAID_MODEL, FREE_MODEL]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleChat: an authentication rejection in errors[] persists the dispatched key failure", async () => {
  await resetStorage();
  const connId = await seedConnection();
  const { getAllKeyHealth } = await import("../../open-sse/services/apiKeyRotator.ts");
  let sends = 0;
  globalThis.fetch = async () => {
    sends++;
    return Response.json(
      { errors: [{ code: 10000, message: "Authentication error" }], success: false },
      { status: 403 }
    );
  };
  try {
    const response = await handleChat(
      new Request("http://localhost/v1/chat/completions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          model: `cloudflare-ai/${FREE_MODEL}`,
          stream: false,
          messages: [{ role: "user", content: "auth failure" }],
        }),
      })
    );
    assert.equal(response.status, 403);
    assert.ok(sends > 0);
    const after = await providersDb.getProviderConnectionById(connId);
    const stored = after?.providerSpecificData?.apiKeyHealth as
      Record<string, { failures: number }> | undefined;
    // The real route may retry authentication. The one-verdict counter is
    // tested separately; here the credential rejection must reach both stores.
    const failures = stored?.primary?.failures ?? 0;
    assert.ok(failures > 0);
    assert.equal(getAllKeyHealth()[`${connId}:primary`]?.failures, failures);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
