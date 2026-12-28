/**
 * A text-only model gets its images described by another model, in a request that OmniRoute sends to
 * itself. That request belongs to whoever sent the image: it runs with their key and their log
 * setting, on the vision models only.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { text } from "node:stream/consumers";
import sharp from "sharp";
import { createComboRoutingHarness } from "../integration/_comboRoutingHarness.ts";

const h = await createComboRoutingHarness("image-description-caller");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const { createMemory } = await import("../../src/lib/memory/store.ts");
const { VideoBridgeGuardrail } = await import("../../src/lib/guardrails/videoBridge.ts");

const QUESTION = "What does the note on the fridge say?";
const DESCRIPTION = "A yellow note that says: buy oat milk.";

// The bridge calls OmniRoute's own port, so the chat route has to answer there.
const server = createServer(async (req, res) => {
  const answer = await POST(
    new Request(`http://localhost${req.url}`, {
      method: "POST",
      headers: req.headers as Record<string, string>,
      body: await text(req),
    })
  );
  res.writeHead(answer.status, Object.fromEntries(answer.headers));
  res.end(await answer.text());
});

test.before(async () => {
  await new Promise<void>((resolve) => server.listen(0, resolve));
  process.env.PORT = String((server.address() as AddressInfo).port);
});

test.beforeEach(async () => {
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.resetStorage();
  await h.seedConnection("groq");
  await h.seedConnection("gemini");
  await h.settingsDb.updateSettings({
    visionBridgeEnabled: true,
    visionBridgeModel: "gemini/gemini-2.5-flash",
    modalityBridgeVisionMode: "describe",
    modalityBridgeCacheEnabled: false,
  });
});

test.after(async () => {
  server.closeAllConnections();
  server.close();
  await h.cleanup();
});

type Sender = { key?: string; headers?: Record<string, string> };

/** Sends an image to a text-only model. Returns the answer and each upstream call, in order. */
async function askAboutImage({ key, headers }: Sender, describe = () => answerOf(DESCRIPTION)) {
  const sent: Array<{ host: string; body: string }> = [];
  globalThis.fetch = async (input: string | URL | Request, init?: RequestInit) => {
    const request = new Request(input, init);
    const { host } = new URL(request.url);
    sent.push({ host, body: await request.text() });
    return host.startsWith("generativelanguage") ? describe() : h.buildOpenAIResponse("Oat milk.");
  };
  const response = await POST(
    h.buildRequest({
      authKey: key,
      headers,
      body: {
        model: "groq/llama-3.3-70b-versatile",
        stream: false,
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: QUESTION },
              { type: "image_url", image_url: { url: "data:image/png;base64,iVBORw0KGgo=" } },
            ],
          },
        ],
      },
    })
  );
  assert.equal(response.status, 200, await response.text());
  return sent;
}

const answerOf = (description: string) => h.buildGeminiResponse(description);

/** The log of the description and the log of the request that asked for it, in this order. */
async function readLogs() {
  assert.ok(await h.callLogsDb.waitForCallLogSaves(10_000));
  const rows = await h.callLogsDb.getCallLogs({ limit: 20 });
  const logs = await Promise.all(rows.map(({ id }) => h.callLogsDb.getCallLogById(id)));
  const of = (provider: string) => logs.filter((log) => log?.provider === provider);
  assert.deepEqual([of("gemini").length, of("groq").length], [1, 1]);
  return [of("gemini")[0], of("groq")[0]];
}

test("an image is described with the key of whoever sent it", async () => {
  const { key, id } = await h.seedApiKey({ name: "laptop" });

  await askAboutImage({ key });

  const logs = await readLogs();
  assert.deepEqual(
    logs.map((log) => log?.apiKeyId),
    [id, id]
  );
  assert.ok(JSON.stringify(logs[0]).includes(DESCRIPTION), "the log keeps the description");
});

