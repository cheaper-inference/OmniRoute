/**
 * 429 "Usage credits are required for long context requests" is an entitlement check on one account
 * and model. The request goes out once more without `context-1m-2025-08-07`, the refusal is
 * remembered for an hour, and a later size refusal says why the window is smaller.
 *
 * The beta is on the wire for one of two reasons: a `[1m]` suffix on a combo step ("combo", the
 * client did not send it) or the client's own list ("client", Claude Code with `[1m]`).
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-1m-credits-"));
process.env.DATA_DIR = dataDir;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { checkFallbackError } = await import("../../open-sse/services/accountFallback.ts");
const { createLongContextCreditsRecovery } =
  await import("../../open-sse/executors/base/longContextCreditsRecovery.ts");

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const CONTEXT_1M = "context-1m-2025-08-07";
const SONNET = "claude-sonnet-4-6";
const OPUS = "claude-opus-4-6";
const CLIENT_BETA = "claude-code-20250219,interleaved-thinking-2025-05-14";
const NO_CREDITS = "Usage credits are required for long context requests.";
const TOO_LONG = "prompt is too long: 250000 tokens > 200000 maximum";
const WHY = /1M context window is off .* needs usage credits/;

type Asker = "combo" | "client";
type Reply = () => Response;

const ok: Reply = () =>
  Response.json({
    id: "msg_test",
    type: "message",
    role: "assistant",
    model: SONNET,
    content: [{ type: "text", text: "OK" }],
    stop_reason: "end_turn",
    usage: { input_tokens: 4, output_tokens: 1 },
  });
/** `x-should-retry: false` keeps the executor's own timed 429 retries out of the call count. */
const refusal =
  (status: number, message: string, type = "rate_limit_error"): Reply =>
  () =>
    Response.json(
      { type: "error", error: { type, message } },
      { status, headers: { "x-should-retry": "false" } }
    );
const noCredits = refusal(429, NO_CREDITS);
const tooLong = refusal(400, TOO_LONG, "invalid_request_error");

/** Sends one request; `replies` answer in order. Returns the result and, per call, "is 1M asked". */
async function send(
  t: TestContext,
  connectionId: string,
  replies: Reply[],
  { asker = "combo", model = SONNET }: { asker?: Asker; model?: string } = {}
) {
  const asked1m: boolean[] = [];
  const fetchMock = t.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit) => {
    const betas = new Headers(init.headers).get("anthropic-beta") ?? "";
    asked1m.push(betas.split(",").includes(CONTEXT_1M));
    const reply = replies[asked1m.length - 1];
    assert.ok(reply, "one upstream call too many");
    return reply();
  });
  const body = {
    model,
    max_tokens: 64,
    stream: false,
    system: [{ type: "text", text: "You are terse." }],
    messages: [{ role: "user", content: [{ type: "text", text: "hi" }] }],
  };
  const clientBeta = asker === "client" ? `${CLIENT_BETA},${CONTEXT_1M}` : CLIENT_BETA;
  const result = await handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider: "claude", model, extendedContext: asker === "combo" },
    credentials: { apiKey: "test-claude-key", connectionId, providerSpecificData: {} },
    log: { debug() {}, info() {}, warn() {}, error() {} },
    clientRawRequest: {
      endpoint: "/v1/messages",
      body,
      headers: new Headers({
        "user-agent": "claude-cli/2.1.337 (external, cli)",
        "x-app": "cli",
        "anthropic-beta": clientBeta,
      }),
    },
    userAgent: "claude-cli/2.1.337 (external, cli)",
  } as unknown as Parameters<typeof handleChatCore>[0]);
  fetchMock.mock.restore();
  const seen = result.success ? "" : JSON.stringify(await result.response.json());
  return { success: result.success, status: result.status, asked1m, seen };
}

for (const asker of ["combo", "client"] as const) {
  test(`${asker}: the refused request is served once more without the beta`, async (t) => {
    const { success, asked1m } = await send(t, `served-${asker}`, [noCredits, ok], { asker });
    assert.deepEqual([success, asked1m], [true, [true, false]]);
  });

  test(`${asker}: a size refusal on the resend says why the window is smaller`, async (t) => {
    const { status, asked1m, seen } = await send(t, `size-${asker}`, [noCredits, tooLong], {
      asker,
    });
    assert.deepEqual([status, asked1m], [400, [true, false]]);
    assert.ok(seen.includes(TOO_LONG), seen);
    assert.match(seen, WHY);
  });

  test(`${asker}: a size refusal says so too when the beta was left out from memory`, async (t) => {
    const connection = `memory-size-${asker}`;
    await send(t, connection, [noCredits, ok], { asker });
    const { status, asked1m, seen } = await send(t, connection, [tooLong], { asker });
    assert.deepEqual([status, asked1m], [400, [false]]);
    assert.ok(seen.includes(TOO_LONG), seen);
    assert.match(seen, WHY);
  });
}

