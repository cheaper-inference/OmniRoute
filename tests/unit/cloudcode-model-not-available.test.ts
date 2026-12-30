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
const { clearAllModelLockouts, getAllModelLockouts, isModelLocked } =
  await import("../../open-sse/services/accountFallback.ts");
const originalFetch = globalThis.fetch;

test.beforeEach(async () => {
  clearAllModelLockouts();
  await harness.resetStorage();
});
test.after(async () => {
  globalThis.fetch = originalFetch;
  clearAllModelLockouts();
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

const MODEL = "claude-opus-5-5-high";
const served = () =>
  new Response(
    `data: ${JSON.stringify({
      response: {
        candidates: [{ content: { role: "model", parts: [{ text: "ok" }] }, finishReason: "STOP" }],
        usageMetadata: { promptTokenCount: 1, candidatesTokenCount: 1, totalTokenCount: 2 },
      },
    })}\n\n`,
    { status: 200, headers: { "content-type": "text/event-stream" } }
  );

for (const provider of ["agy", "antigravity"]) {
  test(`${provider}: only the refused model rests, and only on the account that refused it`, async () => {
    const accounts = new Map<string, string>();
    for (const n of [1, 2]) {
      const accessToken = `test-token-${n}`;
      const conn = await providersDb.createProviderConnection({
        provider,
        authType: "oauth",
        name: `${provider}-account-${n}`,
        email: `someone-${n}@example.invalid`,
        accessToken,
        refreshToken: `test-refresh-${n}`,
        expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
        isActive: true,
        testStatus: "active",
        projectId: `test-project-${n}`,
        providerSpecificData: { projectId: `test-project-${n}`, clientProfile: "cli" },
      });
      accounts.set(accessToken, String(conn.id));
    }

    // Whichever account is picked first refuses the model; the other one serves it.
    const sentWith: string[] = [];
    globalThis.fetch = (async (url: unknown, init?: RequestInit) => {
      if (!String(url).includes("streamGenerateContent")) return json(200, {});
      const token = (new Headers(init?.headers).get("authorization") ?? "").replace("Bearer ", "");
      sentWith.push(token);
      if (token !== sentWith[0]) return served();
      return json(403, {
        error: {
          code: 403,
          message: `${MODEL} is not available for this account.`,
          status: "FAILED_PRECONDITION",
          details: [
            {
              "@type": "type.googleapis.com/google.rpc.ErrorInfo",
              reason: "MODEL_NOT_AVAILABLE_FOR_ACCOUNT",
            },
          ],
        },
      });
    }) as typeof fetch;

    const res = await POST(
      new Request("http://localhost/v1/chat/completions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          model: `${provider}/${MODEL}`,
          stream: false,
          messages: [{ role: "user", content: "hi" }],
        }),
      })
    );
    await res.text();

    assert.equal(res.status, 200, "the other account answers");
    assert.equal(sentWith.length, 2, "one upstream call per account");
    assert.notEqual(sentWith[0], sentWith[1]);

    const refused = accounts.get(sentWith[0]) ?? "";
    const other = accounts.get(sentWith[1]) ?? "";
    const locks = getAllModelLockouts();
    assert.deepEqual(
      locks.map(({ connectionId, model, reason }) => ({ connectionId, model, reason })),
      [{ connectionId: refused, model: MODEL, reason: "model_not_found" }]
    );
    const [lock] = locks;
    assert.ok(lock.remainingMs > 0 && lock.remainingMs <= 120_000, "the model rests two minutes");
    assert.equal(isModelLocked(lock.provider, refused, MODEL), true);
    for (const sibling of ["claude-opus-5-5-medium", "claude-sonnet-5-5-high"]) {
      assert.equal(isModelLocked(lock.provider, refused, sibling), false, sibling);
    }
    assert.equal(isModelLocked(lock.provider, other, MODEL), false);

    const row = (await providersDb.getProviderConnectionById(refused)) as Record<string, unknown>;
    assert.equal(row.testStatus, "active");
    assert.ok(!row.rateLimitedUntil, "the account itself does not rest");
  });
}
