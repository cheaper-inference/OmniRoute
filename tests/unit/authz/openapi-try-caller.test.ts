// The API explorer sends its request from the server process. These cases check what that request
// says about the caller, which targets it accepts and what it does with a redirect.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { NextRequest } from "next/server";
import { SignJWT } from "jose";
import { stampPeerIp } from "../../../scripts/dev/peer-stamp.mjs";
import { cleanupTempDataDir } from "../../_setup/tempDataDir.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-openapi-try-caller-"));
const CHANGED_ENV = [
  "DATA_DIR",
  "JWT_SECRET",
  "API_KEY_SECRET",
  "INITIAL_PASSWORD",
  "OMNIROUTE_PEER_STAMP_TOKEN",
  "OMNIROUTE_TRUST_PROXY",
  "OMNIROUTE_TRUSTED_PROXIES",
];
const originalEnv = new Map(CHANGED_ENV.map((name) => [name, process.env[name]]));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.JWT_SECRET = "openapi-try-caller-jwt-secret";
process.env.API_KEY_SECRET = "openapi-try-caller-key-secret";
process.env.INITIAL_PASSWORD = "openapi-try-caller-password";
process.env.OMNIROUTE_PEER_STAMP_TOKEN = "openapi-try-caller-stamp";
delete process.env.OMNIROUTE_TRUST_PROXY;
delete process.env.OMNIROUTE_TRUSTED_PROXIES;

const settingsDb = await import("../../../src/lib/db/settings.ts");
const { INTERNAL_CALL_HEADER, SELF_HOP_HEADER, ownListenerSelfHopToken } =
  await import("../../../open-sse/utils/selfHop.ts");
const { getRequestPeerLocality } = await import("../../../src/shared/utils/apiAuth.ts");
const { runAuthzPipeline } = await import("../../../src/server/authz/pipeline.ts");
const route = await import("../../../src/app/api/openapi/try/route.ts");

const ORIGIN = "http://localhost:20128";
const LOCAL = "127.0.0.1";
const OUTSIDE = "203.0.113.7";
const LAN = "192.168.0.20";
const ORDINARY_PATH = "/api/settings";

const originalFetch = globalThis.fetch;

test.before(async () => {
  await settingsDb.updateSettings({ requireLogin: true });
});

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(async () => {
  for (const [name, value] of originalEnv) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
  await cleanupTempDataDir(TEST_DATA_DIR);
});

async function sessionCookie(): Promise<string> {
  const token = await new SignJWT({ authenticated: true })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));
  return "auth_token=" + token;
}

/** A request as the pipeline sees it: the custom server stamps the address of the socket first. */
function arrive(
  peer: string,
  url: string,
  init: { method: string; headers: Headers; body?: string }
) {
  const incoming = {
    headers: Object.fromEntries(init.headers) as Record<string, string>,
    socket: { remoteAddress: peer },
  };
  stampPeerIp(incoming);
  return new NextRequest(url, { ...init, headers: incoming.headers });
}

type Sent = { headers: Headers; redirect?: RequestRedirect };

/** Calls the explorer from `peer` and returns its answer with the request it sent, if any. */
async function explore(
  peer: string,
  target: { path: string; method?: string; headers?: Record<string, string> },
  headers: Record<string, string> = {},
  origin = ORIGIN
): Promise<{ answer: Response; hop: Sent | null }> {
  let hop: Sent | null = null;
  globalThis.fetch = async (_input, init) => {
    hop = { headers: new Headers(init?.headers), redirect: init?.redirect };
    return Response.json({ ok: true });
  };

  const url = origin + "/api/openapi/try";
  const init = {
    method: "POST",
    headers: new Headers({ "content-type": "application/json", ...headers }),
    body: JSON.stringify(target),
  };
  const first = await runAuthzPipeline(arrive(peer, url, init), { enforce: true });
  assert.equal(first.headers.get("x-middleware-next"), "1", "refused: " + first.status);
  const handed = new Headers();
  for (const [name, value] of first.headers) {
    if (name.startsWith("x-middleware-request-")) {
      handed.set(name.slice("x-middleware-request-".length), value);
    }
  }
  const answer = await route.POST(new NextRequest(url, { ...init, headers: handed }));
  return { answer, hop };
}

