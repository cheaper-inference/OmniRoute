import test from "node:test";
import assert from "node:assert/strict";
import { join } from "node:path";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
const TEST_DATA_DIR = mkdtempSync(join(tmpdir(), "retrieve-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET ?? "test-secret-32-chars-min-aaaaaaaa";
delete process.env.INITIAL_PASSWORD;
const core = await import("../../../src/lib/db/core.ts");
const route = await import("../../../src/app/api/compression/retrieve/route.ts");
function makeReq(body: unknown) {
  return new Request("http://localhost/api/compression/retrieve", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}
test.beforeEach(() => core.resetDbInstance());
test.after(() => {
  core.resetDbInstance();
  rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});
test("400 when hash is missing", async () => {
  const res = await route.POST(makeReq({}));
  assert.equal(res.status, 400);
});
test("returns {found:false} for an unknown hash (never throws)", async () => {
  const res = await route.POST(makeReq({ hash: "deadbeefdeadbeefdeadbeef" }));
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.found, false);
});

test("HTTP and MCP agree on retrieval options and retain distinct hash formats", async () => {
  const { ccrRetrieveInput } = await import("../../../open-sse/mcp-server/schemas/ccrTools.ts");
  const short = { hash: "abcdef" };
  assert.equal((await route.POST(makeReq(short))).status, 200);
  assert.equal(ccrRetrieveInput.safeParse(short).success, false);

  const valid = {
    hash: "0123456789abcdef01234567",
    mode: "lines",
    n: 10_000,
    start: 1,
    end: 2,
    pattern: "x".repeat(512),
    unique: true,
  };
  assert.deepEqual(ccrRetrieveInput.parse(valid), valid);
  assert.equal((await route.POST(makeReq(valid))).status, 200);

  const invalid = {
    ...valid,
    mode: "other",
    n: 10_001,
    start: 0,
    end: 1.5,
    pattern: "x".repeat(513),
    unique: 1,
  };
  const expected = ["mode", "n", "start", "end", "pattern", "unique"];
  const parsed = ccrRetrieveInput.safeParse(invalid);
  assert.ok(!parsed.success);
  assert.deepEqual(
    parsed.error.issues.map((issue) => issue.path[0]),
    expected
  );
  const response = await route.POST(makeReq(invalid));
  assert.equal(response.status, 400);
  const { details } = await response.json();
  assert.deepEqual(
    details.map((issue: { path: string[] }) => issue.path[0]),
    expected
  );
});
