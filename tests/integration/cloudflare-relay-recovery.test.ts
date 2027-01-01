import vm from "node:vm";
import { proxyFetch, runWithProxyContext } from "../../open-sse/utils/proxyFetch.ts";
import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import {
  Headers as UndiciHeaders,
  MockAgent,
  getGlobalDispatcher,
  setGlobalDispatcher,
} from "undici";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";
import { getDbInstance, resetDbInstance } from "../../src/lib/db/core.ts";
import { encrypt } from "../../src/lib/db/encryption.ts";
import {
  addProxyToScopePool,
  assignProxyToScope,
  createProxy,
  deleteProxyById,
  resolveProxyForScopeFromRegistry,
  extractRelayAuth,
  getProxyById,
  getScopeProxyPool,
  listProxies,
  updateProxy,
} from "../../src/lib/db/proxies.ts";
import { POST as deploy } from "../../src/app/api/settings/proxy/cloudflare-deploy/route.ts";

const originalKey = process.env.STORAGE_ENCRYPTION_KEY;
process.env.STORAGE_ENCRYPTION_KEY = "deployment-test-storage";
const accountId = "a".repeat(32);
const apiToken = "fixture-management-input-only";
const previous = "fixture-opaque.value=";
const base = "http://localhost/api/settings/proxy/cloudflare-deploy";
const get = (id: string) => getProxyById(id, { includeSecrets: true });
test.after(() => {
  resetDbInstance();
  if (originalKey === undefined) delete process.env.STORAGE_ENCRYPTION_KEY;
  else process.env.STORAGE_ENCRYPTION_KEY = originalKey;
});

async function fixture(t: TestContext, projectName: string) {
  const host = projectName + ".custom.example";
  const defaultHost = projectName + ".fixture.workers.dev";
  const state = {
    existing: true,
    domain: true,
    verified: true,
    upload: "ok",
    subdomain: true,
    mutations: 0,
    lookups: 0,
    checks: 0,
    uploaded: [] as string[],
    uploads: [] as string[],
    preflight: undefined as (() => Promise<void>) | undefined,
    barrier: undefined as (() => Promise<void>) | undefined,
  };
  const original = getGlobalDispatcher();
  const network = new MockAgent();
  network.disableNetConnect();
  setGlobalDispatcher(network);
  t.after(async () => {
    setGlobalDispatcher(original);
    await network.close();
  });
  for (const endpoint of [host, defaultHost]) {
    network
      .get("https://" + endpoint)
      .intercept({ path: "/", method: "GET" })
      .reply(({ headers }) => {
        state.checks++;
        const h = new UndiciHeaders(headers);
        const nonce = h.get("x-omniroute-relay-check");
        const valid =
          nonce &&
          h.get("x-relay-auth") === state.uploaded.at(-1) &&
          !h.has("x-relay-target") &&
          !h.has("authorization") &&
          state.verified;
        return {
          statusCode: valid ? 204 : 401,
          data: "",
          responseOptions: { headers: { "x-omniroute-relay-check": nonce ?? "" } },
        };
      })
      .persist();
  }
  t.mock.method(globalThis, "fetch", async (input: unknown, init: RequestInit = {}) => {
    const url = new URL(String(input));
    assert.equal(url.hostname, "api.cloudflare.com");
    assert.equal(new Headers(init.headers).get("authorization"), "Bearer " + apiToken);
    assert.equal(url.pathname.includes("/accounts/" + accountId + "/workers/"), true);
    if (init.method === "PUT") {
      state.mutations++;
      const upload = String(init.body);
      state.uploads.push(upload);
      const metadata = upload.match(/name="metadata"[^]*?\r\n\r\n([^\r\n]+)/)?.[1];
      const secret = JSON.parse(metadata ?? "{}").bindings?.find(
        (b: { type: string }) => b.type === "secret_text"
      )?.text;
      if (typeof secret === "string") state.uploaded.push(secret);
      if (state.barrier) await state.barrier();
      if (state.upload === "reject")
        return Response.json({ errors: [{ message: apiToken + " " + previous }] }, { status: 400 });
      state.existing = true;
      if (state.upload === "uncertain") throw new Error("connection lost " + apiToken);
      return Response.json({ success: true, result: { id: projectName } });
    }
    if (init.method === "POST") {
      state.mutations++;
      return Response.json(
        { success: state.subdomain, result: { enabled: state.subdomain } },
        { status: state.subdomain ? 200 : 500 }
      );
    }
    if (state.preflight) await state.preflight();
    if (url.pathname.endsWith("/domains"))
      return Response.json({
        success: true,
        result: [
          {
            hostname: host,
            service: state.domain ? projectName : "another-worker",
            environment: "production",
            enabled: true,
          },
        ],
      });
    if (url.pathname.endsWith("/workers/subdomain")) {
      state.lookups++;
      return Response.json({ success: true, result: { subdomain: "fixture" } });
    }
    if (url.pathname.endsWith("/settings"))
      return state.existing
        ? Response.json({ success: true, result: {} })
        : Response.json({ success: false, errors: [{ code: 10007 }] }, { status: 404 });
    throw new Error("Unexpected management call");
  });
  const call = async (extra: Record<string, unknown> = {}) => {
    const result = await deploy(
      await makeManagementSessionRequest(base, {
        method: "POST",
        body: { projectName, accountId, apiToken, ...extra },
      })
    );
    const raw = await result.text();
    for (const value of [apiToken, previous, "enc:v1:", ...state.uploaded])
      assert.ok(!raw.includes(value), "private deployment field escaped");
    return { status: result.status, body: JSON.parse(raw) };
  };
  const seed = async (
    notes: string | null = JSON.stringify({ relayAuthEnc: encrypt(previous), userNotes: "keep" })
  ) => {
    const proxy = await createProxy({
      type: "cloudflare",
      host,
      name: "Operator name",
      port: 443,
      status: "active",
      region: "eu",
      source: "cloudflare-relay",
      notes,
    });
    assert.ok(proxy);
    return proxy.id;
  };
  return { state, call, seed, host, defaultHost };
}

