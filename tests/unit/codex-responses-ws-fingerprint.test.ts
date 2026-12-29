import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-codex-ws-fingerprint-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.APP_LOG_TO_FILE = "false";
process.env.OMNIROUTE_WS_BRIDGE_SECRET = "bridge-secret";

const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { POST } = await import("../../src/app/api/internal/codex-responses-ws/route.ts");
const { getCodexConvergedSessionId, getCodexConvergedThreadId, getCodexInstallationId } =
  await import("../../open-sse/config/codexIdentity.ts");

function resetDb() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(resetDb);
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("Codex internal websocket bridge prepare preserves original OAuth identity in off mode", async () => {
  await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "Codex WS off",
    accessToken: "oauth-token",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { codexFingerprintMode: "off" },
  });

  const response = await POST(
    new Request("http://omniroute.local/api/internal/codex-responses-ws", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-omniroute-ws-bridge-secret": "bridge-secret",
      },
      body: JSON.stringify({
        action: "prepare",
        requestUrl: "http://omniroute.local/v1/responses",
        headers: { "session-id": "client-session", "thread-id": "client-thread" },
        response: { model: "codex/gpt-5.5", input: "hello" },
      }),
    })
  );
  const body = await response.json();

  assert.equal(response.status, 200, JSON.stringify(body));
  assert.equal(body.headers["session-id"], "client-session");
  assert.equal(body.headers["thread-id"], "client-thread");
});

type Json = Record<string, unknown>;

const IDENTITY_HEADERS = [
  "session-id",
  "session_id",
  "thread-id",
  "x-client-request-id",
  "x-codex-installation-id",
  "x-codex-window-id",
  "x-codex-turn-metadata",
];

/** One `prepare` call on a fresh OAuth connection, with what the bridge would send upstream. */
async function prepareTurn(mode: string, headers: Record<string, string>, response: Json) {
  const connection = await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: `Codex WS ${mode}`,
    accessToken: "oauth-token",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { codexFingerprintMode: mode },
  });
  const result = await POST(
    new Request("http://omniroute.local/api/internal/codex-responses-ws", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-omniroute-ws-bridge-secret": "bridge-secret",
      },
      body: JSON.stringify({
        action: "prepare",
        requestUrl: "http://omniroute.local/v1/responses",
        headers,
        response: { model: "codex/gpt-5.5", input: "hello", ...response },
      }),
    })
  );
  const body = await result.json();
  assert.equal(result.status, 200, JSON.stringify(body));
  const sent = body.headers as Record<string, string>;
  return {
    psd: connection.providerSpecificData as Json,
    connectionId: String(connection.id),
    identity: Object.fromEntries(
      IDENTITY_HEADERS.filter((name) => sent[name] !== undefined).map((name) => [name, sent[name]])
    ),
    response: body.response as Json,
  };
}

const SESSION = "ses_0123456789abcdef0123456789";

for (const mode of ["session", "full"]) {
  test(`#22910: the bridge gives a client that is not Codex its cache session and no envelope (${mode})`, async () => {
    const byKey = await prepareTurn(mode, {}, { prompt_cache_key: SESSION });
    const installationId = getCodexInstallationId(byKey.psd, byKey.connectionId);
    assert.deepEqual(byKey.identity, {
      "session-id": SESSION,
      session_id: SESSION,
      "x-codex-installation-id": installationId,
    });
    assert.deepEqual(byKey.response.client_metadata, { "x-codex-installation-id": installationId });
    assert.equal(byKey.response.prompt_cache_key, SESSION);

    resetDb();
    const bySessionId = await prepareTurn(mode, {}, { session_id: SESSION });
    assert.equal(bySessionId.identity["session_id"], SESSION);
    assert.equal(bySessionId.identity["thread-id"], undefined);
    assert.equal(bySessionId.response.prompt_cache_key, SESSION);

    resetDb();
    const otherKey = await prepareTurn(
      mode,
      { "x-session-id": SESSION },
      { prompt_cache_key: "caller-cache-key" }
    );
    const converged =
      mode === "full"
        ? getCodexConvergedSessionId(otherKey.psd, otherKey.connectionId)
        : getCodexConvergedThreadId(SESSION, otherKey.psd, otherKey.connectionId);
    assert.deepEqual(otherKey.identity, {
      "session-id": converged,
      session_id: converged,
      "x-codex-installation-id": getCodexInstallationId(otherKey.psd, otherKey.connectionId),
    });
    assert.equal(otherKey.response.prompt_cache_key, "caller-cache-key");
  });
}

test("#22910: device and off modes on the bridge stay as they were for other clients", async () => {
  const device = await prepareTurn("device", {}, { prompt_cache_key: SESSION });
  assert.deepEqual(device.identity, {
    "x-codex-installation-id": getCodexInstallationId(device.psd, device.connectionId),
  });
  assert.equal(device.response.prompt_cache_key, SESSION);

  resetDb();
  const off = await prepareTurn("off", {}, { prompt_cache_key: SESSION });
  assert.deepEqual(off.identity, {});
  assert.equal(off.response.prompt_cache_key, SESSION);
});

// Codex itself, with the handshake headers scripts/dev/responses-ws-proxy.mjs forwards. These
// cases pass with and without the #22910 change.
const CODEX_SESSION = "019a0000-1111-4222-8333-000000022910";
const CODEX_HEADERS = {
  originator: "codex_cli_rs",
  "user-agent": "codex_cli_rs/0.179.0 (Ubuntu 24.4.0; x86_64) xterm",
  "session-id": CODEX_SESSION,
  "x-codex-window-id": `${CODEX_SESSION}:0`,
  "x-codex-turn-metadata": JSON.stringify({ session_id: CODEX_SESSION, turn_id: "turn-1" }),
};

test("#22910: Codex over the bridge keeps its envelope in session mode", async () => {
  const sent = await prepareTurn("session", CODEX_HEADERS, { prompt_cache_key: CODEX_SESSION });
  const sessionId = getCodexConvergedSessionId(sent.psd, sent.connectionId);
  const threadId = getCodexConvergedThreadId(CODEX_SESSION, sent.psd, sent.connectionId);
  const { "x-codex-turn-metadata": rawTurn, ...identity } = sent.identity;
  assert.deepEqual(identity, {
    "session-id": sessionId,
    session_id: sessionId,
    "thread-id": threadId,
    "x-client-request-id": threadId,
    "x-codex-installation-id": getCodexInstallationId(sent.psd, sent.connectionId),
    "x-codex-window-id": `${threadId}:0`,
  });
  const turn = JSON.parse(rawTurn) as Json;
  const metadata = sent.response.client_metadata as Json;
  assert.equal(turn.thread_id, threadId);
  assert.equal(metadata.thread_id, threadId);
  assert.equal(metadata.turn_id, turn.turn_id);
  assert.equal(sent.response.prompt_cache_key, CODEX_SESSION);
});

test("#22910: Codex over the bridge is unchanged in device and off modes", async () => {
  const device = await prepareTurn("device", CODEX_HEADERS, { prompt_cache_key: CODEX_SESSION });
  assert.deepEqual(device.identity, {
    "x-codex-installation-id": getCodexInstallationId(device.psd, device.connectionId),
  });

  resetDb();
  const off = await prepareTurn("off", CODEX_HEADERS, { prompt_cache_key: CODEX_SESSION });
  assert.deepEqual(off.identity, {
    "session-id": CODEX_SESSION,
    "x-codex-window-id": CODEX_HEADERS["x-codex-window-id"],
    "x-codex-turn-metadata": CODEX_HEADERS["x-codex-turn-metadata"],
  });
});
