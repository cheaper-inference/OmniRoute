/**
 * #21906: plain `auto` from Claude Code tries Claude Sonnet first and then goes on like any other
 * `auto` request. The rule was applied only in resolveModelOrError(); the chat handler resolves
 * `auto` before that, in resolveChatCombo(), so real requests never got it.
 */
import test from "node:test";
import assert from "node:assert/strict";
import {
  createComboRoutingHarness,
  type ResponseScript,
} from "../integration/_comboRoutingHarness.ts";

const CLAUDE_CODE = { "user-agent": "claude-cli/2.1.0 (external, cli)" };
const OTHER_CLIENT = { "user-agent": "curl/8.5.0" };
const PIXEL = {
  type: "image",
  source: {
    type: "base64",
    media_type: "image/png",
    data: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
  },
};

// A change of model asks for a summary in the background. Another case would count that call as its own.
process.env.UNIVERSAL_CONTEXT_HANDOFF_ENABLED = "false";

const h = await createComboRoutingHarness("claude-code-auto");
const { getLKGP, setLKGP, updateSettings } = h.settingsDb;
const { NOAUTH_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { setExcluded } = await import("../../src/lib/db/autoCandidateOverrides.ts");
const { updateProviderConnection } = await import("../../src/lib/db/providers.ts");
const { getCircuitBreaker } = await import("../../src/shared/utils/circuitBreaker.ts");
const { acquire, buildAccountSemaphoreKey } =
  await import("../../open-sse/services/accountSemaphore.ts");
const { getQuotaFetcher, registerQuotaFetcher } =
  await import("../../open-sse/services/quotaPreflight.ts");
const { recordComboRequest } = await import("../../open-sse/services/comboMetrics.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/route.ts");
const messagesRoute = await import("../../src/app/api/v1/messages/route.ts");

type PostHandler = (request: Request, context?: unknown) => Promise<Response>;
type KeyRules = Parameters<typeof h.apiKeysDb.updateApiKeyPermissions>[1];

// Like a coding agent, every request has tools and a system prompt, which also turns on the
// prompt-cache ordering of the targets.
const SYSTEM = "You are a coding agent.";
const COMMAND = { type: "object", properties: { command: { type: "string" } } };
const ROUTES: Record<string, { post: unknown; body: (content: unknown) => object }> = {
  "/v1/messages": {
    post: messagesRoute.POST,
    body: (content) => ({
      system: SYSTEM,
      tools: [{ name: "Bash", input_schema: COMMAND }],
      messages: [{ role: "user", content }],
    }),
  },
  "/v1/chat/completions": {
    post: chatRoute.POST,
    body: (content) => ({
      tools: [{ type: "function", function: { name: "Bash", parameters: COMMAND } }],
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content },
      ],
    }),
  },
};

/** OpenAI serves GPT-5.6 and later on /v1/responses, which has a format of its own. */
function responsesAnswer() {
  const content = [{ type: "output_text", text: "ok" }];
  return Response.json({
    id: "resp_1",
    object: "response",
    status: "completed",
    output: [{ type: "message", role: "assistant", content }],
    usage: { input_tokens: 4, output_tokens: 2 },
  });
}

type Ask = {
  path?: string;
  model?: string;
  authKey?: string | null;
  script?: ResponseScript;
  text?: string;
  image?: boolean;
  maxTokens?: number;
};

/** Sends one request through the route and returns the answer with the model calls it made. */
async function ask(
  headers: Record<string, string>,
  { path = "/v1/messages", model = "auto", authKey = null, script, ...request }: Ask = {}
) {
  h.installRecordingFetch(
    (call) => script?.(call) ?? (call.url.endsWith("/responses") ? responsesAnswer() : undefined)
  );
  const record = globalThis.fetch;
  const claudeKeys = new Set<string>();
  globalThis.fetch = async (url, init) => {
    const key = h.toPlainHeaders(init?.headers)["x-api-key"];
    if (key) claudeKeys.add(key);
    return record(url, init);
  };
  const { post, body } = ROUTES[path];
  const content = [
    { type: "text", text: request.text ?? "fix the failing test" },
    ...(request.image ? [PIXEL] : []),
  ];
  const response = await (post as PostHandler)(
    h.buildRequest({
      url: `http://localhost/api${path}`,
      headers,
      authKey,
      body: { model, max_tokens: request.maxTokens ?? 16, stream: false, ...body(content) },
    })
  );
  // A balance read goes to the same host, but asks for no model.
  const calls = h.calls.filter((call) => call.model);
  return { response, text: await response.text(), calls, claudeKeys };
}