test("a custom domain is verified, bound and redeployed without changing row or pool", async (t) => {
  const { state, call, seed, host } = await fixture(t, "keep-row");
  const proxyId = await seed();
  const other = await createProxy({
    name: "second",
    type: "http",
    host: "second.example",
    port: 8080,
  });
  await assignProxyToScope("provider", "keep", other!.id);
  await addProxyToScopePool("provider", "keep", proxyId);
  const before = await getScopeProxyPool("provider", "keep");
  const initial = await get(proxyId);
  for (let i = 0; i < 2; i++) {
    const { status, body } = await call({ proxyId });
    assert.equal(status, 200);
    assert.equal(body.poolProxyId, proxyId);
    assert.equal(body.relayUrl, "https://" + host);
    assert.equal(body.verified, true);
  }
  const saved = await get(proxyId);
  assert.equal(saved?.notes, initial?.notes);
  assert.equal(saved?.region, "eu");
  assert.equal(saved?.name, "Operator name");
  assert.equal(saved?.host, host);
  assert.deepEqual(await getScopeProxyPool("provider", "keep"), before);
  assert.equal(state.lookups, 0);
  assert.equal(state.checks, 2);
  assert.deepEqual(state.uploaded, [previous, previous]);
  assert.equal((await call()).status, 409);
  assert.equal(state.mutations, 2);
});

test("wrong target, existing remote script and an ambiguous legacy pair never trigger blind uploads", async (t) => {
  const { state, call, seed } = await fixture(t, "verify-owner");
  const proxyId = await seed();
  await seed();
  state.domain = false;
  assert.equal((await call({ proxyId })).status, 409);
  assert.equal((await call({ proxyId: "unknown" })).status, 404);
  assert.equal((await call()).status, 409);
  assert.equal(state.mutations, 0);
  state.domain = true;
  assert.equal((await call({ proxyId })).status, 200);
  assert.equal(state.mutations, 1);
});

test("failed credential storage precedes all remote writes", async (t) => {
  const { state, seed, call } = await fixture(t, "store-refused");
  const proxyId = await seed(null);
  const db = getDbInstance();
  db.exec(
    "CREATE TEMP TRIGGER refuse_pending BEFORE INSERT ON proxy_relay_deployments BEGIN SELECT RAISE(ABORT,'simulated write failure'); END"
  );
  try {
    assert.equal((await call({ proxyId, replaceAuth: true })).status, 500);
    assert.equal(state.mutations, 0);
  } finally {
    db.exec("DROP TRIGGER refuse_pending");
  }
});

