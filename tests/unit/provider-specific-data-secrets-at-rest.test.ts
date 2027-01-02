// `provider_connections.provider_specific_data`: the declared secret fields
// (PROVIDER_SPECIFIC_SECRET_FIELDS) are enveloped by encryptConnectionFields on every
// full-row write and decrypted on every read (#16863). This file covers what that leaves
// open: list-valued secrets (the `extraApiKeys` rotation pool), refresh-flow sub-tokens
// (`copilotToken`), web-session cookies, the one-shot sweep of rows that were already on
// disk in plaintext, patches written through mergeConnectionProviderSpecificData, and the
// JSON export → import round-trip. With no STORAGE_ENCRYPTION_KEY the column stays
// plaintext, exactly like `api_key` does.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(
  path.join(process.env.DATA_DIR || os.tmpdir(), "omniroute-psd-secrets-at-rest-")
);
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.APP_LOG_TO_FILE = "false";
process.env.STORAGE_ENCRYPTION_KEY = "psd-secrets-at-rest-synthetic-key";

const core = await import("../../src/lib/db/core.ts");
const { looksEncrypted, isEncryptionEnabled } = await import("../../src/lib/db/encryption.ts");
const providers = await import("../../src/lib/db/providers.ts");
const { ensureProviderSpecificDataSecretsEncrypted } =
  await import("../../src/lib/db/providers/migrations.ts");
const { mergeConnectionProviderSpecificData } =
  await import("../../src/lib/db/providers/providerSpecificDataMerge.ts");
const { runJsonMigration } = await import("../../src/lib/db/jsonMigration.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");

const ENC_PREFIX = "enc:v1:";
const PRIMARY_KEY = "sk-primary-0123456789abcdefghij";
// The apikey create path dedups by key value (#3023): every created fixture gets its own key.
const uniqueKey = (label: string) => `${PRIMARY_KEY}-${label}`;
const EXTRA_ONE = "sk-extra-one-0123456789abcdefgh";
const EXTRA_TWO = "sk-extra-two-0123456789abcdefgh";
const COPILOT_TOKEN = "ghu_copilotbearer_0123456789abcdef";
const GROK_COOKIE = "sso=grok-sso-0123456789; sso-rw=grok-sso-rw-0123456789";

type Row = { provider_specific_data: string | null; api_key: string | null };
type Psd = Record<string, unknown>;

function resetDb() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

function rawRow(id: string): Row {
  const row = core
    .getDbInstance()
    .prepare("SELECT provider_specific_data, api_key FROM provider_connections WHERE id = ?")
    .get(id) as Row | undefined;
  assert.ok(row, `row ${id} must exist`);
  return row;
}

function rawPsd(id: string): Psd {
  const row = rawRow(id);
  assert.ok(row.provider_specific_data, "provider_specific_data must be stored");
  return JSON.parse(row.provider_specific_data) as Psd;
}

function psdOf(connection: unknown): Psd {
  const psd = (connection as { providerSpecificData?: unknown } | null)?.providerSpecificData;
  assert.ok(psd && typeof psd === "object", "providerSpecificData must be present");
  return psd as Psd;
}

function insertLegacyPlaintextRow(id: string, psd: Psd) {
  const now = new Date().toISOString();
  core
    .getDbInstance()
    .prepare(
      `INSERT INTO provider_connections
         (id, provider, auth_type, name, priority, is_active, api_key, provider_specific_data, created_at, updated_at)
       VALUES (?, 'openai', 'apikey', ?, 1, 1, ?, ?, ?, ?)`
    )
    .run(id, `legacy-${id}`, PRIMARY_KEY, JSON.stringify(psd), now, now);
  invalidateDbCache("connections");
}

async function createPool(label: string, providerSpecificData: Psd) {
  const created = (await providers.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: label,
    apiKey: uniqueKey(label),
    providerSpecificData,
  })) as Record<string, unknown> & { id: string };
  assert.ok(typeof created.id === "string" && created.id.length > 0);
  return created;
}

