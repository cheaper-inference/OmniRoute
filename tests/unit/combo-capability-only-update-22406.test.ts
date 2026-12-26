import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #22406: a combo may serve only capability routes (for example embeddings), with an empty
// Chat plan. An update must not strip such a combo of every target, and clearing the Chat plan
// must keep only the routes the update sends.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-combo-capability-only-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const createRoute = await import("../../src/app/api/combos/route.ts");
const comboRoute = await import("../../src/app/api/combos/[id]/route.ts");

const embeddings = { models: ["openai/text-embedding-3-small"], strategy: "priority" };

type StoredCombo = {
  models?: unknown[];
  routes?: Record<string, { models?: unknown[] }>;
} | null;

function jsonRequest(url: string, method: string, body: Record<string, unknown>) {
  return new Request(url, {
    method,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

async function createCombo(body: Record<string, unknown>): Promise<string> {
  const response = await createRoute.POST(jsonRequest("http://localhost/api/combos", "POST", body));
  assert.equal(response.status, 201);
  return ((await response.json()) as { id: string }).id;
}

function updateCombo(id: string, body: Record<string, unknown>) {
  return comboRoute.PUT(jsonRequest(`http://localhost/api/combos/${id}`, "PUT", body), {
    params: Promise.resolve({ id }),
  });
}

async function storedCombo(id: string): Promise<StoredCombo> {
  return (await combosDb.getComboById(id)) as StoredCombo;
}

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("an embeddings-only combo is stored with an empty Chat plan", async () => {
  const id = await createCombo({ name: "embeddings-only", routes: { embeddings } });
  const combo = await storedCombo(id);
  assert.deepEqual(combo?.models, []);
  assert.equal(combo?.routes?.embeddings?.models?.length, 1);
});

test("an update cannot clear the routes of a combo that has no Chat plan", async () => {
  const id = await createCombo({ name: "embeddings-only", routes: { embeddings } });
  for (const routes of [null, {}]) {
    const response = await updateCombo(id, { routes });
    assert.equal(response.status, 400, `routes: ${JSON.stringify(routes)}`);
    const body = (await response.json()) as { error?: { details?: { firstField?: string } } };
    assert.equal(body.error?.details?.firstField, "routes");
  }
  const combo = await storedCombo(id);
  assert.deepEqual(combo?.models, []);
  assert.equal(combo?.routes?.embeddings?.models?.length, 1);
});

test("an update that leaves the targets alone still saves a combo with no Chat plan", async () => {
  const id = await createCombo({ name: "embeddings-only", routes: { embeddings } });
  const response = await updateCombo(id, { description: "vector search" });
  assert.equal(response.status, 200);
  const combo = await storedCombo(id);
  assert.equal(combo?.routes?.embeddings?.models?.length, 1);
});

test("clearing the Chat plan keeps only the routes the update sends", async () => {
  const chat = [{ providerId: "claude", model: "claude-sonnet-4-6" }];
  const id = await createCombo({
    name: "chat-and-embeddings",
    models: chat,
    routes: {
      chat: { models: chat, strategy: "priority" },
      embeddings,
      images: { models: ["openai/dall-e-3"], strategy: "priority" },
    },
  });
  const response = await updateCombo(id, { models: [], routes: { embeddings } });
  assert.equal(response.status, 200);
  const combo = await storedCombo(id);
  assert.deepEqual(combo?.models, []);
  assert.deepEqual(Object.keys(combo?.routes ?? {}), ["embeddings"]);
});
