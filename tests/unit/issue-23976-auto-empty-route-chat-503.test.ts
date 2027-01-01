/**
 * #23976: a request to an `auto/*` route nobody can serve gets a 503 that says why and whether
 * waiting helps, and reaches no provider. It used to be a 404, or a 400 when the request had tools.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createComboRoutingHarness } from "../integration/_comboRoutingHarness.ts";

const FALLBACK_FLAG = "OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL";
const ORIGINAL_FALLBACK = process.env[FALLBACK_FLAG];
delete process.env[FALLBACK_FLAG];

const h = await createComboRoutingHarness("auto-empty-route");
const { NOAUTH_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { setExcluded } = await import("../../src/lib/db/autoCandidateOverrides.ts");
const { createPool } = await import("../../src/lib/db/quotaPools.ts");
const { getComboTrace } = await import("../../open-sse/services/combo/decisionTrace.ts");
const { __testing: quota } = await import("../../open-sse/services/autoCombo/freeAccessQuota.ts");
const { lockModel } = await import("../../open-sse/services/accountFallback.ts");
const { getModelsByProviderId } = await import("../../open-sse/config/providerModels.ts");
const { createVirtualAutoCombo, resolveAutoRoutingState } =
  await import("../../src/sse/handlers/autoRouting.ts");
const { resolveModelOrError } = await import("../../src/sse/handlers/chatHelpers.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/route.ts");
const messagesRoute = await import("../../src/app/api/v1/messages/route.ts");

const OPUS = "auto/claude-opus";
const FREE = "auto/coding:free";
const CLAUDE_CODE = { "user-agent": "claude-cli/2.1.0 (external, cli)" };
const MESSAGES = [{ role: "user", content: "hi" }];
const TOOLS = [
  {
    type: "function",
    function: {
      name: "read_file",
      description: "Read a file",
      parameters: { type: "object", properties: { path: { type: "string" } } },
    },
  },
];
const HOUR = 3_600;
let openaiId = "";

type PostHandler = (request: Request, context?: unknown) => Promise<Response>;

const after = (seconds: number) => new Date(Date.now() + seconds * 1_000).toISOString();

async function send(post: unknown, request: Request) {
  h.installRecordingFetch();
  const response = await (post as PostHandler)(request);
  return { status: response.status, headers: response.headers, text: await response.text() };
}

function chat(model: string, extra: Record<string, unknown> = {}, authKey?: string) {
  const url = "http://localhost/api/v1/chat/completions";
  const body = { model, messages: MESSAGES, ...extra };
  return send(chatRoute.POST, h.buildRequest({ url, body, authKey }));
}

/** Aliases saved in Settings reach the chat handler as they are, whatever the endpoint. */
const setAlias = (alias: string, route: string) =>
  h.settingsDb.updateSettings({ modelAliases: { [alias]: route } });

async function chatWithStoredCombo(...models: string[]) {
  const config = { maxRetries: 0, retryDelayMs: 0 };
  await h.combosDb.createCombo({ name: "stored", strategy: "priority", models, config });
  return chat("stored");
}

/** What a rate limit on each model leaves behind: the models locked, the account itself awake. */
function lockModels(provider: string, connectionId: string, seconds: number) {
  for (const { id } of getModelsByProviderId(provider)) {
    lockModel(provider, connectionId, id, "rate_limit", seconds * 1_000);
  }
}

/** Leaves `auto` with one account it skips, and one whose models are all locked. */
async function lockAllButSkipped(seconds: number) {
  await h.seedConnection("fireworks");
  lockModels("openai", openaiId, seconds);
}

/** A subscription whose quota was read as used up, and comes back in two hours. */
async function addSpentPlan() {
  const { id } = await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name: "plan",
    accessToken: "access-token",
    isActive: true,
    testStatus: "active",
  });
  quota.cache.set(`claude::${id}`, {
    state: {
      status: "EXHAUSTED",
      remainingFreeAllowance: 0,
      resetAt: after(2 * HOUR),
      checkedAt: new Date().toISOString(),
    },
    fetchedAtMs: Date.now(),
  });
}

