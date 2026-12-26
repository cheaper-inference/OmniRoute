/**
 * Tests for video combo strategy execution
 *
 * Mirrors tests/unit/combo/image-combo.test.ts. Seeds a temp DATA_DIR with a
 * combo in the DB so executeVideoCombo resolves targets through the real DB
 * path, and covers combo resolution, target filtering, and error paths.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-video-combo-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.JWT_SECRET = "test-jwt-secret-for-video-combo-tests";

fs.mkdirSync(TEST_DATA_DIR, { recursive: true });

const core = await import("@/lib/db/core.ts");
const { createCombo } = await import("@/lib/db/combos");
const { createProviderConnection, updateProviderConnection } = await import("@/lib/db/providers");
const { executeVideoCombo } = await import("@omniroute/open-sse/services/videoCombo");

type LogEntry = { level: string; tag: unknown; msg: unknown };

function createLog() {
  const entries: LogEntry[] = [];
  const record =
    (level: string) =>
    (tag: unknown, msg: unknown): number =>
      entries.push({ level, tag, msg });
  return {
    info: record("info"),
    warn: record("warn"),
    error: record("error"),
    debug: record("debug"),
    entries,
  };
}

function createRequest(model: string): Request {
  return new Request("http://localhost:20128/v1/videos/generations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model, prompt: "a red cube" }),
  });
}

function createMockAuth() {
  return {
    request: createRequest("test-combo"),
    policy: { apiKeyInfo: { id: "test-key", name: "test-key" } },
  };
}

async function cleanupTestDataDir() {
  let lastError: unknown;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      core.resetDbInstance();
      fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
      return;
    } catch (error: unknown) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
  }
  if (lastError) throw lastError;
}

test.beforeEach(async () => {
  await cleanupTestDataDir();
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(async () => {
  process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  await cleanupTestDataDir();
});

test("returns 400 when combo is not found", async () => {
  const log = createLog();
  const response = await executeVideoCombo(
    "nonexistent-combo",
    { model: "nonexistent-combo", prompt: "a red cube" },
    createMockAuth(),
    Date.now(),
    log
  );
  assert.equal(response.status, 400);
  const bodyStr = JSON.stringify(await response.json());
  assert.ok(!bodyStr.includes("at "), "Error response does not leak stack traces");
});

test("returns 400 when combo has no video-capable targets", async () => {
  await createCombo({
    name: "chat-only-combo",
    strategy: "priority",
    models: ["openai/gpt-4o"],
  });

  const log = createLog();
  const response = await executeVideoCombo(
    "chat-only-combo",
    { model: "chat-only-combo", prompt: "a red cube" },
    createMockAuth(),
    Date.now(),
    log
  );
  assert.equal(response.status, 400);
  const bodyStr = JSON.stringify(await response.json());
  assert.ok(bodyStr.includes("No video-capable targets"), "Tells user no video targets");
  assert.ok(!bodyStr.includes("at "), "Error response does not leak stack traces");
});

test("returns 400 when combo has no usable targets", async () => {
  await createCombo({ name: "empty-combo", strategy: "priority", models: [] });

  const log = createLog();
  const response = await executeVideoCombo(
    "empty-combo",
    { model: "empty-combo", prompt: "a red cube" },
    createMockAuth(),
    Date.now(),
    log
  );
  assert.equal(response.status, 400);
});

test("fails cleanly when video targets exist but no provider connection does", async () => {
  await createCombo({
    name: "vid-no-conn",
    strategy: "fill-first",
    models: ["runwayml/gen4_turbo"],
  });

  const log = createLog();
  const response = await executeVideoCombo(
    "vid-no-conn",
    { model: "vid-no-conn", prompt: "a red cube" },
    createMockAuth(),
    Date.now(),
    log
  );
  assert.ok(response.status >= 400, "Surfaces a failure rather than a fake success");
  const bodyStr = JSON.stringify(await response.json());
  assert.ok(!bodyStr.includes("at "), "Error response does not leak stack traces");
});

type GenerateVideo = NonNullable<Parameters<typeof executeVideoCombo>[2]["generateVideo"]>;
type VideoResult = Awaited<ReturnType<GenerateVideo>>;

const FIRST_TARGET = "agnes/agnes-video-v2.0";
const SECOND_TARGET = "xai/grok-imagine-video";

/** Seed a priority combo of two paid targets, each with its own connection. */
async function seedTwoTargetCombo(name: string) {
  const connectionIds: string[] = [];
  for (const provider of ["agnes", "xai"]) {
    const connection = await createProviderConnection({
      provider,
      authType: "apikey",
      apiKey: `${provider}-test-key`,
    });
    connectionIds.push(String(connection.id));
  }
  await createCombo({ name, strategy: "priority", models: [FIRST_TARGET, SECOND_TARGET] });
  return { firstConnectionId: connectionIds[0] };
}

/** Record the order targets start and end in, and how many are ever in flight together. */
function trackDispatches(outcomes: Record<string, () => Promise<unknown>>) {
  const events: string[] = [];
  let inFlight = 0;
  const stats = { events, maxInFlight: 0 };
  const generateVideo = (async ({ body }: { body: { model: string } }) => {
    events.push(`start ${body.model}`);
    inFlight += 1;
    stats.maxInFlight = Math.max(stats.maxInFlight, inFlight);
    // Leave room for a concurrent sibling to start before this target answers.
    await new Promise((resolve) => setTimeout(resolve, 50));
    try {
      return (await outcomes[body.model]()) as VideoResult;
    } finally {
      inFlight -= 1;
      events.push(`end ${body.model}`);
    }
  }) as unknown as GenerateVideo;
  return { stats, generateVideo };
}

const videoSuccess = async () => ({
  success: true,
  data: { created: 1, data: [{ url: "https://cdn.example.test/clip.mp4", format: "mp4" }] },
});

