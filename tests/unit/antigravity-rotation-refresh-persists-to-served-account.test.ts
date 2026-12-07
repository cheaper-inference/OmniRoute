// An Antigravity BYOP 422 rotates A -> B inside the provider pipeline. When B's access token
// then gets a 401 and is refreshed, B's new tokens must be saved on B. Saving them on A, the
// first account selected, gives A the identity and refresh token of B.
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("antigravity-rotation-refresh");
const { BaseExecutor, buildRequest, handleChat, resetStorage, settingsDb } = harness;
const providersDb = await import("../../src/lib/db/providers.ts");
const { clearAntigravityProjectCache } =
  await import("../../open-sse/services/antigravityProjectBootstrap.ts");
const { seedAntigravityIdeVersionCache, seedAntigravityCliVersionCache } =
  await import("../../open-sse/services/antigravityVersion.ts");

const A = { access: "fake-byop-a-token", refresh: "fake-byop-a-refresh" };
const B = { access: "fake-b-token-expired", refresh: "fake-b-refresh" };
const B_NEW = { access: "fake-b-token-refreshed", refresh: "fake-b-refresh-rotated" };

const json = (body: unknown) =>
  new Response(JSON.stringify(body), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
const bearer = (request: Request) =>
  (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  process.env.ANTIGRAVITY_CREDITS = "off";
  await resetStorage();
  await settingsDb.updateSettings({ requestRetry: 0, maxRetryIntervalSec: 0 });
  clearAntigravityProjectCache();
  seedAntigravityIdeVersionCache("2026.12.07-rotation-refresh-test");
  seedAntigravityCliVersionCache("2026.12.07-rotation-refresh-test");
});

test.afterEach(() => {
  clearAntigravityProjectCache();
  delete process.env.ANTIGRAVITY_CREDITS;
});

test.after(async () => {
  await harness.cleanup();
});

async function createAccount(
  name: string,
  tokens: { access: string; refresh: string },
  priority: number
) {
  const connection = await providersDb.createProviderConnection({
    provider: "antigravity",
    authType: "oauth",
    name,
    email: `${name}@example.test`,
    accessToken: tokens.access,
    refreshToken: tokens.refresh,
    expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
    providerSpecificData: {},
    isActive: true,
    testStatus: "active",
    priority,
  });
  assert(connection && typeof connection.id === "string");
  return connection.id as string;
}

type Row = { accessToken?: string; refreshToken?: string; email?: string };
const readRow = async (id: string) => (await providersDb.getProviderConnectionById(id)) as Row;

for (const stream of [false, true]) {
  test(`stream=${stream}: a token refresh after a 422 rotation A -> B is saved on B, not A`, async () => {
    const a = await createAccount("rotation-refresh-a", A, 1);
    const b = await createAccount("rotation-refresh-b", B, 2);

    const modelCalls: string[] = [];
    const originalFetch = globalThis.fetch;
    globalThis.fetch = async (input, init) => {
      const request = input instanceof Request ? input : new Request(input, init);
      if (request.url.startsWith("https://oauth2.googleapis.com/token")) {
        const form = await request.text().catch(() => "");
        const refreshToken = decodeURIComponent(form.match(/refresh_token=([^&]+)/)?.[1] ?? "");
        if (refreshToken === A.refresh) return json({ access_token: A.access, expires_in: 3600 });
        if (refreshToken === B.refresh)
          return json({
            access_token: B_NEW.access,
            refresh_token: B_NEW.refresh,
            expires_in: 3600,
          });
        throw new Error(`Unexpected refresh token: ${refreshToken}`);
      }
      if (request.url.endsWith(":loadCodeAssist")) {
        // A has no Cloud Code project (BYOP), so the first request rotates to B.
        return bearer(request) === A.access
          ? json({})
          : json({ cloudaicompanionProject: "projects/b-project" });
      }
      if (request.url.endsWith(":onboardUser")) {
        return bearer(request) === A.access
          ? json({ done: true })
          : json({ done: true, cloudaicompanionProject: { name: "projects/b-project" } });
      }
      if (new URL(request.url).hostname === "daily-cloudcode-pa.googleapis.com") {
        const token = bearer(request);
        modelCalls.push(token);
        if (token !== B_NEW.access) {
          return new Response(
            JSON.stringify({
              error: { code: 401, message: "token expired", status: "UNAUTHENTICATED" },
            }),
            { status: 401, headers: { "Content-Type": "application/json" } }
          );
        }
        return new Response(
          'data: {"response":{"candidates":[{"content":{"parts":[{"text":"ok from account B"}]},"finishReason":"STOP"}]}}\n\n',
          { status: 200, headers: { "Content-Type": "text/event-stream" } }
        );
      }
      throw new Error(`Unexpected external fetch: ${request.url}`);
    };

    try {
      const response = await handleChat(
        buildRequest({
          body: {
            model: "antigravity/gemini-2.5-flash",
            stream,
            messages: [{ role: "user", content: "hello" }],
          },
        })
      );
      const bodyText = await response.text().catch(() => "");
      assert.equal(response.status, 200, bodyText);
      assert.match(bodyText, /ok from account B/);
      assert.deepEqual(modelCalls, [B.access, B_NEW.access], "B was refreshed and retried");
    } finally {
      globalThis.fetch = originalFetch;
    }

    const rowA = await readRow(a);
    const rowB = await readRow(b);
    assert.equal(rowA.accessToken, A.access, "A keeps its own access token");
    assert.equal(rowA.refreshToken, A.refresh, "A keeps its own refresh token");
    assert.equal(rowB.accessToken, B_NEW.access, "B stores its refreshed access token");
    assert.equal(rowB.refreshToken, B_NEW.refresh, "B stores its rotated refresh token");
  });
}
