/**
 * Two Claude accounts, one that can use the 1M window and one that cannot. A conversation over 200K
 * has to reach the first through the real chat route, whichever account is tried first: the size
 * refusal of a request sent without the 1M beta is the limit of that account, not of the request.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-1m-failover-"));
process.env.DATA_DIR = dataDir;
process.env.REQUIRE_API_KEY = "false";
process.env.INITIAL_PASSWORD = "";
process.env.DASHBOARD_PASSWORD = "";
process.env.API_KEY_SECRET = "test-claude-1m-account-failover";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const { handleChat } = await import("../../src/sse/handlers/chat.ts");
const { initTranslators } = await import("../../open-sse/translator/index.ts");
const { clearInflight } = await import("../../open-sse/services/requestDedup.ts");
const { resetAllCircuitBreakers } = await import("../../src/shared/utils/circuitBreaker.ts");
const { updateCompressionSettings } = await import("../../src/lib/db/compression.ts");
const callLogs = await import("../../src/lib/usage/callLogs.ts");
const { flushProxyLogsSync } = await import("../../src/lib/proxyLogger.ts");
const { evaluateAvalancheRisk } =
  await import("../../open-sse/services/accountFallback/antiAvalanche.ts");

const CONTEXT_1M = "context-1m-2025-08-07";
const CLIENT_BETA = "claude-code-20250219,interleaved-thinking-2025-05-14";
const SONNET = "claude-sonnet-4-6";
const OPUS = "claude-opus-4-6";
const HAIKU = "claude-haiku-4-5-20251001";
const NO_CREDITS = "Usage credits are required for long context requests.";
const TOO_LONG = "prompt is too long: 250000 tokens > 200000 maximum";
const EXCEEDS_LIMIT =
  "input length and `max_tokens` exceed context limit: 199990 + 64 > 200000, decrease input length or `max_tokens` and try again";
const NEEDS_CREDITS = /1M context window is off .* needs usage credits/;
const BLOCKED = /1M context window is off .* blocks extra usage/;
const ALLOWS_EXTRA = { blockExtraUsage: false };

const originalFetch = globalThis.fetch;
/** What the accounts named "busy..." answer with their 429, in seconds. */
let busyRetryAfter: string | null = "120";
/** The upstream refuses `context_management`, once the account passed its credits check. */
let refusesContextEditing = false;
const DAYS = 3 * 24 * 60;

function reply(stream: boolean, model: string): Response {
  const message = { id: "msg_test", type: "message", role: "assistant", model };
  if (!stream) {
    return Response.json({
      ...message,
      content: [{ type: "text", text: "OK" }],
      stop_reason: "end_turn",
      usage: { input_tokens: 4, output_tokens: 1 },
    });
  }
  const frames = [
    {
      type: "message_start",
      message: { ...message, content: [], usage: { input_tokens: 4, output_tokens: 0 } },
    },
    { type: "content_block_start", index: 0, content_block: { type: "text", text: "" } },
    { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "OK" } },
    { type: "content_block_stop", index: 0 },
    { type: "message_delta", delta: { stop_reason: "end_turn" }, usage: { output_tokens: 1 } },
    { type: "message_stop" },
  ];
  return new Response(
    frames.map((frame) => `event: ${frame.type}\ndata: ${JSON.stringify(frame)}\n\n`).join(""),
    { headers: { "Content-Type": "text/event-stream" } }
  );
}

const refusal = (status: number, type: string, message: string) =>
  Response.json(
    { type: "error", error: { type, message } },
    { status, headers: { "x-should-retry": "false" } }
  );

/**
 * Upstream for a conversation over 200K. Accounts in `with1m` serve it when the beta is there; the
 * others ask for credits. Without the beta, every account refuses it by size. A newer model has the
 * window without the beta. Records "account:1m", "account:200k" or "account:<newer model>" per call.
 */
function stubLongConversation(with1m: string[], sizeLimit1m = false, tooLong = TOO_LONG): string[] {
  const calls: string[] = [];
  globalThis.fetch = async (input, init) => {
    const url = input instanceof Request ? input.url : String(input);
    if (!/\/v1\/(?:messages|chat\/completions)/.test(url)) return Response.json({});
    const headers = new Headers(init?.headers);
    const account = headers.get("authorization")?.replace(/^Bearer test-/, "") ?? "";
    if (account.startsWith("busy")) {
      calls.push(account);
      return Response.json(
        { type: "error", error: { type: "rate_limit_error", message: "Rate limited" } },
        {
          status: 429,
          headers: {
            "x-should-retry": "false",
            ...(busyRetryAfter ? { "retry-after": busyRetryAfter } : {}),
          },
        }
      );
    }
    // An account named after a status answers with it, and with its name in the message.
    const failure = Number.parseInt(account);
    if (failure) {
      calls.push(account);
      return refusal(failure, "api_error", `Refused: ${account}`);
    }
    const { model, stream, context_management } = JSON.parse(String(init?.body));
    if (!model.includes("-4-6")) {
      calls.push(`${account}:${model}`);
      return reply(stream === true, model);
    }
    const asks1m = (headers.get("anthropic-beta") ?? "").split(",").includes(CONTEXT_1M);
    calls.push(`${account}:${asks1m ? "1m" : "200k"}`);
    const needsCredits = asks1m && !with1m.includes(account);
    if (refusesContextEditing && context_management && !needsCredits) {
      return refusal(
        400,
        "invalid_request_error",
        "context_management: Extra inputs not permitted"
      );
    }
    if (!asks1m || sizeLimit1m) return refusal(400, "invalid_request_error", tooLong);
    if (needsCredits) return refusal(429, "rate_limit_error", NO_CREDITS);
    return reply(stream === true, model);
  };
  return calls;
}

