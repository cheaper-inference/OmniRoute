/**
 * A Claude OAuth 403 `permission_error` can refuse one model: the organisation switched it off, or
 * it needs an access grant. Claude Code reads that as "this model only". OmniRoute must not ban the
 * connection for it: every account of the pool would follow, and then every other model fails.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("claude-model-403");
const { POST } = await import("../../src/app/api/v1/messages/route.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { classifyProviderError, PROVIDER_ERROR_TYPES } =
  await import("../../open-sse/services/errorClassifier.ts");
const { isModelScopedAccessDenial } =
  await import("../../open-sse/services/accountFallback/modelScopedAccessDenial.ts");
const originalFetch = globalThis.fetch;

test.beforeEach(async () => await harness.resetStorage());
test.after(async () => {
  globalThis.fetch = originalFetch;
  await harness.cleanup();
});

const refusal = (message: string) =>
  JSON.stringify({ type: "error", error: { type: "permission_error", message } });

function ask(model: string) {
  return POST(
    new Request("http://localhost/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model,
        max_tokens: 16,
        messages: [{ role: "user", content: "hi" }],
      }),
    })
  );
}

test("a model refused for a Claude OAuth account does not ban the connections", async () => {
  const ids: string[] = [];
  for (const n of [1, 2]) {
    const conn = await providersDb.createProviderConnection({
      provider: "claude",
      authType: "oauth",
      name: `claude-${n}`,
      email: `someone-${n}@example.invalid`,
      accessToken: `test-token-000${n}`,
      refreshToken: `test-refresh-000${n}`,
      expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
      isActive: true,
      testStatus: "active",
    });
    ids.push(String(conn.id));
  }
  globalThis.fetch = (async (_url: unknown, init: { body?: unknown }) =>
    String(init?.body).includes("claude-opus-5-6")
      ? new Response(refusal("model: claude-opus-5-6"), {
          status: 403,
          headers: { "content-type": "application/json" },
        })
      : harness.buildClaudeResponse("ok")) as typeof fetch;

  const refused = await ask("claude/claude-opus-5-6");
  assert.equal(refused.status, 403);
  await refused.text();

  for (const id of ids) {
    const row = (await providersDb.getProviderConnectionById(id)) as Record<string, unknown>;
    assert.notEqual(row.testStatus, "banned");
    assert.equal(row.isActive, true);
  }
  const other = await ask("claude/claude-sonnet-4-6");
  assert.equal(other.status, 200, "another model is still served");
});

test("only a permission_error that names a model or an access grant is model-scoped", () => {
  const scoped = (provider: string, body: string) => isModelScopedAccessDenial(provider, 403, body);
  assert.equal(scoped("claude", refusal("model: claude-opus-5-6")), true);
  assert.equal(scoped("anthropic", refusal("model: claude-opus-5-6")), true);
  assert.equal(scoped("claude", refusal("Access to this model requires an access grant")), true);
  assert.equal(scoped("claude", refusal("you do not have permission")), false);
  assert.equal(scoped("claude", '{"error":{"message":"model: claude-opus-5-6"}}'), false);
  assert.equal(scoped("groq", refusal("model: claude-opus-5-6")), false);
  assert.equal(
    classifyProviderError(403, refusal("model: claude-opus-5-6"), "claude"),
    PROVIDER_ERROR_TYPES.MODEL_NOT_FOUND
  );
  assert.equal(
    classifyProviderError(403, refusal("you do not have permission"), "claude"),
    PROVIDER_ERROR_TYPES.FORBIDDEN
  );
});