test.beforeEach(async () => {
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.resetStorage();
  quota.cache.clear();
  // Keyless providers join these routes on their own; without them the routes are really empty.
  await h.settingsDb.updateSettings({ blockedProviders: Object.keys(NOAUTH_PROVIDERS) });
  openaiId = String((await h.seedConnection("openai")).id);
});

test.after(async () => {
  await h.cleanup();
  if (ORIGINAL_FALLBACK !== undefined) process.env[FALLBACK_FLAG] = ORIGINAL_FALLBACK;
});

for (const [label, model, extra] of [
  ["family", OPUS, {}],
  ["family, with tools", OPUS, { tools: TOOLS }],
  ["free tier", FREE, {}],
  ["free tier, with tools", FREE, { tools: TOOLS }],
] as const) {
  test(`chat to an empty route answers 503 and calls no provider: ${label}`, async () => {
    const { status, text } = await chat(model, extra);
    assert.deepEqual(h.calls, [], "no provider may be called");
    assert.equal(status, 503, text);
    assert.ok(JSON.parse(text).error.message.includes(model), text);
  });
}

type Refusal = {
  reason: RegExp;
  /** Seconds in `Retry-After`; null when the header must be absent. */
  wait: number | null;
  shouldRetry: string | null;
};

function assertRefusal(
  { status, headers, text }: Awaited<ReturnType<typeof chat>>,
  { reason, wait, shouldRetry }: Refusal
) {
  assert.deepEqual(h.calls, [], "no provider may be called");
  assert.equal(status, 503, text);
  assert.match(JSON.parse(text).error.message, reason);
  const retryAfter = headers.get("Retry-After");
  if (wait === null) assert.equal(retryAfter, null);
  else assert.ok(Number(retryAfter) > wait - 20 && Number(retryAfter) <= wait, `${retryAfter}`);
  assert.equal(headers.get("x-should-retry"), shouldRetry);
}

const REFUSALS: Array<
  Refusal & { name: string; route?: string; prepare?: () => Promise<unknown> }
> = [
  {
    name: "a short pause tells the client when to come back",
    prepare: () => h.seedConnection("claude", { rateLimitedUntil: after(30) }),
    reason: /are paused/,
    wait: 30,
    shouldRetry: null,
  },
  {
    name: "a long pause tells the client not to wait",
    prepare: () => h.seedConnection("claude", { rateLimitedUntil: after(600) }),
    reason: /are paused/,
    wait: 600,
    shouldRetry: "false",
  },
  {
    name: "an exhausted plan says when it comes back",
    route: "auto/subscription",
    prepare: addSpentPlan,
    reason: /have no quota left/,
    wait: 2 * HOUR,
    shouldRetry: "false",
  },
  {
    name: "a route nothing can serve tells the client not to retry",
    reason: /^No connected provider can serve/,
    wait: null,
    shouldRetry: "false",
  },
  {
    name: "a route left with skipped providers names the switch",
    route: "auto/claude-sonnet",
    prepare: () => h.seedConnection("kiro"),
    reason: /"Include providers marked ToS: avoid in auto" on the Combos page/,
    wait: null,
    shouldRetry: "false",
  },
  {
    name: "a paused account is reported before a skipped one",
    route: "auto",
    prepare: async () => {
      await providersDb.updateProviderConnection(openaiId, { rateLimitedUntil: after(30) });
      await h.seedConnection("fireworks");
    },
    reason: /are paused/,
    wait: 30,
    shouldRetry: null,
  },
  {
    name: "a lock that outlasts the wait of a combo is refused at once",
    route: "auto",
    prepare: () => lockAllButSkipped(600),
    reason: /are paused/,
    wait: 600,
    shouldRetry: "false",
  },
  ...[
    {
      when: "the wait is off",
      settings: { resilienceSettings: { comboCooldownWait: { enabled: false } } },
    },
    {
      when: "combos opt out of the wait",
      settings: { comboDefaults: { comboCooldownWaitEnabled: false } },
    },
    {
      when: "it outlasts the timeout of combos",
      settings: { comboDefaults: { comboTimeoutMs: 10_000 } },
    },
  ].map(({ when, settings }) => ({
    name: `a lock is refused at once when ${when}`,
    route: "auto",
    prepare: async () => {
      await h.settingsDb.updateSettings(settings);
      await lockAllButSkipped(30);
    },
    reason: /are paused/,
    wait: 30,
    shouldRetry: null,
  })),
  {
    name: "a route with a filter of its own does not wait for a lock",
    prepare: async () => lockModels("claude", String((await h.seedConnection("claude")).id), 30),
    reason: /are paused/,
    wait: 30,
    shouldRetry: null,
  },
  {
    name: "an alias that keeps its own name does not wait for a lock",
    route: "my-auto",
    prepare: async () => {
      await setAlias("my-auto", "auto/coding");
      await lockAllButSkipped(30);
    },
    reason: /are paused/,
    wait: 30,
    shouldRetry: null,
  },
];

