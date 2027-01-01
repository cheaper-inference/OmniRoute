/**
 * A saved credential is sent to the address stored next to it, so an edit that changes the address
 * and keeps the credential asks for an `admin` access token. Everything else on these routes
 * keeps the `write` scope.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createManagementSessionToken } from "../helpers/managementSession.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-saved-address-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.API_KEY_SECRET = "saved-address-api-key-secret";
process.env.STORAGE_ENCRYPTION_KEY = "saved-address-storage-key";
process.env.INITIAL_PASSWORD = "saved-address-password";

const core = await import("../../src/lib/db/core.ts");
const { updateSettings, getProxyForLevel, setProxyConfig } =
  await import("../../src/lib/db/settings.ts");
const { createAccessToken } = await import("../../src/lib/db/accessTokens.ts");
const { createProxy, getProxyById } = await import("../../src/lib/db/proxies.ts");
const { getLogExportDestination } = await import("../../src/lib/db/logExportDestinations.ts");
const { listLogExportDestinationTypes } = await import("../../src/lib/logExport/registry.ts");
const { inferRequiredScope } = await import("../../src/server/authz/accessScopes.ts");
const settingsProxies = await import("../../src/app/api/settings/proxies/route.ts");
const managementProxies = await import("../../src/app/api/v1/management/proxies/route.ts");
const legacyProxy = await import("../../src/app/api/settings/proxy/route.ts");
const destinations = await import("../../src/app/api/log-export/destinations/route.ts");
const destination = await import("../../src/app/api/log-export/destinations/[id]/route.ts");
const qdrant = await import("../../src/app/api/settings/qdrant/route.ts");
const cacheConfig = await import("../../src/app/api/settings/cache-config/route.ts");

await updateSettings({ requireLogin: true });
const tokenHeaders = (scope: string) => ({
  authorization: `Bearer ${createAccessToken({ name: scope, scope }).secret}`,
});
const WRITE = tokenHeaders("write");
const ADMIN = tokenHeaders("admin");
const SESSION = { cookie: `auth_token=${await createManagementSessionToken()}` };

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function request(
  pathname: string,
  method: string,
  headers: Record<string, string>,
  body: unknown
): Request {
  return new Request(`http://localhost${pathname}`, {
    method,
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
}

async function refusedByScope(response: Response) {
  assert.equal(response.status, 403);
  assert.match(await response.text(), /scope 'write' is insufficient; 'admin' required/);
}

async function accepted(response: Response) {
  assert.equal(response.status, 200, await response.clone().text());
}

const LOGIN = { username: "proxy-user", password: "proxy-pass" };

const newProxy = (extra: Record<string, unknown> = LOGIN) =>
  createProxy({ name: "Office", type: "http", host: "proxy.example", port: 3128, ...extra });

const PROXY_ROUTES = [
  ["/api/settings/proxies", settingsProxies.PATCH],
  ["/api/v1/management/proxies", managementProxies.PATCH],
] as const;

for (const [pathname, PATCH] of PROXY_ROUTES) {
  const patch = (headers: Record<string, string>, body: unknown) =>
    PATCH(request(pathname, "PATCH", headers, body));

  test(`${pathname}: a new address with the saved login needs admin`, async () => {
    const { id } = await newProxy();
    for (const change of [
      { host: "other.example" },
      { port: 8080 },
      { host: "other.example", username: LOGIN.username },
      { host: "other.example", password: LOGIN.password },
    ]) {
      await refusedByScope(await patch(WRITE, { id, ...change }));
    }
    const stored = await getProxyById(id, { includeSecrets: true });
    assert.deepEqual([stored?.host, stored?.port], ["proxy.example", 3128]);

    await accepted(await patch(ADMIN, { id, host: "admin.example" }));
    await accepted(await patch(SESSION, { id, host: "session.example" }));
    const moved = await getProxyById(id, { includeSecrets: true });
    assert.deepEqual([moved?.host, moved?.password], ["session.example", LOGIN.password]);
  });

  test(`${pathname}: write keeps the edits that do not carry a saved login elsewhere`, async () => {
    const { id } = await newProxy();
    await accepted(await patch(WRITE, { id, name: "Renamed", host: "Proxy.example ", port: 3128 }));
    await accepted(await patch(WRITE, { id, host: "resent.example", ...LOGIN }));
    await accepted(await patch(WRITE, { id, host: "cleared.example", username: "", password: "" }));

    const open = await newProxy({});
    await accepted(await patch(WRITE, { id: open.id, host: "open.example" }));
  });

  test(`${pathname}: a relay keeps its token, so its new address needs admin`, async () => {
    const notes = JSON.stringify({ relayAuth: "relay-token" });
    const { id } = await newProxy({ type: "vercel", port: 443, notes });
    await refusedByScope(await patch(WRITE, { id, host: "other.example", ...LOGIN }));
    await accepted(await patch(WRITE, { id, notes: "Moved to the new team" }));
    await accepted(await patch(ADMIN, { id, host: "other.example" }));
  });
}

test("/api/settings/proxy: a new address with the saved login needs admin", async () => {
  const entry = { type: "http", host: "legacy.example", port: "8080" };
  const saved = { ...entry, username: "***", password: "***" };
  const put = (headers: Record<string, string>, body: unknown) =>
    legacyProxy.PUT(request("/api/settings/proxy", "PUT", headers, body));
  const seed = () =>
    setProxyConfig({
      global: { ...entry, ...LOGIN },
      providers: { openai: `http://${LOGIN.username}:${LOGIN.password}@legacy.example:8080` },
    });

  await seed();
  for (const body of [
    { level: "global", proxy: { ...saved, host: "other.example" } },
    { level: "provider", id: "openai", proxy: { ...saved, port: "9090" } },
    { level: "global", proxy: { ...saved, port: undefined } },
    { global: { ...entry, host: "other.example", password: "***" } },
    { providers: { openai: { ...saved, host: "other.example" } } },
  ]) {
    await refusedByScope(await put(WRITE, body));
  }
  assert.deepEqual(await getProxyForLevel("global"), { ...entry, ...LOGIN });

  await accepted(await put(WRITE, { level: "global", proxy: { ...saved, type: "https" } }));
  await accepted(
    await put(WRITE, { level: "global", proxy: { ...entry, host: "resent.example", ...LOGIN } })
  );
  await seed();
  await accepted(await put(ADMIN, { providers: { openai: { ...saved, host: "other.example" } } }));
  const moved = (await getProxyForLevel("provider", "openai")) as Record<string, unknown>;
  assert.deepEqual([moved.host, moved.password], ["other.example", LOGIN.password]);
});

test("/api/log-export/destinations: a new endpoint with the saved headers needs admin", async () => {
  const endpoint = "https://traces.example/v1/traces";
  const other = "https://other.example/v1/traces";
  const create = async (config: Record<string, unknown>) => {
    const response = await destinations.POST(
      request("/api/log-export/destinations", "POST", ADMIN, {
        name: "Traces",
        type: "otlp-http",
        config,
      })
    );
    const body = (await response.json()) as { destination: { id: string } };
    return body.destination.id;
  };
  const put = (headers: Record<string, string>, id: string, config: Record<string, unknown>) =>
    destination.PUT(request(`/api/log-export/destinations/${id}`, "PUT", headers, { config }), {
      params: Promise.resolve({ id }),
    });
  const endpointOf = (id: string) => getLogExportDestination(id)?.config.endpoint;

  const id = await create({ endpoint, headers: { authorization: "Bearer saved" } });
  await refusedByScope(await put(WRITE, id, { endpoint: other }));
  await refusedByScope(await put(WRITE, id, { endpoint: other, headers: "__stored__" }));
  // These routes ask for a credential with login disabled too, so the scope counts there as well.
  await updateSettings({ requireLogin: false });
  await refusedByScope(await put(WRITE, id, { endpoint: other }));
  await updateSettings({ requireLogin: true });
  assert.equal(endpointOf(id), endpoint);

  await accepted(await put(WRITE, id, { endpoint, serviceName: "renamed" }));
  await accepted(
    await put(WRITE, id, { endpoint: other, headers: { authorization: "Bearer new" } })
  );
  await accepted(await put(ADMIN, id, { endpoint }));
  assert.equal(endpointOf(id), endpoint);

  const open = await create({ endpoint });
  await accepted(await put(WRITE, open, { endpoint: other }));
});

test("every log export type with secrets says where they are sent", () => {
  const fixedAddress = new Set(["bigquery"]);
  for (const type of listLogExportDestinationTypes()) {
    if (type.secretFields.length === 0 || fixedAddress.has(type.id)) continue;
    assert.ok(
      type.delivery,
      `${type.id}: declare \`delivery\`, or add it here if its address is fixed`
    );
  }
});

test("settings that hold an address and its key take no access token", async () => {
  // They live in one settings row, so the table check below does not see them.
  for (const [pathname, PUT] of [
    ["/api/settings/qdrant", qdrant.PUT],
    ["/api/settings/cache-config", cacheConfig.PUT],
  ] as const) {
    for (const headers of [WRITE, ADMIN]) {
      const response = await PUT(
        request(pathname, "PUT", headers, {}) as Parameters<typeof PUT>[0]
      );
      assert.equal(response.status, 401, pathname);
    }
  }
});

/** Why an edit of the table cannot send a saved credential to a new address with `write`. */
const TABLES: Record<string, { admin: string } | { why: string }> = {
  provider_nodes: { admin: "/api/provider-nodes/id" },
  proxy_registry: { why: "the handler asks for admin on a new address (tests above)" },
  webhooks: { why: "the secret signs the payload and is never sent" },
  community_servers: { why: "a server is added with its key and never edited" },
  cloud_agent_credentials: { why: "every save carries the key again" },
  api_key_context_sources: { why: "no route writes it" },
  proxy_subscriptions: { why: "the control address is limited to hosts the operator allows" },
  invite_tokens: { why: "the token is stored as a hash and its address is never edited" },
};

test("every table with an address next to a credential is classified", () => {
  const address = /(^|_)(url|host|endpoint|address)$/;
  const credential = /(^|_)(api_key|token|secret|password|headers)(_(enc|encrypted|json|hash))?$/;
  const db = core.getDbInstance();
  const names = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all() as {
    name: string;
  }[];
  const found = names
    .map(({ name }) => name)
    .filter((name) => {
      const columns = db.prepare("SELECT name FROM pragma_table_info(?)").all(name) as {
        name: string;
      }[];
      return [address, credential].every((kind) =>
        columns.some((column) => kind.test(column.name))
      );
    });
  assert.deepEqual(found.sort(), Object.keys(TABLES).sort());

  for (const [table, entry] of Object.entries(TABLES)) {
    if ("admin" in entry) assert.equal(inferRequiredScope("PUT", entry.admin), "admin", table);
  }
});
