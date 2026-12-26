// A request refused before dispatch writes its own log rows. They follow the settings the rows of
// an answered request follow: the request masks, the key's no-log flag and x-omniroute-no-log.
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const LISTED_KEY = "listed-key";
process.env.NO_LOG_API_KEY_IDS = LISTED_KEY;
const h = await createChatPipelineHarness("refused-request-log");
const { getUsageDb } = await import("../../src/lib/usage/usageHistory.ts");
const { setFeatureFlagOverride } = await import("../../src/lib/db/featureFlags.ts");
const { getPiiDetectionStats, resetPiiDetectionStats } =
  await import("../../src/lib/pii/piiDetectionStats.ts");
const { NOAUTH_PROVIDERS } = await import("../../src/shared/constants/providers.ts");

const PERSON = "maria.silva@example.com";
const SECRET = "sk-" + "a1B2".repeat(12);
const PROMPT = `write to ${PERSON} with ${SECRET}`;

type Key = Parameters<typeof h.seedApiKey>[0];
type Refusal = {
  why: string;
  status: number;
  /** What a request needs to be refused this way. */
  arrange?: () => Promise<unknown>;
  body?: Record<string, unknown>;
  key?: Key;
};

const REFUSALS: Refusal[] = [
  { why: "the body is malformed", status: 400, body: { tools: [null] } },
  { why: "it names no model", status: 400, body: { model: undefined } },
  { why: "the key may not use the model", status: 403, key: { allowedModels: ["groq/*"] } },
  { why: "the provider has no account", status: 401 },
  {
    why: "the combo has no target left",
    status: 503,
    arrange: () =>
      h.combosDb.createCombo({ name: "spent", strategy: "priority", models: ["openai/gpt-4o"] }),
    body: { model: "spent" },
  },
  {
    why: "nobody can serve the auto route",
    status: 503,
    // Keyless providers join these routes on their own.
    arrange: () => h.settingsDb.updateSettings({ blockedProviders: Object.keys(NOAUTH_PROVIDERS) }),
    body: { model: "auto/claude-opus" },
  },
];

/** Sends a request that is refused, and returns the row it left in the log. */
async function refuse(
  { status, arrange, body, key }: Refusal,
  options: { key?: Key | null; headers?: Record<string, string> } = {}
) {
  await arrange?.();
  const authKey =
    options.key === null ? null : (await h.seedApiKey({ ...key, ...options.key })).key;
  const messages = [{ role: "user", content: PROMPT }];
  const request = h.buildRequest({
    body: { model: "openai/gpt-4o", stream: false, messages, ...body },
    authKey,
    headers: options.headers,
  });

  const response = await h.handleChat(request);

  assert.equal(response.status, status, await response.clone().text());
  const row = await h.waitFor(
    async () => (await h.callLogsDb.getCallLogs({ limit: 5 }))[0],
    10_000
  );
  assert.ok(row, "the refusal has a row in the log");
  await h.callLogsDb.waitForCallLogSaves(30_000);
  return { row, body: JSON.stringify((await h.callLogsDb.getCallLogById(row.id))?.requestBody) };
}

test.beforeEach(async () => {
  await h.resetStorage();
});

test.after(async () => {
  await h.cleanup();
});

for (const refusal of REFUSALS) {
  const { why } = refusal;

  test(`the log keeps the request as it came when no mask is on: ${why}`, async () => {
    const { body } = await refuse(refusal);

    assert.ok(body.includes(PERSON) && body.includes(SECRET), body);
  });

  test(`the log masks personal data as the provider would get it: ${why}`, async () => {
    setFeatureFlagOverride("PII_REDACTION_ENABLED", "true");

    const { body } = await refuse(refusal);

    assert.ok(body.includes("write to"), body);
    assert.ok(!body.includes(PERSON), body);
  });

  test(`the log masks credentials as the provider would get them: ${why}`, async () => {
    await h.settingsDb.updateSettings({ credentialRedactionEnabled: true });

    const { body } = await refuse(refusal);

    assert.ok(body.includes("write to"), body);
    assert.ok(!body.includes(SECRET), body);
  });

  test(`x-omniroute-no-log keeps the row and drops the request: ${why}`, async () => {
    const { row, body } = await refuse(refusal, { headers: { "x-omniroute-no-log": "true" } });

    assert.equal(row.status, refusal.status);
    assert.equal(body, "null");
  });

  test(`a key that keeps no log leaves the row without the request: ${why}`, async () => {
    const { row, body } = await refuse(refusal, { key: { noLog: true } });

    assert.equal(row.status, refusal.status);
    assert.equal(body, "null");
  });
}