test.before(() => {
  resetDb();
  assert.equal(isEncryptionEnabled(), true, "precondition: synthetic STORAGE_ENCRYPTION_KEY");
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  delete process.env.STORAGE_ENCRYPTION_KEY;
});

test("createProviderConnection envelopes every extraApiKeys entry and the copilot sub-token", async () => {
  const created = await createPool("pool", {
    extraApiKeys: [EXTRA_ONE, EXTRA_TWO],
    copilotToken: COPILOT_TOKEN,
    tags: ["pool"],
    baseUrl: "https://api.example.test/v1",
  });

  // The object handed back to the caller is still plaintext.
  assert.deepEqual(psdOf(created).extraApiKeys, [EXTRA_ONE, EXTRA_TWO]);
  assert.equal(psdOf(created).copilotToken, COPILOT_TOKEN);

  const row = rawRow(created.id);
  assert.ok(looksEncrypted(row.api_key), "control: api_key is encrypted as before");
  const column = row.provider_specific_data ?? "";
  for (const secret of [EXTRA_ONE, EXTRA_TWO, COPILOT_TOKEN]) {
    assert.ok(
      !column.includes(secret),
      `provider_specific_data stores ${secret.slice(0, 12)}… in plaintext`
    );
  }
  const stored = JSON.parse(column) as Psd;
  assert.ok(Array.isArray(stored.extraApiKeys) && stored.extraApiKeys.length === 2);
  for (const entry of stored.extraApiKeys as unknown[]) {
    assert.ok(
      typeof entry === "string" && entry.startsWith(ENC_PREFIX),
      "each extra key is enveloped"
    );
  }
  assert.ok(String(stored.copilotToken).startsWith(ENC_PREFIX), "copilotToken is enveloped");
  assert.deepEqual(stored.tags, ["pool"], "non-secret fields stay plaintext JSON");
  assert.equal(stored.baseUrl, "https://api.example.test/v1");

  // Every module read path returns plaintext.
  const byId = await providers.getProviderConnectionById(created.id);
  assert.deepEqual(psdOf(byId).extraApiKeys, [EXTRA_ONE, EXTRA_TWO]);
  assert.equal(psdOf(byId).copilotToken, COPILOT_TOKEN);

  const listed = (await providers.getProviderConnections({ provider: "openai" })).find(
    (c) => c.id === created.id
  );
  assert.ok(listed);
  assert.deepEqual(psdOf(listed).extraApiKeys, [EXTRA_ONE, EXTRA_TWO]);
  // The export path serializes the lazy view — still plaintext.
  const exported = JSON.parse(JSON.stringify(listed)) as Record<string, unknown>;
  assert.deepEqual(psdOf(exported).extraApiKeys, [EXTRA_ONE, EXTRA_TWO]);
});

test("updateProviderConnection envelopes a plaintext list and never double-encrypts it", async () => {
  const created = await createPool("pool-update", { extraApiKeys: [EXTRA_ONE] });

  // A metadata-only update must not disturb the stored secrets.
  const before = rawPsd(created.id).extraApiKeys;
  await providers.updateProviderConnection(created.id, { name: "renamed" });
  assert.deepEqual(rawPsd(created.id).extraApiKeys, before, "ciphertext untouched by a rename");
  assert.deepEqual(psdOf(await providers.getProviderConnectionById(created.id)).extraApiKeys, [
    EXTRA_ONE,
  ]);

  // A providerSpecificData update with plaintext input lands encrypted.
  await providers.updateProviderConnection(created.id, {
    providerSpecificData: { extraApiKeys: [EXTRA_ONE, EXTRA_TWO], tags: ["x"] },
  });
  const entries = rawPsd(created.id).extraApiKeys as string[];
  assert.equal(entries.length, 2);
  for (const entry of entries) assert.ok(entry.startsWith(ENC_PREFIX));
  // Exactly one envelope per value: decrypting once yields the token itself.
  assert.deepEqual(psdOf(await providers.getProviderConnectionById(created.id)).extraApiKeys, [
    EXTRA_ONE,
    EXTRA_TWO,
  ]);
});

