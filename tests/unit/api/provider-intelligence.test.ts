import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { NextRequest } from "next/server";
import { makeManagementSessionRequest } from "../../helpers/managementSession.ts";

// DATA_DIR must be set before the DB core module evaluates its singleton.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-provider-intel-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../../src/lib/db/core.ts");
const modelIntelligenceDb = await import("../../../src/lib/db/modelIntelligence.ts");
const modelsDb = await import("../../../src/lib/db/models.ts");
const featureFlagsDb = await import("../../../src/lib/db/featureFlags.ts");
const settingsDb = await import("../../../src/lib/db/settings.ts");
const listRoute = await import("../../../src/app/api/provider-intelligence/route.ts");

const ORIGINAL_INITIAL_PASSWORD = process.env.INITIAL_PASSWORD;

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

function asNextRequest(request: Request): NextRequest {
  return new NextRequest(request);
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_INITIAL_PASSWORD === undefined) delete process.env.INITIAL_PASSWORD;
  else process.env.INITIAL_PASSWORD = ORIGINAL_INITIAL_PASSWORD;
});

function seed(
  model: string,
  score: number,
  eloRaw: number | null = null,
  confidence: string | null = null,
  category: string = "chat"
) {
  modelIntelligenceDb.upsertModelIntelligence({
    model,
    source: "arena_elo",
    category,
    score,
    eloRaw,
    confidence,
  });
}

// ── 401: unauthenticated ──────────────────────────────────────────────────────

test("GET rejects an unauthenticated request with 401", async () => {
  process.env.INITIAL_PASSWORD = "provider-intel-route-test-password";
  await settingsDb.updateSettings({ requireLogin: true });

  const res = await listRoute.GET(
    asNextRequest(new Request("http://localhost/api/provider-intelligence?provider=openai"))
  );
  assert.equal(res.status, 401);
  const body = (await res.json()) as { error: string };
  assert.ok(body.error, "expected an error body");
});

// ── 400: missing provider param ───────────────────────────────────────────────

test("GET returns 400 when the provider query parameter is missing", async () => {
  const res = await listRoute.GET(
    asNextRequest(await makeManagementSessionRequest("http://localhost/api/provider-intelligence"))
  );
  assert.equal(res.status, 400);
  const body = (await res.json()) as { error: string };
  assert.match(body.error, /Missing required query parameter: provider/);
});

test("GET returns 400 when the provider query parameter is empty", async () => {
  const res = await listRoute.GET(
    asNextRequest(
      await makeManagementSessionRequest("http://localhost/api/provider-intelligence?provider=")
    )
  );
  assert.equal(res.status, 400);
  const body = (await res.json()) as { error: string };
  assert.match(body.error, /Missing required query parameter: provider/);
});

// ── 200: success ──────────────────────────────────────────────────────────────

test("GET returns sorted model intelligence for a provider", async () => {
  seed("kimi-k2.6", 0.92, 1520, "high");
  seed("kimi-k2.5", 0.71, 1380, "medium");
  seed("glm-4.7", 0.54, 1204, "low");

  const res = await listRoute.GET(
    asNextRequest(
      await makeManagementSessionRequest("http://localhost/api/provider-intelligence?provider=kimi")
    )
  );
  assert.equal(res.status, 200);
  const body = (await res.json()) as {
    modelId: string;
    modelName: string;
    score: number;
    eloRaw: number | null;
    confidence: string | null;
    category: string;
    isFree: boolean;
  }[];
  assert.ok(Array.isArray(body), "expected an array response");
  assert.ok(body.length > 0, "expected at least one model");

  // Sorted by score descending
  for (let i = 1; i < body.length; i++) {
    assert.ok(body[i - 1].score >= body[i].score, "expected scores in descending order");
  }

  const top = body[0];
  assert.equal(top.modelId, "kimi-k2.6");
  assert.equal(top.score, 0.92);
  assert.equal(top.eloRaw, 1520);
  assert.equal(top.confidence, "high");
  assert.equal(typeof top.isFree, "boolean");
});

