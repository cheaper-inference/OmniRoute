/**
 * After a media provider succeeds, OmniRoute clears the old error stored on the connection.
 * The provider has already charged for the result by then, so a failure of that write must not
 * reach the client in place of the result.
 *
 * Only the upstream call is stubbed. The write fails in SQLite itself, through a trigger added
 * while the provider is answering.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("omniroute-media-recovery-write-");
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "media-recovery-write-test-secret";
process.env.APP_LOG_LEVEL = "info";
process.env.APP_LOG_FORMAT = "text";

const core = await import("../../src/lib/db/core.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const { createProviderConnection, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const videoRoute = await import("../../src/app/api/v1/videos/generations/route.ts");
const { executeImageCombo } = await import("../../open-sse/services/imageCombo.ts");
const { executeSpeechCombo } = await import("../../open-sse/services/speechCombo.ts");
const { clearErrorAfterMediaSuccess } = await import("../../open-sse/services/mediaRecovery.ts");

const originalFetch = globalThis.fetch;
const TRIGGER = "reject_connection_update";

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  core.getDbInstance().exec(`DROP TRIGGER IF EXISTS ${TRIGGER}`);
});

test.after(() => {
  core.resetDbInstance();
  cleanup();
});

/** A usable connection that still carries an old error, so a success has something to clear. */
async function seedConnectionWithOldError(provider: string, extra: Record<string, unknown> = {}) {
  const connection = await createProviderConnection({
    provider,
    authType: "apikey",
    apiKey: `${provider}-test-key`,
    ...extra,
  });
  await updateProviderConnection(String(connection.id), {
    lastError: "old failure",
    lastErrorType: "server_error",
  });
  return String(connection.id);
}

function rejectConnectionUpdates(reason: string) {
  core.getDbInstance().exec(`
    CREATE TRIGGER IF NOT EXISTS ${TRIGGER} BEFORE UPDATE ON provider_connections
    BEGIN SELECT RAISE(ABORT, '${reason}'); END;
  `);
}

/** Answer every upstream call, and make later updates of the connection fail. */
function answerThenRejectUpdates(respond: () => Response) {
  const urls: string[] = [];
  globalThis.fetch = (async (url: unknown) => {
    urls.push(String(url));
    rejectConnectionUpdates("database or disk is full");
    return respond();
  }) as typeof fetch;
  return urls;
}

const jsonAnswer = (data: unknown) => () =>
  new Response(JSON.stringify({ created: 1, data }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });

const silentLog = { info() {}, warn() {}, error() {}, debug() {} } as never;

test("a direct video request returns the video when the write after it fails", async () => {
  await modelsDb.addCustomModel(
    "custom-video",
    "video-v1",
    "Video v1",
    "manual",
    "chat-completions",
    ["videos"]
  );
  await seedConnectionWithOldError("custom-video", {
    providerSpecificData: { baseUrl: "https://video.example.test/v1/videos/generations" },
  });
  const urls = answerThenRejectUpdates(
    jsonAnswer([{ url: "https://cdn.example.test/clip.mp4", format: "mp4" }])
  );

  const response = await videoRoute.POST(
    new Request("http://localhost/api/v1/videos/generations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "custom-video/video-v1", prompt: "a red cube", duration: 5 }),
    })
  );

  const body = await response.text();
  assert.equal(response.status, 200, body);
  assert.match(body, /cdn\.example\.test\/clip\.mp4/);
  assert.equal(urls.length, 1);
});

test("an image combo returns the image when the write after it fails", async () => {
  await seedConnectionWithOldError("openrouter");
  await createCombo({
    name: "image-write-fails",
    strategy: "priority",
    models: ["openrouter/openai/gpt-5-image-mini", "openrouter/openai/gpt-5.4-image-2"],
  });
  const urls = answerThenRejectUpdates(jsonAnswer([{ b64_json: "aW1hZ2U=" }]));

  const response = await executeImageCombo(
    "image-write-fails",
    { model: "image-write-fails", prompt: "a red cube", n: 1 },
    {
      request: new Request("http://localhost/v1/images/generations", { method: "POST" }),
      policy: { apiKeyInfo: null },
    },
    Date.now(),
    silentLog
  );

  const body = await response.text();
  assert.equal(response.status, 200, body);
  assert.match(body, /aW1hZ2U=/);
  assert.equal(urls.length, 1);
});

test("a speech combo returns the audio when the write after it fails", async (t) => {
  await seedConnectionWithOldError("openai");
  await createCombo({
    name: "speech-write-fails",
    strategy: "priority",
    models: ["openai/tts-1", "openai/tts-1-hd"],
  });
  const warn = t.mock.method(console, "warn", () => {});
  const urls = answerThenRejectUpdates(
    () => new Response("audio-bytes", { status: 200, headers: { "content-type": "audio/mpeg" } })
  );

  const response = await executeSpeechCombo(
    "speech-write-fails",
    { model: "speech-write-fails", input: "hello there" },
    Date.now()
  );

  const body = await response.text();
  assert.equal(response.status, 200, body);
  assert.equal(body, "audio-bytes");
  assert.equal(urls.length, 1);
  assert.match(
    warn.mock.calls.map((call) => call.arguments.join(" ")).join("\n"),
    /\[AUDIO\] Could not clear the connection's old error: .*disk is full/
  );
});

test("the warning tells the reason without a key that is in it", async () => {
  const connectionId = await seedConnectionWithOldError("groq");
  const inventedKey = ["sk", "proj", "invented".repeat(4)].join("-");
  rejectConnectionUpdates(`database or disk is full ${inventedKey}`);
  const warnings: string[] = [];

  await clearErrorAfterMediaSuccess({ connectionId, lastError: "old failure" }, "VIDEO", {
    warn: (...parts: unknown[]) => void warnings.push(parts.join(" ")),
  });

  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /^VIDEO Could not clear .*disk is full/);
  assert.equal(warnings[0].includes(inventedKey), false);
});
