import assert from "node:assert/strict";
import test from "node:test";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";
import { getDbInstance, resetDbInstance } from "../../src/lib/db/core.ts";
import { encrypt } from "../../src/lib/db/encryption.ts";
import {
  createProxy,
  getProxyById,
  resolveProxyForScopeFromRegistry,
  updateProxy,
  upsertProxy,
} from "../../src/lib/db/proxies.ts";
import {
  extractRelayAuth,
  isRelayAuthMissing,
  relayRepairMode,
} from "../../src/lib/db/proxies/mappers.ts";
import * as registry from "../../src/app/api/settings/proxies/route.ts";
import { PATCH as manage } from "../../src/app/api/v1/management/proxies/route.ts";
import { POST as repair } from "../../src/app/api/settings/proxies/[id]/repair-relay/route.ts";

const originalKey = process.env.STORAGE_ENCRYPTION_KEY;
process.env.STORAGE_ENCRYPTION_KEY = "synthetic-edit-test";
const url = "http://localhost/api/settings/proxies";
const synthetic = "local.fixture+opaque/value=";
const notes = (value: unknown) => JSON.stringify(value);
const get = (id: string) => getProxyById(id, { includeSecrets: true });
const create = async (type: string, suffix: string, fields: Record<string, unknown> = {}) => {
  const result = await createProxy({
    name: suffix,
    type,
    host: suffix + ".example",
    port: 443,
    ...fields,
  });
  assert.ok(result);
  return result.id;
};
async function patch(id: string, changes: Record<string, unknown>, management = false) {
  const path = management ? "http://localhost/api/v1/management/proxies" : url;
  return (management ? manage : registry.PATCH)(
    await makeManagementSessionRequest(path, {
      method: "PATCH",
      body: { id, ...changes },
    })
  );
}
async function list(id: string) {
  const response = await registry.GET(await makeManagementSessionRequest(url));
  assert.equal(response.status, 200);
  const json = await response.json();
  assert.ok(!JSON.stringify(json).includes(synthetic));
  assert.ok(!JSON.stringify(json).includes("enc:v1:"));
  return json.items.find((item: { id: string }) => item.id === id);
}
test.after(() => {
  resetDbInstance();
  if (originalKey === undefined) delete process.env.STORAGE_ENCRYPTION_KEY;
  else process.env.STORAGE_ENCRYPTION_KEY = originalKey;
});

for (const type of ["cloudflare", "vercel", "deno"]) {
  for (const field of ["relayAuth", "relayAuthEnc"]) {
    test(
      type + " " + field + " survives the old dashboard round trip, assignment and restart",
      async () => {
        const value = field === "relayAuth" ? synthetic : encrypt(synthetic);
        const initial = notes({ [field]: value, tag: "retain" });
        const id = await create(type, type + field, { notes: initial });
        const row = await list(id);

        const host = type + "-custom.example";
        const res = await patch(id, { host, notes: row.notes });
        assert.equal(res.status, 200);
        assert.ok(!(await res.text()).includes(String(value)));
        assert.equal((await get(id))?.notes, initial);
        assert.equal(extractRelayAuth(row.notes), undefined);
        const scopeId = type + field;
        const saved = await patch(
          id,
          {
            name: "renamed",
            status: "inactive",
            region: "north",
            assignment: { scope: "provider", scopeId },
            notes: row.notes,
          },
          true
        );
        assert.equal(saved.status, 200);
        assert.ok(!(await saved.text()).includes(String(value)));
        assert.equal((await patch(id, { status: "active" })).status, 200);
        resetDbInstance();
        const reloaded = await get(id);
        assert.equal(reloaded?.notes, initial);
        assert.equal(reloaded?.region, "north");
        assert.equal(reloaded?.name, "renamed");
        const route = await resolveProxyForScopeFromRegistry("provider", scopeId);
        assert.equal(route?.proxy?.host, host);
        assert.equal(route?.proxy?.relayAuth, synthetic);
        assert.equal((await list(id)).relayInfo.repairMode, "noop");
      }
    );
  }
}

test("plain notes, legacy masked fields and imports edit only operator text", async () => {
  const initial = { relayAuth: synthetic, unrelated: "keep" };
  const id = await create("cloudflare", "operator", { notes: notes(initial) });
  for (const value of [
    null,
    "",
    "***",
    notes({ relayAuth: "***" }),
    notes({ relayAuth: null }),
    notes({ relayAuth: "unexpected" }),
    notes({ relayAuthEnc: "" }),
  ]) {
    const res = await patch(id, { notes: value });
    assert.equal(res.status, 200);
    assert.deepEqual(JSON.parse((await get(id))!.notes!), initial);
  }
  for (const password of ["***", "", "client-value"]) {
    assert.equal((await patch(id, { username: "user", password })).status, 200);
    assert.equal((await get(id))!.password, "");
    assert.equal((await get(id))!.username, "");
  }
  await upsertProxy({
    name: "edited",
    type: "cloudflare",
    host: "operator.example",
    port: 443,
    notes: "User text",
  });
  assert.deepEqual(JSON.parse((await get(id))!.notes!), { ...initial, userNotes: "User text" });
  assert.equal((await list(id)).relayInfo.userNotes, "User text");
  assert.equal((await patch(id, { notes: null })).status, 200);
  assert.deepEqual(JSON.parse((await get(id))!.notes!), initial);
  assert.equal((await patch(id, { notes: "a".repeat(995) })).status, 400);
  assert.equal((await patch(id, { type: "https" })).status, 400);
  assert.equal((await patch(id, { replaceAuth: true })).status, 400);
  assert.deepEqual(JSON.parse((await get(id))!.notes!), initial);
  const response = await registry.GET(await makeManagementSessionRequest(url + "?id=" + id));
  assert.ok(!(await response.text()).includes(synthetic));
});

