/**
 * `POST /api/v1/me/connections/claude/setup-token` (IAF-2818 R2): server-side OAuth
 * exchange that records a long-lived setup-token connection. Local HTTP stub on
 * 21960-21979; fictional token; no external network.
 */

import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import type { AddressInfo } from "node:net";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-claude-st-oauth-route-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "claude-st-oauth-route-test-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.CLAUDE_OAUTH_CLIENT_ID = "9d1c250a-e61b-44d9-88ed-5944d1962f5e";
const previousEncryptionKey = process.env.STORAGE_ENCRYPTION_KEY;
process.env.STORAGE_ENCRYPTION_KEY = crypto.randomBytes(32).toString("hex");
const previousTokenUrl = process.env.CLAUDE_OAUTH_TOKEN_URL;

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { buildApiKeyConnectionsFixture } = await import("../helpers/apiKeyConnectionsFixture.ts");
const route = await import("../../src/app/api/v1/me/connections/claude/setup-token/route.ts");
const pasteRoute = await import("../../src/app/api/v1/me/connections/claude/token/route.ts");

const PREFIX = ["sk", "ant", "oat01"].join("-") + "-";
const TOKEN = `${PREFIX}TESTEsegredo0123456789abcdefghij_-XYZ`;
const TOKEN_2 = `${PREFIX}TESTEoutroSEGREDO9876543210zyxwvu_-QRS`;
const CODE = "CODIGOtesteABC123xyz";
const REFRESH = "REFRESH-FICTICIO-nao-gravar";
const VERIFIER = crypto.randomBytes(32).toString("base64url");
const STATE = crypto.randomBytes(32).toString("base64url");

let upstreamHits: Array<Record<string, unknown> | null> = [];
let respond: (res: http.ServerResponse) => void = (res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify({ access_token: TOKEN, refresh_token: REFRESH, expires_in: 31536000 }));
};
const server = http.createServer((req, res) => {
  const chunks: Buffer[] = [];
  req.on("data", (c) => chunks.push(c));
  req.on("end", () => {
    try {
      upstreamHits.push(JSON.parse(Buffer.concat(chunks).toString("utf8")));
    } catch {
      upstreamHits.push(null);
    }
    respond(res);
  });
});

test.before(async () => {
  await settingsDb.updateSettings({ requireLogin: false });
  for (let port = 21960; port <= 21979; port++) {
    try {
      await new Promise<void>((resolve, reject) => {
        server.once("error", reject);
        server.listen(port, "127.0.0.1", () => {
          server.off("error", reject);
          resolve();
        });
      });
      break;
    } catch {
      /* busy */
    }
  }
  const addr = server.address() as AddressInfo;
  assert.ok(addr && addr.port >= 21960 && addr.port <= 21979);
  process.env.CLAUDE_OAUTH_TOKEN_URL = `http://127.0.0.1:${addr.port}/v1/oauth/token`;
});

test.beforeEach(() => {
  upstreamHits = [];
  respond = (res) => {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ access_token: TOKEN, refresh_token: REFRESH, expires_in: 31536000 }));
  };
});