test("a priority combo never submits the second target when the first one succeeds", async () => {
  await seedTwoTargetCombo("vid-first-wins");
  const { stats, generateVideo } = trackDispatches({
    [FIRST_TARGET]: videoSuccess,
    [SECOND_TARGET]: videoSuccess,
  });

  const response = await executeVideoCombo(
    "vid-first-wins",
    { model: "vid-first-wins", prompt: "a red cube", duration: 5 },
    { ...createMockAuth(), generateVideo },
    Date.now(),
    createLog()
  );

  assert.equal(response.status, 200, await response.clone().text());
  assert.equal(response.headers.get("X-OmniRoute-Provider"), "agnes");
  assert.deepEqual(stats.events, [`start ${FIRST_TARGET}`, `end ${FIRST_TARGET}`]);
});

test("a priority combo starts the next target only after the previous one failed", async () => {
  await seedTwoTargetCombo("vid-failover");
  const { stats, generateVideo } = trackDispatches({
    [FIRST_TARGET]: async () => ({ success: false, status: 503, error: "provider down" }),
    [SECOND_TARGET]: videoSuccess,
  });

  const response = await executeVideoCombo(
    "vid-failover",
    { model: "vid-failover", prompt: "a red cube", duration: 5 },
    { ...createMockAuth(), generateVideo },
    Date.now(),
    createLog()
  );

  assert.equal(response.status, 200, await response.clone().text());
  assert.equal(response.headers.get("X-OmniRoute-Provider"), "xai");
  assert.equal(stats.maxInFlight, 1, "two paid targets must never run together");
  assert.deepEqual(stats.events, [
    `start ${FIRST_TARGET}`,
    `end ${FIRST_TARGET}`,
    `start ${SECOND_TARGET}`,
    `end ${SECOND_TARGET}`,
  ]);
});

test("a priority combo submits nothing more once the client disconnects", async () => {
  await seedTwoTargetCombo("vid-client-gone");
  const client = new AbortController();
  const { stats, generateVideo } = trackDispatches({
    [FIRST_TARGET]: async () => {
      client.abort();
      return { success: false, status: 499, error: "Request aborted" };
    },
    [SECOND_TARGET]: videoSuccess,
  });
  const auth = createMockAuth();

  const response = await executeVideoCombo(
    "vid-client-gone",
    { model: "vid-client-gone", prompt: "a red cube" },
    { ...auth, request: new Request(auth.request, { signal: client.signal }), generateVideo },
    Date.now(),
    createLog()
  );

  assert.equal(response.status, 499);
  assert.deepEqual(stats.events, [`start ${FIRST_TARGET}`, `end ${FIRST_TARGET}`]);
});

test("a finished video is delivered when the write that follows it fails", async () => {
  const { firstConnectionId } = await seedTwoTargetCombo("vid-write-fails");
  // The write after a success only runs when the connection still holds an old error.
  await updateProviderConnection(firstConnectionId, {
    lastError: "old failure",
    lastErrorType: "server_error",
  });
  const { stats, generateVideo } = trackDispatches({
    [FIRST_TARGET]: async () => {
      core.getDbInstance().exec(`
        CREATE TRIGGER reject_agnes_update BEFORE UPDATE ON provider_connections
        WHEN NEW.provider = 'agnes'
        BEGIN SELECT RAISE(ABORT, 'database or disk is full'); END;
      `);
      return videoSuccess();
    },
    [SECOND_TARGET]: videoSuccess,
  });
  const log = createLog();

  const response = await executeVideoCombo(
    "vid-write-fails",
    { model: "vid-write-fails", prompt: "a red cube", duration: 5 },
    { ...createMockAuth(), generateVideo },
    Date.now(),
    log
  );

  assert.deepEqual(
    stats.events,
    [`start ${FIRST_TARGET}`, `end ${FIRST_TARGET}`],
    "a paid video must not be generated again on the next target"
  );
  assert.equal(response.status, 200, await response.clone().text());
  assert.equal(response.headers.get("X-OmniRoute-Provider"), "agnes");
  assert.match(await response.text(), /cdn\.example\.test\/clip\.mp4/);
  assert.equal(log.entries.filter((entry) => entry.level === "warn").length, 1);
});

test("the last failure is reported when the last target throws", async () => {
  await seedTwoTargetCombo("vid-last-throws");
  const { generateVideo } = trackDispatches({
    [FIRST_TARGET]: async () => ({ success: false, status: 503, error: "provider down" }),
    [SECOND_TARGET]: async () => {
      throw new Error("socket hang up");
    },
  });

  const response = await executeVideoCombo(
    "vid-last-throws",
    { model: "vid-last-throws", prompt: "a red cube", duration: 5 },
    { ...createMockAuth(), generateVideo },
    Date.now(),
    createLog()
  );

  const body = await response.text();
  assert.equal(response.status, 502, body);
  assert.match(body, /socket hang up/);
  assert.doesNotMatch(body, /provider down/);
});

test("an authentication failure is still reported ahead of a later thrown failure", async () => {
  await seedTwoTargetCombo("vid-auth-then-throw");
  const { generateVideo } = trackDispatches({
    [FIRST_TARGET]: async () => ({ success: false, status: 401, error: "invalid key" }),
    [SECOND_TARGET]: async () => {
      throw new Error("socket hang up");
    },
  });

  const response = await executeVideoCombo(
    "vid-auth-then-throw",
    { model: "vid-auth-then-throw", prompt: "a red cube", duration: 5 },
    { ...createMockAuth(), generateVideo },
    Date.now(),
    createLog()
  );

  assert.equal(response.status, 401, await response.clone().text());
  assert.match(await response.text(), /invalid key/);
});