async function keyWith(rules: KeyRules) {
  const key = await h.seedApiKey();
  await h.apiKeysDb.updateApiKeyPermissions(key.id, rules);
  return key.key as string;
}

async function assertServedBy(provider: string, asked: ReturnType<typeof ask>) {
  const { response, text, calls } = await asked;
  assert.equal(response.status, 200, text);
  assert.deepEqual([...new Set(calls.map((call) => call.provider))], [provider]);
  return calls;
}

async function assertServedBySonnet(asked: ReturnType<typeof ask>, provider = "claude") {
  const calls = await assertServedBy(provider, asked);
  for (const call of calls) assert.match(String(call.model), /sonnet/i);
  return calls;
}

/** The usual order of Claude Code starts with the provider that last served it. */
const lastServedBy = (provider: string) => setLKGP("auto", "auto:claude-code", provider);

/** OpenAI answers Claude Code. Returns how many times Claude Sonnet was tried before. */
async function sonnetTriesBeforeOpenAI(request: Ask = {}) {
  const { response, text, calls } = await ask(CLAUDE_CODE, request);
  assert.equal(response.status, 200, text);
  assert.equal(calls.pop()?.provider, "openai");
  for (const call of calls) assert.match(String(call.model), /sonnet/i);
  return calls.length;
}

const refuse =
  (status: number, message: string): ResponseScript =>
  (call) =>
    call.provider === "claude" ? h.failure(status, message) : undefined;

/** Connects Claude accounts, each with a credential of its own. */
async function seedClaudeAccounts(count: number) {
  for (let i = 1; i <= count; i++) {
    await h.seedConnection("claude", { name: `claude ${i}`, apiKey: `sk-claude-${i}` });
  }
}

function openClaudeBreaker() {
  const breaker = getCircuitBreaker("claude");
  for (let i = 0; i < 50 && breaker.getStatus().state !== "OPEN"; i++) breaker._onFailure();
  assert.equal(breaker.getStatus().state, "OPEN");
}

/** The Claude account serves one request at a time, and this one is taken. */
async function occupy(claudeId: string) {
  await updateProviderConnection(claudeId, { maxConcurrent: 1 });
  const key = buildAccountSemaphoreKey({ provider: "claude", accountKey: claudeId });
  return acquire(key, { maxConcurrency: 1 });
}

let openai: { id?: unknown };

test.beforeEach(async () => {
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.resetStorage();
  await updateSettings({
    // Keyless providers join `auto` on their own; keep the pool to the accounts seeded here.
    blockedProviders: Object.keys(NOAUTH_PROVIDERS),
    requestRetry: 0,
    maxRetryIntervalSec: 0,
  });
  openai = await h.seedConnection("openai");
  // Plain `auto` remembers its last good provider: whoever does not get Sonnet first goes to OpenAI.
  await setLKGP("auto", "auto", "openai");
});

test.after(() => h.cleanup());

for (const path of Object.keys(ROUTES)) {
  test(`Claude Code asking for auto is served by Claude Sonnet: ${path}`, async () => {
    await h.seedConnection("claude");
    await assertServedBySonnet(ask(CLAUDE_CODE, { path }));
  });

  test(`another client asking for auto is not: ${path}`, async () => {
    await h.seedConnection("claude");
    await assertServedBy("openai", ask(OTHER_CLIENT, { path }));
  });
}