test.after(async () => {
  server.closeAllConnections();
  await new Promise((r) => server.close(r));
  if (previousTokenUrl === undefined) delete process.env.CLAUDE_OAUTH_TOKEN_URL;
  else process.env.CLAUDE_OAUTH_TOKEN_URL = previousTokenUrl;
  if (previousEncryptionKey === undefined) delete process.env.STORAGE_ENCRYPTION_KEY;
  else process.env.STORAGE_ENCRYPTION_KEY = previousEncryptionKey;
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

function post(body: unknown, bearer?: string, extraHeaders: Record<string, string> = {}) {
  const headers: Record<string, string> = { "Content-Type": "application/json", ...extraHeaders };
  if (bearer !== undefined) headers.Authorization = bearer;
  const init: RequestInit = { method: "POST", headers };
  if (body !== undefined) init.body = typeof body === "string" ? body : JSON.stringify(body);
  return route.POST(new Request("http://localhost/api/v1/me/connections/claude/setup-token", init));
}

const goodBody = (over: Record<string, unknown> = {}) => ({
  code: `${CODE}#${STATE}`,
  codeVerifier: VERIFIER,
  state: STATE,
  ...over,
});

function dumpDb(): string {
  const db = core.getDbInstance();
  const tables = db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")
    .all() as Array<{ name: string }>;
  const out: string[] = [];
  for (const { name } of tables) {
    const rows = db.prepare(`SELECT * FROM "${name}"`).all() as Array<Record<string, unknown>>;
    for (const row of rows) {
      for (const v of Object.values(row)) {
        if (typeof v === "string") out.push(v);
        else if (Buffer.isBuffer(v)) out.push(v.toString("utf8"));
      }
    }
  }
  return out.join("\n");
}

function captureConsole() {
  const lines: string[] = [];
  const original = { ...console };
  const grab = (...a: unknown[]) =>
    lines.push(a.map((x) => (x instanceof Error ? x.stack || x.message : String(x))).join(" "));
  console.log = console.warn = console.error = console.info = grab;
  return { lines, restore: () => Object.assign(console, original) };
}

// ── auth ──────────────────────────────────────────────────────────────────

test("401 without a Bearer, with an unknown key, 403 without self:usage; upstream untouched", async () => {
  const fixture = await buildApiKeyConnectionsFixture();
  assert.equal((await post(goodBody())).status, 401);
  assert.equal((await post(goodBody(), "Bearer sk_unknown_key_value")).status, 401);
  const plain = await apiKeysDb.createApiKey("no-scope", "machine1234567890");
  assert.equal((await post(goodBody(), `Bearer ${plain.key}`)).status, 403);
  assert.ok(fixture.zeroConnections.apiKey.key);
  assert.equal(upstreamHits.length, 0);
});

// ── validation ────────────────────────────────────────────────────────────

test("validation: size, JSON, types and state_mismatch (no upstream call)", async () => {
  const fixture = await buildApiKeyConnectionsFixture();
  const bearer = `Bearer ${fixture.zeroConnections.apiKey.key}`;

  const big = await post({ ...goodBody(), pad: "x".repeat(9000) }, bearer);
  assert.equal(big.status, 413);
  assert.deepEqual(await big.json(), { error: "payload_too_large" });

  for (const body of [
    "not json",
    {},
    goodBody({ code: 42 }),
    goodBody({ code: "" }),
    goodBody({ codeVerifier: "short" }),
    goodBody({ codeVerifier: "a".repeat(129) }),
    goodBody({ state: "" }),
    goodBody({ state: "s".repeat(257) }),
    goodBody({ code: `${CODE}#a#b` }),
  ]) {
    const res = await post(body, bearer);
    assert.equal(res.status, 400, JSON.stringify(body).slice(0, 60));
    assert.equal((await res.json()).error, "invalid_request");
  }

  const mismatch = await post(goodBody({ code: `${CODE}#${STATE}x` }), bearer);
  assert.equal(mismatch.status, 400);
  assert.deepEqual(await mismatch.json(), { error: "invalid_request", reason: "state_mismatch" });
  assert.equal(upstreamHits.length, 0, "no upstream call before local validation passes");
});

// ── success ───────────────────────────────────────────────────────────────

test("success: stores an encrypted setup_token connection linked to the key", async () => {
  const fixture = await buildApiKeyConnectionsFixture();
  const key = fixture.zeroConnections.apiKey;
  const before = Date.now();
  const res = await post(goodBody(), `Bearer ${key.key}`);
  assert.equal(res.status, 201);
  const body = await res.json();
  assert.equal(body.status, "created");
  assert.equal(body.provider, "claude");
  assert.equal(body.authMethod, "setup_token");
  assert.deepEqual(Object.keys(body).sort(), [
    "authMethod",
    "connectionId",
    "name",
    "provider",
    "status",
  ]);

  assert.equal(upstreamHits.length, 1);
  const sent = upstreamHits[0]!;
  assert.equal(sent.code, CODE, "code#state is split before the exchange");
  assert.equal(sent.state, STATE);
  assert.equal(sent.code_verifier, VERIFIER);
  assert.equal(sent.expires_in, 31536000);
  assert.equal(sent.grant_type, "authorization_code");

  const conn = (await providersDb.getProviderConnectionById(body.connectionId)) as Record<
    string,
    unknown
  >;
  assert.equal(conn.accessToken, TOKEN);
  assert.equal(conn.refreshToken ?? null, null);
  assert.equal(conn.authType, "oauth");
  assert.ok(Math.abs(Date.parse(String(conn.expiresAt)) - (before + 31536000_000)) < 15_000);
  const data = conn.providerSpecificData as Record<string, unknown>;
  assert.equal(data.authMethod, "setup_token");
  assert.equal(data.ownerKeyId, key.id);
  assert.equal(data.linkSource, "oauth_setup_token");
  assert.deepEqual(data.scopes, ["user:inference"]);

  const apiKey = await apiKeysDb.getApiKeyById(key.id);
  assert.ok(apiKey?.allowedConnections?.includes(body.connectionId));

  const raw = JSON.stringify(
    core
      .getDbInstance()
      .prepare("SELECT * FROM provider_connections WHERE id = ?")
      .get(body.connectionId)
  );
  assert.ok(!raw.includes(TOKEN.slice(PREFIX.length)), "token is encrypted at rest");
  assert.ok(!dumpDb().includes(REFRESH), "refresh_token is discarded, never stored");
});

test("code without #state works; a second exchange updates the same connection", async () => {
  const fixture = await buildApiKeyConnectionsFixture();
  const bearer = `Bearer ${fixture.zeroConnections.apiKey.key}`;
  const first = await post(goodBody({ code: CODE }), bearer);
  assert.equal(first.status, 201);
  const { connectionId } = await first.json();

  respond = (res) => {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ access_token: TOKEN_2 }));
  };
  const before = Date.now();
  const second = await post(goodBody(), bearer);
  assert.equal(second.status, 200);
  const body = await second.json();
  assert.equal(body.status, "updated");
  assert.equal(body.connectionId, connectionId);
  const conn = (await providersDb.getProviderConnectionById(connectionId)) as Record<
    string,
    unknown
  >;
  assert.equal(conn.accessToken, TOKEN_2);
  assert.ok(
    Math.abs(Date.parse(String(conn.expiresAt)) - (before + 365 * 86_400_000)) < 15_000,
    "no expires_in => +365 d"
  );
});

