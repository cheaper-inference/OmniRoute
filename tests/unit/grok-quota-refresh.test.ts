// The Grok quota read refreshes a local login file whose refresh token works once.
// Every test uses a throwaway login file through GROK_AUTH_PATH.
import assert from "node:assert/strict";
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const { fetchGrokWebQuota } = await import("../../open-sse/services/grokQuotaFetcher.ts");

const originalFetch = globalThis.fetch;
const originalWrite = fs.writeFileSync;
const PAST = new Date(Date.now() - 1000).toISOString();
const FUTURE = new Date(Date.now() + 3600_000).toISOString();
let serial = 0;

function login(dir: string, key: string, refresh: string, expiresAt: string) {
  const file = path.join(dir, "auth.json");
  const entry = { key, refresh_token: refresh, expires_at: expiresAt, oidc_client_id: "client" };
  fs.writeFileSync(file, JSON.stringify({ entry }), { mode: 0o600 });
  return file;
}

const readEntry = (file: string) => JSON.parse(fs.readFileSync(file, "utf8")).entry;

function setUp(expiresAt: string) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "grok-refresh-"));
  const file = login(dir, "access-0", "refresh-0", expiresAt);
  process.env.GROK_AUTH_PATH = file;
  return { dir, file };
}

/** A token endpoint that accepts each refresh token once. */
function upstream(options: { holdSecondRejection?: Promise<void>; expiresIn?: number } = {}) {
  const sent: string[] = [];
  let valid = "refresh-0";
  let access = "";
  let rotation = 0;
  let rejected = 0;
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    if (url.includes("openid-configuration")) {
      return Response.json({ token_endpoint: "https://auth.x.ai/oauth/token" });
    }
    if (url.includes("/oauth/token")) {
      const token = new URLSearchParams(String(init?.body)).get("refresh_token") ?? "";
      sent.push(token);
      if (token !== valid) return Response.json({ error: "invalid_grant" }, { status: 400 });
      rotation += 1;
      valid = `refresh-${rotation}`;
      access = `access-${rotation}`;
      const expires_in = options.expiresIn ?? 3600;
      return Response.json({ access_token: access, refresh_token: valid, expires_in });
    }
    if (new Headers(init?.headers).get("authorization") !== `Bearer ${access}`) {
      if (++rejected === 2) await options.holdSecondRejection;
      return new Response("{}", { status: 401 });
    }
    return Response.json({ config: { creditUsagePercent: 25 } });
  }) as typeof fetch;
  return sent;
}

const read = () => fetchGrokWebQuota(`grok-refresh-${++serial}`);

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  fs.writeFileSync = originalWrite;
  syncBuiltinESMExports();
  delete process.env.GROK_AUTH_PATH;
});

test("a refresh writes the new login to the file", async () => {
  const { file } = setUp(PAST);
  const sent = upstream();
  assert.equal((await read())?.used, 25);
  assert.deepEqual(sent, ["refresh-0"]);
  assert.equal(readEntry(file).refresh_token, "refresh-1");
  assert.equal(fs.statSync(file).mode & 0o777, 0o600);
});

test("two parallel reads of an expired login send the refresh token once", async () => {
  setUp(PAST);
  const sent = upstream();
  const quotas = await Promise.all([read(), read()]);
  assert.deepEqual(sent, ["refresh-0"]);
  assert.deepEqual(
    quotas.map((quota) => quota?.used),
    [25, 25]
  );
});

test("a late rejection does not send a refresh token that another read used", async () => {
  setUp(FUTURE);
  let release = () => {};
  const sent = upstream({ holdSecondRejection: new Promise<void>((done) => (release = done)) });
  const reads = [read(), read()];
  await Promise.race(reads);
  release();
  const quotas = await Promise.all(reads);
  assert.deepEqual(sent, ["refresh-0"]);
  assert.deepEqual(
    quotas.map((quota) => quota?.used),
    [25, 25]
  );
});

const root = process.getuid?.() === 0;

test("a login that cannot be saved is still used by the next read", { skip: root }, async () => {
  const { dir, file } = setUp(PAST);
  const sent = upstream();
  fs.chmodSync(file, 0o400);
  fs.chmodSync(dir, 0o500);
  try {
    assert.equal((await read())?.used, 25);
    assert.equal(readEntry(file).refresh_token, "refresh-0", "the write must have failed");
    assert.equal((await read())?.used, 25);
    assert.deepEqual(sent, ["refresh-0"]);
  } finally {
    fs.chmodSync(dir, 0o700);
  }
});

for (const code of ["ENOSPC", "EIO"]) {
  test(`a write that stops part-way (${code}) leaves a readable login file`, async () => {
    const { dir, file } = setUp(PAST);
    const sent = upstream();
    fs.writeFileSync = ((target, data, options) => {
      originalWrite(target, String(data).slice(0, 20), options);
      throw Object.assign(new Error("write failed"), { code });
    }) as typeof fs.writeFileSync;
    syncBuiltinESMExports();
    assert.equal((await read())?.used, 25);
    assert.equal(readEntry(file).refresh_token, "refresh-0");
    assert.deepEqual(fs.readdirSync(dir), ["auth.json"]);
    assert.equal((await read())?.used, 25);
    assert.deepEqual(sent, ["refresh-0"]);
  });
}

test("a new login replaces a login that could not be saved", { skip: root }, async () => {
  const { dir, file } = setUp(PAST);
  const sent = upstream();
  fs.chmodSync(file, 0o400);
  fs.chmodSync(dir, 0o500);
  await read();
  fs.chmodSync(dir, 0o700);
  fs.chmodSync(file, 0o600);
  login(dir, "access-new", "refresh-new", PAST);
  await read();
  assert.equal(sent.at(-1), "refresh-new");
});

test(
  "a login that stays unsaved over more than one refresh is not lost",
  { skip: root },
  async () => {
    const { dir, file } = setUp(PAST);
    // A token life below the refresh margin: every read refreshes.
    const sent = upstream({ expiresIn: 1 });
    fs.chmodSync(file, 0o400);
    fs.chmodSync(dir, 0o500);
    try {
      for (let i = 0; i < 3; i++) assert.equal((await read())?.used, 25);
      assert.deepEqual(sent, ["refresh-0", "refresh-1", "refresh-2"]);
      fs.chmodSync(dir, 0o700);
      fs.chmodSync(file, 0o600);
      await read();
      assert.equal(readEntry(file).refresh_token, "refresh-4");
    } finally {
      fs.chmodSync(dir, 0o700);
    }
  }
);

test("a folder that takes no new file still gets the new login saved", { skip: root }, async () => {
  const { dir, file } = setUp(PAST);
  upstream();
  fs.chmodSync(dir, 0o500);
  try {
    await read();
    assert.equal(readEntry(file).refresh_token, "refresh-1");
  } finally {
    fs.chmodSync(dir, 0o700);
  }
});

test("a symbolic link to the login file stays a link", async () => {
  const { dir, file } = setUp(PAST);
  const link = path.join(dir, "link.json");
  fs.symlinkSync(file, link);
  process.env.GROK_AUTH_PATH = link;
  upstream();
  await read();
  assert.ok(fs.lstatSync(link).isSymbolicLink());
  assert.equal(readEntry(file).refresh_token, "refresh-1");
});
