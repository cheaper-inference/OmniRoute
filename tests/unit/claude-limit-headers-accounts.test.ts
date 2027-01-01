// With several Claude accounts, the client 429 must not say more than is true: its plan-limit
// headers come whole from the account that resets first, and only when the wait is long.
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("claude-limit-accounts");
const { POST } = await import("../../src/app/api/v1/messages/route.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const { noteUpstreamAnswer, withClaudeLimitHeaders } =
  await import("../../src/sse/handlers/chat/claudeLimitHeaders.ts");
const originalFetch = globalThis.fetch;
const MODEL = "claude-sonnet-4-6";
const PREFIX = "anthropic-ratelimit-unified-";

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(async () => {
  clearAllModelLockouts();
  await h.cleanup();
});

/** The plan-limit headers of one account; every value tells which account it came from. */
function planLimit(resetInSec: number, claim: string, status = "rejected") {
  const at = (sec: number) => String(Math.floor(Date.now() / 1000) + sec);
  return {
    [`${PREFIX}status`]: status,
    [`${PREFIX}reset`]: at(resetInSec),
    [`${PREFIX}representative-claim`]: claim,
    [`${PREFIX}5h-reset`]: at(resetInSec + 1),
    [`${PREFIX}7d-reset`]: at(resetInSec + 2),
    [`${PREFIX}fallback`]: `from-${claim}`,
  };
}

/** Anthropic's own words for a spent plan: the account then rests for long, not for seconds. */
const PLAN_LIMIT = "This request would exceed your account's rate limit. Please try again later.";

function refusal(headers: Record<string, string>) {
  return new Response(
    JSON.stringify({ type: "error", error: { type: "rate_limit_error", message: PLAN_LIMIT } }),
    {
      status: 429,
      headers: { "Content-Type": "application/json", "retry-after": "3600", ...headers },
    }
  );
}

function unifiedOf(headers: Headers) {
  return Object.fromEntries([...headers].filter(([name]) => name.startsWith(PREFIX)));
}

async function setUp(limits: Record<string, Record<string, string>>) {
  await h.resetStorage();
  clearAllModelLockouts();
  await h.settingsDb.updateSettings({ requestRetry: 0 });
  const called: string[] = [];
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    const name = String(new Headers(init?.headers).get("authorization")).replace(
      "Bearer token-",
      ""
    );
    called.push(name);
    return refusal(limits[name]);
  }) as typeof fetch;
  return called;
}

function claudeAccount(name: string, priority: number, restsForSec = 0) {
  return createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name,
    email: `${name}@example.com`,
    accessToken: `token-${name}`,
    expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
    isActive: true,
    priority,
    testStatus: restsForSec ? "unavailable" : "active",
    ...(restsForSec
      ? { rateLimitedUntil: new Date(Date.now() + restsForSec * 1000).toISOString() }
      : {}),
    providerSpecificData: { quotaPreflightEnabled: false },
  });
}

async function ask(apiKey = "") {
  const response = await POST(
    h.buildRequest({
      url: "http://localhost/v1/messages",
      authKey: apiKey || null,
      headers: { "anthropic-version": "2023-06-01", "user-agent": "claude-cli/2.0.0" },
      body: {
        model: `claude/${MODEL}`,
        stream: true,
        max_tokens: 64,
        messages: [{ role: "user", content: "hello" }],
      },
    }),
    {}
  );
  assert.equal(response.status, 429, await response.text());
  return {
    wait: Number(response.headers.get("retry-after")),
    unified: unifiedOf(response.headers),
  };
}

test("with three accounts at the limit, every header is from the one that resets first", async () => {
  const limits = {
    a: planLimit(7_200, "five_hour"),
    b: planLimit(1_200, "seven_day"),
    c: planLimit(18_000, "seven_day_opus"),
  };
  const called = await setUp(limits);
  await claudeAccount("a", 1);
  await claudeAccount("b", 2);
  await claudeAccount("c", 3);

  const answer = await ask();
  assert.deepEqual([...new Set(called)], ["a", "b", "c"]);
  assert.deepEqual(answer.unified, limits.b);
});