test("the copy in the log does not count the personal data of the request twice", async () => {
  setFeatureFlagOverride("PII_REDACTION_ENABLED", "true");
  resetPiiDetectionStats();

  // The guardrails already ran when this refusal is written.
  await refuse(REFUSALS.find(({ status }) => status === 401)!);

  assert.equal(getPiiDetectionStats().request.email, 1);
});

test("a request too deep to check for credentials is left out of the log", async () => {
  await h.settingsDb.updateSettings({ credentialRedactionEnabled: true });
  let nested: unknown = SECRET;
  for (let i = 0; i < 70; i++) nested = { nested };

  const { body } = await refuse({ ...REFUSALS[0], body: { tools: [null], metadata: nested } });

  assert.equal(body, "null");
});

for (const [field, value] of [
  ["messages", PROMPT],
  ["messages", { role: "user", content: PROMPT }],
  ["system", { type: "text", text: PROMPT }],
  ["prompt", { text: PROMPT }],
  ["instructions", [{ type: "text", text: PROMPT }]],
] as const) {
  const shape = typeof value === "string" ? "text" : Array.isArray(value) ? "a list" : "an object";

  test(`a request whose ${field} is ${shape} is left out of the log with the personal data mask on`, async () => {
    const refusal = { ...REFUSALS[0], body: { tools: [null], [field]: value } };
    const { body: unmasked } = await refuse(refusal);
    assert.ok(unmasked.includes(PERSON), unmasked);

    await h.resetStorage();
    setFeatureFlagOverride("PII_REDACTION_ENABLED", "true");
    const { body } = await refuse(refusal);

    assert.equal(body, "null");
  });
}

for (const [mask, turnOn] of [
  ["personal data", () => setFeatureFlagOverride("PII_REDACTION_ENABLED", "true")],
  ["credential", () => h.settingsDb.updateSettings({ credentialRedactionEnabled: true })],
  ["no", () => {}],
] as const) {
  test(`a request larger than the log can keep, with ${mask} mask on`, async () => {
    await turnOn();
    const metadata = { note: "word ".repeat(120_000) };

    const { body } = await refuse({ ...REFUSALS[0], body: { tools: [null], metadata } });

    assert.equal(body === "null", mask !== "no", body?.slice(0, 200));
  });
}

for (const [answer, respond] of [
  ["an answered request", true],
  ["a refused request", false],
] as const) {
  test(`NO_LOG_API_KEY_IDS keeps ${answer} of a listed key out of the log`, async () => {
    const { id, key } = await h.seedApiKey();
    h.core.getDbInstance().prepare("UPDATE api_keys SET id = ? WHERE id = ?").run(LISTED_KEY, id);
    h.apiKeysDb.clearApiKeyCaches();
    if (respond) {
      await h.seedConnection("openai", { apiKey: "sk-openai-test" });
      globalThis.fetch = async () => h.buildOpenAIResponse("ok");
    }
    const headers = { authorization: `Bearer ${key}` };

    const { body } = await refuse(
      { why: answer, status: respond ? 200 : 400, body: respond ? {} : { tools: [null] } },
      { key: null, headers }
    );

    assert.ok(body === "null" || body === undefined, body);
  });
}

test("a provider with no account counts the request against the key, if there is one", async () => {
  const refusal = REFUSALS.find(({ status }) => status === 401)!;
  const used = async () => (await getUsageDb()).data.history.length;

  await refuse(refusal, { key: null });
  assert.equal(await used(), 0);

  await refuse(refusal);
  assert.equal(await used(), 1);
});
