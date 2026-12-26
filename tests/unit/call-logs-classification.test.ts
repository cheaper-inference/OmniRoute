/**
 * SQL/JS parity tests for the /dashboard/logs persistent visibility filter
 * classification module. Every predicate is declared once in
 * src/lib/usage/callLogs/classification.ts and rendered both to SQL (COALESCE-wrapped,
 * NULL-safe) and to a JS mirror. These tests verify the JS matcher behavior for
 * the hide-internal predicate and all 11 hideable categories, plus the SQL
 * condition builder output shape.
 */
import test from "node:test";
import assert from "node:assert/strict";
import type { CallLogCategory } from "../../src/shared/utils/callLogCategories.ts";

const {
  isInternalCallLogRow,
  matchesCallLogCategory,
  matchesAnyCallLogCategory,
  buildHideInternalSqlCondition,
  buildExcludeCategoriesSqlCondition,
  INTERNAL_CALL_LOG_REQUEST_TYPES,
} = await import("../../src/lib/usage/callLogs/classification.ts");

const {
  CALL_LOG_HIDEABLE_CATEGORIES,
  normalizeExcludedCategories,
  parseExcludedCategoriesParam,
  isCallLogCategory,
} = await import("../../src/shared/utils/callLogCategories.ts");

// ── Hide-internal predicate ──────────────────────────────────────────────

test("hide-internal: matches all internal request types", () => {
  for (const type of INTERNAL_CALL_LOG_REQUEST_TYPES) {
    assert.ok(isInternalCallLogRow({ requestType: type }), `should match requestType=${type}`);
  }
});

test("hide-internal: matches internal paths", () => {
  assert.ok(isInternalCallLogRow({ path: "/api/providers/test" }));
  assert.ok(isInternalCallLogRow({ path: "/api/providers/abc/models" }));
  assert.ok(isInternalCallLogRow({ path: "/api/providers/abc/sync-models" }));
});

test("hide-internal: matches internal source_format", () => {
  assert.ok(isInternalCallLogRow({ sourceFormat: "test" }));
});

test("hide-internal: a caller's model name never makes a row internal", () => {
  for (const model of ["connection-test", "model-sync"]) {
    const userRow = { model, path: "/v1/chat/completions", sourceFormat: "openai" };
    assert.ok(!isInternalCallLogRow(userRow), `should not match model=${model}`);
  }
});

test("hide-internal: real test/sync rows match by path alone, without a request type", () => {
  const connectionTest = { model: "connection-test", path: "/api/providers/test" };
  const modelsFetch = { model: "model-sync", path: "/api/providers/abc/models" };
  const syncModels = { model: "model-sync", path: "/api/providers/abc/sync-models" };
  for (const row of [connectionTest, modelsFetch, syncModels]) {
    assert.ok(isInternalCallLogRow(row), `should match path=${row.path}`);
  }
});

test("hide-internal: does NOT match legitimate user traffic", () => {
  assert.ok(!isInternalCallLogRow({ path: "/v1/chat/completions" }));
  assert.ok(!isInternalCallLogRow({ path: "/v1/embeddings" }));
  assert.ok(!isInternalCallLogRow({ path: "/v1beta/models/abc" }));
  assert.ok(!isInternalCallLogRow({ path: "/responses" }));
  assert.ok(!isInternalCallLogRow({ path: "/codex/v1/responses" }));
  assert.ok(!isInternalCallLogRow({ path: "/api/cursor-cli/v1/chat" }));
  assert.ok(
    !isInternalCallLogRow({ requestType: "upstream_http_attempt", path: "/v1/chat/completions" })
  );
});

test("hide-internal: NULL-safe — null fields do not match", () => {
  assert.ok(!isInternalCallLogRow({ requestType: null, path: null, sourceFormat: null }));
  assert.ok(!isInternalCallLogRow({}));
});

test("hide-internal SQL: produces NOT (...) with COALESCE", () => {
  const sql = buildHideInternalSqlCondition();
  assert.ok(sql.startsWith("NOT ("));
  assert.ok(sql.includes("COALESCE(cl.request_type, '')"));
  assert.ok(sql.includes("COALESCE(cl.path, '')"));
  assert.ok(!sql.includes("cl.model"), "model is caller-controlled");
  assert.ok(sql.includes("COALESCE(cl.source_format, '')"));
});

// ── Category predicates ──────────────────────────────────────────────────