test("a rejected upload retains the active credential and a protected, reusable pending operation", async (t) => {
  const { state, call, seed } = await fixture(t, "reject-upload");
  const proxyId = await seed();
  const original = (await get(proxyId))!.notes;
  state.upload = "reject";
  const rejected = await call({ proxyId, replaceAuth: true });
  assert.equal(rejected.status, 400);
  assert.equal((await get(proxyId))?.notes, original);
  assert.ok(state.uploaded[0] && state.uploaded[0] !== previous);
  const pending = getDbInstance()
    .prepare("SELECT pending_auth FROM proxy_relay_deployments WHERE proxy_id=?")
    .get(proxyId) as { pending_auth: string };
  assert.ok(pending.pending_auth.includes("enc:v1:"));
  assert.ok(!pending.pending_auth.includes(state.uploaded[0]));
  assert.ok(!JSON.stringify(await listProxies()).includes(state.uploaded[0]));
  state.upload = "ok";
  assert.equal((await call({ proxyId })).status, 200);
  assert.equal(state.uploaded[0], state.uploaded[1]);
  assert.equal(extractRelayAuth((await get(proxyId))?.notes), state.uploaded[0]);
});

test("a failed promotion after upload can be resumed after reopening the DB", async (t) => {
  const { state, call, seed } = await fixture(t, "failed-promotion");
  const proxyId = await seed();
  const db = getDbInstance();
  db.exec(
    "CREATE TEMP TRIGGER interrupt_promotion BEFORE UPDATE OF notes ON proxy_registry BEGIN SELECT RAISE(ABORT,'interrupted'); END"
  );
  try {
    const failed = await call({ proxyId, replaceAuth: true });
    assert.equal(failed.status, 500);
    assert.equal(failed.body.error.details.pending, true);
    assert.equal(extractRelayAuth((await get(proxyId))?.notes), previous);
  } finally {
    db.exec("DROP TRIGGER interrupt_promotion");
  }
  resetDbInstance();
  assert.equal((await call({ proxyId })).status, 200);
  assert.equal(state.uploaded[0], state.uploaded[1]);
  assert.equal(extractRelayAuth((await get(proxyId))?.notes), state.uploaded[0]);
});

test("uncertain outcome and a failed self-check retain one operation across restart", async (t) => {
  const { state, call, seed } = await fixture(t, "retry-operation");
  const proxyId = await seed(null);
  state.upload = "uncertain";
  const failed = await call({ proxyId, replaceAuth: true });
  assert.equal(failed.status, 502);
  assert.ok(failed.body.error.details.operationId);
  resetDbInstance();
  state.upload = "ok";
  state.verified = false;
  const retry = await call({ proxyId });
  assert.equal(retry.status, 502);
  assert.equal(retry.body.error.details.operationId, failed.body.error.details.operationId);
  assert.equal((await get(proxyId))?.notes, null);
  state.verified = true;
  assert.equal((await call({ proxyId })).status, 200);
  assert.equal(new Set(state.uploaded).size, 1);
  assert.equal(state.uploaded.length, 3);
  assert.equal(extractRelayAuth((await get(proxyId))?.notes), state.uploaded[0]);
});

test("fresh deployment verifies before insertion and safely resumes a subdomain failure", async (t) => {
  const { state, call, defaultHost } = await fixture(t, "fresh-deploy");
  state.existing = false;
  state.subdomain = false;
  const first = await call();
  assert.equal(first.status, 502);
  assert.equal((await listProxies()).items.filter((row) => row.host === defaultHost).length, 0);
  state.subdomain = true;
  const { body, status } = await call();
  assert.equal(status, 200);
  const created = await get(body.poolProxyId);
  assert.equal(created?.host, defaultHost);
  assert.equal(state.uploaded[0], state.uploaded[1]);
  assert.equal(extractRelayAuth(created?.notes), state.uploaded[0]);
  assert.equal((await call()).status, 409);
  assert.equal((await listProxies()).items.filter((row) => row.host === defaultHost).length, 1);
});

test(
  "overlapping attempts cannot issue competing credentials or overwrite a concurrent edit",
  { timeout: 15000 },
  async (t) => {
    const { state, call, seed } = await fixture(t, "concurrent-deploy");
    const proxyId = await seed();
    const started = Promise.withResolvers<void>();
    const finish = Promise.withResolvers<void>();
    state.barrier = async () => {
      started.resolve();
      await finish.promise;
    };
    const first = call({ proxyId, replaceAuth: true });
    await started.promise;
    try {
      const competing = await call({ proxyId, replaceAuth: true });
      assert.equal(competing.status, 409);
      assert.equal(state.mutations, 1);
      await updateProxy(proxyId, { region: "new", notes: "operator update" });
    } finally {
      finish.resolve();
    }
    assert.equal((await first).status, 200);
    const row = await get(proxyId);
    assert.equal(row?.region, "new");
    assert.equal(JSON.parse(row!.notes!).userNotes, "operator update");
    assert.equal(extractRelayAuth(row?.notes), state.uploaded[0]);
  }
);

