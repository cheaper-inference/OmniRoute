import test from "node:test";
import assert from "node:assert/strict";

import { CodexExecutor } from "../../open-sse/executors/codex.ts";

const CREDENTIALS = { accessToken: "synthetic-codex-token" };
const MESSAGE = { type: "message", role: "user", content: [{ type: "input_text", text: "hello" }] };
const COMPACTION_BODY = { input: [MESSAGE, { type: "compaction_trigger" }] };

test("codex buildHeaders adds no beta feature the client did not send", () => {
  for (const clientHeaders of [
    null,
    { "user-agent": "some-chat-client/1.0" },
    { "x-codex-beta-features": "" },
    { "x-codex-beta-features": 42 as unknown as string },
  ] as Array<Record<string, string> | null>) {
    for (const body of [undefined, { input: "hello" }, { input: [null, MESSAGE] }]) {
      const headers = new CodexExecutor().buildHeaders(
        CREDENTIALS,
        true,
        clientHeaders,
        undefined,
        undefined,
        body
      );
      assert.equal(Object.hasOwn(headers, "x-codex-beta-features"), false);
    }
  }
});

test("codex buildHeaders advertises remote_compaction_v2 on a request that asks for compaction", () => {
  for (const [clientHeaders, expected] of [
    [null, "remote_compaction_v2"],
    [{ "x-codex-beta-features": "async_compaction" }, "async_compaction,remote_compaction_v2"],
    [{ "x-codex-beta-features": "remote_compaction_v2" }, "remote_compaction_v2"],
  ] as Array<[Record<string, string> | null, string]>) {
    const headers = new CodexExecutor().buildHeaders(
      CREDENTIALS,
      true,
      clientHeaders,
      undefined,
      undefined,
      COMPACTION_BODY
    );
    assert.equal(headers["x-codex-beta-features"], expected);
  }
});

test("codex buildHeaders forwards the client's beta feature list", () => {
  const headers = new CodexExecutor().buildHeaders(CREDENTIALS, true, {
    "X-Codex-Beta-Features": "async_compaction, custom_feature",
    "x-codex-beta-features": "async_compaction, another_feature",
  });
  assert.equal(headers["x-codex-beta-features"], "async_compaction,custom_feature,another_feature");
});

test("codex buildHeaders drops duplicate and malformed feature keys", () => {
  const headers = new CodexExecutor().buildHeaders(CREDENTIALS, true, {
    "x-codex-beta-features": "remote_compaction_v2, bad key, remote_compaction_v2",
    "X-Codex-Beta-Features": "other,\r\ninvalid",
  });
  assert.equal(headers["x-codex-beta-features"], "remote_compaction_v2");
});

test("codex buildBridgeHeaders preserves caller feature keys on both identity branches", () => {
  const executor = new CodexExecutor();
  const clientHeaders = {
    "x-codex-beta-features": "async_compaction, custom_feature",
    session_id: "client-session-must-not-leak-through-identity-path",
  };
  const client = { clientHeaders, body: {}, transformedBody: {} };

  const identityHeaders = executor.buildBridgeHeaders(CREDENTIALS, client);
  assert.equal(identityHeaders["x-codex-beta-features"], "async_compaction,custom_feature");
  // Passing client headers into the beta helper must not alter the identity branch's session headers.
  assert.equal(identityHeaders.session_id, undefined);

  const withheldCredentials = {
    ...CREDENTIALS,
    providerSpecificData: {
      codexClientIdentity: {
        mode: "session",
        installationId: "11111111-1111-4111-8111-111111111111",
        sessionId: "22222222-2222-4222-8222-222222222222",
        threadId: "33333333-3333-4333-8333-333333333333",
        turnId: "44444444-4444-4444-8444-444444444444",
        windowId: "55555555-5555-4555-8555-555555555555",
        turnStartedAtUnixMs: 0,
        clientPresentedIdentity: false,
      },
    },
  };
  const withheldHeaders = executor.buildBridgeHeaders(withheldCredentials, client);
  assert.equal(withheldHeaders["x-codex-beta-features"], "async_compaction,custom_feature");

  const plainClient = { clientHeaders: {}, body: {}, transformedBody: {} };
  for (const credentials of [CREDENTIALS, withheldCredentials]) {
    const headers = executor.buildBridgeHeaders(credentials, plainClient);
    assert.equal(Object.hasOwn(headers, "x-codex-beta-features"), false);
    const compactionHeaders = executor.buildBridgeHeaders(credentials, {
      ...plainClient,
      body: COMPACTION_BODY,
    });
    assert.equal(compactionHeaders["x-codex-beta-features"], "remote_compaction_v2");
  }
});

test("codex execute supplies the missing native compaction beta and keeps the trigger last", async () => {
  const originalFetch = globalThis.fetch;
  let headers: Record<string, string> = {};
  let body: Record<string, unknown> = {};
  globalThis.fetch = (async (_url, init) => {
    headers = Object.fromEntries(new Headers(init?.headers).entries());
    body = JSON.parse(String(init?.body ?? "{}"));
    return Response.json({ id: "resp_compaction", object: "response" });
  }) as typeof fetch;
  try {
    await new CodexExecutor().execute({
      model: "gpt-6.2-sol",
      body: {
        model: "gpt-6.2-sol",
        input: [
          { type: "message", role: "user", content: [{ type: "input_text", text: "hello" }] },
          { type: "compaction_trigger" },
        ],
        stream: true,
      },
      stream: true,
      credentials: CREDENTIALS,
    });
  } finally {
    globalThis.fetch = originalFetch;
  }

  assert.equal(headers["x-codex-beta-features"], "remote_compaction_v2");
  assert.ok(Array.isArray(body.input));
  assert.deepEqual(body.input.at(-1), { type: "compaction_trigger" });
});