test("pasting a token afterwards (R1 route) clears linkSource and expiresAt", async () => {
  const fixture = await buildApiKeyConnectionsFixture();
  const bearer = `Bearer ${fixture.zeroConnections.apiKey.key}`;
  const first = await post(goodBody(), bearer);
  const { connectionId } = await first.json();
  const pasted = await pasteRoute.POST(
    new Request("http://localhost/api/v1/me/connections/claude/token", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: bearer },
      body: JSON.stringify({ token: TOKEN_2 }),
    })
  );
  assert.equal(pasted.status, 200);
  const conn = (await providersDb.getProviderConnectionById(connectionId)) as Record<
    string,
    unknown
  >;
  assert.equal(conn.expiresAt ?? null, null);
  assert.equal((conn.providerSpecificData as Record<string, unknown>).linkSource, undefined);
});

// ── upstream failures ─────────────────────────────────────────────────────

test("upstream failures map to invalid_grant / upstream_unavailable / upstream_invalid_token and create nothing", async () => {
  const fixture = await buildApiKeyConnectionsFixture();
  const key = fixture.zeroConnections.apiKey;
  const bearer = `Bearer ${key.key}`;
  const countBefore = (await providersDb.getProviderConnections({ provider: "claude" })).length;

  const cases: Array<[(res: http.ServerResponse) => void, number, string]> = [
    [(res) => (res.writeHead(400), res.end('{"error":"invalid_grant"}')), 400, "invalid_grant"],
    [(res) => (res.writeHead(401), res.end("{}")), 400, "invalid_grant"],
    [(res) => (res.writeHead(500), res.end("boom")), 502, "upstream_unavailable"],
    [(res) => (res.writeHead(429), res.end("{}")), 502, "upstream_unavailable"],
    [(res) => (res.writeHead(200), res.end("<html>")), 502, "upstream_unavailable"],
    [
      (res) => (res.writeHead(200), res.end(JSON.stringify({ access_token: "nao-e-setup-token" }))),
      502,
      "upstream_invalid_token",
    ],
  ];
  for (const [fn, status, error] of cases) {
    respond = fn;
    const res = await post(goodBody(), bearer);
    assert.equal(res.status, status, error);
    assert.deepEqual(await res.json(), { error });
  }
  const countAfter = (await providersDb.getProviderConnections({ provider: "claude" })).length;
  assert.equal(countAfter, countBefore, "no connection is created on failure");
});