// Their names hold "anthropic" and "cli" too.
for (const agent of ["AnthropicClientImpl/Java", "AnthropicClient/C#", "Anthropic::Client/Ruby"]) {
  test(`an app on an official SDK is not Claude Code: ${agent}`, async () => {
    await h.seedConnection("claude");
    await assertServedBy("openai", ask({ "user-agent": `${agent} 1.0.0` }));
  });
}

test("serving Claude Code does not move the other clients of auto", async () => {
  await h.seedConnection("claude");
  await assertServedBySonnet(ask(CLAUDE_CODE));
  await assertServedBy("openai", ask(OTHER_CLIENT, { text: "write a test" }));
  assert.equal((await getLKGP("auto", "auto"))?.provider, "openai");
});

test("with Sonnet on two providers, the one that last served Claude Code goes first", async () => {
  await h.seedConnection("claude");
  await h.seedConnection("gisoo");
  for (const [provider, upstream] of [
    ["gisoo", "host:gisoo.pro"],
    ["claude", "claude"],
  ]) {
    await lastServedBy(provider);
    await assertServedBySonnet(ask(CLAUDE_CODE, { text: `ask ${provider}` }), upstream);
  }
});

test("a conversation keeps its Claude Sonnet from one turn to the next", async () => {
  await seedClaudeAccounts(2);
  const models = new Set<unknown>();
  for (let turn = 1; turn <= 3; turn++) {
    for (const { model } of await assertServedBySonnet(ask(CLAUDE_CODE))) {
      models.add(model);
      // Now it is slower than what the score assumes of the models that were never used.
      recordComboRequest("auto", `claude/${model}`, { success: true, latencyMs: 60_000 });
    }
  }
  assert.equal(models.size, 1, [...models].join(", "));
});

test("a route Claude Code asks for by name keeps its own order", async () => {
  await h.seedConnection("claude");
  await setLKGP("auto/chat", "auto/chat", "openai");
  await assertServedBy("openai", ask(CLAUDE_CODE, { model: "auto/chat" }));
});

test("the default the operator picked for auto applies to Claude Code too", async () => {
  await h.seedConnection("claude");
  await updateSettings({ autoRoutingDefaultVariant: "cheap" });
  const others = await ask(OTHER_CLIENT);
  // Another conversation with the same kind of task, which also counts in the score.
  const claudeCode = await ask(CLAUDE_CODE, { text: "fix the failing build" });
  assert.equal(claudeCode.response.status, 200, claudeCode.text);
  assert.doesNotMatch(String(claudeCode.calls[0].model), /sonnet/i);
  assert.equal(claudeCode.calls[0].model, others.calls[0].model);
});

test("a price-first default keeps its model from one conversation to the next", async () => {
  await updateSettings({ autoRoutingDefaultVariant: "cheap" });
  const models = new Set<unknown>();
  for (const broken of ["test", "build", "login page"]) {
    const asked = ask(OTHER_CLIENT, { text: `fix the failing ${broken}` });
    for (const { model } of await assertServedBy("openai", asked)) {
      models.add(model);
      // Now it is slower than what the score assumes of the models that were never used.
      recordComboRequest("auto", `openai/${model}`, { success: true, latencyMs: 60_000 });
    }
  }
  assert.equal(models.size, 1, [...models].join(", "));
});

test("picking the default the panel already shows changes nothing", async () => {
  await h.seedConnection("claude");
  await updateSettings({ autoRoutingDefaultVariant: "lkgp" });
  await assertServedBySonnet(ask(CLAUDE_CODE));
});

test("a request too long for the connected Sonnet goes to a model that fits it", async () => {
  await h.seedConnection("zenmux"); // its only Sonnet takes 200,000 tokens
  await assertServedBySonnet(ask(CLAUDE_CODE), "host:zenmux.ai");
  await lastServedBy("openai");
  const text = "words ".repeat(125_000);
  assert.equal(await sonnetTriesBeforeOpenAI({ text, maxTokens: 32_000 }), 0);
});

