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
const callLogs = await import("../../src/lib/usage/callLogs.ts");
const { flushProxyLogsSync } = await import("../../src/lib/proxyLogger.ts");
const { evaluateAvalancheRisk } =
  await import("../../open-sse/services/accountFallback/antiAvalanche.ts");

const CONTEXT_1M = "context-1m-2025-08-07";
const CLIENT_BETA = "claude-code-20250219,interleaved-thinking-2025-05-14";
const SONNET = "claude-sonnet-4-6";
const OPUS = "claude-opus-4-6";
const NO_CREDITS = "Usage credits are required for long context requests.";
const TOO_LONG = "prompt is too long: 250000 tokens > 200000 maximum";
const NEEDS_CREDITS = /1M context window is off .* needs usage credits/;
const BLOCKED = /1M context window is off .* blocks extra usage/;
const ALLOWS_EXTRA = { blockExtraUsage: false };

const originalFetch = globalThis.fetch;
/** What the account named "busy" answers with its 429, in seconds. */
let busyRetryAfter = "120";
const DAYS = 3 * 24 * 60;

function reply(stream: boolean): Response {
  const message = { id: "msg_test", type: "message", role: "assistant", model: SONNET };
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
 * others ask for credits. Without the beta, every account refuses it by size. Records "account:1m"
 * or "account:200k" per call.
 */
function stubLongConversation(with1m: string[], sizeLimit1m = false): string[] {
  const calls: string[] = [];
  globalThis.fetch = async (input, init) => {
    const url = input instanceof Request ? input.url : String(input);
    if (!url.includes("/v1/messages")) return Response.json({});
    const headers = new Headers(init?.headers);
    const account = headers.get("authorization")?.replace(/^Bearer test-/, "") ?? "";
    if (account === "busy") {
      calls.push("busy");
      return Response.json(
        { type: "error", error: { type: "rate_limit_error", message: "Rate limited" } },
        { status: 429, headers: { "retry-after": busyRetryAfter, "x-should-retry": "false" } }
      );
    }
    const asks1m = (headers.get("anthropic-beta") ?? "").split(",").includes(CONTEXT_1M);
    calls.push(`${account}:${asks1m ? "1m" : "200k"}`);
    if (!asks1m || sizeLimit1m) return refusal(400, "invalid_request_error", TOO_LONG);
    if (!with1m.includes(account)) return refusal(429, "rate_limit_error", NO_CREDITS);
    return reply(JSON.parse(String(init?.body)).stream === true);
  };
  return calls;
}

async function seedAccount(name: string, providerSpecificData: Record<string, unknown> = {}) {
  const row = await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name,
    accessToken: `test-${name}`,
    expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
    isActive: true,
    testStatus: "active",
    providerSpecificData,
  });
  return String(row.id);
}

/** `undefined` in place of a connection id leaves the step free to use any account. */
async function createCombo(
  name: string,
  model: string,
  connectionIds: Array<string | undefined>,
  strategy = "priority"
) {
  await combosDb.createCombo({
    name,
    strategy,
    models: connectionIds.map((connectionId) => ({
      kind: "model",
      providerId: "claude",
      model: `claude/${model}`,
      connectionId,
    })),
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
  });
  return name;
}

async function ask(model: string, { stream = false, client1m = false } = {}) {
  const response = await handleChat(
    new Request("http://localhost/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "user-agent": "claude-cli/2.1.337 (external, cli)",
        "x-app": "cli",
        "anthropic-beta": client1m ? `${CLIENT_BETA},${CONTEXT_1M}` : CLIENT_BETA,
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

  test(`no account left, ${mode}: the size refusal comes back with its reason`, async () => {
    const accounts = [await seedAccount("a", ALLOWS_EXTRA), await seedAccount("b", ALLOWS_EXTRA)];
    const combo = await createCombo("nobody", `${SONNET}[1m]`, accounts);
    const calls = stubLongConversation([]);

    for (const [model, client1m] of [
      [`claude/${SONNET}`, true],
      [combo, false],
    ] as const) {
      calls.length = 0;
      const { status, body } = await ask(model, { stream, client1m });
      assert.equal(status, 400, body);
      assert.ok(body.includes(TOO_LONG), body);
      assert.match(body, NEEDS_CREDITS);
      assert.deepEqual([calls[0].split(":")[0], calls.at(-1)], ["a", "b:200k"]);
    }
    for (const account of accounts) await assertHealthy(account);
  });
}

/** Affinity (on by default) binds a free step to one account before it is sent. */
async function createUnboundCombo(name: string) {
  await settingsDb.updateSettings({ promptCacheAffinityEnabled: false });
  return createCombo(name, `${SONNET}[1m]`, [undefined]);
}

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

for (const strategy of ["priority", "round-robin"]) {
  test(`no credits and the other account rate limited in the same request, ${strategy}: 429`, async () => {
    const pro = await seedAccount("pro", ALLOWS_EXTRA);
    const busy = await seedAccount("busy", ALLOWS_EXTRA);
    const combo = await createCombo("busy-peer", `${SONNET}[1m]`, [pro, busy], strategy);
    const calls = stubLongConversation([]);

    const { status, body, retryAfter } = await ask(combo);
    assert.equal(status, 429, body);
    // Round-robin does not read the time from a plain 429.
    if (strategy === "priority") assert.ok(Number(retryAfter) > 0, String(retryAfter));
    assert.ok(!body.includes("prompt is too long"), "Claude Code compacts on that text");
    assert.deepEqual([...calls].sort(), ["busy", "pro:1m", "pro:200k"]);
  });
}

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
