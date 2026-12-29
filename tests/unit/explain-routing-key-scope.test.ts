// GET /v1/explain/routing returns the routing events of one process-wide buffer. An event belongs
// to the API key that sent the request, so an ordinary key must read only its own events.
import { test, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { SignJWT } from "jose";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-explain-scope-"));
process.env.DATA_DIR = dataDir;
process.env.JWT_SECRET = "explain-scope-session-secret";
process.env.API_KEY_SECRET = "explain-scope-key-secret";
process.env.REQUIRE_API_KEY = "true";

const { createApiKey, revokeApiKey } = await import("../../src/lib/db/apiKeys.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const routing = await import("../../open-sse/services/routing/index.ts");
const { createRoutingEvent } = await import("../../open-sse/services/routing/events.ts");
const { GET } = await import("../../src/app/api/v1/explain/routing/route.ts");

after(() => {
  routing.resetRoutingObservability();
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

const cookie = `auth_token=${await new SignJWT({ authenticated: true, sub: "admin" })
  .setProtectedHeader({ alg: "HS256" })
  .setExpirationTime("1h")
  .sign(new TextEncoder().encode(process.env.JWT_SECRET))}`;
const owner = await createApiKey("explain-owner", "test-device", []);
const foreign = await createApiKey("explain-foreign", "test-device", []);
const managed = await createApiKey("explain-managed", "test-device", ["manage"]);
const revoked = await createApiKey("explain-revoked", "test-device", []);
await revokeApiKey(revoked.id);

beforeEach(() => {
  process.env.REQUIRE_API_KEY = "true";
  routing.resetRoutingObservability();
  routing.initRoutingObservability({});
  let n = 0;
  for (const apiKeyId of [owner.id, foreign.id, owner.id, null, foreign.id, owner.id]) {
    routing.emitRoutingEvent(
      createRoutingEvent({
        requestId: `req-${n++}`,
        provider: "openai",
        model: "gpt-4o-mini",
        latencyMs: 10,
        outcome: "success",
        apiKeyId,
      })
    );
  }
});

async function read(headers: Record<string, string>, query = "") {
  const response = await GET(
    new Request(`http://localhost/api/v1/explain/routing${query}`, { headers })
  );
  const body = response.ok
    ? ((await response.json()) as { events: { requestId: string; apiKeyId: string | null }[] })
    : null;
  return { status: response.status, events: body?.events.map((event) => event.requestId) };
}

const ALL = ["req-5", "req-4", "req-3", "req-2", "req-1", "req-0"];

test("an ordinary key reads only its own events", async () => {
  const result = await read({ authorization: `Bearer ${owner.key}` });
  assert.equal(result.status, 200);
  assert.deepEqual(result.events, ["req-5", "req-2", "req-0"]);
});

test("the limit applies to the key's own events", async () => {
  const result = await read({ authorization: `Bearer ${owner.key}` }, "?limit=2");
  assert.deepEqual(result.events, ["req-5", "req-2"]);
});

test("a key with a session cookie stays scoped to the key", async () => {
  const result = await read({ authorization: `Bearer ${foreign.key}`, cookie });
  assert.deepEqual(result.events, ["req-4", "req-1"]);
});

test("a manage-scope key and a dashboard session read all events", async () => {
  assert.deepEqual((await read({ authorization: `Bearer ${managed.key}` })).events, ALL);
  assert.deepEqual((await read({ cookie })).events, ALL);
});

test("an unknown or revoked key cannot fall back to a wider read", async () => {
  for (const key of ["unknown-fixture-key", revoked.key]) {
    assert.equal((await read({ authorization: `Bearer ${key}`, cookie })).status, 401);
  }
  process.env.REQUIRE_API_KEY = "false";
  assert.equal((await read({ authorization: "Bearer unknown-fixture-key" })).status, 401);
});

test("an anonymous read needs REQUIRE_API_KEY=false", async () => {
  assert.equal((await read({})).status, 401);
  process.env.REQUIRE_API_KEY = "false";
  assert.deepEqual((await read({})).events, ALL);
});
