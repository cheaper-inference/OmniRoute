/**
 * POST /api/tunnels/ngrok with an `authToken` in the body opens the tunnel on the ngrok
 * account that token belongs to. The route stays reachable remotely (the dashboard polls
 * and toggles it through a tunnel too), so a caller with a stolen management credential
 * could publish the instance on an address the operator does not control.
 *
 * The body token is therefore accepted only from the callers the LOCAL_ONLY routes accept
 * (loopback or private LAN, never through a reverse proxy). A remote caller can still
 * enable the tunnel without a body token, which uses the server's NGROK_AUTHTOKEN.
 *
 * No test here reaches ngrok: a fake running listener makes startNgrokTunnel() return the
 * current status, and the remote no-token case stops at "needs_auth".
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import type { NextRequest } from "next/server";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ngrok-body-token-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_STAMP_TOKEN = process.env.OMNIROUTE_PEER_STAMP_TOKEN;
const ORIGINAL_NGROK_TOKEN = process.env.NGROK_AUTHTOKEN;
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "ngrok-body-token-secret";
// A stamping server is "in front": the route trusts the pipeline's locality header.
process.env.OMNIROUTE_PEER_STAMP_TOKEN = "ngrok-body-token-stamp-token";
delete process.env.NGROK_AUTHTOKEN;

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const { AUTHZ_HEADER_PEER_LOCALITY } = await import("../../src/server/authz/headers.ts");
const ngrokRoute = await import("../../src/app/api/tunnels/ngrok/route.ts");

// requireLogin=false: every caller is authenticated, so the locality gate is the only
// thing between a remote caller and a tunnel on someone else's ngrok account.
await settingsDb.updateSettings({ requireLogin: false });

const FAKE_URL = "https://fake-tunnel.ngrok.example";
const BODY_TOKEN = "body-token-from-the-caller";
const ngrokGlobal = globalThis as unknown as { __ngrokListener?: unknown };

test.after(() => {
  delete ngrokGlobal.__ngrokListener;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_STAMP_TOKEN === undefined) delete process.env.OMNIROUTE_PEER_STAMP_TOKEN;
  else process.env.OMNIROUTE_PEER_STAMP_TOKEN = ORIGINAL_STAMP_TOKEN;
  if (ORIGINAL_NGROK_TOKEN === undefined) delete process.env.NGROK_AUTHTOKEN;
  else process.env.NGROK_AUTHTOKEN = ORIGINAL_NGROK_TOKEN;
});

type Locality = "loopback" | "lan" | "remote";

async function postFrom(locality: Locality, body: Record<string, unknown>) {
  const request = new Request("http://omniroute.example/api/tunnels/ngrok", {
    method: "POST",
    headers: { "content-type": "application/json", [AUTHZ_HEADER_PEER_LOCALITY]: locality },
    body: JSON.stringify(body),
  });
  const response = await ngrokRoute.POST(request as unknown as NextRequest);
  return { status: response.status, body: (await response.json()) as Record<string, unknown> };
}

/** Runs fn with a listener that reports a running tunnel, so no start reaches ngrok. */
async function withRunningListener<T>(fn: () => Promise<T>): Promise<T> {
  ngrokGlobal.__ngrokListener = { url: () => FAKE_URL };
  try {
    return await fn();
  } finally {
    delete ngrokGlobal.__ngrokListener;
  }
}

test("a remote caller cannot enable the tunnel with an authToken in the body", async () => {
  const { status, body } = await withRunningListener(() =>
    postFrom("remote", { action: "enable", authToken: BODY_TOKEN })
  );
  assert.equal(status, 403);
  assert.equal(typeof body.error, "string");
  assert.ok(!JSON.stringify(body).includes(BODY_TOKEN), "the refusal must not echo the token");
  assert.equal(body.status, undefined, "a refused call returns no tunnel status");
});

for (const locality of ["loopback", "lan"] as const) {
  test(`a ${locality} caller can still enable the tunnel with an authToken in the body`, async () => {
    const { status, body } = await withRunningListener(() =>
      postFrom(locality, { action: "enable", authToken: BODY_TOKEN })
    );
    assert.equal(status, 200);
    assert.equal(body.success, true);
    assert.equal((body.status as { publicUrl?: unknown }).publicUrl, FAKE_URL);
  });
}

test("a remote caller can still enable the tunnel without a body token", async () => {
  for (const authToken of [undefined, "", "   "]) {
    const { status, body } = await postFrom("remote", { action: "enable", authToken });
    assert.equal(status, 200, `authToken ${JSON.stringify(authToken)} is not a body token`);
    // No NGROK_AUTHTOKEN in this process, so the server-side start stops at needs_auth.
    assert.equal((body.status as { phase?: unknown }).phase, "needs_auth");
  }
});

test("a remote caller can still disable the tunnel", async () => {
  const { status, body } = await postFrom("remote", { action: "disable", authToken: BODY_TOKEN });
  assert.equal(status, 200);
  assert.equal(body.action, "disable");
});
