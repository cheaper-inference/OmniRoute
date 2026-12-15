// @vitest-environment node
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { beforeEach, afterEach, expect, it, vi } from "vitest";

const mock = vi.hoisted(() => ({ session: vi.fn(), db: vi.fn(), log: vi.fn() }));
vi.mock("next/headers", () => ({ cookies: async () => ({ get: () => ({ value: "signed-in" }) }) }));
vi.mock("@/shared/utils/dashboardSessionToken", () => ({
  getDashboardJwtSecret: () => new Uint8Array(32),
  verifyDashboardSessionToken: mock.session,
  DASHBOARD_SESSION_COOKIE: "session",
}));
vi.mock("@/lib/db/core", () => ({ getDbInstance: mock.db }));
vi.mock("@/lib/db/encryption", () => ({ decrypt: (value: string) => value }));
vi.mock("@/shared/utils/logger", () => ({
  createLogger: () => ({ warn: mock.log, error: mock.log, debug: mock.log }),
}));
const { GET } = await import("@/app/api/playground/queue-scope/route");
const { queueDispatch } = await import("@/lib/playground/accountBinding");
const read = (provider = "cx") =>
  GET(new Request("http://localhost/api/playground/queue-scope?provider=" + provider));
const pin = "x-omniroute-playground-account";
function request(binding: string, session = "signed-in") {
  return new Request("http://localhost/api/v1/chat/completions", {
    headers: { [pin]: binding, cookie: "session=" + session },
  });
}
let db: DatabaseSync;
const migration = readFileSync(
  "src/lib/db/migrations/20261212213853_playground_connection_revisions.sql",
  "utf8"
);
beforeEach(() => {
  vi.clearAllMocks();
  mock.session.mockImplementation(async (token) => (token === "signed-in" ? { jti: "one" } : null));
  db = new DatabaseSync(":memory:");
  mock.db.mockReturnValue(db);
  db.exec(`
 CREATE TABLE provider_connections(
 id TEXT PRIMARY KEY,provider TEXT,name TEXT,email TEXT,project_id TEXT,priority INTEGER,
 updated_at TEXT,auth_type TEXT,is_active INTEGER DEFAULT 1,test_status TEXT,
 rate_limited_until TEXT,api_key TEXT,access_token TEXT,refresh_token TEXT,id_token TEXT,provider_specific_data TEXT);
 CREATE TABLE codex_connection_fences(connection_id TEXT PRIMARY KEY,owner_epoch TEXT,credential_revision INTEGER);
 INSERT INTO provider_connections(id,provider,name,email,auth_type,access_token) VALUES('selected','codex','Work','private@example.org','oauth','synthetic-code');
 INSERT INTO codex_connection_fences VALUES('selected','first-owner',0);
 INSERT INTO provider_connections(id,provider,name,auth_type,api_key) VALUES('other','openai','API','apikey','synthetic-fixture');
 `);
  db.exec(migration);
});
afterEach(() => db.close());
it("requires a verified dashboard before reading any accounts", async () => {
  mock.session.mockResolvedValue(null);
  const result = await read();
  expect(result.status).toBe(401);
  expect(result.headers.get("cache-control")).toContain("no-store");
  expect(mock.db).not.toHaveBeenCalled();
});
it("reads the Codex OAuth owner and revision without returning credentials, contact data or internal epochs", async () => {
  db.exec(
    "INSERT INTO provider_connections(id,provider,name,auth_type) VALUES('ignored','codex','Key','apikey')"
  );
  const first = await (await read()).json();
  expect(first.provider).toBe("codex");
  expect(first.accounts).toHaveLength(1);
  expect(first.accounts[0].available).toBe(true);
  expect(JSON.stringify([first, mock.log.mock.calls])).not.toMatch(
    /private@example|synthetic-code|first-owner/
  );
  mock.session.mockResolvedValue({ jti: "two" });
  const second = await (await read()).json();
  expect(second.ownerId).not.toBe(first.ownerId);
  expect(second.accounts[0].accountId).not.toBe(first.accounts[0].accountId);
});
it("keeps a verified login through renewal and isolates other logins", async () => {
  mock.session.mockResolvedValue({ jti: "before", inboxScope: "lineage" });
  const initial = await (await read()).json();
  const check = () => queueDispatch(request(initial.accounts[0].accountId), "selected");
  mock.session.mockResolvedValue({ jti: "after", inboxScope: "lineage" });
  expect(await (await read()).json()).toEqual(initial);
  expect(await check()).toHaveProperty("accepts");
  mock.session.mockResolvedValue({ jti: "other", inboxScope: "new-login" });
  expect(await check()).toMatchObject({ status: 409 });
  mock.session.mockResolvedValue({ jti: "other", inboxScope: " " });
  expect(await check()).toMatchObject({ status: 409 });
});
it("omits unbound rows and blocks a cooldown without changing the account", async () => {
  const original = (await (await read()).json()).accounts[0];
  db.exec("UPDATE provider_connections SET rate_limited_until='2099-01-01T00:00:00Z'");
  expect((await (await read()).json()).accounts[0]).toEqual({ ...original, available: false });
  db.exec("DELETE FROM codex_connection_fences");
  expect((await (await read()).json()).accounts).toEqual([]);
});
it.each(["owner_epoch='other-owner'", "credential_revision=1"])(
  "stops a Codex dispatch after a concurrent %s change",
  async (set) => {
    const binding = (await (await read()).json()).accounts[0].accountId;
    const req = request(binding);
    const guard = await queueDispatch(req, "selected");
    if (!guard || guard instanceof Response) throw Error("Failed to authorize fixture");
    expect(req.headers.has(pin)).toBe(false);
    const attempt = {
      connectionId: "selected",
      email: "private@example.org",
      accessToken: "synthetic-code",
    };
    const prior = vi.fn();
    const before = guard.beforeAttempt("codex", prior);
    before(attempt);
    expect(prior).toHaveBeenCalledOnce();
    db.exec("UPDATE codex_connection_fences SET " + set);
    expect(guard.accepts("codex", attempt)).toBe(false);
    expect(() => before(attempt)).toThrow(/account changed/);
    expect(prior).toHaveBeenCalledOnce();
    expect(await queueDispatch(request(binding), "selected")).toMatchObject({ status: 409 });
  }
);
it("rejects another principal, provider, fallback account, credential or missing connection", async () => {
  const binding = (await (await read()).json()).accounts[0].accountId;
  const guard = await queueDispatch(request(binding), "selected");
  if (!guard || guard instanceof Response) throw Error("Failed to authorize fixture");
  const attempt = {
    connectionId: "selected",
    email: "private@example.org",
    accessToken: "synthetic-code",
  };
  expect(guard.accepts("codex", attempt)).toBe(true);
  expect(guard.accepts("codex", { ...attempt, email: "other@example.org" })).toBe(false);
  expect(
    guard.accepts("codex", { ...attempt, providerSpecificData: { chatgptUserId: "other" } })
  ).toBe(false);
  expect(guard.accepts("openai", attempt)).toBe(false);
  expect(guard.accepts("codex", { ...attempt, connectionId: "other" })).toBe(false);
  expect(guard.accepts("codex", { ...attempt, accessToken: "changed" })).toBe(false);
  expect(await queueDispatch(request(binding, "signed-out"), "selected")).toMatchObject({
    status: 409,
  });
  expect(await queueDispatch(request(binding), "other")).toMatchObject({ status: 409 });
  expect(await queueDispatch(request(binding), null)).toMatchObject({ status: 409 });
  mock.session.mockResolvedValue({ jti: "changed" });
  expect(await queueDispatch(request(binding), "selected")).toMatchObject({ status: 409 });
  expect(await queueDispatch(new Request("http://localhost"), "selected")).toBeNull();
});
it("upgrades existing API connections and leaves revisions stable on metadata edits and migration replay", async () => {
  const accounts = async () => (await (await read("openai")).json()).accounts;
  const first = (await accounts())[0].accountId;
  const guard = await queueDispatch(request(first), "other");
  if (!guard || guard instanceof Response) throw Error("Failed to authorize fixture");
  const attempt = { connectionId: "other", apiKey: "synthetic-fixture" };
  expect(guard.accepts("openai", attempt)).toBe(true);
  db.exec(migration);
  db.exec(
    "UPDATE provider_connections SET name='Renamed',priority=5,provider_specific_data='{\"apiKeyHealth\":{}}' WHERE id='other'"
  );
  expect((await accounts())[0].accountId).toBe(first);
  db.exec("UPDATE provider_connections SET api_key='new-owner' WHERE id='other'");
  expect(guard.accepts("openai", attempt)).toBe(false);
  expect(guard.accepts("openai", { ...attempt, apiKey: "new-owner" })).toBe(false);
  const second = (await accounts())[0].accountId;
  expect(second).not.toBe(first);
  expect(await queueDispatch(request(first), "other")).toMatchObject({ status: 409 });
  db.exec("DELETE FROM provider_connections WHERE id='other'");
  db.exec(
    "INSERT INTO provider_connections(id,provider,name,auth_type,api_key) VALUES('other','openai','Renewed','apikey','new-owner')"
  );
  expect((await accounts())[0].accountId).not.toBe(second);
  expect(JSON.stringify([await accounts(), mock.log.mock.calls])).not.toMatch(
    /synthetic-fixture|new-owner/
  );
});
