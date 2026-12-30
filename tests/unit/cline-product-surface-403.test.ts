/**
 * ClinePass and Cline answer 403 "only available via Cline product surfaces" for some models. That
 * refuses one model for this kind of client. It says nothing about the credential, so the
 * connection must not be banned: its other models still work.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("cline-surface-403");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { classifyProviderError, PROVIDER_ERROR_TYPES } =
  await import("../../open-sse/services/errorClassifier.ts");
const originalFetch = globalThis.fetch;

test.beforeEach(async () => await harness.resetStorage());
test.after(async () => {
  globalThis.fetch = originalFetch;
  await harness.cleanup();
});

const REFUSAL = JSON.stringify({
  error: { message: "This model is only available via Cline product surfaces" },
});

function ask(model: string) {
  return POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model, messages: [{ role: "user", content: "hi" }] }),
    })
  );
}

test("a model refused outside Cline products does not ban the connection", async () => {
  const conn = await harness.seedConnection("clinepass", { apiKey: "sk-test-0000" });
  globalThis.fetch = (async (_url: unknown, init: { body?: unknown }) =>
    String(init.body).includes("glm-5.2")
      ? new Response(REFUSAL, { status: 403, headers: { "content-type": "application/json" } })
      : harness.buildOpenAIResponse()) as typeof fetch;

  const refused = await ask("clinepass/cline-pass/glm-5.2");
  assert.equal(refused.status, 403);
  await refused.text();

  const row = (await providersDb.getProviderConnectionById(String(conn.id))) as Record<
    string,
    unknown
  >;
  assert.notEqual(row.testStatus, "banned");
  assert.equal(row.isActive, true);

  const other = await ask("clinepass/cline-pass/minimax-m3");
  assert.equal(other.status, 200, "another model of the same connection still answers");
});

test("only this refusal of the two Cline providers is read this way", () => {
  for (const provider of ["cline", "clinepass"]) {
    assert.equal(
      classifyProviderError(403, REFUSAL, provider),
      PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR,
      provider
    );
  }
  assert.equal(
    classifyProviderError(403, '{"error":{"message":"access denied"}}', "cline"),
    PROVIDER_ERROR_TYPES.FORBIDDEN
  );
  assert.equal(classifyProviderError(403, REFUSAL, "claude"), PROVIDER_ERROR_TYPES.FORBIDDEN);
});
