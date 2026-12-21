import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";

settleConnectionFollowUpsAfterEachTest();

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-restriction-log-"));
process.env.DATA_DIR = dataDir;
const originalFetch = globalThis.fetch;

const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { getProviderCredentials } = await import("../../src/sse/services/auth.ts");

test.after(() => {
  globalThis.fetch = originalFetch;
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const suspended = "Your account has been suspended.";

/** Sends one request the upstream refuses with 403; returns the terminal-status warnings. */
async function terminalWarnings(
  t: TestContext,
  provider: "openai" | "kimi-coding-apikey",
  model: string,
  message: string
) {
  const conn = await createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider} ${t.name}`,
    apiKey: `fixture-${t.name}`,
    isActive: true,
    testStatus: "active",
  });
  const id = String(conn.id);
  const credentials = await getProviderCredentials(provider, null, [id], model);
  assert.equal(credentials?.connectionId, id, "the new connection must be routable");

  let wireAttempts = 0;
  globalThis.fetch = async () => {
    wireAttempts++;
    return Response.json({ error: { type: "permission_error", message } }, { status: 403 });
  };
  const warn = t.mock.method(console, "warn", () => {});
  try {
    const body = { model, stream: false, messages: [{ role: "user", content: t.name }] };
    await handleChatCore({
      body,
      modelInfo: { provider, model, targetFormat: provider === "openai" ? "openai" : "claude" },
      credentials,
      connectionId: id,
      forcedConnectionId: id,
      skipUpstreamRetry: true,
      clientRawRequest: { endpoint: "/v1/chat/completions", headers: new Headers(), body },
      log: { debug() {}, info() {}, warn() {}, error() {} },
    } as Parameters<typeof handleChatCore>[0]);
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.equal(wireAttempts, 1);
  return warn.mock.calls
    .map((call) => String(call.arguments[0]))
    .filter((line) => line.startsWith(`[provider] Node ${id} `));
}

test("non-Kimi ban logs that the connection is disabled (#21732)", async (t) => {
  const warnings = await terminalWarnings(t, "openai", "gpt-4o-mini", "SENTINEL_BLOCKED");
  assert.ok(
    warnings.some((line) => line.endsWith("banned (403) -- disabling permanently")),
    JSON.stringify(warnings)
  );
  assert.ok(!warnings.some((line) => line.includes("provider restriction recorded")));
});

test("non-Kimi account deactivation logs that the connection is disabled (#21732)", async (t) => {
  const warnings = await terminalWarnings(t, "openai", "gpt-4o-mini", suspended);
  assert.ok(
    warnings.some((line) => line.endsWith("account deactivated (403) -- disabling permanently")),
    JSON.stringify(warnings)
  );
  assert.ok(!warnings.some((line) => line.includes("provider restriction recorded")));
});

test("Kimi Coding account deactivation logs the recorded restriction (#21732)", async (t) => {
  const warnings = await terminalWarnings(t, "kimi-coding-apikey", "k3.1-pro", suspended);
  assert.ok(
    warnings.some((line) =>
      line.endsWith("account deactivated (403) -- provider restriction recorded")
    ),
    JSON.stringify(warnings)
  );
  assert.ok(!warnings.some((line) => line.includes("disabling permanently")));
});