test(
  "a delayed preflight cannot start a second rotation after a competing promotion",
  { timeout: 15000 },
  async (t) => {
    const { state, call, seed } = await fixture(t, "delayed-preflight");
    const proxyId = await seed();
    const started = Promise.withResolvers<void>();
    const finish = Promise.withResolvers<void>();
    state.preflight = async () => {
      state.preflight = undefined;
      started.resolve();
      await finish.promise;
    };
    const stale = call({ proxyId, replaceAuth: true });
    await started.promise;
    try {
      assert.equal((await call({ proxyId, replaceAuth: true })).status, 200);
    } finally {
      finish.resolve();
    }
    assert.equal((await stale).status, 409);
    assert.equal(state.mutations, 1);
    assert.equal(extractRelayAuth((await get(proxyId))?.notes), state.uploaded[0]);
  }
);

test(
  "an expired lease never promotes or releases the next owner's claim",
  { timeout: 15000 },
  async (t) => {
    const { state, call, seed } = await fixture(t, "expired-lease");
    const proxyId = await seed();
    const started = Promise.withResolvers<void>();
    const finish = Promise.withResolvers<void>();
    state.barrier = async () => {
      state.barrier = undefined;
      started.resolve();
      await finish.promise;
    };
    const stale = call({ proxyId, replaceAuth: true });
    await started.promise;
    try {
      getDbInstance()
        .prepare("UPDATE proxy_relay_deployments SET lease_until=0 WHERE proxy_id=?")
        .run(proxyId);
      assert.equal((await call({ proxyId, replaceAuth: true })).status, 200);
    } finally {
      finish.resolve();
    }
    assert.equal((await stale).status, 409);
    assert.equal(state.uploaded.length, 2);
    assert.equal(state.uploaded[0], state.uploaded[1]);
    assert.equal(extractRelayAuth((await get(proxyId))?.notes), state.uploaded[0]);
  }
);

test("recovery refuses oversized or malformed private metadata before upload", async (t) => {
  const { state, call, seed } = await fixture(t, "preserve-metadata");
  const proxyId = await seed(null);
  const db = getDbInstance();
  for (const notes of [JSON.stringify({ extra: "x".repeat(950) }), '{"relayAuth":"***","other":']) {
    db.prepare("UPDATE proxy_registry SET notes=? WHERE id=?").run(notes, proxyId);
    const result = await call({ proxyId, replaceAuth: true });
    assert.equal(result.status, 400);
    assert.equal((await get(proxyId))?.notes, notes);
    assert.equal(state.mutations, 0);
  }
});

test("unreadable pending credentials block a retry before any new mutation", async (t) => {
  const { state, call, seed } = await fixture(t, "pending-unreadable");
  const proxyId = await seed();
  state.upload = "uncertain";
  assert.equal((await call({ proxyId, replaceAuth: true })).status, 502);
  assert.equal(state.mutations, 1);
  const pending = getDbInstance()
    .prepare("SELECT pending_auth FROM proxy_relay_deployments WHERE proxy_id=?")
    .get(proxyId) as { pending_auth: string };
  const original = JSON.parse(pending.pending_auth).relayAuthEnc;
  const corrupt = original.slice(0, -1) + (original.endsWith("a") ? "b" : "a");
  getDbInstance()
    .prepare("UPDATE proxy_relay_deployments SET pending_auth=? WHERE proxy_id=?")
    .run(JSON.stringify({ relayAuthEnc: corrupt }), proxyId);
  assert.equal((await call({ proxyId, replaceAuth: true })).status, 409);
  assert.equal(state.mutations, 1);
  assert.equal(extractRelayAuth((await get(proxyId))?.notes), previous);
});

