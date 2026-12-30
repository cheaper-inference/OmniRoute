/**
 * A usage window that renews is a timed pause. It must not be stored as spent credits: that state
 * waits for a person, and the account answers 402 although its window is open again.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("window-429-not-credits");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { isRenewingWindow429 } =
  await import("../../open-sse/handlers/chatCore/renewingWindow429.ts");
const originalFetch = globalThis.fetch;

test.beforeEach(async () => await harness.resetStorage());
test.after(async () => {
  globalThis.fetch = originalFetch;
  await harness.cleanup();
});

async function kiroAnswers429(message: string, retryAfter: string) {
  const conn = await providersDb.createProviderConnection({
    provider: "kiro",
    authType: "oauth",
    name: "kiro-window",
    accessToken: "test-token-0000",
    refreshToken: "test-refresh-0000",
    expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
    isActive: true,
    providerSpecificData: { authMethod: "builder-id", region: "us-east-1" },
  });
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ message }), {
      status: 429,
      headers: { "content-type": "application/json", "retry-after": retryAfter },
    })) as typeof fetch;
  const res = await POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        model: "kiro/claude-sonnet-4.5",
        messages: [{ role: "user", content: "hi" }],
      }),
    })
  );
  await res.text();
  return (await providersDb.getProviderConnectionById(String(conn.id))) as Record<string, unknown>;
}

for (const message of [
  "You have reached your usage limit. Please try again later.",
  "Request rejected: plan limit reached for this window.",
]) {
  test(`a window 429 pauses the account with a time: ${message}`, async () => {
    const before = Date.now();
    const row = await kiroAnswers429(message, "7200");
    assert.equal(row.testStatus, "unavailable");
    const until = Date.parse(String(row.rateLimitedUntil));
    assert.ok(until >= before + 7_200_000 - 5_000, `waits the stated 2 h: ${row.rateLimitedUntil}`);
  });
}

test("a short stated wait leaves the default pause of one hour", async () => {
  const before = Date.now();
  const row = await kiroAnswers429("You have reached your usage limit.", "60");
  assert.equal(row.testStatus, "unavailable");
  const waitMs = Date.parse(String(row.rateLimitedUntil)) - before;
  assert.ok(waitMs >= 3_595_000 && waitMs <= 3_605_000, `one hour: ${row.rateLimitedUntil}`);
});

test("a 429 that says the credits are spent still parks the account", async () => {
  // Both readings are in one text: the spent-credits wording must win.
  const row = await kiroAnswers429("Usage limit reached: insufficient balance.", "60");
  assert.equal(row.testStatus, "credits_exhausted");
});

test("a 429 that the release reads as spent money is no renewing window", () => {
  const monthly = "Your monthly spend limit has been reached";
  const suspended =
    "Account x is suspended, possibly due to reaching the monthly spending limit or failure to pay past invoices.";
  assert.equal(isRenewingWindow429(429, monthly, "claude"), false);
  assert.equal(isRenewingWindow429(429, `Usage limit reached. ${monthly}`, "claude"), false);
  assert.equal(
    isRenewingWindow429(429, `You have reached your usage limit. ${suspended}`, "kiro"),
    false
  );
  assert.equal(isRenewingWindow429(429, "You have reached your usage limit.", "kiro"), true);
  assert.equal(
    isRenewingWindow429(429, "This request would exceed your account's rate limit.", "claude"),
    true
  );
});