test("an image goes to a model known to read it before a Sonnet that may not", async () => {
  await h.seedConnection("vercel-ai-gateway"); // the catalog knows neither this nor its window
  await updateSettings({ modalityBridgeVisionEnabled: false }); // it would keep that Sonnet out of the route
  await assertServedBySonnet(ask(CLAUDE_CODE), "host:ai-gateway.vercel.sh");
  await lastServedBy("openai");
  assert.equal(await sonnetTriesBeforeOpenAI({ image: true }), 0);
});

test("without a Claude account, auto serves Claude Code like any other client", async () => {
  await h.seedConnection("gemini");
  for (const provider of ["openai", "gemini"]) {
    await setLKGP("auto", "auto", provider);
    await assertServedBy(provider, ask(CLAUDE_CODE, { text: `ask ${provider}` }));
  }
});

test("while the Claude account is paused, Claude Code uses the rest of the pool", async () => {
  const rateLimitedUntil = new Date(Date.now() + 600_000).toISOString();
  await h.seedConnection("claude", { rateLimitedUntil });
  assert.equal(await sonnetTriesBeforeOpenAI(), 0);
});

test("while Claude's circuit breaker is open, Claude Code uses the rest of the pool", async () => {
  await h.seedConnection("claude");
  openClaudeBreaker();
  assert.equal(await sonnetTriesBeforeOpenAI(), 0);
});

test("a Claude account below its quota cutoff is not tried", async () => {
  await h.seedConnection("claude");
  await updateSettings({ resilienceSettings: { quotaPreflight: { enabled: true } } });
  const original = getQuotaFetcher("claude");
  registerQuotaFetcher("claude", async () => ({
    used: 100,
    total: 100,
    percentUsed: 1,
    limitReached: true,
  }));
  try {
    assert.equal(await sonnetTriesBeforeOpenAI(), 0);
  } finally {
    if (original) registerQuotaFetcher("claude", original);
  }
});

test("Claude Code goes back to Sonnet once a busy Claude account is free", async () => {
  const claude = await h.seedConnection("claude");
  const release = await occupy(String(claude.id));
  try {
    assert.equal(await sonnetTriesBeforeOpenAI(), 0);
  } finally {
    release();
  }
  await assertServedBySonnet(ask(CLAUDE_CODE));
});

test("another Claude account serves what the first one refuses", async () => {
  await seedClaudeAccounts(2);
  let refused = false;
  const script: ResponseScript = (call) => {
    if (refused || !call.model) return undefined;
    refused = true;
    return h.failure(429, "rate limited");
  };
  const asked = ask(CLAUDE_CODE, { script });
  assert.equal((await assertServedBySonnet(asked)).length, 2);
  assert.equal((await asked).claudeKeys.size, 2);
});

for (const [status, message, accounts] of [
  [400, "This organization has been disabled.", 1],
  [400, "This organization has been disabled.", 3],
  [429, "rate limited", 3],
  [529, "Overloaded", 3],
] as const) {
  test(`requests ${accounts} Claude account(s) refuse with ${status} go on`, async () => {
    await seedClaudeAccounts(accounts);
    const script = refuse(status, message);
    const tries = await sonnetTriesBeforeOpenAI({ script });
    assert.ok(tries === 1 || tries === 2, `${tries} tries`);
    const later = await sonnetTriesBeforeOpenAI({ script, text: "write a test" });
    assert.ok(later <= 2, `${later} tries`);
  });
}

test("an account with a single Sonnet gets a single try", async () => {
  await h.seedConnection("zenmux");
  const script: ResponseScript = (call) =>
    call.provider === "openai" ? undefined : h.failure(400, "This organization has been disabled.");
  assert.equal(await sonnetTriesBeforeOpenAI({ script }), 1);
});

test("a key limited to auto is served by Claude Sonnet too", async () => {
  await h.seedConnection("claude");
  const authKey = await keyWith({ allowedCombos: ["auto"] });
  await assertServedBySonnet(ask(CLAUDE_CODE, { authKey }));
});

test("a key limited to the Sonnet route still cannot ask for auto", async () => {
  await h.seedConnection("claude");
  const authKey = await keyWith({ allowedCombos: ["auto/claude-sonnet"] });
  const { response, text, calls } = await ask(CLAUDE_CODE, { authKey });
  assert.equal(response.status, 403, text);
  assert.deepEqual(calls, []);
});

