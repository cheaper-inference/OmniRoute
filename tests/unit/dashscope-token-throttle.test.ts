/**
 * DashScope words its per-minute token throttle like a billing error: 429 "You exceeded your
 * current quota", code insufficient_quota, link to #token-limit. Read as spent credits it rests
 * the model for a long time, although the window opens again within the minute.
 * https://www.alibabacloud.com/help/en/model-studio/error-code
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("dashscope-token-throttle");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const { checkFallbackError, getModelLockoutInfo } =
  await import("../../open-sse/services/accountFallback.ts");
const { isAccountQuotaExhausted } = await import("../../src/domain/quotaCache.ts");
const originalFetch = globalThis.fetch;

test.beforeEach(async () => await harness.resetStorage());
test.after(async () => {
  globalThis.fetch = originalFetch;
  await harness.cleanup();
});

const SENTENCE = "You exceeded your current quota, please check your plan and billing details.";
const ANCHOR =
  " For more information, see https://help.aliyun.com/zh/model-studio/error-code#token-limit";
const body = (message: string, code: string) =>
  JSON.stringify({ error: { message, type: code, code } });
const read = (text: string, provider: string) =>
  checkFallbackError(429, text, 0, "qwen3-max", provider);

for (const [name, message] of [
  ["with the link", SENTENCE + ANCHOR],
  ["with the code only", SENTENCE],
]) {
  test(`the throttle rests the model for about a minute at most, ${name}`, async () => {
    const conn = await harness.seedConnection("alibaba", { apiKey: "sk-test-0000" });
    globalThis.fetch = (async () =>
      new Response(body(message, "insufficient_quota"), {
        status: 429,
        headers: { "content-type": "application/json" },
      })) as typeof fetch;

    const res = await POST(
      new Request("http://localhost/v1/chat/completions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          model: "alibaba/qwen3-max",
          messages: [{ role: "user", content: "hi" }],
        }),
      })
    );
    await res.text();

    const lock = getModelLockoutInfo("alibaba", String(conn.id), "qwen3-max");
    const rest = lock?.remainingMs ?? 0;
    assert.ok(rest > 0 && rest <= 70_000, `model rests ${rest} ms (${lock?.reason})`);
    assert.equal(isAccountQuotaExhausted(String(conn.id)), false, "no quota park on the account");
  });
}

test("the throttle is a rate limit, by the link or by the code", () => {
  for (const [text, provider] of [
    [body(SENTENCE + ANCHOR, "insufficient_quota"), "alibaba"],
    [body(SENTENCE, "insufficient_quota"), "alibaba"],
    [body(SENTENCE, "Throttling.AllocationQuota"), "qwen-cloud-token-plan"],
    [body(SENTENCE, "insufficient_quota"), "qwen-cloud"],
    [SENTENCE + ANCHOR, "openai-compatible-chat-test"],
  ] as const) {
    const result = read(text, provider);
    assert.equal(result.reason, "rate_limit_exceeded", `${provider}: ${text}`);
    assert.ok(!result.creditsExhausted, `${provider}: ${text}`);
  }
});

test("the same sentence from another provider, or with no sign of a throttle, stays", () => {
  assert.equal(read(body(SENTENCE, "insufficient_quota"), "openai").reason, "quota_exhausted");
  assert.equal(read(SENTENCE, "alibaba").reason, "quota_exhausted");
  assert.equal(
    read(body(SENTENCE, "insufficient_quota"), "qwen-cloud-token-plan").reason,
    "quota_exhausted"
  );
});

test("a wait that DashScope states is kept", async () => {
  const headers = new Headers({ "retry-after": "300" });
  const result = checkFallbackError(
    429,
    body(SENTENCE + ANCHOR, "insufficient_quota"),
    0,
    "qwen3-max",
    "alibaba",
    headers
  );
  assert.equal(result.cooldownMs, 300_000);
});