async function seedAccount(
  name: string,
  providerSpecificData: Record<string, unknown> = {},
  provider = "claude"
) {
  const token = `test-${name}`;
  const row = await providersDb.createProviderConnection({
    provider,
    ...(provider === "claude"
      ? {
          authType: "oauth",
          accessToken: token,
          expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
        }
      : { authType: "apikey", apiKey: token }),
    name,
    isActive: true,
    testStatus: "active",
    providerSpecificData,
  });
  return String(row.id);
}

/** `undefined` in place of a connection id leaves the step free to use any account. */
async function createCombo(
  name: string,
  model: string | string[],
  connectionIds: Array<string | undefined>,
  strategy = "priority",
  maxSetRetries = 0,
  config: Record<string, unknown> = {}
) {
  await combosDb.createCombo({
    name,
    strategy,
    models: connectionIds.map((connectionId, step) => {
      const id = Array.isArray(model) ? model[step] : model;
      const full = id.includes("/") ? id : `claude/${id}`;
      return { kind: "model", providerId: full.split("/")[0], model: full, connectionId };
    }),
    config: {
      maxRetries: 0,
      retryDelayMs: 0,
      fallbackDelayMs: 0,
      maxSetRetries,
      setRetryDelayMs: 0,
      ...config,
    },
  });
  return name;
}

async function ask(model: string, { stream = false, client1m = false, anyVersion = false } = {}) {
  const response = await handleChat(
    new Request("http://localhost/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "user-agent": "claude-cli/2.1.337 (external, cli)",
        "x-app": "cli",
        "anthropic-beta": client1m ? `${CLIENT_BETA},${CONTEXT_1M}` : CLIENT_BETA,
        ...(anyVersion ? { "x-omniroute-allow-cross-version-fallback": "true" } : {}),
      },
      body: JSON.stringify({
        model,
        max_tokens: 64,
        stream,
        system: [{ type: "text", text: "You are terse." }],
        messages: [{ role: "user", content: `Reply OK. ${crypto.randomUUID()}` }],
      }),
    })
  );
  return {
    status: response.status,
    body: await response.text(),
    retryAfter: response.headers.get("retry-after"),
    recovery: response.headers.get("x-omniroute-recovery-action"),
  };
}

async function assertHealthy(connectionId: string) {
  const row = (await providersDb.getProviderConnectionById(connectionId)) as Record<
    string,
    unknown
  >;
  assert.equal(row.testStatus, "active");
  assert.ok(!row.rateLimitedUntil, "a size refusal must not cool the account down");
}

test.beforeEach(async () => {
  busyRetryAfter = "120";
  refusesContextEditing = false;
  clearInflight();
  resetAllCircuitBreakers();
  initTranslators();
  // The first account always goes first, so only the refusal can move the request.
  await settingsDb.updateSettings({ fallbackStrategy: "fill-first", autoDbBackup: false });
});