test("Sonnet refused leaves the 1M window of Opus on the same account alone", async (t) => {
  await send(t, "per-model", [noCredits, ok]);
  assert.deepEqual((await send(t, "per-model", [ok], { model: OPUS })).asked1m, [true]);
  assert.deepEqual((await send(t, "per-model", [ok])).asked1m, [false]);
});

test("the refusal belongs to its account", async (t) => {
  await send(t, "account-a", [noCredits, ok]);
  assert.deepEqual((await send(t, "account-b", [ok])).asked1m, [true]);
});

test("a second 429 goes back as it is, with no third call", async (t) => {
  const limit = refusal(429, "This request would exceed your account's rate limit.");
  for (const [connection, second] of [
    ["second-same", noCredits],
    ["second-limit", limit],
  ] as const) {
    const { status, asked1m, seen } = await send(t, connection, [noCredits, second]);
    assert.deepEqual([status, asked1m], [429, [true, false]], connection);
    assert.doesNotMatch(seen, WHY);
  }
});

test("no other 429 drops the beta or is remembered", async (t) => {
  for (const message of [
    "Usage credits are required for this model.",
    "This request would exceed your account's rate limit.",
    "Number of request tokens has exceeded your per-minute rate limit",
  ]) {
    const first = await send(t, "other-429", [refusal(429, message)]);
    assert.deepEqual([first.status, first.asked1m], [429, [true]], message);
    assert.deepEqual((await send(t, "other-429", [ok])).asked1m, [true], message);
  }
});

test("a size refusal with the beta on the wire is not touched", async (t) => {
  const { status, seen } = await send(t, "size-with-1m", [tooLong]);
  assert.equal(status, 400);
  assert.doesNotMatch(seen, WHY);
});

test("the 1M window is asked for again after an hour", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  await send(t, "one-hour", [noCredits, ok]);
  t.mock.timers.tick(59 * 60 * 1000);
  assert.deepEqual((await send(t, "one-hour", [ok])).asked1m, [false]);
  t.mock.timers.tick(60 * 1000);
  assert.deepEqual((await send(t, "one-hour", [ok])).asked1m, [true]);
});

test("an older wording of the credits refusal is recognized too", async (t) => {
  const older = refusal(429, "Extra usage is required for long context requests.");
  const { success, asked1m } = await send(t, "older-wording", [older, ok]);
  assert.deepEqual([success, asked1m], [true, [true, false]]);
});

test("a model whose window is 1M anyway is not told that it is off", async (t) => {
  const { seen } = await send(t, "native-1m", [noCredits, tooLong], { model: "claude-opus-4-7" });
  assert.match(seen, /needs usage credits/);
  assert.doesNotMatch(seen, /window is off/);
});

test("the added reason does not change the account fallback decision for a size refusal", async (t) => {
  const { seen } = await send(t, "classified", [noCredits, tooLong]);
  const message = JSON.parse(seen).error.message;
  assert.match(message, WHY);
  assert.deepEqual(
    checkFallbackError(400, message, 0, SONNET, "claude"),
    checkFallbackError(400, TOO_LONG, 0, SONNET, "claude")
  );
});

/** An error whose text arrived but whose body never closes. */
function openError(status: number, message: string): Response {
  const text = JSON.stringify({ type: "error", error: { message } });
  const body = new ReadableStream({
    start: (controller) => controller.enqueue(new TextEncoder().encode(text)),
  });
  return new Response(body, { status });
}

test("a 429 to a request sent without the beta is not read", async (t) => {
  const answer = openError(429, "slow down");
  const clone = t.mock.method(answer, "clone");
  const recovery = createLongContextCreditsRecovery({
    provider: "deepseek",
    connectionId: "no-beta",
    model: "deepseek-chat",
  });
  const returned = await recovery.recover({
    response: answer,
    url: "https://upstream.example/v1",
    headers: {},
    fetchOptions: {},
    fetchFn: () => assert.fail("sent again"),
  });
  assert.equal(returned, answer);
  assert.equal(clone.mock.callCount(), 0);
});

for (const [name, first, second] of [
  ["credits refusal", () => openError(429, NO_CREDITS), null],
  ["size refusal on the resend", noCredits, () => openError(400, TOO_LONG)],
] as const) {
  test(`a client that leaves does not wait for the open body of a ${name}`, async () => {
    const client = new AbortController();
    const leave = () => setImmediate(() => client.abort());
    const recovery = createLongContextCreditsRecovery({
      provider: "claude",
      connectionId: `leaves-${name}`,
      model: SONNET,
      signal: client.signal,
    });
    if (!second) leave();
    const recovering = recovery
      .recover({
        response: first(),
        url: "https://upstream.example/v1",
        headers: { "anthropic-beta": CONTEXT_1M },
        fetchOptions: {},
        fetchFn: async () => {
          assert.ok(second, "sent again after the client left");
          leave();
          return second();
        },
      })
      .then(recovery.explain);
    await assert.rejects(recovering, { name: "AbortError" });
  });
}