test("a wait the client sits out by itself has no plan-limit header", async () => {
  const called = await setUp({ b: planLimit(18_000, "five_hour") });
  await claudeAccount("a", 1, 45);
  await claudeAccount("b", 2);

  const answer = await ask();
  assert.deepEqual([...new Set(called)], ["b"]);
  assert.ok(answer.wait > 0 && answer.wait <= 60, `retry-after ${answer.wait}`);
  assert.deepEqual(answer.unified, {});
});

test("a burst 429, whose plan status is not 'rejected', has none", async () => {
  await setUp({ a: planLimit(18_000, "five_hour", "allowed") });
  await claudeAccount("a", 1);

  assert.deepEqual((await ask()).unified, {});
});

test("a key pinned to one account gets that account's headers, whole", async () => {
  const limits = { a: planLimit(18_000, "five_hour"), b: planLimit(1_200, "seven_day") };
  const called = await setUp(limits);
  const own = await claudeAccount("a", 1);
  await claudeAccount("b", 2);
  const key = await h.seedApiKey({ allowedConnections: [String(own.id)] });

  const answer = await ask(key.key);
  assert.deepEqual([...new Set(called)], ["a"]);
  assert.deepEqual(answer.unified, limits.a);
});

const claude = (connectionId: string) => ({ provider: "claude", connectionId });
const upstream429 = (headers: Record<string, string>) => ({
  status: 429,
  upstreamHeaders: new Headers(headers),
});

async function headersAfter(note: () => void, wait: string | null = "3600") {
  const response = await withClaudeLimitHeaders(true, async () => {
    note();
    return new Response("{}", { status: 429, headers: wait ? { "retry-after": wait } : {} });
  });
  return unifiedOf(response.headers);
}

test("the slow-lane offer, which only the operator can take, is left out", async () => {
  const limit = planLimit(18_000, "five_hour");
  const got = await headersAfter(() =>
    noteUpstreamAnswer(
      claude("a"),
      upstream429({
        ...limit,
        [`${PREFIX}slow-offer`]: "treatment",
        [`${PREFIX}slow-max-wait`]: "60",
      })
    )
  );
  assert.deepEqual(got, limit);
});

test("the newest answer of the same account replaces its older one", async () => {
  const newer = planLimit(18_000, "seven_day");
  const got = await headersAfter(() => {
    noteUpstreamAnswer(claude("a"), upstream429(planLimit(30, "five_hour")));
    noteUpstreamAnswer(claude("a"), upstream429(newer));
  });
  assert.deepEqual(got, newer);
});

test("a refusal made before any upstream call keeps what the accounts answered", async () => {
  const kept = planLimit(18_000, "five_hour");
  const got = await headersAfter(() => {
    noteUpstreamAnswer(claude("a"), upstream429(kept));
    noteUpstreamAnswer(claude("b"), { status: 429 });
  });
  assert.deepEqual(got, kept);
});

test("an answer from another provider drops them", async () => {
  const got = await headersAfter(() => {
    noteUpstreamAnswer(claude("a"), upstream429(planLimit(18_000, "five_hour")));
    noteUpstreamAnswer({ provider: "anthropic", connectionId: "z" }, { status: 429 });
  });
  assert.deepEqual(got, {});
});

test("the limit is 60 seconds, and a 429 with no retry-after has none", async () => {
  const limit = planLimit(18_000, "five_hour");
  const note = () => noteUpstreamAnswer(claude("a"), upstream429(limit));
  assert.deepEqual(await headersAfter(note, "60"), {});
  assert.deepEqual(await headersAfter(note, "61"), limit);
  assert.deepEqual(await headersAfter(note, null), {});
});