test("first use of the providers module sweeps rows still holding plaintext secrets (idempotent)", async () => {
  resetDb();
  core.getDbInstance();
  const id = "legacy-sweep-row";
  insertLegacyPlaintextRow(id, {
    extraApiKeys: [EXTRA_ONE, EXTRA_TWO],
    copilotToken: COPILOT_TOKEN,
    tags: ["keep"],
  });
  await createPool("already", { extraApiKeys: [EXTRA_ONE] });

  // Trigger the module's first read on this database instance.
  const connections = await providers.getProviderConnections({ provider: "openai" });
  assert.ok(connections.length >= 1);

  const sweptColumn = rawRow(id).provider_specific_data ?? "";
  for (const secret of [EXTRA_ONE, EXTRA_TWO, COPILOT_TOKEN]) {
    assert.ok(!sweptColumn.includes(secret), `sweep left ${secret.slice(0, 12)}… in plaintext`);
  }
  const swept = JSON.parse(sweptColumn) as Psd;
  assert.deepEqual(swept.tags, ["keep"]);
  for (const entry of swept.extraApiKeys as string[]) assert.ok(entry.startsWith(ENC_PREFIX));
  assert.ok(String(swept.copilotToken).startsWith(ENC_PREFIX));

  const readBack = await providers.getProviderConnectionById(id);
  assert.deepEqual(psdOf(readBack).extraApiKeys, [EXTRA_ONE, EXTRA_TWO]);
  assert.equal(psdOf(readBack).copilotToken, COPILOT_TOKEN);

  // Rows that were already encrypted are left exactly as they were (no re-wrap), and a
  // second pass on the same database instance is a no-op.
  const alreadyRows = core
    .getDbInstance()
    .prepare("SELECT id, provider_specific_data FROM provider_connections WHERE name = 'already'")
    .all() as Array<{ id: string; provider_specific_data: string }>;
  assert.equal(alreadyRows.length, 1);
  const before = alreadyRows[0].provider_specific_data;
  await providers.getProviderConnections({ provider: "openai" });
  assert.equal(rawRow(alreadyRows[0].id).provider_specific_data, before);
  const sweepDb = core.getDbInstance() as unknown as Parameters<
    typeof ensureProviderSpecificDataSecretsEncrypted
  >[0];
  assert.equal(ensureProviderSpecificDataSecretsEncrypted(sweepDb), 0);
});

test("mergeConnectionProviderSpecificData envelopes the secret fields of a patch", async () => {
  const created = await createPool("merge-patch", { extraApiKeys: [EXTRA_ONE], tags: ["keep"] });
  const poolBefore = rawPsd(created.id).extraApiKeys;

  // What the GHE Copilot executor does after minting a bearer: patch the token in place.
  await mergeConnectionProviderSpecificData(created.id, {
    copilotToken: COPILOT_TOKEN,
    copilotTokenExpiresAt: 1_900_000_000,
  });

  const column = rawRow(created.id).provider_specific_data ?? "";
  assert.ok(!column.includes(COPILOT_TOKEN), "the patched token must not land in plaintext");
  const stored = JSON.parse(column) as Psd;
  assert.ok(String(stored.copilotToken).startsWith(ENC_PREFIX), "copilotToken is enveloped");
  assert.equal(stored.copilotTokenExpiresAt, 1_900_000_000, "non-secret patch keys stay plain");
  assert.deepEqual(stored.tags, ["keep"], "existing non-secret fields are preserved");
  assert.deepEqual(stored.extraApiKeys, poolBefore, "existing ciphertext is not re-wrapped");

  const readBack = await providers.getProviderConnectionById(created.id);
  assert.equal(psdOf(readBack).copilotToken, COPILOT_TOKEN);
  assert.deepEqual(psdOf(readBack).extraApiKeys, [EXTRA_ONE]);
});

