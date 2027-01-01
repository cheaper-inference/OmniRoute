// A shared Grok login refresh: a dead proxy of one connection does not stop the read of another,
// and the login file keeps its group.
import assert from "node:assert/strict";
import { AsyncLocalStorage } from "node:async_hooks";
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { setTimeout as wait } from "node:timers/promises";

const { fetchGrokWebQuota } = await import("../../open-sse/services/grokQuotaFetcher.ts");
const { connectionProxyTestOverride } =
  await import("../../open-sse/services/connectionProxyFetch.ts");

// Loaded here, so that a slow import does not use up the time limit of the first read.
await import("../../open-sse/utils/proxyFetch.ts");
await import("../../open-sse/utils/error.ts");

const originalFetch = globalThis.fetch;
const originalChown = fs.chownSync;
/** Set while a read runs behind a proxy that takes the connection and never answers. */
const silentProxy = new AsyncLocalStorage<boolean>();
let folder = "";
let serial = 0;

const expiredEntry = () => ({
  key: "access-0",
  refresh_token: "refresh-0",
  expires_at: new Date(Date.now() - 1000).toISOString(),
  oidc_client_id: "client",
});

/** A throwaway expired login. */
function login() {
  folder = fs.mkdtempSync(path.join(os.tmpdir(), "grok-egress-"));
  const file = path.join(folder, "auth.json");
  fs.writeFileSync(file, JSON.stringify({ entry: expiredEntry() }), { mode: 0o600 });
  process.env.GROK_AUTH_PATH = file;
  return file;
}

const savedRefresh = (file: string) =>
  JSON.parse(fs.readFileSync(file, "utf8")).entry.refresh_token as string;

/** A token endpoint that accepts each refresh token once, or never. */
function upstream(accepts = true) {
  const sent: string[] = [];
  let rotation = 0;
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    if (silentProxy.getStore()) {
      return new Promise<Response>((_, reject) =>
        init?.signal?.addEventListener("abort", () => reject(new Error("aborted")))
      );
    }
    const url = String(input);
    if (url.includes("openid-configuration")) {
      return Response.json({ token_endpoint: "https://auth.x.ai/oauth/token" });
    }
    if (url.includes("/oauth/token")) {
      const token = new URLSearchParams(String(init?.body)).get("refresh_token") ?? "";
      sent.push(token);
      if (!accepts || token !== `refresh-${rotation}`) return new Response("{}", { status: 400 });
      rotation += 1;
      return Response.json({
        access_token: `access-${rotation}`,
        refresh_token: `refresh-${rotation}`,
        expires_in: 3600,
      });
    }
    return Response.json({ config: { creditUsagePercent: 25 } });
  }) as typeof fetch;
  return sent;
}

const read = async (name = "live") =>
  (await fetchGrokWebQuota(`${name}-${++serial}`))?.used ?? null;

test.beforeEach(() => {
  connectionProxyTestOverride.resolveProxyForConnection = async (id) => {
    if (id.startsWith("dead")) throw new Error("proxy unavailable");
    return null;
  };
});

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  fs.chownSync = originalChown;
  syncBuiltinESMExports();
  connectionProxyTestOverride.resolveProxyForConnection = null;
  delete process.env.GROK_AUTH_PATH;
  fs.rmSync(folder, { recursive: true, force: true });
});

test("a read refreshes through its own proxy when the proxy of the first read fails", async () => {
  const file = login();
  const sent = upstream();
  assert.deepEqual(await Promise.all([read("dead"), read(), read()]), [null, 25, 25]);
  assert.deepEqual(sent, ["refresh-0"]);
  assert.equal(savedRefresh(file), "refresh-1");
});

test("a proxy that never answers does not hold up the read of another connection", async (t) => {
  const file = login();
  const sent = upstream();
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const silent = silentProxy.run(true, () => read());
  const live = read();
  await Promise.race([live, wait(3000)]); // the real clock: the mocked one stands still
  t.mock.timers.tick(10_000); // the reads give up here
  assert.deepEqual(await Promise.all([silent, live]), [null, 25]);
  assert.deepEqual(sent, ["refresh-0"]);
  assert.equal(savedRefresh(file), "refresh-1");
});

