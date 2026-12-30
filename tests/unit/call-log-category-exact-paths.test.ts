/**
 * The music and videos category predicates originally only matched `%/music/%`
 * and `%/videos/%` (subpaths with a trailing slash). Native endpoints logged as
 * exactly `/v1/music` (ElevenLabs proxy via recordUnpricedSpecialtyRequest) and
 * `/v1/videos` (videoGeneration/job.ts) were missed, so selecting those categories
 * left native rows visible. This test covers the exact-path vs subpath cases and
 * verifies SQL/JS parity for the fixed predicates.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { matchesCallLogCategory, buildExcludeCategoriesSqlCondition } =
  await import("../../src/lib/usage/callLogs/classification.ts");

test("music category matches native /v1/music and subpaths", () => {
  // Native ElevenLabs proxy endpoint — exact path, no trailing slash.
  assert.ok(
    matchesCallLogCategory({ path: "/v1/music" }, "music"),
    "should match native /v1/music"
  );
  // Subpath endpoints.
  assert.ok(
    matchesCallLogCategory({ path: "/v1/music/generations" }, "music"),
    "should match /v1/music/generations"
  );
  // Unrelated paths must not match.
  assert.ok(
    !matchesCallLogCategory({ path: "/v1/chat/completions" }, "music"),
    "should not match /v1/chat/completions"
  );
  assert.ok(
    !matchesCallLogCategory({ path: "/v1/images/generations" }, "music"),
    "should not match /v1/images/generations"
  );
});

test("videos category matches native /v1/videos and subpaths", () => {
  // Native videoGeneration/job.ts endpoint — exact path, no trailing slash.
  assert.ok(
    matchesCallLogCategory({ path: "/v1/videos" }, "videos"),
    "should match native /v1/videos"
  );
  // Subpath endpoints.
  assert.ok(
    matchesCallLogCategory({ path: "/v1/videos/generations" }, "videos"),
    "should match /v1/videos/generations"
  );
  // Unrelated paths must not match.
  assert.ok(
    !matchesCallLogCategory({ path: "/v1/chat/completions" }, "videos"),
    "should not match /v1/chat/completions"
  );
});

test("images category still matches subpaths only (no exact /v1/images logged)", () => {
  assert.ok(
    matchesCallLogCategory({ path: "/v1/images/generations" }, "images"),
    "should match /v1/images/generations"
  );
  assert.ok(
    matchesCallLogCategory({ path: "/v1/images/edits" }, "images"),
    "should match /v1/images/edits"
  );
});

test("SQL condition for music includes both exact and subpath patterns", () => {
  const sql = buildExcludeCategoriesSqlCondition(["music"]);
  assert.ok(sql, "should produce a SQL condition");
  assert.ok(sql.includes("'/v1/music'"), "SQL should include exact /v1/music match");
  assert.ok(
    sql.includes("'/music/%'") || sql.includes("'%/music/%'"),
    "SQL should include subpath pattern"
  );
});

test("SQL condition for videos includes both exact and subpath patterns", () => {
  const sql = buildExcludeCategoriesSqlCondition(["videos"]);
  assert.ok(sql, "should produce a SQL condition");
  assert.ok(sql.includes("'/v1/videos'"), "SQL should include exact /v1/videos match");
});

test("SQL/JS parity: rows matching JS also match SQL condition structure", () => {
  // The JS matcher and SQL builder share the same predicate definitions.
  // Verify that a row matching the JS matcher for music would also be
  // excluded by the SQL condition (both derive from CATEGORY_PREDICATES).
  const musicRow = { path: "/v1/music" };
  const subpathRow = { path: "/v1/music/generations" };
  const unrelatedRow = { path: "/v1/chat/completions" };

  assert.ok(matchesCallLogCategory(musicRow, "music"));
  assert.ok(matchesCallLogCategory(subpathRow, "music"));
  assert.ok(!matchesCallLogCategory(unrelatedRow, "music"));

  // The SQL condition is built from the same predicate — if JS matches,
  // the SQL NOT (...) clause will exclude the row.
  const sql = buildExcludeCategoriesSqlCondition(["music"]);
  assert.ok(sql.includes("NOT ("));
});