for (const { name, route = OPUS, prepare, ...refusal } of REFUSALS) {
  test(name, async () => {
    await prepare?.();
    assertRefusal(await chat(route), refusal);
  });
}

for (const [who, model] of [
  ["the route", "auto"],
  ["its alias", "my-auto"],
]) {
  test(`a skipped account does not take away the wait for a locked model: ${who}`, async () => {
    await setAlias("my-auto", "auto/best-coding");
    await lockAllButSkipped(2);
    const { status, text } = await chat(model);
    assert.equal(status, 200, text);
    assert.deepEqual([...new Set(h.providersSeen())], ["openai"]);
  });
}

test("the wait for a locked model ends when the client leaves", async () => {
  await lockAllButSkipped(30);
  const url = "http://localhost/api/v1/chat/completions";
  const request = h.buildRequest({ url, body: { model: "auto", messages: MESSAGES } });
  const client = new AbortController();
  const started = Date.now();
  setTimeout(() => client.abort(), 1_500);
  await send(chatRoute.POST, new Request(request, { signal: client.signal }));
  const waited = Date.now() - started;
  assert.deepEqual(h.calls, []);
  assert.ok(waited >= 1_500 && waited < 15_000, `${waited} ms`);
});

for (const [who, model] of [
  ["the route", "auto"],
  ["its alias", "my-auto"],
]) {
  test(`the wait for a locked model ends with the time the server gives the request: ${who}`, async () => {
    await setAlias("my-auto", "auto/best-coding");
    await lockAllButSkipped(30);
    h.installRecordingFetch();
    const server = new AbortController();
    const started = Date.now();
    setTimeout(() => server.abort(), 1_500);
    const request = h.buildRequest({ body: { model, messages: MESSAGES } });
    await h.handleChat(request, null, null, undefined, server.signal);
    const waited = Date.now() - started;
    assert.deepEqual(h.calls, []);
    assert.ok(waited >= 1_500 && waited < 15_000, `${waited} ms`);
  });
}

test("a stored combo goes to its next step instead of waiting for a locked model", async () => {
  await lockAllButSkipped(30);
  const { status, text } = await chatWithStoredCombo("auto", "fireworks/deepseek-v4-flash");
  assert.equal(status, 200, text);
  assert.deepEqual(h.providersSeen(), ["host:api.fireworks.ai"]);
});

for (const [who, model, accounts, reason, wait] of [
  ["limited to other accounts", OPUS, () => [openaiId], /^No connected provider can serve/, null],
  ["limited to others, by alias", "my-opus", () => [openaiId], /^No connected provider/, null],
  ["limited to the paused account", OPUS, (paused: string) => [paused], /are paused/, 600],
  ["with no limit", OPUS, () => undefined, /are paused/, 600],
] as const) {
  test(`the reason looks only at the accounts of the key: ${who}`, async () => {
    await setAlias("my-opus", OPUS);
    const { id } = await h.seedConnection("claude", { rateLimitedUntil: after(600) });
    const key = await h.seedApiKey({ allowedConnections: accounts(String(id)) });
    assertRefusal(await chat(model, {}, key.key), { reason, wait, shouldRetry: "false" });
  });
}