test("a login that lost its refresh token during the refresh sends nothing", async () => {
  const file = login();
  const sent = upstream();
  const next = globalThis.fetch;
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const entry = { ...expiredEntry(), refresh_token: undefined };
    fs.writeFileSync(file, JSON.stringify({ entry }));
    return next(input, init);
  }) as typeof fetch;
  assert.equal(await read(), null);
  assert.deepEqual(sent, []);
});

test("a login of another issuer, saved during the refresh, goes to that issuer", async () => {
  const file = login();
  upstream();
  const issuer = "https://accounts.x.ai";
  const sent: string[] = [];
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const { origin, pathname } = new URL(String(input));
    if (pathname.endsWith("openid-configuration")) {
      const entry = { ...expiredEntry(), refresh_token: "refresh-other", oidc_issuer: issuer };
      fs.writeFileSync(file, JSON.stringify({ entry }));
      return Response.json({ token_endpoint: `${origin}/oauth/token` });
    }
    if (pathname === "/oauth/token") {
      sent.push(`${origin} ${new URLSearchParams(String(init?.body)).get("refresh_token")}`);
      return Response.json({ access_token: "access-1", refresh_token: "refresh-1" });
    }
    return Response.json({ config: { creditUsagePercent: 25 } });
  }) as typeof fetch;
  assert.equal(await read(), 25);
  assert.deepEqual(sent, [`${issuer} refresh-other`]);
  assert.equal(savedRefresh(file), "refresh-1");
});

test("a refresh token that the issuer rejects is not sent again by the waiting reads", async () => {
  login();
  const sent = upstream(false);
  assert.deepEqual(await Promise.all([read(), read(), read()]), [null, null, null]);
  assert.deepEqual(sent, ["refresh-0"]);
});

test("the login file is written in place when its group cannot be kept", async () => {
  const file = login();
  const before = fs.statSync(file).ino;
  upstream();
  fs.chownSync = (() => {
    throw Object.assign(new Error("not permitted"), { code: "EPERM" });
  }) as typeof fs.chownSync;
  syncBuiltinESMExports();
  assert.equal(await read(), 25);
  assert.equal(savedRefresh(file), "refresh-1");
  assert.equal(fs.statSync(file).ino, before);
  assert.deepEqual(fs.readdirSync(folder), ["auth.json"]);
});

test("a leftover temporary file never receives the login", async () => {
  const file = login();
  const leftover = path.join(folder, "leftover");
  fs.writeFileSync(leftover, "old", { mode: 0o644 });
  fs.linkSync(leftover, `${file}.${process.pid}.tmp`);
  upstream();
  assert.equal(await read(), 25);
  assert.equal(savedRefresh(file), "refresh-1");
  assert.equal(fs.readFileSync(leftover, "utf8"), "old");
  assert.equal(fs.statSync(file).mode & 0o777, 0o600);
  assert.deepEqual(fs.readdirSync(folder).sort(), ["auth.json", "leftover"]);
});

/** A group of this user other than the primary one, when the file can be given to it. */
function secondGroup(file: string): number | undefined {
  return process.getgroups?.().find((gid) => {
    if (gid === process.getegid?.()) return false;
    try {
      fs.chownSync(file, fs.statSync(file).uid, gid);
      return fs.statSync(file).gid === gid;
    } catch {
      return false;
    }
  });
}

test("the login file keeps its group and mode", async (t) => {
  const file = login();
  const gid = secondGroup(file);
  if (gid === undefined) return t.skip("this user has no second group");
  fs.chmodSync(file, 0o640);
  upstream();
  assert.equal(await read(), 25);
  assert.equal(savedRefresh(file), "refresh-1");
  assert.equal(fs.statSync(file).gid, gid);
  assert.equal(fs.statSync(file).mode & 0o777, 0o640);
});