test("a force delete during interrupted recovery keeps assignments and the same pending operation", async (t) => {
  const { state, call, seed } = await fixture(t, "pending-assigned");
  const proxyId = await seed();
  await assignProxyToScope("provider", "pending", proxyId);
  const before = await getScopeProxyPool("provider", "pending");
  state.upload = "uncertain";
  assert.equal((await call({ proxyId, replaceAuth: true })).status, 502);
  await assert.rejects(deleteProxyById(proxyId, { force: true }), { status: 409 });
  assert.deepEqual(await getScopeProxyPool("provider", "pending"), before);
  state.upload = "ok";
  assert.equal((await call({ proxyId })).status, 200);
  assert.equal(state.uploaded[0], state.uploaded[1]);
});

test("explicit abandonment deletes an interrupted local relay only after its lease ends", async (t) => {
  const { state, call, seed } = await fixture(t, "abandon-pending");
  const proxyId = await seed();
  state.upload = "uncertain";
  assert.equal((await call({ proxyId, replaceAuth: true })).status, 502);
  const db = getDbInstance();
  db.prepare("UPDATE proxy_relay_deployments SET lease_until=? WHERE proxy_id=?").run(Date.now() + 60_000, proxyId);
  await assert.rejects(deleteProxyById(proxyId, { force: true, abandonPending: true }), { status: 409 });
  db.prepare("UPDATE proxy_relay_deployments SET lease_until=0 WHERE proxy_id=?").run(proxyId);
  await assert.rejects(deleteProxyById(proxyId, { force: true }), { status: 409 });
  const mutations = state.mutations;
  assert.equal(await deleteProxyById(proxyId, { force: true, abandonPending: true }), true);
  assert.equal(await get(proxyId), null);
  assert.equal(db.prepare("SELECT 1 FROM proxy_relay_deployments WHERE proxy_id=?").get(proxyId), undefined);
  assert.equal(state.mutations, mutations);
});

test("the saved route reaches the actual uploaded Worker after recovering a damaged entry", async (t) => {
  const { state, call, seed, host } = await fixture(t, "recover-routed");
  const proxyId = await seed(null);
  getDbInstance()
    .prepare("UPDATE proxy_registry SET notes=? WHERE id=?")
    .run(JSON.stringify({ relayAuthEnc: "***", userNotes: "keep", retained: 1 }), proxyId);
  await assignProxyToScope("provider", "recovered", proxyId);
  assert.equal((await call({ proxyId })).status, 409);
  assert.equal(state.mutations, 0);
  const result = await call({ proxyId, replaceAuth: true });
  assert.equal(result.status, 200);
  assert.equal(result.body.poolProxyId, proxyId);
  resetDbInstance();
  const route = await resolveProxyForScopeFromRegistry("provider", "recovered");
  assert.equal(route?.proxy?.host, host);
  const stored = JSON.parse((await get(proxyId))!.notes!);
  assert.equal(stored.userNotes, "keep");
  assert.equal(stored.retained, 1);
  assert.equal(stored.relayAuth, undefined);
  assert.ok(stored.relayAuthEnc.startsWith("enc:v1:"));
  const script = state.uploads[0].match(
    /name="index\.js"[^]*?\r\n\r\n([^]*?)\r\n------OmniRouteCFWorker/
  )?.[1];
  assert.ok(script && !script.includes(state.uploaded[0]));
  const worker = vm.runInNewContext(script + "\nhandleRelay", {
    URL,
    Headers,
    Request,
    Response,
    addEventListener: () => {},
    OMNIROUTE_RELAY_AUTH: state.uploaded[0],
    fetch: async (target: string, init: RequestInit) => {
      assert.equal(String(target), "https://provider.example/echo");
      assert.equal(new Headers(init.headers).has("x-relay-auth"), false);
      return new Response("delivered");
    },
  }) as (req: Request) => Promise<Response>;
  const response = await runWithProxyContext(route!.proxy, () =>
    proxyFetch(
      "https://provider.example/echo",
      { method: "POST", body: "{}" },
      {
        recordTraffic: () => {},
        undiciFetch: async (url, init) => {
          assert.equal(String(url), "https://" + host);
          return worker(new Request(String(url), init as RequestInit));
        },
      }
    )
  );
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "delivered");
});