test("the accounts of a key limited by quotas are the ones in its quotas", async () => {
  await h.seedConnection("claude", { rateLimitedUntil: after(600) });
  const { id } = createPool({ connectionId: openaiId, name: "openai" });
  const state = await resolveAutoRoutingState(OPUS);
  const route = await createVirtualAutoCombo(state, null, { allowedQuotas: [id] });
  assert.equal(route.explainEmpty().kind, "no_match");
});

test("a streaming Claude Code request gets the refusal in the Anthropic format", async () => {
  const url = "http://localhost/api/v1/messages";
  const body = { model: OPUS, max_tokens: 16, stream: true, messages: MESSAGES };
  const { status, headers, text } = await send(
    messagesRoute.POST,
    h.buildRequest({ url, body, headers: CLAUDE_CODE })
  );
  assert.deepEqual(h.calls, [], "no provider may be called");
  assert.equal(status, 503, text);
  assert.equal(JSON.parse(text).type, "error", text);
  assert.equal(headers.get("x-should-retry"), "false");
});

test("both resolvers refuse with the same status and text", async () => {
  const main = await chat(OPUS);
  const second = await resolveModelOrError(OPUS, { messages: MESSAGES });
  assert.ok(second.error instanceof Response);
  assert.equal(main.status, second.error.status);
  assert.equal(
    JSON.parse(main.text).error.message,
    (await second.error.json()).error.message,
    "the text must not depend on the code path"
  );
});

test("an alias to an empty route gets the same refusal", async () => {
  await setAlias("my-opus", OPUS);
  await h.seedConnection("claude", { rateLimitedUntil: after(30) });
  const { status, headers, text } = await chat("my-opus");
  assert.deepEqual(h.calls, [], "no provider may be called");
  assert.equal(status, 503, text);
  const { code, message } = JSON.parse(text).error;
  assert.equal(code, "no_eligible_targets");
  assert.match(message, /'my-opus' right now: the matching ones are paused/);
  const retryAfter = Number(headers.get("Retry-After"));
  assert.ok(retryAfter > 10 && retryAfter <= 30, `${retryAfter}`);
});

test("an alias keeps the accounts excluded for the key out", async () => {
  const key = await h.seedApiKey();
  await setAlias("my-opus", OPUS);
  const { id } = await h.seedConnection("claude");
  const before = await chat("my-opus", {}, key.key);
  assert.equal(before.status, 200, "without the exclusion the account serves");

  await setExcluded(key.id, OPUS, String(id), true);
  const { status, text } = await chat("my-opus", {}, key.key);
  assert.deepEqual(h.calls, [], "the excluded account must not be called");
  assert.equal(status, 503, text);
});

test("an alias to a vision route keeps out the models that see no images", async () => {
  await setAlias("my-eyes", "auto/best-vision");
  await h.seedConnection("cerebras");
  await providersDb.updateProviderConnection(openaiId, { rateLimitedUntil: after(600) });
  const { status, text } = await chat("my-eyes");
  const models = h.calls.map((call) => call.model).filter(Boolean);
  assert.deepEqual(models, [], "a text-only model must not stand in");
  assert.equal(status, 503, text);
});

test("the global fallback model does not answer for a refused route", async () => {
  await h.settingsDb.updateSettings({ globalFallbackModel: "openai/gpt-4o-mini" });
  const { status, text } = await chat(OPUS);
  assert.deepEqual(h.calls, []);
  assert.equal(status, 503, text);
});

test("inside a stored combo the next step still answers", async () => {
  const { status, text } = await chatWithStoredCombo(OPUS, "openai/gpt-4o-mini");
  assert.equal(status, 200, text);
  assert.deepEqual(
    h.calls.map((call) => call.model),
    ["gpt-4o-mini"]
  );
});

