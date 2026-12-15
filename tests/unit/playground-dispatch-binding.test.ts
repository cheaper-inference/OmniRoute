import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { randomUUID } from "node:crypto";
const dir = mkdtempSync(join(tmpdir(), "playground-binding-"));
const originalFetch = globalThis.fetch;
const originalDir = process.env.DATA_DIR;
const originalJwt = process.env.JWT_SECRET;
process.env.DATA_DIR = dir;
process.env.JWT_SECRET = randomUUID();
const db = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const route = await import("../../src/app/api/v1/chat/completions/route.ts");
const { queueChoices, queuePrincipal } = await import("../../src/lib/playground/accountBinding.ts");
const { DASHBOARD_SESSION_COOKIE, mintDashboardSessionToken, getDashboardJwtSecret } =
  await import("../../src/shared/utils/dashboardSessionToken.ts");
test.after(async () => {
  globalThis.fetch = originalFetch;
  await new Promise((resolve) => setTimeout(resolve, 60));
  const { flushProxyLogsSync } = await import("../../src/lib/proxyLogger.ts");
  flushProxyLogsSync();
  db.resetDbInstance();
  rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (originalDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDir;
  if (originalJwt === undefined) delete process.env.JWT_SECRET;
  else process.env.JWT_SECRET = originalJwt;
});
test("a real pinned Playground POST rechecks the original binding after credential replacement", async () => {
  const calls: string[] = [];
  globalThis.fetch = async (_url, init) => {
    assert.equal(new Headers(init?.headers).has("x-omniroute-playground-account"), false);
    calls.push("attempt");
    return Response.json({
      id: "reply",
      choices: [{ message: { role: "assistant", content: "OK" } }],
    });
  };
  const connection = await providers.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "Playground fixture",
    apiKey: randomUUID(),
    isActive: true,
    testStatus: "active",
  });
  const id = String(connection.id);
  const session = await mintDashboardSessionToken(getDashboardJwtSecret()!);
  const principal = await queuePrincipal(session);
  assert.ok(principal);
  const binding = () =>
    queueChoices(principal, "openai").find((row) => row.connectionId === id)!.accountId;
  const original = binding();
  const send = async () => {
    const request = new Request("http://localhost/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        cookie: DASHBOARD_SESSION_COOKIE + "=" + session,
        "x-omniroute-connection": id,
        "x-omniroute-playground-account": original,
      },
      body: JSON.stringify({
        model: "openai/gpt-4.1",
        stream: false,
        messages: [{ role: "user", content: "Local test" }],
      }),
    });
    const response = await route.POST(request);
    await response.text();
    return response.status;
  };
  await providers.updateProviderConnection(id, { name: "Renamed" });
  assert.equal(binding(), original);
  assert.equal(await send(), 200);
  assert.equal(calls.length, 1);
  await providers.updateProviderConnection(id, { apiKey: randomUUID() });
  assert.notEqual(binding(), original);
  assert.equal(await send(), 409);
  assert.equal(calls.length, 1);
});