for (const [who, noLogKey, headers] of [
  ["a key with logging off", true, {}],
  ["a request with logging off", false, { "x-omniroute-no-log": "true" }],
] as const) {
  test(`the description follows the log setting of ${who}`, async () => {
    const { key } = await h.seedApiKey({ noLog: noLogKey });

    await askAboutImage({ key, headers });

    const saved = JSON.stringify(await readLogs());
    for (const part of [QUESTION, DESCRIPTION]) assert.ok(!saved.includes(part), part);
  });
}

test("the description follows the log setting of a request without a key", async () => {
  await askAboutImage({ headers: { "x-omniroute-no-log": "1" } });

  const saved = JSON.stringify(await readLogs());
  for (const part of [QUESTION, DESCRIPTION]) assert.ok(!saved.includes(part), part);
});

test("the key of the environment still gets its image described", async (t) => {
  const key = "sk-key-of-the-environment";
  process.env.OMNIROUTE_API_KEY = key;
  t.after(() => delete process.env.OMNIROUTE_API_KEY);

  const sent = await askAboutImage({ key });

  assert.ok(sent.at(-1)?.body.includes(DESCRIPTION));
});

test("the frames of a video are described for whoever sent it", async () => {
  const { id } = await h.seedApiKey();
  const callers: unknown[] = [];
  const frame = await sharp({ create: { width: 8, height: 8, channels: 3, background: "blue" } })
    .jpeg()
    .toBuffer();
  const bridge = new VideoBridgeGuardrail({
    deps: {
      getSettings: async () => ({
        modalityBridgeVideoEnabled: true,
        modalityBridgeVisionModel: "gemini/gemini-2.5-flash",
        modalityBridgeCacheEnabled: false,
      }),
      getCapabilities: () => ({ supportsVideo: false }),
      hasUsableCredentials: async () => true,
      extractFrames: async () => ({
        durationSeconds: 1,
        frames: [
          { dataUri: `data:image/jpeg;base64,${frame.toString("base64")}`, timestampSeconds: 0.5 },
        ],
      }),
      callVisionModel: async (_frame, { caller }) => {
        callers.push(caller);
        return "a blue screen";
      },
    },
  });
  const model = "groq/llama-3.3-70b-versatile";
  const video = { type: "input_video", video_url: "data:video/mp4;base64,AAAA" };

  await bridge.preCall(
    { model, messages: [{ role: "user", content: [video] }] },
    { model, apiKeyInfo: { id, noLog: true } }
  );

  assert.deepEqual(callers, [{ apiKeyId: id, noLog: true }]);
});

test("only the vision models describe an image", async () => {
  await h.seedConnection("nvidia");
  const { key } = await h.seedApiKey();

  const sent = await askAboutImage({ key }, () => h.failure(402, "payment required"));

  const hosts = new Set(sent.map(({ host }) => host));
  assert.deepEqual([...hosts], ["generativelanguage.googleapis.com", "api.groq.com"]);
});

test("the description does not count as a session of the key", async () => {
  const { key, id } = await h.seedApiKey();
  await h.apiKeysDb.updateApiKeyPermissions(id, { maxSessions: 1 });

  const sent = await askAboutImage({ key });

  assert.ok(sent.at(-1)?.body.includes(DESCRIPTION));
});

test("the vision model does not receive what the key has in memory", async () => {
  const { key, id } = await h.seedApiKey();
  await h.settingsDb.updateSettings({ memoryEnabled: true, memoryMaxTokens: 400 });
  const fact = "The note on the fridge is written by Joana.";
  await createMemory({
    apiKeyId: id,
    sessionId: "",
    type: "factual",
    key: "fridge",
    content: fact,
    metadata: {},
    expiresAt: null,
  } as Parameters<typeof createMemory>[0]);

  const [described, answered] = await askAboutImage({ key });

  assert.ok(!described.body.includes(fact));
  assert.ok(answered.body.includes(fact), "the request itself has the memory");
});