// ── no leaks ──────────────────────────────────────────────────────────────

test("no code, verifier, state, token or upstream body in logs, responses or audit", async () => {
  const fixture = await buildApiKeyConnectionsFixture();
  const bearer = `Bearer ${fixture.zeroConnections.apiKey.key}`;
  const cap = captureConsole();
  const texts: string[] = [];
  try {
    for (const fn of [
      (res: http.ServerResponse) => (
        res.writeHead(400),
        res.end(JSON.stringify({ detail: `eco ${CODE} ${VERIFIER} ${TOKEN}` }))
      ),
      (res: http.ServerResponse) => (res.writeHead(500), res.end(`eco ${CODE} ${TOKEN}`)),
      (res: http.ServerResponse) => (
        res.writeHead(200),
        res.end(JSON.stringify({ access_token: TOKEN, refresh_token: REFRESH }))
      ),
    ]) {
      respond = fn;
      const res = await post(goodBody(), bearer);
      texts.push(await res.text());
    }
  } finally {
    cap.restore();
  }
  const all = [...texts, ...cap.lines].join("\n");
  const secrets = [CODE, VERIFIER, STATE, TOKEN, TOKEN.slice(PREFIX.length), REFRESH, "eco "];
  for (const s of secrets) assert.ok(!all.includes(s), `leaked ${s.slice(0, 6)}`);
  const db = dumpDb();
  for (const s of [CODE, VERIFIER, STATE, REFRESH, TOKEN.slice(PREFIX.length)]) {
    assert.ok(!db.includes(s), `database holds ${s.slice(0, 6)}`);
  }
});

test("failed exchange leaves a log and an audit row with class and status, and no secret (R2P2-02)", async () => {
  const fixture = await buildApiKeyConnectionsFixture();
  const key = fixture.zeroConnections.apiKey;
  const bearer = `Bearer ${key.key}`;
  const cap = captureConsole();
  try {
    respond = (res) => (
      res.writeHead(403),
      res.end(`<html>WAF ${CODE} ${VERIFIER} ${STATE} ${TOKEN}</html>`)
    );
    assert.equal((await post(goodBody(), bearer)).status, 400);
    respond = (res) => (res.writeHead(503), res.end(`eco ${CODE} ${TOKEN}`));
    assert.equal((await post(goodBody(), bearer)).status, 502);
    respond = (res) => (
      res.writeHead(200),
      res.end(JSON.stringify({ access_token: "nao-e-setup-token", extra: CODE }))
    );
    assert.equal((await post(goodBody(), bearer)).status, 502);
    const mismatch = await post(goodBody({ code: `${CODE}#outro-state-${STATE}` }), bearer);
    assert.equal(mismatch.status, 400);
  } finally {
    cap.restore();
  }

  const failLines = cap.lines.filter((l) => l.includes("setup-token exchange failed"));
  assert.equal(failLines.length, 4);
  assert.ok(failLines[0].includes('"errorClass":"invalid_grant"'));
  assert.ok(failLines[0].includes('"upstreamStatus":403'));
  assert.ok(failLines[1].includes('"errorClass":"upstream_unavailable"'));
  assert.ok(failLines[1].includes('"upstreamStatus":503'));
  assert.ok(failLines[2].includes('"errorClass":"upstream_invalid_token"'));
  assert.ok(failLines[3].includes('"errorClass":"state_mismatch"'));
  assert.ok(failLines[0].includes(key.id), "logs the API key id");
  assert.ok(!failLines[0].includes(key.key), "never the API key itself");

  const rows = core
    .getDbInstance()
    .prepare("SELECT status, details FROM audit_log WHERE action = ? AND status = 'failure'")
    .all("apiKey.connections.link") as Array<{ status: string; details: string }>;
  assert.ok(rows.length >= 4, "failures are audited with the link mechanism");
  const audited = rows.map((r) => r.details).join("\n");
  assert.ok(audited.includes('"errorClass":"invalid_grant"'));
  assert.ok(audited.includes('"upstreamStatus":403'));

  const all = [...cap.lines, audited].join("\n");
  const secrets = [CODE, VERIFIER, STATE, TOKEN, TOKEN.slice(PREFIX.length), "eco ", "WAF"];
  for (const s of secrets) assert.ok(!all.includes(s), `leaked ${s.slice(0, 6)}`);
  assert.ok(!all.includes("127.0.0.1"), "no upstream URL in the trace");
});

