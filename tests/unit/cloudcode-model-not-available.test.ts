/**
 * Cloud Code answers 403 with the reason MODEL_NOT_AVAILABLE_FOR_ACCOUNT or _FOR_LICENSE when an
 * account may not use a model. That is final for this model: the other effort tiers, a token
 * refresh and a retry cannot change it. One send, and the model rests on this connection.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("cloudcode-model-unavailable");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const originalFetch = globalThis.fetch;

test.beforeEach(async () => await harness.resetStorage());
test.after(async () => {
  globalThis.fetch = originalFetch;
  await harness.cleanup();
});

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

for (const [provider, reason, stream] of [
  ["agy", "MODEL_NOT_AVAILABLE_FOR_ACCOUNT", false],
  ["agy", "MODEL_NOT_AVAILABLE_FOR_ACCOUNT", true],
  ["antigravity", "MODEL_NOT_AVAILABLE_FOR_LICENSE", false],
  ["antigravity", "MODEL_NOT_AVAILABLE_FOR_LICENSE", true],
] as const) {
  test(`${provider}: ${reason} is sent once, no token refresh (stream=${stream})`, async () => {
    const conn = await providersDb.createProviderConnection({
      provider,
      authType: "oauth",
      name: `${provider}-account`,
      email: "someone@example.invalid",
      accessToken: "test-token-0000",
      refreshToken: "test-refresh-0000",
      expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
      isActive: true,
      testStatus: "active",
      projectId: "test-project",
      providerSpecificData: { projectId: "test-project", clientProfile: "cli" },
    });
    let sends = 0;
    let refreshes = 0;
    globalThis.fetch = (async (url: unknown) => {
      const target = String(url);
      if (target.includes("oauth2.googleapis.com/token")) {
        refreshes += 1;
        return json(200, { access_token: "test-token-0001", expires_in: 3600 });
      }
      if (!target.includes("streamGenerateContent")) return json(200, {});
      sends += 1;
      return json(403, {
        error: {
          code: 403,
          message: "The requested model is not available for this account.",
          status: "FAILED_PRECONDITION",
          details: [{ "@type": "type.googleapis.com/google.rpc.ErrorInfo", reason }],
        },
      });
    }) as typeof fetch;

    const res = await POST(
      new Request("http://localhost/v1/chat/completions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          model: `${provider}/claude-opus-5-5-high`,
          stream,
          messages: [{ role: "user", content: "hi" }],
        }),
      })
    );
    await res.text();

    assert.equal(res.status, 403);
    assert.equal(sends, 1, "one upstream call");
    assert.equal(refreshes, 0, "no token refresh");
    const row = (await providersDb.getProviderConnectionById(String(conn.id))) as Record<
      string,
      unknown
    >;
    assert.equal(row.isActive, true);
    assert.equal(row.testStatus, "active");
  });
}
