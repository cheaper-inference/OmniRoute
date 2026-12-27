// A saved `gemini` connection is tested by the running server, which uses the proxy of the
// connection. The probe of the CLI calls Google only when the server is stopped.
import { after, afterEach, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import Database from "better-sqlite3";

const dataDir = mkdtempSync(join(tmpdir(), "cli-gemini-test-route-"));
process.env.DATA_DIR = dataDir;
process.env.OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED = "1";
process.env.OMNIROUTE_BASE_URL = "http://127.0.0.1:20128";
delete process.env.STORAGE_ENCRYPTION_KEY;

const { ensureProviderSchema, upsertApiKeyProviderConnection } =
  await import("../../bin/cli/provider-store.mjs");
const { runTestAllCommand, runTestCommand } = await import("../../bin/cli/commands/providers.mjs");

const db = new Database(join(dataDir, "storage.sqlite"));
ensureProviderSchema(db);
const connection = upsertApiKeyProviderConnection(db, {
  provider: "gemini",
  name: "Google AI",
  apiKey: "test-key",
});

const GOOGLE_HOST = "generativelanguage.googleapis.com";
const SERVER_HOST = "127.0.0.1";
const SERVER_TEST_PATH = `/api/providers/${connection.id}/test`;
const originalFetch = globalThis.fetch;
const originalLog = console.log;
const calls: { host: string; path: string }[] = [];
const logs: string[] = [];

beforeEach(() => {
  calls.length = 0;
  logs.length = 0;
  console.log = (...args: unknown[]) => logs.push(args.join(" "));
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  console.log = originalLog;
});

after(() => {
  db.close();
  rmSync(dataDir, { recursive: true, force: true });
});

/** Google refuses the key with 400. The server, when it is up, accepts the connection. */
function stubNetwork({ serverUp }: { serverUp: boolean }) {
  globalThis.fetch = (async (input: string | URL | Request) => {
    const url = new URL(input instanceof Request ? input.url : String(input));
    calls.push({ host: url.hostname, path: url.pathname });
    if (url.hostname === GOOGLE_HOST) {
      return Response.json(
        { error: { code: 400, details: [{ reason: "API_KEY_INVALID" }] } },
        { status: 400 }
      );
    }
    if (!serverUp) throw new Error("offline");
    return Response.json({ valid: true, error: null, status: "ok" });
  }) as typeof fetch;
}

/** Paths requested from one exact host, in order. */
function pathsCalledAt(host: string) {
  return calls.filter((call) => call.host === host).map((call) => call.path);
}

function savedStatus() {
  return db
    .prepare("SELECT test_status FROM provider_connections WHERE id = ?")
    .pluck()
    .get(connection.id);
}

test("with the server up, the server tests a gemini connection and the CLI does not call Google", async () => {
  stubNetwork({ serverUp: true });

  assert.equal(await runTestCommand(connection.id, { json: true }), 0);
  assert.equal(JSON.parse(logs.join("\n")).valid, true);
  await runTestAllCommand({ json: true });

  assert.equal(pathsCalledAt(SERVER_HOST).filter((path) => path === SERVER_TEST_PATH).length, 2);
  assert.deepEqual(pathsCalledAt(GOOGLE_HOST), []);
});

test("with the server stopped, the CLI tests a gemini connection at Google", async () => {
  stubNetwork({ serverUp: false });

  assert.equal(await runTestCommand(connection.id, { json: true }), 1);
  assert.equal(JSON.parse(logs.join("\n")).error, "Invalid API key");

  assert.deepEqual(pathsCalledAt(GOOGLE_HOST), ["/v1beta/models"]);
  assert.equal(pathsCalledAt(SERVER_HOST).includes(SERVER_TEST_PATH), false);
  assert.equal(savedStatus(), "error");
});