// ── abuse guards ──────────────────────────────────────────────────────────

test("a chunked body without Content-Length is cut at 8 KB (413)", async () => {
  const fixture = await buildApiKeyConnectionsFixture();
  const bearer = `Bearer ${fixture.zeroConnections.apiKey.key}`;
  const chunk = new TextEncoder().encode("x".repeat(1024));
  let sent = 0;
  const stream = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (sent >= 64) return controller.close();
      sent++;
      controller.enqueue(chunk);
    },
  });
  const res = await route.POST(
    new Request("http://localhost/api/v1/me/connections/claude/setup-token", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: bearer },
      body: stream,
      duplex: "half",
    } as RequestInit)
  );
  assert.equal(res.status, 413);
  assert.ok(sent < 64, "the stream was not read to the end");
  assert.equal(upstreamHits.length, 0);
});

test("per-key rate limit: the 11th exchange in a minute is a 429 and never reaches upstream", async () => {
  const fixture = await buildApiKeyConnectionsFixture();
  const bearer = `Bearer ${fixture.zeroConnections.apiKey.key}`;
  respond = (res) => (res.writeHead(400), res.end("{}"));
  const statuses: number[] = [];
  for (let i = 0; i < 11; i++) statuses.push((await post(goodBody(), bearer)).status);
  assert.deepEqual(statuses, [...Array(10).fill(400), 429]);
  assert.equal(upstreamHits.length, 10);
  const limited = await post(goodBody(), bearer);
  assert.equal(limited.status, 429);
  assert.deepEqual(await limited.json(), { error: "rate_limited" });
  assert.ok(limited.headers.get("Retry-After"));
  // another key is not affected
  const other = await buildApiKeyConnectionsFixture();
  assert.equal((await post(goodBody(), `Bearer ${other.zeroConnections.apiKey.key}`)).status, 400);
});

test("global cap on exchanges in flight: the excess gets 429 without hitting upstream", async () => {
  const held: http.ServerResponse[] = [];
  respond = (res) => {
    held.push(res);
  };
  const keys: string[] = [];
  for (let i = 0; i < 10; i++) {
    const k = await apiKeysDb.createApiKey(`inflight-${i}`, "machine1234567890", ["self:usage"]);
    keys.push(k.key);
  }
  const pending = keys.map((k) => post(goodBody(), `Bearer ${k}`));
  // wait until the stub holds the 8 admitted requests and the 2 others were refused
  for (let i = 0; i < 100 && held.length < 8; i++) await new Promise((r) => setTimeout(r, 20));
  assert.equal(held.length, 8);
  assert.equal(upstreamHits.length, 8);
  for (const res of held) {
    res.writeHead(400);
    res.end("{}");
  }
  const statuses = (await Promise.all(pending)).map((r) => r.status).sort();
  assert.deepEqual(statuses, [400, 400, 400, 400, 400, 400, 400, 400, 429, 429]);
});

test("a UTF-8 BOM before the JSON body is tolerated", async () => {
  const fixture = await buildApiKeyConnectionsFixture();
  const res = await post(
    `﻿${JSON.stringify(goodBody())}`,
    `Bearer ${fixture.zeroConnections.apiKey.key}`
  );
  assert.equal(res.status, 201);
});
