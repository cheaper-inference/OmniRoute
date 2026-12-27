/**
 * An `auto` route keeps out the accounts excluded for the API key also when the request did not ask
 * for it by name: as a step of a stored combo, as the global fallback model, or through an alias
 * while auto routing is switched off.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createComboRoutingHarness } from "../integration/_comboRoutingHarness.ts";

const h = await createComboRoutingHarness("auto-key-exclusions");
const { NOAUTH_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { setExcluded } = await import("../../src/lib/db/autoCandidateOverrides.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/handler.ts");

const OPUS = "auto/claude-opus";
const BEST = "auto/best-coding";
const OTHER_MODEL = "fireworks/deepseek-v4-flash";
const CLAUDE_CODE = { "user-agent": "claude-cli/2.1.0 (external, cli)" };

type Way = {
  who: string;
  /** The route the request ends up in, which is where the key excludes the account. */
  route: string;
  model: string;
  steps?: string[];
  strategy?: string;
  settings?: Record<string, unknown>;
  headers?: Record<string, string>;
  /** Providers whose answer is a 503. */
  failing?: string;
};

const WAYS: Way[] = [
  { who: "a combo step", route: "auto", model: "stored", steps: ["auto", OTHER_MODEL] },
  {
    who: "a combo step, from Claude Code",
    route: "auto",
    model: "stored",
    steps: ["auto", OTHER_MODEL],
    headers: CLAUDE_CODE,
  },
  { who: "a pipeline step", route: OPUS, model: "stored", steps: [OPUS], strategy: "pipeline" },
  {
    who: "the global fallback model",
    route: OPUS,
    model: "stored",
    steps: [OTHER_MODEL],
    settings: { globalFallbackModel: OPUS },
    failing: "host:api.fireworks.ai",
  },
  {
    who: "an alias with auto routing off",
    route: OPUS,
    model: "my-opus",
    settings: { autoRoutingEnabled: false, modelAliases: { "my-opus": OPUS } },
  },
  {
    who: "an alias of a catalog route with auto routing off",
    route: BEST,
    model: "my-best",
    settings: { autoRoutingEnabled: false, modelAliases: { "my-best": BEST } },
  },
];

async function chat(way: Way, authKey: string) {
  const { model, steps, strategy = "priority", settings, headers, failing } = way;
  await h.settingsDb.updateSettings({
    // Keyless providers join these routes on their own; without them the accounts below decide.
    blockedProviders: Object.keys(NOAUTH_PROVIDERS),
    ...settings,
  });
  if (steps) {
    const config = { maxRetries: 0, retryDelayMs: 0 };
    await h.combosDb.createCombo({ name: model, strategy, models: steps, config });
  }
  h.installRecordingFetch(({ provider }) => (provider === failing ? h.failure(503) : undefined));
  const body = { model, messages: [{ role: "user", content: "hi" }] };
  const url = "http://localhost/api/v1/chat/completions";
  const response = await chatRoute.POST(h.buildRequest({ url, body, authKey, headers }));
  return { status: response.status, text: await response.text(), providers: h.providersSeen() };
}

test.beforeEach(async () => {
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.resetStorage();
  await h.seedConnection("fireworks");
});

test.after(() => h.cleanup());

test("the reason for an empty route looks only at the accounts of the key", async () => {
  const other = await h.seedConnection("openai");
  const key = await h.seedApiKey({ allowedConnections: [String(other.id)] });
  await h.seedConnection("claude", {
    rateLimitedUntil: new Date(Date.now() + 600_000).toISOString(),
  });
  const alias = WAYS.find(({ model }) => model === "my-opus");
  assert.ok(alias);
  const { status, text, providers } = await chat(alias, key.key);
  assert.deepEqual(providers, []);
  assert.equal(status, 503, text);
  assert.match(JSON.parse(text).error.message, /^No connected provider can serve/);
});

for (const way of WAYS) {
  test(`${way.who} keeps out an account excluded for the key`, async () => {
    const key = await h.seedApiKey();
    const { id } = await h.seedConnection("claude");
    await setExcluded(key.id, way.route, String(id), true);
    const { providers, text } = await chat(way, key.key);
    assert.ok(!providers.includes("claude"), `called ${providers}: ${text}`);
  });

  test(`${way.who} uses an account that only another key excluded`, async () => {
    const key = await h.seedApiKey();
    const { id } = await h.seedConnection("claude");
    await setExcluded("another-key", way.route, String(id), true);
    const { status, providers, text } = await chat(way, key.key);
    assert.equal(status, 200, text);
    assert.equal(providers.at(-1), "claude");
  });
}