test("JSON export → import round-trip restores usable tokens and stores them encrypted", async () => {
  const created = await createPool("roundtrip", {
    extraApiKeys: [EXTRA_ONE, EXTRA_TWO],
    copilotToken: COPILOT_TOKEN,
  });

  // What GET /api/settings/export-json serializes: the decrypted module view.
  const exportedConnections = JSON.parse(
    JSON.stringify(await providers.getProviderConnections({ provider: "openai" }))
  ) as Array<Record<string, unknown>>;
  const exported = exportedConnections.find((c) => c.id === created.id);
  assert.ok(exported, "export must contain the connection");
  assert.deepEqual(psdOf(exported).extraApiKeys, [EXTRA_ONE, EXTRA_TWO]);

  const db = core.getDbInstance();
  db.prepare("DELETE FROM provider_connections WHERE id = ?").run(created.id);
  invalidateDbCache("connections");
  runJsonMigration(db, { providerConnections: [exported] });
  invalidateDbCache("connections");

  const column = rawRow(created.id).provider_specific_data ?? "";
  for (const secret of [EXTRA_ONE, EXTRA_TWO, COPILOT_TOKEN]) {
    assert.ok(!column.includes(secret), "import must store the secret fields encrypted");
  }
  const restored = await providers.getProviderConnectionById(created.id);
  assert.deepEqual(psdOf(restored).extraApiKeys, [EXTRA_ONE, EXTRA_TWO]);
  assert.equal(psdOf(restored).copilotToken, COPILOT_TOKEN);
  assert.equal((restored as Record<string, unknown>).apiKey, uniqueKey("roundtrip"));
});

test("web-session cookie dedup still matches the stored (now encrypted) credential", async () => {
  const first = (await providers.createProviderConnection({
    provider: "grok-web",
    authType: "cookie",
    name: "grok-a",
    providerSpecificData: { cookie: GROK_COOKIE, sso: "grok-sso-0123456789" },
  })) as Record<string, unknown> & { id: string };
  const column = rawRow(first.id).provider_specific_data ?? "";
  assert.ok(!column.includes(GROK_COOKIE), "the cookie is encrypted at rest");
  assert.ok(!column.includes("grok-sso-0123456789"), "the sso token is encrypted at rest");

  const second = (await providers.createProviderConnection({
    provider: "grok-web",
    authType: "cookie",
    name: "grok-b",
    providerSpecificData: { cookie: GROK_COOKIE, sso: "grok-sso-0123456789" },
  })) as Record<string, unknown>;
  assert.equal(second.id, first.id, "re-importing the same session updates the existing row");
  assert.equal(providers.getProviderConnectionsCount({ provider: "grok-web" }), 1);
});

const ACCOUNT_PROXIES = [
  { fingerprint: "pool", proxyId: "proxy-1" },
  {
    fingerprint: "typed",
    proxy: { type: "http", host: "10.0.0.9", port: 8080, username: "someone", password: "a pass" },
  },
  { fingerprint: "open", proxy: { type: "http", host: "10.0.0.9", port: 8081 } },
];
type StoredAccountProxy = { proxy?: { password?: string } };

function assertStoredAccountProxies(stored: unknown) {
  const [pool, typed, open] = stored as StoredAccountProxy[];
  assert.deepEqual([pool, open], [ACCOUNT_PROXIES[0], ACCOUNT_PROXIES[2]]);
  assert.ok(looksEncrypted(typed.proxy?.password));
  const shown = { ...typed, proxy: { ...typed.proxy, password: "a pass" } };
  assert.deepEqual(shown, ACCOUNT_PROXIES[1], "only the password changes form");
}