test("a completed deployment is removed with its row even without foreign key cascades", async (t) => {
  const { state, call, seed } = await fixture(t, "remove-completed");
  const proxyId = await seed();
  assert.equal((await call({ proxyId })).status, 200);
  const db = getDbInstance();
  const previous = db.pragma("foreign_keys", { simple: true });
  db.pragma("foreign_keys=OFF");
  try {
    assert.equal(await deleteProxyById(proxyId), true);
    const row = db.prepare("SELECT 1 FROM proxy_relay_deployments WHERE proxy_id=?").get(proxyId);
    assert.ok(!row);
    state.existing = false;
    const fresh = await call();
    assert.equal(fresh.status, 200);
    assert.notEqual(fresh.body.poolProxyId, proxyId);
  } finally {
    db.pragma(previous ? "foreign_keys=ON" : "foreign_keys=OFF");
  }
});

test("an unavailable storage key blocks remote writes for an encrypted record", async (t) => {
  const { state, seed, call } = await fixture(t, "key-unavailable");
  const proxyId = await seed();
  const initial = (await get(proxyId))!.notes;
  const key = process.env.STORAGE_ENCRYPTION_KEY!;
  try {
    delete process.env.STORAGE_ENCRYPTION_KEY;
    assert.equal((await call({ proxyId, replaceAuth: true })).status, 409);
    assert.equal(state.mutations, 0);
    assert.equal((await get(proxyId))?.notes, initial);
  } finally {
    process.env.STORAGE_ENCRYPTION_KEY = key;
  }
});

test(
  "an endpoint change during upload leaves the verified credential pending for the new endpoint",
  { timeout: 15000 },
  async (t) => {
    const { state, call, seed, defaultHost } = await fixture(t, "changed-host");
    const proxyId = await seed();
    const started = Promise.withResolvers<void>();
    const finish = Promise.withResolvers<void>();
    state.barrier = async () => {
      started.resolve();
      await finish.promise;
    };
    const first = call({ proxyId, replaceAuth: true });
    await started.promise;
    try {
      await updateProxy(proxyId, { host: defaultHost });
    } finally {
      finish.resolve();
    }
    const changed = await first;
    assert.equal(changed.status, 409);
    assert.equal(changed.body.error.details.pending, true);
    assert.equal(extractRelayAuth((await get(proxyId))?.notes), previous);
    const retry = await call({ proxyId });
    assert.equal(retry.status, 200);
    assert.equal(retry.body.poolProxyId, proxyId);
    assert.equal(retry.body.relayUrl, "https://" + defaultHost);
    assert.equal(state.uploaded[0], state.uploaded[1]);
    assert.equal(extractRelayAuth((await get(proxyId))?.notes), state.uploaded[0]);
  }
);

test("resuming after enabling encryption protects the original pending value", async (t) => {
  const { state, call, seed } = await fixture(t, "enable-encryption");
  const proxyId = await seed(null);
  const key = process.env.STORAGE_ENCRYPTION_KEY!;
  state.upload = "uncertain";
  try {
    delete process.env.STORAGE_ENCRYPTION_KEY;
    assert.equal((await call({ proxyId, replaceAuth: true })).status, 502);
  } finally {
    process.env.STORAGE_ENCRYPTION_KEY = key;
  }
  resetDbInstance();
  state.upload = "ok";
  assert.equal((await call({ proxyId })).status, 200);
  assert.equal(state.uploaded[0], state.uploaded[1]);
  const notes = (await get(proxyId))!.notes;
  assert.ok(notes?.includes("enc:v1:"));
  assert.ok(!notes.includes(state.uploaded[0]));
  assert.equal(extractRelayAuth(notes), state.uploaded[0]);
});

test("redeploying a legacy plaintext relay without replaceAuth upgrades notes to relayAuthEnc when encryption is enabled", async (t) => {
  const { state, call, seed } = await fixture(t, "upgrade-plaintext");
  const proxyId = await seed(JSON.stringify({ relayAuth: previous, userNotes: "keep" }));
  const result = await call({ proxyId, replaceAuth: false });
  assert.equal(result.status, 200);
  assert.equal(result.body.poolProxyId, proxyId);
  assert.deepEqual(state.uploaded, [previous]);
  const storedRaw = (await get(proxyId))!.notes!;
  assert.ok(
    !storedRaw.includes(previous),
    "plaintext token must not remain in proxy_registry.notes"
  );
  const parsed = JSON.parse(storedRaw) as Record<string, unknown>;
  assert.equal(parsed.relayAuth, undefined);
  assert.equal(parsed.userNotes, "keep");
  assert.equal(typeof parsed.relayAuthEnc, "string");
  assert.ok((parsed.relayAuthEnc as string).startsWith("enc:v1:"));
  assert.equal(extractRelayAuth(storedRaw), previous);
});