test("GET resolves each model through the source chain, not the highest score across sources", async () => {
  const upsert = (model: string, source: string, score: number, eloRaw: number | null = null) =>
    modelIntelligenceDb.upsertModelIntelligence({
      model,
      source,
      category: "coding",
      score,
      eloRaw,
      confidence: "high",
    });

  // A persisted tier row outscores the measured Arena value it must yield to.
  upsert("kimi-k2.6", "arena_elo", 0.71, 1380);
  upsert("kimi-k2.6", "models_dev_tier", 0.95);
  // An operator override is authoritative even when it is the lowest of the three.
  upsert("kimi-k2.7-code", "arena_elo", 0.92, 1520);
  upsert("kimi-k2.7-code", "models_dev_tier", 0.95);
  upsert("kimi-k2.7-code", "user_override", 0.3);
  // With no better source the tier row is still what the panel should show.
  upsert("kimi-k3", "models_dev_tier", 0.85);

  const res = await listRoute.GET(
    asNextRequest(
      await makeManagementSessionRequest("http://localhost/api/provider-intelligence?provider=kimi")
    )
  );
  assert.equal(res.status, 200);
  const body = (await res.json()) as { modelId: string; score: number; eloRaw: number | null }[];
  const byId = new Map(body.map((entry) => [entry.modelId, entry]));

  assert.equal(byId.get("kimi-k2.6")?.score, 0.71);
  assert.equal(byId.get("kimi-k2.6")?.eloRaw, 1380);
  assert.equal(byId.get("kimi-k2.7-code")?.score, 0.3);
  assert.equal(byId.get("kimi-k3")?.score, 0.85);
});

test("GET returns an empty array when a provider has no models", async () => {
  const res = await listRoute.GET(
    asNextRequest(
      await makeManagementSessionRequest(
        "http://localhost/api/provider-intelligence?provider=nonexistent-provider"
      )
    )
  );
  assert.equal(res.status, 200);
  const body = (await res.json()) as unknown[];
  assert.deepEqual(body, []);
});

test("GET includes isFree flag for each model", async () => {
  seed("kimi-k2.6", 0.92, 1520, "high");

  const res = await listRoute.GET(
    asNextRequest(
      await makeManagementSessionRequest("http://localhost/api/provider-intelligence?provider=kimi")
    )
  );
  assert.equal(res.status, 200);
  const body = (await res.json()) as { isFree: boolean }[];
  for (const model of body) {
    assert.equal(typeof model.isFree, "boolean", `expected isFree boolean for ${model}`);
  }
});

type Row = { modelId: string; modelName: string; score: number; isFree: boolean };

async function rowsById(provider: string): Promise<Map<string, Row>> {
  const res = await listRoute.GET(
    asNextRequest(
      await makeManagementSessionRequest(
        `http://localhost/api/provider-intelligence?provider=${provider}`
      )
    )
  );
  assert.equal(res.status, 200);
  const body = (await res.json()) as Row[];
  return new Map(body.map((row) => [row.modelId, row]));
}

test("GET lists the models of the provider page: the synced catalog plus the operator's rows", async () => {
  const connectionId = "kimi-provider-intelligence";
  const now = new Date().toISOString();
  core
    .getDbInstance()
    .prepare(
      `INSERT INTO provider_connections (id, provider, is_active, created_at, updated_at)
       VALUES (?, 'kimi', 1, ?, ?)`
    )
    .run(connectionId, now, now);
  await modelsDb.replaceSyncedAvailableModelsForConnection("kimi", connectionId, [
    { id: "kimi-k2.6", name: "Kimi K2.6", source: "imported" },
    { id: "kimi-live-only", name: "Kimi Live Only", source: "imported" },
  ]);
  await modelsDb.addCustomModel("kimi", "my-kimi", "My Kimi");
  seed("kimi-live-only", 0.8);

  const rows = await rowsById("kimi");
  assert.equal(rows.get("kimi-live-only")?.score, 0.8);
  assert.equal(rows.get("kimi-live-only")?.modelName, "Kimi Live Only");
  assert.ok(rows.has("kimi-k2.6"), "built-in model that the live catalog confirms");
  assert.ok(rows.has("my-kimi"), "model that the operator added");
  // A built-in model that the live catalog no longer has is not on the page either.
  assert.equal(rows.has("kimi-k2.7-code"), false);
});

test("GET marks as free what the page's Free badge marks, also with the strict flag", async () => {
  // openai has no documented free tier: only the display rule gives this row a badge.
  await modelsDb.addCustomModel("openai", "vendor/model:free", "Vendor Model");
  assert.equal((await rowsById("openai")).get("vendor/model:free")?.isFree, true);

  featureFlagsDb.setFeatureFlagOverride("FREE_BADGE_REQUIRES_PROVIDER_FREE_TIER", "true");
  assert.equal((await rowsById("openai")).get("vendor/model:free")?.isFree, false);
});

test("GET returns a sanitized 500 (no stack trace) when the intelligence read fails", async () => {
  // Force a DB failure after auth + param validation: the table the route reads is gone.
  core.getDbInstance().exec("DROP TABLE model_intelligence");

  const res = await listRoute.GET(
    asNextRequest(
      await makeManagementSessionRequest("http://localhost/api/provider-intelligence?provider=kimi")
    )
  );
  assert.equal(res.status, 500);
  const body = (await res.json()) as { error?: unknown };
  assert.equal(typeof body.error, "string");
  assert.ok(!/\n\s+at /.test(String(body.error)), "response must not carry a stack trace");
});