test("a Claude account the key excluded from auto stays excluded", async () => {
  const claude = await h.seedConnection("claude");
  const key = await h.seedApiKey();
  await setExcluded(key.id, "auto", String(claude.id), true);
  assert.equal(await sonnetTriesBeforeOpenAI({ authKey: key.key }), 0);
});

test("a key that cannot use the Claude account uses the rest of the pool", async () => {
  await h.seedConnection("claude");
  const authKey = await keyWith({ allowedConnections: [String(openai.id)] });
  assert.equal(await sonnetTriesBeforeOpenAI({ authKey }), 0);
});

for (const [what, rules] of [
  ["leave Claude out", { modelAccessMode: "restricted", allowedModels: ["openai/*"] }],
  ["block Claude", { blockedModels: ["claude/*"] }],
] as Array<[string, KeyRules]>) {
  test(`a key whose model rules ${what} uses the rest of the pool`, async () => {
    await h.seedConnection("claude");
    assert.equal(await sonnetTriesBeforeOpenAI({ authKey: await keyWith(rules) }), 0);
  });
}

// A saved combo can have `auto` as a step, which gets its route from resolveModelOrError().
async function saveComboWithAutoStep() {
  const config = { maxRetries: 0, retryDelayMs: 0 };
  await h.combosDb.createCombo({ name: "mine", strategy: "priority", models: ["auto"], config });
}

test("the auto step of a saved combo tries Claude Sonnet first", async () => {
  await h.seedConnection("claude");
  await saveComboWithAutoStep();
  await assertServedBySonnet(ask(CLAUDE_CODE, { model: "mine" }));
  await assertServedBy("openai", ask(OTHER_CLIENT, { model: "mine", text: "write a test" }));
});

test("the auto step of a saved combo follows the default the operator picked", async () => {
  await h.seedConnection("claude");
  await saveComboWithAutoStep();
  await updateSettings({ autoRoutingDefaultVariant: "cheap" });
  await assertServedBy("openai", ask(CLAUDE_CODE, { model: "mine" }));
});

test("the auto step of a saved combo asks the key for auto, whoever the client is", async () => {
  await h.seedConnection("claude");
  await saveComboWithAutoStep();
  const sonnetRoute = await keyWith({ allowedCombos: ["mine", "auto/claude-sonnet"] });
  for (const headers of [CLAUDE_CODE, OTHER_CLIENT]) {
    const { response, text, calls } = await ask(headers, { model: "mine", authKey: sonnetRoute });
    assert.equal(response.status, 403, text);
    assert.deepEqual(calls, []);
  }
  const authKey = await keyWith({ allowedCombos: ["mine", "auto"] });
  await assertServedBySonnet(ask(CLAUDE_CODE, { model: "mine", authKey }));
});

test("the auto step of a saved combo goes on when Claude refuses the request", async () => {
  await h.seedConnection("claude");
  await saveComboWithAutoStep();
  const script = refuse(400, "This organization has been disabled.");
  assert.equal(await sonnetTriesBeforeOpenAI({ model: "mine", script }), 2);
});

test("the auto step of a saved combo does not wait for Claude's circuit breaker", async () => {
  await h.seedConnection("claude");
  await saveComboWithAutoStep();
  openClaudeBreaker(); // for 30 seconds
  const start = performance.now();
  assert.equal(await sonnetTriesBeforeOpenAI({ model: "mine" }), 0);
  assert.ok(performance.now() - start < 20_000);
});

test("with auto routing off, the auto step refuses Claude Code like any other client", async () => {
  await h.seedConnection("claude");
  await saveComboWithAutoStep();
  await updateSettings({ autoRoutingEnabled: false });
  for (const headers of [CLAUDE_CODE, OTHER_CLIENT]) {
    const { response, text, calls } = await ask(headers, { model: "mine" });
    assert.equal(response.status, 400, text);
    assert.deepEqual(calls, []);
  }
});
