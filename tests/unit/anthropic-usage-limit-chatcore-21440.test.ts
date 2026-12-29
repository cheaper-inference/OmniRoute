/**
 * #21440: chatCore classifies every provider failure before markAccountUnavailable runs. An
 * Anthropic 400 "You have reached your specified API usage limits. You will regain access on
 * <date> at <time> UTC" is QUOTA_EXHAUSTED there, and the chain used to fall through to
 * credits_exhausted, so markAccountUnavailable found a terminal status and wrote no cooldown:
 * the connection stayed parked after the date. It must wait until the date instead.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-anthropic-usage-limit-21440-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const { classifyProviderError, PROVIDER_ERROR_TYPES } =
  await import("../../open-sse/services/errorClassifier.ts");
const { markAccountUnavailable } = await import("../../src/sse/services/auth.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");

const MODEL = "claude-opus-4-6";
const CREDIT_MESSAGE =
  "Your credit balance is too low to access the Anthropic API. Please go to Plans & Billing to upgrade or purchase credits.";

test.after(async () => {
  await new Promise((resolve) => setImmediate(resolve));
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function usageLimitMessage(resetMs: number): string {
  const iso = new Date(resetMs).toISOString();
  return `You have reached your specified API usage limits. You will regain access on ${iso.slice(0, 10)} at ${iso.slice(11, 16)} UTC.`;
}

function nextWholeMinuteInDays(days: number): number {
  const ms = Date.now() + days * 24 * 60 * 60 * 1000;
  return ms - (ms % 60_000);
}

async function seed(
  name: string,
  provider = "anthropic",
  providerSpecificData: Record<string, unknown> = {}
) {
  const conn = (await providers.createProviderConnection({
    provider,
    authType: "apikey",
    name,
    apiKey: `sk-ant-${name}-${Math.random()}`,
    isActive: true,
    testStatus: "active",
    providerSpecificData: { quotaPreflightEnabled: false, ...providerSpecificData },
  })) as { id: string };
  providers.invalidateCoolingOptOutCache?.();
  return conn;
}

async function sendAnthropic400(
  connectionId: string,
  message: string,
  provider = "anthropic",
  providerSpecificData: Record<string, unknown> = {}
) {
  const originalFetch = globalThis.fetch;
  const originalWarn = console.warn;
  globalThis.fetch = (async () =>
    Response.json(
      { type: "error", error: { type: "invalid_request_error", message } },
      { status: 400 }
    )) as typeof fetch;
  console.warn = () => {};
  const body = { model: MODEL, max_tokens: 20, messages: [{ role: "user", content: "hi" }] };
  try {
    await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider, model: MODEL, extendedContext: false },
      credentials: {
        apiKey: "sk-ant-usage-limit",
        connectionId,
        providerSpecificData: { ...providerSpecificData },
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

test("#21440 chatCore: an Anthropic 400 usage limit with a regain-access date waits until that date, never credits_exhausted", async () => {
  const resetMs = nextWholeMinuteInDays(3);
  const message = usageLimitMessage(resetMs);
  assert.equal(
    classifyProviderError(400, message, "anthropic"),
    PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED,
    "precondition: the chatCore chain sees QUOTA_EXHAUSTED"
  );
  const conn = await seed("usage-limit");

  const afterChatCore = await sendAnthropic400(conn.id, message);
  assert.notEqual(afterChatCore.testStatus, "credits_exhausted", "chatCore does not park it");
  assert.equal(afterChatCore.isActive, true);

  // chat.ts runs markAccountUnavailable next, with the same upstream text.
  const marked = await markAccountUnavailable(
    conn.id,
    400,
    `[400]: ${message}`,
    "anthropic",
    MODEL
  );
  assert.equal(marked.shouldFallback, true);
  assert.ok(marked.cooldownMs > 0, "a cooldown is written");

  const afterMark = (await providers.getProviderConnectionById(conn.id)) as Record<string, unknown>;
  assert.notEqual(afterMark.testStatus, "credits_exhausted");
  assert.ok(
    Math.abs(Date.parse(String(afterMark.rateLimitedUntil)) - resetMs) < 5_000,
    `rateLimitedUntil (${String(afterMark.rateLimitedUntil)}) is the regain-access date`
  );
});

test("#21440 chatCore: the same usage limit on an anthropic-compatible-* connection waits until the date", async () => {
  const provider = "anthropic-compatible-console";
  const psd = { baseUrl: "https://api.anthropic.com/v1" };
  const resetMs = nextWholeMinuteInDays(5);
  const message = usageLimitMessage(resetMs);
  const conn = await seed("compatible-usage-limit", provider, psd);

  const afterChatCore = await sendAnthropic400(conn.id, message, provider, psd);
  assert.notEqual(afterChatCore.testStatus, "credits_exhausted", "chatCore does not park it");

  const marked = await markAccountUnavailable(conn.id, 400, `[400]: ${message}`, provider, MODEL);
  assert.equal(marked.shouldFallback, true);
  const afterMark = (await providers.getProviderConnectionById(conn.id)) as Record<string, unknown>;
  assert.notEqual(afterMark.testStatus, "credits_exhausted");
  assert.ok(
    Math.abs(Date.parse(String(afterMark.rateLimitedUntil)) - resetMs) < 5_000,
    `rateLimitedUntil (${String(afterMark.rateLimitedUntil)}) is the regain-access date`
  );
});

test("#21440 chatCore control: an Anthropic 400 credit balance too low still parks as credits_exhausted", async () => {
  const conn = await seed("credit-balance");
  const after = await sendAnthropic400(conn.id, CREDIT_MESSAGE);
  assert.equal(after.testStatus, "credits_exhausted");
});

test("#21440 chatCore control: an Anthropic 400 usage limit without a regain-access date still parks", async () => {
  const conn = await seed("usage-limit-no-date");
  const after = await sendAnthropic400(
    conn.id,
    "You have reached your specified API usage limits. Please contact your administrator."
  );
  assert.equal(after.testStatus, "credits_exhausted");
});