test("a stored combo with only an empty step keeps its response", async () => {
  await h.seedConnection("claude", { rateLimitedUntil: after(30) });
  const { headers, text } = await chatWithStoredCombo(OPUS);
  assert.deepEqual(h.calls, []);
  assert.equal(headers.get("Retry-After"), null, text);
});

test("the refusal keeps its decision trace, closed with the same status", async () => {
  const { headers } = await chat(OPUS);
  const trace = getComboTrace(headers.get("X-OmniRoute-Combo-Trace") ?? "");
  assert.equal(trace?.terminal?.status, 503);
});

test("the refusal is logged and counted for the key", async () => {
  const key = await h.seedApiKey();
  await chat(OPUS, {}, key.key);
  const usage = await h.waitFor(
    () =>
      h.core
        .getDbInstance()
        .prepare("SELECT status, success FROM usage_history WHERE api_key_id = ?")
        .get(key.id),
    10_000
  );
  assert.deepEqual({ ...usage }, { status: "503", success: 0 });
  await h.callLogsDb.waitForCallLogSaves(10_000);
  const logged = await h.getLatestCallLog();
  assert.equal(logged?.status, 503);
  assert.equal(logged?.requestedModel, OPUS);
});

for (const [who, model] of [
  ["the route", OPUS],
  ["its alias", "my-opus"],
]) {
  test(`the log of a refusal keeps the request as the masking left it: ${who}`, async (t) => {
    const previous = process.env.PII_REDACTION_ENABLED;
    process.env.PII_REDACTION_ENABLED = "true";
    t.after(() => {
      if (previous === undefined) delete process.env.PII_REDACTION_ENABLED;
      else process.env.PII_REDACTION_ENABLED = previous;
    });
    await setAlias("my-opus", OPUS);
    const content = "write to ana.souza@example.com";
    assert.equal((await chat(model, { messages: [{ role: "user", content }] })).status, 503);
    // The row is written after the refusal answers: wait for the row, then for its body.
    const { id } = await h.waitFor(() => h.getLatestCallLog(), 10_000);
    await h.callLogsDb.waitForCallLogSaves(10_000);
    const { requestBody } = await h.callLogsDb.getCallLogById(id);
    assert.match(requestBody.messages[0].content, /^write to \[/);
  });
}

test("a key that may not use the route is refused before its pool is reported", async () => {
  const key = await h.seedApiKey({ allowedCombos: ["another-combo"] });
  const { status, text } = await chat(OPUS, {}, key.key);
  assert.equal(status, 403, text);
});

test("a paused account empties the route only while it is paused", async () => {
  const account = await h.seedConnection("claude", { rateLimitedUntil: after(600) });
  const paused = await chat(OPUS);
  assert.deepEqual(h.calls, [], "a paused account must not hand the request to OpenAI");
  assert.equal(paused.status, 503, paused.text);

  await providersDb.updateProviderConnection(String(account.id), { rateLimitedUntil: null });
  const recovered = await chat(OPUS);
  assert.equal(recovered.status, 200, recovered.text);
  assert.match(String(h.calls[0]?.model), /opus/i);
});

test("an account serves again as soon as its pause ends", async () => {
  // The label stays on the account until the next recovery pass; the date is what ends the pause.
  await h.seedConnection("claude", { testStatus: "unavailable", rateLimitedUntil: after(-1) });
  const { status, text } = await chat(OPUS);
  assert.equal(status, 200, text);
  assert.match(String(h.calls[0]?.model), /opus/i);
});

test("an account excluded for the key does not come back when the others are paused", async () => {
  const key = await h.seedApiKey();
  await h.seedConnection("openai", { name: "second", rateLimitedUntil: after(600) });
  const before = await chat("auto", {}, key.key);
  assert.equal(before.status, 200, "without the exclusion the first account serves");

  await setExcluded(key.id, "auto", openaiId, true);
  const { status, text } = await chat("auto", {}, key.key);
  assert.deepEqual(h.calls, [], "the excluded account must not be called");
  assert.equal(status, 503, text);
});
