/**
 * #21958: an Antigravity account whose live catalog lists only `gemini-3.8-flash-tiered` must
 * receive that id on the wire for every Gemini 3.8 Flash display id. The static alias table
 * rewrote `-tiered` to `-high`, and the per-account wire resolution only covered the 3.7 tiers,
 * so every 3.8 Flash request on such an account ended in upstream 404.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dataDir = mkdtempSync(join(tmpdir(), "antigravity-38-tiered-21958-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { AntigravityExecutor, cleanModelName } =
  await import("../../open-sse/executors/antigravity.ts");
const { openaiToAntigravityRequest } =
  await import("../../open-sse/translator/request/openai-to-gemini.ts");
const { seedAntigravityIdeVersionCache, seedAntigravityCliVersionCache } =
  await import("../../open-sse/services/antigravityVersion.ts");

const TIERED = "gemini-3.8-flash-tiered";
const HIGH = "gemini-3.8-flash-high";
const MEDIUM = "gemini-3.8-flash-medium";
const LOW = "gemini-3.8-flash-low";
const BARE = "gemini-3.8-flash";
const originalFetch = globalThis.fetch;

type WireEnvelope = {
  model: string;
  request: { generationConfig?: { thinkingConfig?: { thinkingLevel?: string } } };
};

function seed(connectionId: string, ids: string[], provider = "antigravity") {
  const db = getDbInstance();
  const now = new Date().toISOString();
  db.prepare(
    `INSERT OR REPLACE INTO provider_connections
    (id, provider, is_active, synced_models_at, created_at, updated_at)
    VALUES (?, ?, 1, ?, ?, ?)`
  ).run(connectionId, provider, now, now, now);
  db.prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)").run(
    "syncedAvailableModels",
    `${provider}:${connectionId}`,
    JSON.stringify(ids.map((id) => ({ id })))
  );
}

async function dispatch(
  connectionId: string | undefined,
  model: string,
  body: Record<string, unknown> = {
    request: { contents: [{ role: "user", parts: [{ text: "hello" }] }] },
  }
): Promise<WireEnvelope> {
  const wires: WireEnvelope[] = [];
  globalThis.fetch = async (url, init) => {
    assert.match(String(url), /\/v1internal:streamGenerateContent\?alt=sse$/);
    wires.push(JSON.parse(String(init?.body)));
    return new Response(
      'data: {"response":{"candidates":[{"content":{"parts":[{"text":"ok"}]},"finishReason":"STOP"}]}}\n\n',
      { headers: { "Content-Type": "text/event-stream" } }
    );
  };
  try {
    const result = await new AntigravityExecutor().execute({
      model,
      body,
      stream: true,
      credentials: { connectionId, accessToken: "synthetic-token", projectId: "synthetic-project" },
      log: { debug() {}, warn() {} },
    });
    assert.equal(result.response.status, 200);
    assert.equal(wires.length, 1);
    return wires[0];
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test.beforeEach(() => {
  const db = getDbInstance();
  db.prepare("DELETE FROM provider_connections").run();
  db.prepare(
    "DELETE FROM key_value WHERE namespace IN ('syncedAvailableModels', 'mitmAlias')"
  ).run();
  seedAntigravityIdeVersionCache("2.1.1");
  seedAntigravityCliVersionCache("1.1.5");
});
test.after(() => {
  globalThis.fetch = originalFetch;
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

for (const provider of ["antigravity", "agy"]) {
  for (const requested of [TIERED, HIGH, MEDIUM, LOW, BARE]) {
    test(`${provider}: ${requested} goes out as ${TIERED} on a tiered-only account`, async () => {
      seed("tiered-only", [TIERED], provider);
      const wire = await dispatch("tiered-only", `${provider}/${requested}`);
      assert.equal(wire.model, TIERED);
    });
  }
}

for (const [requested, level] of [
  [HIGH, "high"],
  [MEDIUM, "medium"],
  [LOW, "low"],
  [TIERED, "medium"],
  [BARE, "medium"],
] as const) {
  test(`${requested} keeps thinkingLevel ${level} when it is sent as ${TIERED}`, async () => {
    seed("tiered-only", [TIERED]);
    const translated = openaiToAntigravityRequest(
      requested,
      { messages: [{ role: "user", content: "hello" }] },
      true,
      { projectId: "synthetic-project" } as unknown as Parameters<
        typeof openaiToAntigravityRequest
      >[3]
    ) as Record<string, unknown>;
    const wire = await dispatch("tiered-only", `antigravity/${requested}`, translated);
    assert.equal(wire.model, TIERED);
    assert.equal(wire.request.generationConfig?.thinkingConfig?.thinkingLevel, level);
  });
}

test("an account that lists the tier ids keeps receiving them verbatim", async () => {
  seed("literal", [HIGH, MEDIUM, LOW, TIERED]);
  for (const tier of [HIGH, MEDIUM, LOW]) {
    assert.equal((await dispatch("literal", tier)).model, tier);
  }
  assert.equal((await dispatch("literal", TIERED)).model, TIERED);
});

test("an account that lists only the tier ids keeps the -high default for -tiered and bare", async () => {
  seed("literal-only", [HIGH, MEDIUM, LOW]);
  assert.equal((await dispatch("literal-only", TIERED)).model, HIGH);
  assert.equal((await dispatch("literal-only", BARE)).model, HIGH);
  assert.equal((await dispatch("literal-only", LOW)).model, LOW);
});

test("without fresh account evidence the static defaults are unchanged", async () => {
  assert.equal(await cleanModelName(`antigravity/${TIERED}`), HIGH);
  assert.equal((await dispatch(undefined, TIERED)).model, HIGH);
  assert.equal((await dispatch("missing-account", HIGH)).model, HIGH);
  assert.equal((await dispatch("missing-account", BARE)).model, HIGH);
  seed("stale", [TIERED]);
  getDbInstance()
    .prepare("UPDATE provider_connections SET synced_models_at = ? WHERE id = ?")
    .run(new Date(Date.now() - 31 * 86400000).toISOString(), "stale");
  assert.equal((await dispatch("stale", TIERED)).model, HIGH);
});

test("tiered-only account evidence precedes an identity MITM alias for -tiered", async () => {
  getDbInstance()
    .prepare("INSERT INTO key_value (namespace, key, value) VALUES ('mitmAlias', 'antigravity', ?)")
    .run(JSON.stringify({ [TIERED]: `antigravity/${TIERED}` }));
  seed("tiered-only", [TIERED]);
  assert.equal((await dispatch("tiered-only", TIERED)).model, TIERED);
});

test("the post-404 re-resolution picks -tiered once the refreshed catalog is tiered-only", async () => {
  seed("resynced", [TIERED]);
  for (const requested of [TIERED, HIGH, MEDIUM, LOW, BARE]) {
    assert.equal(
      await cleanModelName(`antigravity/${requested}`, undefined, "antigravity", "resynced"),
      TIERED
    );
  }
});