test("the password of an account proxy is stored like the one of a pool proxy", async () => {
  const created = await createPool("account-proxies", { accountProxies: ACCOUNT_PROXIES });
  const stored = rawPsd(created.id).accountProxies;
  assertStoredAccountProxies(stored);
  const read = psdOf(await providers.getProviderConnectionById(created.id)).accountProxies;
  assert.deepEqual(read, ACCOUNT_PROXIES, "the dispatcher reads the password back");

  // A write that only changes the name, and a list sent back as it was read.
  await providers.updateProviderConnection(created.id, { name: "renamed" });
  await providers.updateProviderConnection(created.id, {
    providerSpecificData: { accountProxies: read },
  });
  assertStoredAccountProxies(rawPsd(created.id).accountProxies);
  const again = psdOf(await providers.getProviderConnectionById(created.id)).accountProxies;
  assert.deepEqual(again, ACCOUNT_PROXIES);
});

test("the first-use sweep rewrites the account proxies of an older row", async () => {
  resetDb();
  insertLegacyPlaintextRow("legacy-account-proxies", { accountProxies: ACCOUNT_PROXIES });
  const db = core.getDbInstance() as unknown as Parameters<
    typeof ensureProviderSpecificDataSecretsEncrypted
  >[0];
  assert.equal(ensureProviderSpecificDataSecretsEncrypted(db), 1);
  assertStoredAccountProxies(rawPsd("legacy-account-proxies").accountProxies);
});

test("the sweep keeps what another process saved after the sweep read the row", () => {
  resetDb();
  const id = "saved-meanwhile";
  insertLegacyPlaintextRow(id, { accountProxies: ACCOUNT_PROXIES });
  const db = core.getDbInstance();
  const saved = JSON.stringify({ accountProxies: [], tags: ["saved by the other process"] });
  const meanwhile = {
    prepare: (sql: string) => db.prepare(sql),
    transaction: (work: () => void) => {
      db.prepare("UPDATE provider_connections SET provider_specific_data = ? WHERE id = ?").run(
        saved,
        id
      );
      return db.transaction(work);
    },
  } as unknown as Parameters<typeof ensureProviderSpecificDataSecretsEncrypted>[0];
  assert.equal(ensureProviderSpecificDataSecretsEncrypted(meanwhile), 0);
  assert.equal(rawRow(id).provider_specific_data, saved);
});

test("an account proxy whose password cannot be read keeps its address", async () => {
  const created = await createPool("unreadable-proxy", { accountProxies: ACCOUNT_PROXIES });
  const psd = rawPsd(created.id);
  const typed = (psd.accountProxies as StoredAccountProxy[])[1];
  if (typed.proxy) typed.proxy.password = ENC_PREFIX + "00:00:00";
  core
    .getDbInstance()
    .prepare("UPDATE provider_connections SET provider_specific_data = ? WHERE id = ?")
    .run(JSON.stringify(psd), created.id);
  invalidateDbCache("connections");
  const read = psdOf(await providers.getProviderConnectionById(created.id)).accountProxies;
  assert.deepEqual((read as StoredAccountProxy[])[1], {
    ...ACCOUNT_PROXIES[1],
    proxy: { ...ACCOUNT_PROXIES[1].proxy, password: "" },
  });
});

