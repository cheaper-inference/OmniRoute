/**
 * #21440: chatCore classifies every provider failure before markAccountUnavailable runs. A 403
 * "free quota has been exhausted" is QUOTA_EXHAUSTED there, and for a provider without per-model
 * quota (siliconflow) the chain used to fall through to credits_exhausted. It must lock only the
 * model, with the upstream message and status on the lock, and keep the connection active.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-free-quota-chatcore-21440-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const fallback = await import("../../open-sse/services/accountFallback.ts");
const { classifyProviderError, PROVIDER_ERROR_TYPES } =
  await import("../../open-sse/services/errorClassifier.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");

const FREE_QUOTA_MESSAGE =
  'The free quota has been exhausted. To continue accessing the model on a paid basis, please complete your payment information （or disable the "use free tier only" mode in the management console if already completed）.';

test.after(async () => {
  await new Promise((resolve) => setImmediate(resolve));
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test.beforeEach(() => {
  fallback.clearAllModelLockouts();
});

async function seed(provider: string, providerSpecificData: Record<string, unknown> = {}) {
  const conn = (await providers.createProviderConnection({
    provider,
    authType: "apikey",
    apiKey: `sk-${provider}-${Math.random()}`,
    isActive: true,
    testStatus: "active",
    providerSpecificData: { quotaPreflightEnabled: false, ...providerSpecificData },
  })) as { id: string };
  providers.invalidateCoolingOptOutCache?.();
  return conn;
}

async function sendFreeQuota403(
  provider: string,
  model: string,
  connectionId: string,
  credentialsData: Record<string, unknown> = {},
  warnings: string[] = []
) {
  const originalFetch = globalThis.fetch;
  const originalWarn = console.warn;
  globalThis.fetch = (async () =>
    Response.json({ error: { message: FREE_QUOTA_MESSAGE } }, { status: 403 })) as typeof fetch;
  console.warn = (...args: unknown[]) => {
    warnings.push(args.map(String).join(" "));
  };
  const body = { model, max_tokens: 20, messages: [{ role: "user", content: "hi" }] };
  try {
    await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider, model, extendedContext: false },
      credentials: {
        apiKey: "sk-free-quota",
        connectionId,
        providerSpecificData: { ...credentialsData },
      },
      connectionId,
      log: { debug() {}, info() {}, warn() {}, error() {} },
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json" }),
      },
      userAgent: "test-client/1.0",
    } as never);
  } finally {
    globalThis.fetch = originalFetch;
    console.warn = originalWarn;
  }
  return (await providers.getProviderConnectionById(connectionId)) as Record<string, unknown>;
}

test("#21440 chatCore (ii): with no extra key, a siliconflow free-quota 403 locks only the model, never credits_exhausted", async () => {
  assert.equal(
    classifyProviderError(403, FREE_QUOTA_MESSAGE, "siliconflow"),
    PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED,
    "precondition: the chatCore chain sees QUOTA_EXHAUSTED"
  );
  const model = "Qwen/Qwen3-8B";
  const conn = await seed("siliconflow");
  const after = await sendFreeQuota403("siliconflow", model, conn.id);

  assert.notEqual(after.testStatus, "credits_exhausted", "the connection is not parked");
  assert.equal(after.isActive, true);
  assert.equal(fallback.isModelLocked("siliconflow", conn.id, model), true, "the model is locked");
  assert.equal(
    fallback.isModelLocked("siliconflow", conn.id, "Qwen/Qwen3-14B"),
    false,
    "a sibling model of the same connection stays available"
  );
  const info = fallback.getModelLockoutInfo("siliconflow", conn.id, model) as Record<
    string,
    unknown
  >;
  assert.equal(info.reason, "quota_exhausted");
  assert.match(String(info.lastError), /free quota has been exhausted/i);
  assert.equal(info.errorCode, 403);
});

test("#21440 chatCore control: a provider outside the list keeps today's path", async () => {
  // Outside the list the classifier gives this 403 no verdict, so the chatCore chain records
  // nothing for it: no model lock and no parked connection, before and after the fix.
  assert.equal(classifyProviderError(403, FREE_QUOTA_MESSAGE, "openai"), null);
  const model = "gpt-4o-mini";
  const conn = await seed("openai");
  const after = await sendFreeQuota403("openai", model, conn.id);

  assert.notEqual(after.testStatus, "credits_exhausted");
  assert.equal(after.isActive, true);
  assert.equal(fallback.isModelLocked("openai", conn.id, model), false);
});

test("#21440 chatCore control: alibaba (per-model quota) keeps its model lock", async () => {
  const model = "qwen-plus";
  const conn = await seed("alibaba");
  const after = await sendFreeQuota403("alibaba", model, conn.id);

  assert.notEqual(after.testStatus, "credits_exhausted");
  assert.equal(after.isActive, true);
  assert.equal(fallback.isModelLocked("alibaba", conn.id, model), true);
  assert.equal(fallback.isModelLocked("alibaba", conn.id, "qwen-max"), false);
  const info = fallback.getModelLockoutInfo("alibaba", conn.id, model) as Record<string, unknown>;
  assert.equal(info.reason, "quota_exhausted");
  assert.equal(info.errorCode, 403);
});

test("#21440 chatCore (i): a siliconflow connection with an eligible extra key keeps the base path", async () => {
  // The extra-keys branch runs first: the connection stays active, records the error and
  // locks no model, exactly as before the free-quota branch existed.
  const model = "Qwen/Qwen3-8B";
  const extraApiKeys = ["sk-siliconflow-extra-1"];
  const conn = await seed("siliconflow", { extraApiKeys });
  const after = await sendFreeQuota403("siliconflow", model, conn.id, { extraApiKeys });

  assert.notEqual(after.testStatus, "credits_exhausted");
  assert.equal(after.isActive, true);
  assert.equal(
    fallback.isModelLocked("siliconflow", conn.id, model),
    false,
    "an eligible extra key keeps the model available on the connection"
  );
  assert.match(String(after.lastError), /free quota has been exhausted/i);
});

test("#21440 chatCore (iii): a targetModel different from the request model locks both", async () => {
  // The Claude effort suffix is stripped before dispatch, so the request model
  // (claude-sonnet-4-5-high) and the dispatched targetModel (claude-sonnet-4-5) differ.
  const model = "claude-sonnet-4-5-high";
  const targetModel = "claude-sonnet-4-5";
  const conn = await seed("siliconflow");
  const after = await sendFreeQuota403("siliconflow", model, conn.id);

  assert.notEqual(after.testStatus, "credits_exhausted");
  assert.equal(after.isActive, true);
  assert.equal(fallback.isModelLocked("siliconflow", conn.id, model), true, "request model");
  assert.equal(
    fallback.isModelLocked("siliconflow", conn.id, targetModel),
    true,
    "dispatched targetModel"
  );
  assert.equal(fallback.isModelLocked("siliconflow", conn.id, "Qwen/Qwen3-8B"), false);
});

test("#21440 chatCore (v): an opted-out connection gets no lock and the log does not claim one", async () => {
  const model = "Qwen/Qwen3-8B";
  const conn = await seed("siliconflow", { disableCooling: true });
  const warnings: string[] = [];
  const after = await sendFreeQuota403("siliconflow", model, conn.id, {}, warnings);

  assert.notEqual(after.testStatus, "credits_exhausted");
  assert.equal(after.isActive, true);
  assert.equal(fallback.isModelLocked("siliconflow", conn.id, model), false);
  const line = warnings.find((w) => w.includes(conn.id) && /free quota exhausted/i.test(w));
  assert.ok(line, "the free-quota branch logs one line for the connection");
  assert.match(line, /cooling opted out, no model lock/);
  assert.doesNotMatch(line, /\d+s\b/, "no lock duration is reported");
});