test("the public create endpoint cannot write private fields", async () => {
  for (const value of ["***", 42, {}, synthetic]) {
    const result = await registry.POST(
      await makeManagementSessionRequest(url, {
        method: "POST",
        body: {
          name: "untrusted",
          type: "cloudflare",
          host: "public.example",
          port: 443,
          notes: notes({ relayAuth: value }),
        },
      })
    );
    assert.equal(result.status, 400);
    assert.ok(!(await result.text()).includes(synthetic));
  }
});

for (const type of ["http", "https", "socks5"]) {
  test(type + " credentials can be retained or deliberately cleared", async () => {
    const id = await create(type, "regular-" + type, { username: "user", password: "pass" });
    await updateProxy(id, { notes: "operator" });
    assert.equal((await get(id))?.password, "pass");
    assert.equal((await patch(id, { username: "", password: "" })).status, 200);
    assert.equal((await get(id))?.password, "");
    assert.equal((await get(id))?.username, "");
  });
}

test("legacy damaged rows need recovery and Repair never promotes a mask", async () => {
  const id = await create("cloudflare", "damaged");
  for (const key of ["relayAuth", "relayAuthEnc"]) {
    const damaged = notes({ [key]: "***" });
    getDbInstance().prepare("UPDATE proxy_registry SET notes=? WHERE id=?").run(damaged, id);
    const item = await list(id);
    assert.equal(item.relayInfo.authMissing, true);
    assert.equal(item.relayInfo.repairMode, "redeploy");
    const reply = await repair(
      await makeManagementSessionRequest(url + "/" + id + "/repair-relay", { method: "POST" }),
      { params: { id } }
    );
    assert.equal(reply.status, 409);
    assert.equal((await get(id))?.notes, damaged);
  }
});

test("credential parsing validates opaque values after decoding and fallback", () => {
  for (const bad of [
    "***",
    "********",
    "••••••",
    "[REDACTED]",
    "   ",
    " secret ",
    "line\nbreak",
    45,
    false,
    {},
  ]) {
    for (const key of ["relayAuth", "relayAuthEnc"]) {
      const encoded = notes({ [key]: bad });
      assert.equal(extractRelayAuth(encoded), undefined);
      assert.equal(isRelayAuthMissing(encoded, "cloudflare"), true);
      assert.equal(relayRepairMode(encoded, "cloudflare"), "redeploy");
    }
  }
  assert.equal(extractRelayAuth(notes({ relayAuthEnc: encrypt("***") })), undefined);
  assert.equal(extractRelayAuth(notes({ relayAuth: synthetic, relayAuthEnc: "***" })), synthetic);
  assert.equal(
    extractRelayAuth(notes({ relayAuth: "***", relayAuthEnc: encrypt(synthetic) })),
    synthetic
  );
  assert.equal(extractRelayAuth('{"relayAuth":'), undefined);
});

test("managed creation rejects a mask or malformed credential before insertion", async () => {
  for (const bad of [
    notes({ relayAuth: "***" }),
    notes({ relayAuthEnc: encrypt("***") }),
    notes({ relayAuth: 42 }),
    '{"relayAuth":',
  ]) {
    await assert.rejects(create("cloudflare", "invalid-creation", { notes: bad }), { status: 400 });
  }
});

test("JSON-shaped operator text survives public creation, masked round trips and import", async () => {
  const text = '{"ticket":1,"userNotes":"operator field"}';
  const response = await registry.POST(
    await makeManagementSessionRequest(url, {
      method: "POST",
      body: { name: "json", type: "cloudflare", host: "json.example", port: 443, notes: text },
    })
  );
  assert.equal(response.status, 201);
  const { id } = await response.json();
  const initial = await list(id);
  assert.equal(initial.relayInfo.userNotes, text);
  assert.equal((await patch(id, { notes: initial.notes, region: "updated" })).status, 200);
  assert.equal((await list(id)).relayInfo.userNotes, text);
  const imported = await upsertProxy({
    name: "import",
    type: "deno",
    host: "import.example",
    port: 443,
    notes: '{"ticket":1}',
  });
  assert.ok(imported.proxy);
  assert.equal((await list(imported.proxy.id)).relayInfo.userNotes, '{"ticket":1}');
});