test("saving an account keeps the stored password of a proxy that could not be read", async () => {
  const created = await createPool("unreadable-kept", { accountProxies: ACCOUNT_PROXIES });
  const unreadable = ENC_PREFIX + "00:00:00";
  const psd = rawPsd(created.id);
  const storedPassword = () =>
    (rawPsd(created.id).accountProxies as StoredAccountProxy[])[1].proxy?.password;
  const makeUnreadable = () => {
    const typed = (psd.accountProxies as StoredAccountProxy[])[1];
    if (typed.proxy) typed.proxy.password = unreadable;
    core
      .getDbInstance()
      .prepare("UPDATE provider_connections SET provider_specific_data = ? WHERE id = ?")
      .run(JSON.stringify(psd), created.id);
    invalidateDbCache("connections");
  };
  const read = async () => psdOf(await providers.getProviderConnectionById(created.id));

  // The three writes that replace the metadata with what was read: an edit, a runtime patch and
  // adding the same key again.
  makeUnreadable();
  await providers.updateProviderConnection(created.id, {
    providerSpecificData: { ...(await read()), tags: ["edited"] },
  });
  assert.equal(storedPassword(), unreadable);
  await providers.mergeConnectionProviderSpecificData(created.id, { ...(await read()) });
  assert.equal(storedPassword(), unreadable);
  const again = await createPool("unreadable-kept", { ...(await read()) });
  assert.equal(again.id, created.id);
  assert.equal(storedPassword(), unreadable);

  // Another address never receives it, and a password typed again replaces it.
  const typed = ACCOUNT_PROXIES[1];
  const save = async (proxy: Record<string, unknown>) =>
    providers.updateProviderConnection(created.id, {
      providerSpecificData: {
        accountProxies: [ACCOUNT_PROXIES[0], { ...typed, proxy }, ACCOUNT_PROXIES[2]],
      },
    });
  await save({ ...typed.proxy, host: "10.0.0.10", password: "" });
  assert.equal(storedPassword(), "");
  makeUnreadable();
  await save({ ...typed.proxy });
  assert.deepEqual((await read()).accountProxies, ACCOUNT_PROXIES);

  // A readable password can still be removed with an empty value.
  await save({ ...typed.proxy, password: "" });
  assert.equal(storedPassword(), "");
});

test("an account listed twice with one address keeps each password that could not be read", async () => {
  const unreadable = [ENC_PREFIX + "00:00:01", ENC_PREFIX + "00:00:02"];
  const entry = (password: string) => ({
    ...ACCOUNT_PROXIES[1],
    proxy: { ...ACCOUNT_PROXIES[1].proxy, password },
  });
  const created = await createPool("unreadable-twice", {
    accountProxies: [ACCOUNT_PROXIES[0], ...unreadable.map(entry)],
  });
  const read = psdOf(await providers.getProviderConnectionById(created.id)).accountProxies;
  // The first account leaves the list, so the two entries change places.
  await providers.updateProviderConnection(created.id, {
    providerSpecificData: { accountProxies: (read as unknown[]).slice(1) },
  });
  assert.deepEqual(rawPsd(created.id).accountProxies, unreadable.map(entry));
});

test("a proxy password that only starts like a stored envelope keeps working", async () => {
  for (const password of [ENC_PREFIX, ENC_PREFIX + "my pass", ENC_PREFIX + "aa:bb"]) {
    const typed = { ...ACCOUNT_PROXIES[1], proxy: { ...ACCOUNT_PROXIES[1].proxy, password } };
    const created = await createPool("prefix-" + password.length, { accountProxies: [typed] });
    const read = async () =>
      psdOf(await providers.getProviderConnectionById(created.id)).accountProxies;
    assert.deepEqual(await read(), [typed]);
    const save = async (accountProxies: unknown) =>
      providers.updateProviderConnection(created.id, { providerSpecificData: { accountProxies } });
    await save(await read());
    assert.deepEqual(await read(), [typed]);
    const cleared = { ...typed, proxy: { ...typed.proxy, password: "" } };
    await save([cleared]);
    assert.deepEqual(await read(), [cleared]);
  }
});

test("without STORAGE_ENCRYPTION_KEY the column stays plaintext, like api_key", async () => {
  const saved = process.env.STORAGE_ENCRYPTION_KEY;
  delete process.env.STORAGE_ENCRYPTION_KEY;
  try {
    assert.equal(isEncryptionEnabled(), false);
    const created = await createPool("plain-mode", { extraApiKeys: [EXTRA_ONE] });
    const row = rawRow(created.id);
    assert.equal(row.api_key, uniqueKey("plain-mode"), "control: api_key passthrough");
    assert.deepEqual(rawPsd(created.id).extraApiKeys, [EXTRA_ONE]);
  } finally {
    process.env.STORAGE_ENCRYPTION_KEY = saved;
  }
});
