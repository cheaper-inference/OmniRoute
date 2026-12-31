// Antigravity can answer 200 and then refuse the account (quota, sign-in, block) in the first
// event. That refusal must not be sent again on the account that got it.
import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("antigravity-first-event-refusal");
const providersDb = await import("../../src/lib/db/providers.ts");
const { clearAllModelLockouts, getAllModelLockouts } =
  await import("../../open-sse/services/accountFallback.ts");
const { seedAntigravityIdeVersionCache, seedAntigravityCliVersionCache } =
  await import("../../open-sse/services/antigravityVersion.ts");
const { _setEgressProbeForTests } = await import("../../src/lib/proxyEgress.ts");
const { BaseExecutor, buildRequest, combosDb, handleChat, resetStorage, settingsDb } = harness;

const FLASH = "gemini-3.8-flash-high";
const PRO_LOW = "gemini-3.1-pro-low";
const errorFrame = (code: number, status: string, message: string) =>
  `data: ${JSON.stringify({ error: { code, status, message } })}\n\n`;
const QUOTA = errorFrame(
  429,
  "RESOURCE_EXHAUSTED",
  "You have exhausted your capacity on this model. Your quota will reset after 2h15m30s."
);
const BLOCK = errorFrame(403, "PERMISSION_DENIED", "The caller does not have permission.");
const ANSWER = `data: ${JSON.stringify({
  response: {
    candidates: [{ content: { parts: [{ text: "full answer" }] }, finishReason: "STOP" }],
  },
})}\n\n`;

_setEgressProbeForTests(async () => ({ ip: "192.0.2.1", latencyMs: 0 }));

type Call = { account: string; model: string };
let calls: Call[] = [];
let answer: (call: Call) => string = () => ANSWER;

const fakeFetch = (async (input: string | URL | Request, init?: RequestInit) => {
  const url = String(input instanceof Request ? input.url : input);
  if (!url.includes(":streamGenerateContent")) return new Response("{}", { status: 404 });
  const account = new Headers(init?.headers).get("authorization")?.replace("Bearer token-", "");
  const call = { account: account ?? "", model: JSON.parse(String(init?.body)).model };
  calls.push(call);
  return new Response(answer(call), { headers: { "Content-Type": "text/event-stream" } });
}) as typeof fetch;

async function withFakeFetch(step: () => Promise<unknown>) {
  const done = step();
  globalThis.fetch = fakeFetch;
  await done;
}

async function addAccount(name: string, priority: number) {
  await providersDb.createProviderConnection({
    provider: "antigravity",
    authType: "oauth",
    name,
    email: `${name}@example.test`,
    accessToken: `token-${name}`,
    refreshToken: `refresh-${name}`,
    priority,
    expiresAt: new Date(Date.now() + 3600_000).toISOString(),
    isActive: true,
    testStatus: "active",
    providerSpecificData: { projectId: `project-${name}` },
  });
}

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  calls = [];
  answer = () => ANSWER;
  await withFakeFetch(resetStorage);
  clearAllModelLockouts();
  await settingsDb.updateSettings({ requestRetry: 0 });
  seedAntigravityIdeVersionCache("2026.10.24-test");
  seedAntigravityCliVersionCache("2026.10.24-test");
  await addAccount("a", 1);
});

test.after(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = harness.originalRetryDelayMs;
  _setEgressProbeForTests(null);
  await withFakeFetch(harness.cleanup);
});

async function chat(model: string, stream = false) {
  const body = { model, stream, messages: [{ role: "user", content: "hello" }] };
  const response = await handleChat(buildRequest({ body }));
  return { status: response.status, text: await response.text() };
}
const accounts = () => calls.map((call) => call.account).join("");

const REFUSALS: [string, number, string][] = [
  ["quota", 429, QUOTA],
  ["sign-in", 502, errorFrame(401, "UNAUTHENTICATED", "Invalid authentication credentials.")],
  ["block", 502, BLOCK],
];
for (const [name, status, frame] of REFUSALS) {
  for (const stream of [false, true]) {
    test(`a ${name} refusal is sent once per account, stream: ${stream}`, async () => {
      await addAccount("b", 2);
      answer = () => frame;
      const result = await chat(`antigravity/${FLASH}`, stream);
      assert.equal(accounts(), "ab");
      assert.equal(result.status, status, result.text);
      assert.doesNotMatch(result.text, /sent no SSE event/);
    });
  }
}

test("the next account answers after a quota refusal", async () => {
  await addAccount("b", 2);
  answer = (call) => (call.account === "a" ? QUOTA : ANSWER);
  const result = await chat(`antigravity/${FLASH}`);
  assert.equal(accounts(), "ab");
  assert.equal(result.status, 200);
  assert.match(result.text, /full answer/);
});

test("a quota refusal rests the model for longer than a passing failure does", async () => {
  answer = () => QUOTA;
  await chat(`antigravity/${FLASH}`);
  const lock = getAllModelLockouts().find((entry) => entry.model === FLASH);
  assert.equal(lock?.reason, "quota_exhausted");
  assert.ok((lock?.remainingMs ?? 0) > 60_000, String(lock?.remainingMs));
});

async function twoModelCombo() {
  await combosDb.createCombo({
    name: "two-models",
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0 },
    models: [`antigravity/${FLASH}`, "antigravity/claude-sonnet-5"],
  });
}

test("after a quota refusal a combo can still use the account for its next model", async () => {
  await twoModelCombo();
  answer = (call) => (call.model.startsWith("claude") ? ANSWER : QUOTA);
  const result = await chat("two-models");
  assert.equal(result.status, 200, result.text);
  assert.equal(accounts(), "aa");
});

test("after a block a combo leaves the account alone, and the account stays active", async () => {
  await twoModelCombo();
  answer = () => BLOCK;
  await chat("two-models");
  assert.equal(accounts(), "a");
  const [account] = await providersDb.getProviderConnections({ provider: "antigravity" });
  assert.equal(account.testStatus, "active");
});

test("a failed first event does not move Pro Low to its older model name", async () => {
  answer = () => errorFrame(500, "INTERNAL", "backend exploded");
  const result = await chat(`antigravity/${PRO_LOW}`);
  assert.equal(result.status, 502);
  assert.match(result.text, /backend exploded/);
  assert.deepEqual([...new Set(calls.map((call) => call.model))], [PRO_LOW]);
});