test("the target receives the address of the caller", async () => {
  const cookie = await sessionCookie();
  for (const [peer, forwarded, address] of [
    [OUTSIDE, {}, OUTSIDE],
    [LAN, {}, LAN],
    [LOCAL, { "x-forwarded-for": OUTSIDE }, OUTSIDE],
    [LOCAL, {}, null],
  ] as const) {
    const { answer, hop } = await explore(peer, { path: ORDINARY_PATH }, { cookie, ...forwarded });
    assert.equal(hop?.headers.get("x-forwarded-for"), address, peer);
    assert.equal((await answer.json()).status, 200, peer);
  }
});

test("the target judges the caller, not the server that sends the request", async () => {
  const cookie = await sessionCookie();
  const typed = { [INTERNAL_CALL_HEADER]: "typed" };
  for (const [peer, locality] of [
    [LOCAL, "loopback"],
    [OUTSIDE, "remote"],
  ] as const) {
    const { hop } = await explore(peer, { path: ORDINARY_PATH, headers: typed }, { cookie });
    assert.ok(hop);
    // The server's own fetch marks each call to its own port.
    hop.headers.set(SELF_HOP_HEADER, ownListenerSelfHopToken());
    const arrived = arrive(LOCAL, ORIGIN + ORDINARY_PATH, { method: "GET", headers: hop.headers });
    assert.equal(getRequestPeerLocality(arrived), locality, peer);
  }
});

test("the target judges the caller on the default ports too, and only on the server's own port", async () => {
  const cookie = await sessionCookie();
  const previous = process.env.PORT;
  try {
    for (const [port, origin, own] of [
      ["80", "http://localhost", true],
      ["443", "https://localhost", true],
      ["20128", "http://localhost:20128", true],
      // A reverse proxy answers on the default port, in front of the server.
      ["20128", "https://localhost", false],
      ["20128", "http://localhost", false],
      ["80", "http://localhost:8080", false],
      ["80", "http://server.example", false],
    ] as const) {
      process.env.PORT = port;
      for (const [peer, locality] of [
        [LOCAL, "loopback"],
        [LAN, "remote"], // the address reached the server through a hop, on every port
        [OUTSIDE, "remote"],
      ] as const) {
        const name = [port, origin, peer].join(" ");
        const { hop } = await explore(peer, { path: ORDINARY_PATH }, { cookie }, origin);
        assert.ok(hop, name);
        assert.equal(hop.headers.has(INTERNAL_CALL_HEADER), own, name);
        if (!own) continue;
        hop.headers.set(SELF_HOP_HEADER, ownListenerSelfHopToken());
        const arrived = arrive(LOCAL, origin + ORDINARY_PATH, {
          method: "GET",
          headers: hop.headers,
        });
        assert.equal(getRequestPeerLocality(arrived), locality, name);
      }
    }
  } finally {
    if (previous === undefined) delete process.env.PORT;
    else process.env.PORT = previous;
  }
});

test("the form cannot say who is calling", async () => {
  const cookie = await sessionCookie();
  const typed = {
    "X-Forwarded-For": LOCAL,
    "X-Forwarded-Port": "1",
    "X-Real-IP": LOCAL,
    Forwarded: "for=" + LOCAL,
    Via: "1.1 form",
    "CF-Connecting-IP": LOCAL,
    "X-Internal-Test": "combo-health-check",
    "X-Custom": "kept",
  };
  for (const [peer, caller] of [
    [OUTSIDE, OUTSIDE],
    [LOCAL, null],
  ] as const) {
    const { hop } = await explore(peer, { path: ORDINARY_PATH, headers: typed }, { cookie });
    assert.ok(hop);
    assert.equal(hop.headers.get("x-forwarded-for"), caller, peer);
    for (const name of ["x-forwarded-port", "x-real-ip", "forwarded", "via"]) {
      assert.equal(hop.headers.get(name), null, peer + " " + name);
    }
    assert.equal(hop.headers.get("cf-connecting-ip"), null, peer);
    assert.equal(hop.headers.get("x-internal-test"), null, peer);
    assert.equal(hop.headers.get("x-custom"), "kept", peer);
  }
});

test("the target is checked after dot segments are resolved, and a redirect is shown, not followed", async () => {
  const cookie = await sessionCookie();
  for (const target of ["/api/../dashboard", "/api/%2e%2e/dashboard", "/v1/../login"]) {
    const { answer, hop } = await explore(LOCAL, { path: target }, { cookie });
    assert.equal(answer.status, 400, target);
    assert.equal(hop, null, target);
  }
  const { hop } = await explore(LOCAL, { path: ORDINARY_PATH + "?view=1" }, { cookie });
  assert.equal(hop?.redirect, "manual");
});