test("all 11 categories are defined and match their expected paths", () => {
  assert.equal(CALL_LOG_HIDEABLE_CATEGORIES.length, 11);

  const cases: Array<[CallLogCategory, string, boolean]> = [
    ["embeddings", "/v1/embeddings", true],
    ["embeddings", "/v1/chat/completions", false],
    ["rerank", "/v1/rerank", true],
    ["rerank", "/v1/embeddings", false],
    ["search", "/v1/search", true],
    ["search", "/v1/chat/completions", false],
    ["images", "/v1/images/generations", true],
    ["images", "/v1/chat/completions", false],
    ["videos", "/v1/videos", true],
    ["videos", "/v1/videos/generations", true],
    ["videos", "/v1/chat/completions", false],
    ["music", "/v1/music", true],
    ["music", "/v1/music/generations", true],
    ["music", "/v1/chat/completions", false],
    ["chat", "/v1/chat/completions", true],
    ["chat", "/v1/embeddings", false],
    ["responses", "/v1/responses", true],
    ["responses", "/codex/v1/responses", true],
    ["responses", "/v1/chat/completions", false],
    ["messages", "/v1/messages", true],
    ["messages", "/v1/chat/completions", false],
    ["completions", "/v1/completions", true],
    ["completions", "/v1/chat/completions", false],
    ["classify", "/v1/classify", true],
    ["classify", "/v1/segment", true],
    ["classify", "/v1/chat/completions", false],
  ];

  for (const [category, path, expected] of cases) {
    assert.equal(
      matchesCallLogCategory({ path }, category),
      expected,
      `${category} vs ${path} should be ${expected}`
    );
  }
});

test("category matching: request_type based categories", () => {
  assert.ok(matchesCallLogCategory({ requestType: "embeddings" }, "embeddings"));
  assert.ok(matchesCallLogCategory({ requestType: "rerank" }, "rerank"));
  assert.ok(matchesCallLogCategory({ requestType: "search" }, "search"));
  assert.ok(matchesCallLogCategory({ requestType: "responses_websocket" }, "responses"));
});

test("category matching: source_format based categories", () => {
  assert.ok(matchesCallLogCategory({ sourceFormat: "antigravity" }, "chat"));
  assert.ok(matchesCallLogCategory({ sourceFormat: "openai-responses" }, "responses"));
  assert.ok(matchesCallLogCategory({ sourceFormat: "claude" }, "messages"));
});

test("matchesAnyCallLogCategory: matches if ANY category matches", () => {
  const row = { path: "/v1/embeddings" };
  assert.ok(matchesAnyCallLogCategory(row, ["embeddings", "music"]));
  assert.ok(!matchesAnyCallLogCategory(row, ["music", "videos"]));
  assert.ok(!matchesAnyCallLogCategory(row, []));
});

// ── SQL condition builder ────────────────────────────────────────────────

test("buildExcludeCategoriesSqlCondition: returns null for empty/invalid input", () => {
  assert.equal(buildExcludeCategoriesSqlCondition([]), null);
  assert.equal(buildExcludeCategoriesSqlCondition(null), null);
  assert.equal(buildExcludeCategoriesSqlCondition(undefined), null);
  assert.equal(buildExcludeCategoriesSqlCondition(["nonexistent"]), null);
  assert.equal(buildExcludeCategoriesSqlCondition("not-an-array"), null);
});

test("buildExcludeCategoriesSqlCondition: produces NOT (...) for valid categories", () => {
  const sql = buildExcludeCategoriesSqlCondition(["embeddings", "music"]);
  assert.ok(sql);
  assert.ok(sql.startsWith("NOT ("));
  assert.ok(sql.includes("COALESCE(cl.path, '')"));
});

test("buildExcludeCategoriesSqlCondition: unknown categories are dropped", () => {
  const sql = buildExcludeCategoriesSqlCondition(["embeddings", "nonexistent", "music"]);
  assert.ok(sql);
  // Should only include embeddings and music predicates, not the unknown one.
  assert.ok(sql.includes("'/v1/embeddings'"));
  assert.ok(sql.includes("'/v1/music'"));
});

// ── Category normalization ───────────────────────────────────────────────

test("normalizeExcludedCategories: deduplicates, lowercases, allowlists, canonical order", () => {
  const result = normalizeExcludedCategories([
    "Music",
    "embeddings",
    "music",
    "INVALID",
    "  chat  ",
  ]);
  assert.deepEqual(result, ["embeddings", "music", "chat"]);
});

test("normalizeExcludedCategories: non-array returns empty", () => {
  assert.deepEqual(normalizeExcludedCategories(null), []);
  assert.deepEqual(normalizeExcludedCategories("music"), []);
  assert.deepEqual(normalizeExcludedCategories(42), []);
});

test("parseExcludedCategoriesParam: parses CSV through allowlist", () => {
  assert.deepEqual(parseExcludedCategoriesParam("embeddings,music,chat"), [
    "embeddings",
    "music",
    "chat",
  ]);
  assert.deepEqual(parseExcludedCategoriesParam("embeddings,invalid,music"), [
    "embeddings",
    "music",
  ]);
  assert.deepEqual(parseExcludedCategoriesParam(""), []);
  assert.deepEqual(parseExcludedCategoriesParam(null), []);
  assert.deepEqual(parseExcludedCategoriesParam(undefined), []);
});

test("isCallLogCategory: type guard", () => {
  assert.ok(isCallLogCategory("embeddings"));
  assert.ok(isCallLogCategory("music"));
  assert.ok(!isCallLogCategory("invalid"));
  assert.ok(!isCallLogCategory(42));
  assert.ok(!isCallLogCategory(null));
});