test.afterEach(async () => {
  globalThis.fetch = originalFetch;
  await callLogs.waitForCallLogSaves(2000);
  flushProxyLogsSync();
  clearInflight();
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(dataDir, { recursive: true });
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

for (const stream of [false, true]) {
  const mode = stream ? "streaming" : "not streaming";

  test(`direct model, ${mode}: moves on to the account with credits, from memory too`, async () => {
    const pro = await seedAccount("pro");
    await seedAccount("max");
    const calls = stubLongConversation(["max"]);

    const first = await ask(`claude/${SONNET}`, { stream, client1m: true });
    assert.equal(first.status, 200, first.body);
    assert.deepEqual(calls, ["pro:1m", "pro:200k", "max:1m"]);

    calls.length = 0;
    const second = await ask(`claude/${SONNET}`, { stream, client1m: true });
    assert.equal(second.status, 200, second.body);
    assert.deepEqual(calls, ["pro:200k", "max:1m"]);
    await assertHealthy(pro);
  });

  test(`direct model, ${mode}: moves on after the upstream also refused context editing`, async () => {
    await updateCompressionSettings({ contextEditing: { enabled: true } });
    refusesContextEditing = true;
    const pro = await seedAccount("pro");
    await seedAccount("max");
    const calls = stubLongConversation(["max"]);

    const first = await ask(`claude/${SONNET}`, { stream, client1m: true });
    assert.equal(first.status, 200, first.body);
    assert.deepEqual(calls, ["pro:1m", "pro:200k", "pro:200k", "max:1m", "max:1m"]);

    calls.length = 0;
    const second = await ask(`claude/${SONNET}`, { stream, client1m: true });
    assert.equal(second.status, 200, second.body);
    assert.deepEqual(calls, ["pro:200k", "pro:200k", "max:1m", "max:1m"]);
    await assertHealthy(pro);
  });

  test(`combo with a [1m] step per account, ${mode}: reaches the account with credits`, async () => {
    const pro = await seedAccount("pro", ALLOWS_EXTRA);
    const max = await seedAccount("max", ALLOWS_EXTRA);
    const combo = await createCombo("long-sonnet", `${SONNET}[1m]`, [pro, max]);
    const calls = stubLongConversation(["max"]);

    const { status, body } = await ask(combo, { stream });
    assert.equal(status, 200, body);
    assert.deepEqual(calls, ["pro:1m", "pro:200k", "max:1m"]);
    await assertHealthy(pro);
  });

  test(`Opus 4.6 [1m] combo, ${mode}: a Pro plan that blocks extra usage hands over to Max`, async () => {
    const pro = await seedAccount("pro", { organizationType: "claude_pro" });
    const max = await seedAccount("max", { organizationType: "claude_max" });
    const combo = await createCombo("long-opus", `${OPUS}[1m]`, [pro, max]);
    const calls = stubLongConversation(["max"]);

    const { status, body } = await ask(combo, { stream });
    assert.equal(status, 200, body);
    assert.deepEqual(calls, ["pro:200k", "max:1m"]);
    await assertHealthy(pro);
  });

  for (const limit of ["has no credits", "blocks extra usage"]) {
    test(`client that accepts another version, ${mode}: an account that ${limit} hands over on the same model`, async () => {
      const blocks = limit === "blocks extra usage";
      const plan = blocks ? { organizationType: "claude_pro" } : ALLOWS_EXTRA;
      const pro = await seedAccount("pro", plan);
      const max = await seedAccount("max", { organizationType: "claude_max" });
      const model = blocks
        ? await createCombo("any-version", `${OPUS}[1m]`, [pro, max])
        : `claude/${OPUS}`;
      const calls = stubLongConversation(["max"]);

      const { status, body } = await ask(model, { stream, client1m: !blocks, anyVersion: true });
      assert.equal(status, 200, body);
      assert.deepEqual(calls, [...(blocks ? [] : ["pro:1m"]), "pro:200k", "max:1m"]);
      // The reply names what the client asked for, so the log tells which model served.
      await callLogs.waitForCallLogSaves(2000);
      const served = (await callLogs.getCallLogs()).filter((row) => row.status === 200);
      assert.deepEqual(
        served.map((row) => [row.model, row.connectionId]),
        [[OPUS, max]]
      );
      await assertHealthy(pro);
    });
  }

  test(`client that accepts another version, ${mode}: a conversation the model cannot hold still changes model`, async () => {
    await seedAccount("a");
    await seedAccount("b");
    const calls = stubLongConversation([], false, EXCEEDS_LIMIT);

    const { status, body } = await ask(`claude/${OPUS}`, { stream, anyVersion: true });
    assert.equal(status, 200, body);
    assert.equal(calls.length, 2, calls.join(" "));
    assert.equal(calls[0], "a:200k");
    assert.match(calls[1], /^a:claude-/);
  });

  test(`no account left, ${mode}: the size refusal comes back with its reason`, async () => {
    const accounts = [await seedAccount("a", ALLOWS_EXTRA), await seedAccount("b", ALLOWS_EXTRA)];
    const combo = await createCombo("nobody", `${SONNET}[1m]`, accounts);
    const calls = stubLongConversation([]);

    for (const [model, client1m, anyVersion] of [
      [`claude/${SONNET}`, true, false],
      [`claude/${OPUS}`, true, true],
      [combo, false, false],
    ] as const) {
      calls.length = 0;
      const { status, body } = await ask(model, { stream, client1m, anyVersion });
      assert.equal(status, 400, body);
      assert.ok(body.includes(TOO_LONG), body);
      assert.match(body, NEEDS_CREDITS);
      assert.deepEqual([calls[0].split(":")[0], calls.at(-1)], ["a", "b:200k"]);
    }
    for (const account of accounts) await assertHealthy(account);
  });
}

for (const stream of [false, true]) {
  const mode = stream ? "streaming" : "not streaming";

  for (const maxSetRetries of [0, 1]) {
    test(`every account refuses the size, ${mode}, set retries ${maxSetRetries}: the plain refusal, asked once`, async () => {
      const accounts = [await seedAccount("a", ALLOWS_EXTRA), await seedAccount("b", ALLOWS_EXTRA)];
      const name = `plain-${maxSetRetries}`;
      const combo = await createCombo(name, `${SONNET}[1m]`, accounts, "priority", maxSetRetries);
      const calls = stubLongConversation([]);

      const { status, body, recovery } = await ask(combo, { stream });
      assert.equal(status, 400, body);
      assert.deepEqual(calls, ["a:1m", "a:200k", "b:1m", "b:200k"]);
      // The size will not fit on a second try, so nothing may tell the client to repeat it.
      assert.equal(recovery, null);
      const answer = JSON.parse(body);
      // Streaming relays the upstream envelope; otherwise the Messages route adds the outer type.
      assert.deepEqual(Object.keys(answer).sort(), stream ? ["error", "type"] : ["error"]);
      assert.equal(answer.error.type, "invalid_request_error");
      assert.ok(answer.error.message.includes(TOO_LONG), body);
      assert.match(answer.error.message, NEEDS_CREDITS);
      for (const account of accounts) await assertHealthy(account);
    });
  }

  for (const [limit, wait, retryAfter] of [
    ["blocks extra usage", "2 minutes", "120"],
    ["blocks extra usage", "3 days", String(DAYS * 60)],
    ["has no credits", "3 days", String(DAYS * 60)],
  ]) {
    test(`an account that ${limit}, the other one rate limited for ${wait}, ${mode}: the plain refusal`, async () => {
      const blocks = limit === "blocks extra usage";
      const a = await seedAccount("a", blocks ? { organizationType: "claude_pro" } : ALLOWS_EXTRA);
      const busy = await seedAccount("busy", ALLOWS_EXTRA);
      busyRetryAfter = retryAfter;
      const model = blocks ? OPUS : SONNET;
      const combo = await createCombo("mixed", `${model}[1m]`, [a, busy]);
      const calls = stubLongConversation([]);

      const { status, body, recovery } = await ask(combo, { stream });
      assert.equal(status, 400, body);
      assert.deepEqual(calls.slice(-2), ["a:200k", "busy"]);
      assert.equal(recovery, null);
      assert.deepEqual(
        Object.keys(JSON.parse(body)).sort(),
        stream ? ["error", "type"] : ["error"]
      );
      assert.match(body, blocks ? BLOCKED : NEEDS_CREDITS);
    });
  }

  for (const [limit, status, order] of [
    ["blocks extra usage", "401", "last"],
    ["blocks extra usage", "402", "last"],
    ["blocks extra usage", "403", "last"],
    ["blocks extra usage", "404", "last"],
    ["blocks extra usage", "401", "first"],
    ["blocks extra usage", "404", "first"],
    ["has no credits", "401", "last"],
  ]) {
    test(`an account that ${limit}, the other one answers ${status} ${order}, ${mode}: the plain refusal`, async () => {
      const blocks = limit === "blocks extra usage";
      const a = await seedAccount("a", blocks ? { organizationType: "claude_pro" } : ALLOWS_EXTRA);
      const refused = await seedAccount(status, ALLOWS_EXTRA);
      const accounts = order === "first" ? [refused, a] : [a, refused];
      const model = `${blocks ? OPUS : SONNET}[1m]`;
      const combo = await createCombo("refused", model, accounts, "priority", 1);
      const calls = stubLongConversation([]);

      const { status: answered, body, recovery } = await ask(combo, { stream });
      assert.equal(answered, 400, body);
      assert.equal(recovery, null);
      assert.deepEqual(
        Object.keys(JSON.parse(body)).sort(),
        stream ? ["error", "type"] : ["error"]
      );
      assert.match(body, blocks ? BLOCKED : NEEDS_CREDITS);
      const size = blocks ? ["a:200k"] : ["a:1m", "a:200k"];
      assert.deepEqual(calls, order === "first" ? [status, ...size] : [...size, status]);
    });
  }

  for (const order of ["first", "last"]) {
    test(`a passing failure ${order}, next to the size refusal, ${mode}: still told to retry`, async () => {
      const down = await seedAccount("503", ALLOWS_EXTRA);
      const a = await seedAccount("a", ALLOWS_EXTRA);
      const combo = await createCombo(
        "passing",
        `${SONNET}[1m]`,
        order === "first" ? [down, a] : [a, down]
      );
      const calls = stubLongConversation([]);

      const { status, body, recovery } = await ask(combo, { stream });
      assert.ok(calls.includes("503") && calls.includes("a:200k"), calls.join(" "));
      assert.ok(status >= 500, `${status} ${body}`);
      assert.equal(recovery, "retry", body);
    });
  }
}

for (const status of ["400", "413", "422", "503", "503-unauthorized"]) {
  const passing = status.startsWith("503");
  test(`another model answers ${status}, then the size refusal: ${passing ? "told to retry" : "the plain refusal"}`, async () => {
    const accounts = [
      await seedAccount(status),
      await seedAccount("a", { organizationType: "claude_pro" }),
    ];
    const combo = await createCombo("two-models", [HAIKU, `${OPUS}[1m]`], accounts);
    const calls = stubLongConversation([]);

    const { status: answered, body, recovery } = await ask(combo);
    assert.deepEqual(calls, [status, "a:200k"]);
    assert.equal(answered, passing ? 502 : 400, body);
    assert.equal(recovery, passing ? "retry" : null, body);
    assert.match(body, BLOCKED);
  });
}

/** Affinity (on by default) binds a free step to one account before it is sent. */
async function createUnboundCombo(
  name: string,
  model = `claude/${SONNET}[1m]`,
  config: Record<string, unknown> = {}
) {
  await settingsDb.updateSettings({ promptCacheAffinityEnabled: false });
  return createCombo(name, model, [undefined], "priority", 0, config);
}

/** Without this, a combo told to wait a few seconds waits and sends the request again. */
const ANSWER_NOW = { comboCooldownWaitEnabled: false };

/** The gateway's own short wait, long enough for a slow machine to answer within it. */
const SHORT_WAIT = { baseCooldownMs: 30_000 };
const setShortWait = () =>
  settingsDb.updateSettings({
    resilienceSettings: { connectionCooldown: { oauth: SHORT_WAIT, apikey: SHORT_WAIT } },
  });

async function coolDown(connectionId: string, minutes = 2) {
  await providersDb.updateProviderConnection(connectionId, {
    lastError: "You have hit your usage limit",
    rateLimitedUntil: new Date(Date.now() + minutes * 60_000).toISOString(),
  });
}

for (const inCombo of [false, true]) {
  const where = inCombo ? "combo step with no fixed account" : "direct model";

  test(`no credits and the other account cooling down, ${where}: 429 with the time to wait`, async () => {
    const pro = await seedAccount("pro", ALLOWS_EXTRA);
    await coolDown(await seedAccount("max", ALLOWS_EXTRA));
    const model = inCombo ? await createUnboundCombo("cooling") : `claude/${SONNET}`;
    const calls = stubLongConversation(["max"]);

    const { status, body, retryAfter } = await ask(model, { client1m: !inCombo });
    assert.equal(status, 429, body);
    assert.ok(Number(retryAfter) > 60 && Number(retryAfter) <= 120, String(retryAfter));
    assert.ok(!body.includes("prompt is too long"), "Claude Code compacts on that text");
    // The other account's stored error would be read as this account's quota.
    assert.match(body, /needs usage credits/);
    assert.ok(!body.includes("hit your usage limit"), body);
    assert.deepEqual(calls, ["pro:1m", "pro:200k"]);
    await assertHealthy(pro);
  });
}

for (const bound of ["the step", "cache affinity"]) {
  test(`no credits and the other account cooling down, account bound by ${bound}: 429 with the time to wait`, async () => {
    const pro = await seedAccount("pro", ALLOWS_EXTRA);
    const max = await seedAccount("max", ALLOWS_EXTRA);
    await coolDown(max);
    // One asks for the window from the client, the other with the suffix.
    const byStep = bound === "the step";
    const combo = byStep
      ? await createCombo("bound-cooling", SONNET, [pro, max])
      : await createCombo("bound-cooling", `${SONNET}[1m]`, [undefined]);
    const calls = stubLongConversation(["max"]);

    const { status, body, retryAfter } = await ask(combo, { client1m: byStep });
    assert.equal(status, 429, body);
    assert.ok(Number(retryAfter) > 60 && Number(retryAfter) <= 120, String(retryAfter));
    assert.ok(!body.includes("prompt is too long"), "Claude Code compacts on that text");
    assert.deepEqual(calls, ["pro:1m", "pro:200k"]);
    await assertHealthy(pro);
  });
}

for (const [strategy, stream] of [
  ["priority", false],
  ["priority", true],
  ["round-robin", false],
  ["round-robin", true],
] as const) {
  test(`no credits and the other account rate limited in the same request, ${strategy}, ${stream ? "streaming" : "not streaming"}: 429`, async () => {
    const pro = await seedAccount("pro", ALLOWS_EXTRA);
    const busy = await seedAccount("busy", ALLOWS_EXTRA);
    const combo = await createCombo("busy-peer", `${SONNET}[1m]`, [pro, busy], strategy);
    const calls = stubLongConversation([]);

    const { status, body, retryAfter, recovery } = await ask(combo, { stream });
    assert.equal(status, 429, body);
    assert.equal(recovery, null);
    // Round-robin does not read the time from a plain 429.
    if (strategy === "priority") assert.ok(Number(retryAfter) > 0, String(retryAfter));
    assert.ok(!body.includes("prompt is too long"), "Claude Code compacts on that text");
    assert.deepEqual([...calls].sort(), ["busy", "pro:1m", "pro:200k"]);
  });
}

for (const [limit, wait, retryAfter, expected] of [
  ["blocks extra usage", "2 minutes", "120", 400],
  ["blocks extra usage", "days", String(DAYS * 60), 400],
  ["blocks extra usage", "a time it does not tell", null, 400],
  ["has no credits", "2 minutes", "120", 429],
  ["has no credits", "days", String(DAYS * 60), 400],
  ["has no credits", "a time it does not tell", null, 429],
] as const) {
  for (const limitedFirst of [false, true]) {
    test(`combo step with no fixed account, one ${limit}, the other rate limited for ${wait}${limitedFirst ? " goes first" : ""}: ${expected}`, async () => {
      busyRetryAfter = retryAfter;
      const blocked = limit === "blocks extra usage";
      if (limitedFirst) await seedAccount("busy", ALLOWS_EXTRA);
      const refused = await seedAccount("a", blocked ? {} : ALLOWS_EXTRA);
      if (!limitedFirst) await seedAccount("busy", ALLOWS_EXTRA);
      const calls = stubLongConversation([]);

      const { status, body, retryAfter: told } = await ask(await createUnboundCombo("free-step"));
      assert.equal(status, expected, body);
      const sent = blocked ? ["a:200k"] : ["a:1m", "a:200k"];
      assert.deepEqual(calls, limitedFirst ? ["busy", ...sent] : [...sent, "busy"]);
      if (expected === 429) {
        assert.ok(Number(told) > 0, String(told));
        assert.ok(!body.includes("prompt is too long"), "Claude Code compacts on that text");
      } else {
        assert.equal(told, null);
        assert.ok(body.includes(TOO_LONG), body);
        assert.match(body, blocked ? BLOCKED : NEEDS_CREDITS);
      }
      await assertHealthy(refused);
    });
  }
}

/** Every wait the answer tells, in the text and in the header, is one of a few seconds. */
function assertSeconds(body: string, retryAfter: string | null) {
  assert.ok(Number(retryAfter) > 0 && Number(retryAfter) < 60, String(retryAfter));
  for (const [told] of body.matchAll(/reset after \w+/g)) assert.match(told, / \d{1,2}s$/, body);
}

for (const [model, accounts, days] of [
  [`claude/${SONNET}[1m]`, ["503", "busy"], false],
  [`claude/${SONNET}[1m]`, ["busy", "503"], false],
  [`claude/${SONNET}[1m]`, ["busy", "busy-too"], false],
  ["openai/gpt-4o", ["503", "busy"], false],
  ["openai/gpt-4o", ["busy", "503"], false],
  // This one tells the days without the change too.
  ["openai/gpt-4o", ["busy", "busy-too"], true],
] as const) {
  test(`combo step with no fixed account, ${model}, no size refusal, ${accounts.join(" then ")}, days away: the wait stays as it is`, async () => {
    busyRetryAfter = String(DAYS * 60);
    const provider = model.split("/")[0];
    for (const account of accounts) await seedAccount(account, ALLOWS_EXTRA, provider);
    const calls = stubLongConversation([]);

    await setShortWait();
    const combo = await createUnboundCombo("no-refusal", model, ANSWER_NOW);
    const { status, body, retryAfter } = await ask(combo);
    assert.deepEqual(calls, accounts);
    assert.equal(status, accounts[1] === "503" ? 503 : 429, body);
    if (days) assert.ok(Number(retryAfter) > 3600, String(retryAfter));
    else assertSeconds(body, retryAfter);
  });
}

for (const accounts of [
  ["a", "503", "busy"],
  ["a", "busy", "503"],
  ["503", "a", "busy"],
  ["busy", "a", "503"],
  ["503", "busy", "a"],
  ["busy", "503", "a"],
]) {
  test(`combo step with no fixed account, ${accounts.join(" then ")}, no credits, a passing failure and days away: the short wait`, async () => {
    busyRetryAfter = String(DAYS * 60);
    for (const account of accounts) await seedAccount(account, ALLOWS_EXTRA);
    const calls = stubLongConversation([]);

    await setShortWait();
    const { status, body, retryAfter } = await ask(
      await createUnboundCombo("passing", undefined, ANSWER_NOW)
    );
    assert.deepEqual(
      calls,
      accounts.flatMap((account) => (account === "a" ? ["a:1m", "a:200k"] : account))
    );
    assertSeconds(body, retryAfter);
    assert.equal(status, accounts[2] === "503" ? 503 : 429, body);
    assert.ok(!body.includes("prompt is too long"), "Claude Code compacts on that text");
  });
}

test("direct model, no credits and the other account rate limited for days in the same request: 429 as before", async () => {
  busyRetryAfter = String(DAYS * 60);
  await seedAccount("pro", ALLOWS_EXTRA);
  await seedAccount("busy", ALLOWS_EXTRA);
  const calls = stubLongConversation([]);

  const { status, body, retryAfter } = await ask(`claude/${SONNET}`, { client1m: true });
  assert.equal(status, 429, body);
  assert.ok(Number(retryAfter) > 0, String(retryAfter));
  assert.deepEqual(calls, ["pro:1m", "pro:200k", "busy"]);
});

for (const where of ["direct model", "combo step", "combo step with no fixed account"]) {
  test(`no credits and the other account cooling down for days, ${where}: the 400 with its reason`, async () => {
    const pro = await seedAccount("pro", ALLOWS_EXTRA);
    const max = await seedAccount("max", ALLOWS_EXTRA);
    await coolDown(max, DAYS);
    const direct = where === "direct model";
    let model = `claude/${SONNET}`;
    if (where === "combo step") model = await createCombo("days", `${SONNET}[1m]`, [pro, max]);
    else if (!direct) model = await createUnboundCombo("days");
    stubLongConversation(["max"]);

    const { status, body, retryAfter } = await ask(model, { client1m: direct });
    assert.equal(status, 400, body);
    assert.equal(retryAfter, null);
    assert.ok(!body.includes("reset after"), body);
    assert.ok(body.includes(TOO_LONG), body);
    assert.match(body, NEEDS_CREDITS);
    await assertHealthy(pro);
  });
}

test("no credits and the other account rate limited for days in the same request: the 400 stays", async () => {
  busyRetryAfter = String(DAYS * 60);
  const accounts = [await seedAccount("pro", ALLOWS_EXTRA), await seedAccount("busy")];
  const combo = await createCombo("busy-days", `${SONNET}[1m]`, accounts);
  const calls = stubLongConversation([]);

  const { status, body, retryAfter } = await ask(combo);
  assert.equal(status, 400, body);
  assert.equal(retryAfter, null);
  assert.match(body, NEEDS_CREDITS);
  assert.deepEqual(calls, ["pro:1m", "pro:200k", "busy"]);
});

for (const strategy of ["priority", "round-robin"]) {
  test(`extra usage blocked and the other account rate limited in the same request, ${strategy}: the 400 stays`, async () => {
    const accounts = [await seedAccount("a"), await seedAccount("busy")];
    const combo = await createCombo("blocked-busy", `${SONNET}[1m]`, accounts, strategy);
    const calls = stubLongConversation([]);

    const { status, body, retryAfter } = await ask(combo);
    assert.equal(status, 400, body);
    assert.equal(retryAfter, null);
    assert.ok(body.includes(TOO_LONG), body);
    assert.match(body, BLOCKED);
    assert.deepEqual([...calls].sort(), ["a:200k", "busy"]);
  });
}

for (const strategy of ["priority", "round-robin"]) {
  for (const asker of ["the suffix", "the client"]) {
    const client1m = asker === "the client";
    const model = client1m ? SONNET : `${SONNET}[1m]`;

    test(`no credits, 1M asked for by ${asker}, ${strategy}: the request right after a 429 is told to wait too`, async () => {
      const accounts = [await seedAccount("pro", ALLOWS_EXTRA), await seedAccount("busy")];
      const combo = await createCombo("after-429", model, accounts, strategy);
      const calls = stubLongConversation([]);
      const first = await ask(combo, { client1m });
      assert.equal(first.status, 429, first.body);
      assert.ok(Number(first.retryAfter) > 60, "the time that upstream gave");

      calls.length = 0;
      const { status, body, retryAfter } = await ask(combo, { client1m });
      assert.equal(status, 429, body);
      assert.ok(Number(retryAfter) > 0 && Number(retryAfter) <= 120, String(retryAfter));
      assert.ok(!body.includes("prompt is too long"), "Claude Code compacts on that text");
      // The busy account is not asked again: its model is locked after the 429.
      assert.deepEqual(calls, ["pro:200k"]);
    });

    test(`no credits, 1M asked for by ${asker}, ${strategy}: a 429 that gives days ends in the size refusal`, async () => {
      busyRetryAfter = String(DAYS * 60);
      const accounts = [await seedAccount("pro", ALLOWS_EXTRA), await seedAccount("busy")];
      const combo = await createCombo("days-429", model, accounts, strategy);
      const calls = stubLongConversation([]);

      const { status, body, retryAfter } = await ask(combo, { client1m });
      assert.equal(status, 400, body);
      assert.equal(retryAfter, null);
      assert.match(body, NEEDS_CREDITS);
      assert.deepEqual(calls, ["pro:1m", "pro:200k", "busy"]);
    });

    test(`no credits, 1M asked for by ${asker}, ${strategy}: a skipped account back sooner than the 429 says`, async () => {
      busyRetryAfter = String(DAYS * 60);
      const max = await seedAccount("max", ALLOWS_EXTRA);
      await coolDown(max, 2);
      const accounts = [await seedAccount("pro", ALLOWS_EXTRA), await seedAccount("busy"), max];
      const combo = await createCombo("sooner", model, accounts, strategy);
      stubLongConversation(["max"]);

      const { status, body, retryAfter } = await ask(combo, { client1m });
      assert.equal(status, 429, body);
      assert.ok(Number(retryAfter) > 60 && Number(retryAfter) <= 120, String(retryAfter));
    });

    for (const [wait, minutes, expected] of [
      ["2 minutes", 2, 429],
      ["days", DAYS, 400],
    ] as const) {
      test(`no credits, 1M asked for by ${asker}, ${strategy}, the other account back in ${wait}: ${expected}`, async () => {
        const pro = await seedAccount("pro", ALLOWS_EXTRA);
        const max = await seedAccount("max", ALLOWS_EXTRA);
        await coolDown(max, minutes);
        const combo = await createCombo("skipped", model, [pro, max], strategy);
        const calls = stubLongConversation(["max"]);

        const { status, body, retryAfter } = await ask(combo, { client1m });
        assert.equal(status, expected, body);
        if (expected === 429) {
          assert.ok(Number(retryAfter) > 60 && Number(retryAfter) <= 120, String(retryAfter));
        } else {
          assert.equal(retryAfter, null);
          assert.match(body, NEEDS_CREDITS);
        }
        assert.deepEqual(calls, ["pro:1m", "pro:200k"]);
      });
    }
  }

  for (const [account, expected] of [
    ["b", 400],
    ["401", 401],
    ["402", 402],
    ["404", 404],
    ["503", 503],
  ] as const) {
    test(`another failure next to an account locked by its 429, ${strategy}: the ${expected} stays as it is`, async () => {
      const busy = await seedAccount("busy");
      const failing = await seedAccount(account);
      const calls = stubLongConversation([]);
      const alone = await ask(await createCombo("lock", SONNET, [busy], strategy));
      assert.equal(alone.status, 429, alone.body);
      assert.equal(alone.retryAfter === null, strategy === "round-robin", "as before");

      calls.length = 0;
      const combo = await createCombo("next", SONNET, [busy, failing], strategy);
      const { status, body, retryAfter } = await ask(combo);
      assert.equal(status, expected, body);
      assert.equal(retryAfter, null);
      assert.deepEqual(calls, [account === "b" ? "b:200k" : account]);
    });
  }
}

test("a plain size refusal stays a 400 with another step cooling down", async () => {
  const cooling = await seedAccount("a", ALLOWS_EXTRA);
  await coolDown(cooling);
  const combo = await createCombo("plain", SONNET, [cooling, await seedAccount("b", ALLOWS_EXTRA)]);
  const calls = stubLongConversation(["a"]);

  const { status, body } = await ask(combo);
  assert.equal(status, 400, body);
  assert.ok(body.includes(TOO_LONG), body);
  assert.deepEqual(calls, ["b:200k"]);
});

test("extra usage blocked and the other account cooling down: the 400 stays, with its reason", async () => {
  const first = await seedAccount("a");
  await coolDown(await seedAccount("b"));
  const combo = await createUnboundCombo("blocked-cooling");
  const calls = stubLongConversation(["a", "b"]);

  const { status, body, retryAfter } = await ask(combo);
  assert.equal(status, 400, body);
  assert.equal(retryAfter, null);
  assert.ok(!body.includes("reset after"), body);
  assert.ok(body.includes(TOO_LONG), body);
  assert.match(body, BLOCKED);
  assert.deepEqual(calls, ["a:200k"]);
  await assertHealthy(first);
});

test("Sonnet 4.6 [1m] with extra usage blocked everywhere says so", async () => {
  const accounts = [await seedAccount("a"), await seedAccount("b")];
  const combo = await createCombo("blocked", `${SONNET}[1m]`, accounts);
  const calls = stubLongConversation(["a", "b"]);

  const { status, body } = await ask(combo);
  assert.equal(status, 400, body);
  assert.ok(body.includes(TOO_LONG), body);
  assert.match(body, BLOCKED);
  assert.deepEqual(calls, ["a:200k", "b:200k"]);
});

test("a size refusal with the 1M beta on the wire still stops at the first account", async () => {
  const accounts = [await seedAccount("a", ALLOWS_EXTRA), await seedAccount("b", ALLOWS_EXTRA)];
  const combo = await createCombo("too-long", `${SONNET}[1m]`, accounts);
  const calls = stubLongConversation(["a", "b"], true);

  for (const [model, client1m] of [
    [`claude/${SONNET}`, true],
    [combo, false],
  ] as const) {
    calls.length = 0;
    const { status, body } = await ask(model, { client1m });
    assert.equal(status, 400, body);
    assert.deepEqual(calls, ["a:1m"]);
  }
});

test("a size refusal without the suffix or the beta still stops at the first account", async () => {
  await seedAccount("a");
  await seedAccount("b");
  const calls = stubLongConversation(["a", "b"]);

  const { status, body } = await ask(`claude/${SONNET}`);
  assert.equal(status, 400, body);
  assert.deepEqual(calls, ["a:200k"]);
});

test("the opt-in avalanche guard does not report the account's limit as suppressed", (t) => {
  const before = process.env.OMNIROUTE_AVALANCHE_PROTECTION_ENABLED;
  process.env.OMNIROUTE_AVALANCHE_PROTECTION_ENABLED = "true";
  t.after(() => {
    if (before === undefined) delete process.env.OMNIROUTE_AVALANCHE_PROTECTION_ENABLED;
    else process.env.OMNIROUTE_AVALANCHE_PROTECTION_ENABLED = before;
  });
  const suppressed = (errorText: string) =>
    evaluateAvalancheRisk({ status: 400, errorText, provider: "claude", model: SONNET })
      .shouldSuppressFallback;
  assert.equal(suppressed(TOO_LONG), true);
  assert.equal(
    suppressed(
      `${TOO_LONG}. The 1M context window is off for this request: this Claude account needs usage credits to use it with this model.`
    ),
    false
  );
});
