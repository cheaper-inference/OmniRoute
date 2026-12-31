import test from "node:test";
import assert from "node:assert/strict";

import { CodexExecutor } from "../../open-sse/executors/codex.ts";
import {
  buildCodexBetaFeaturesHeader,
  CODEX_REMOTE_COMPACTION_V2,
} from "../../open-sse/executors/codex/betaFeatures.ts";

const CREDENTIALS = { accessToken: "synthetic-codex-token" };

test("codex buildHeaders always advertises remote_compaction_v2", () => {
  const headers = new CodexExecutor().buildHeaders(CREDENTIALS, true, null);
  assert.equal(headers["x-codex-beta-features"], CODEX_REMOTE_COMPACTION_V2);
});

test("codex buildHeaders forwards the client's beta feature list and merges remote_compaction_v2", () => {
  const headers = new CodexExecutor().buildHeaders(CREDENTIALS, true, {
    "X-Codex-Beta-Features": "async_compaction, custom_feature, async_compaction",
  });
  assert.equal(
    headers["x-codex-beta-features"],
    "async_compaction,custom_feature,remote_compaction_v2"
  );
});

test("codex buildHeaders does not duplicate remote_compaction_v2 or forward malformed feature keys", () => {
  const headers = new CodexExecutor().buildHeaders(CREDENTIALS, true, {
    "x-codex-beta-features": "remote_compaction_v2, bad key, remote_compaction_v2",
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
  assert.equal(
    identityHeaders["x-codex-beta-features"],
    "async_compaction,custom_feature,remote_compaction_v2"
  );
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
  assert.equal(
    withheldHeaders["x-codex-beta-features"],
    "async_compaction,custom_feature,remote_compaction_v2"
  );
});

test("buildCodexBetaFeaturesHeader ignores missing and non-string header values", () => {
  assert.equal(buildCodexBetaFeaturesHeader(undefined), CODEX_REMOTE_COMPACTION_V2);
  assert.equal(buildCodexBetaFeaturesHeader(null), CODEX_REMOTE_COMPACTION_V2);
  assert.equal(
    buildCodexBetaFeaturesHeader({ "x-codex-beta-features": 42 as unknown as string }),
    CODEX_REMOTE_COMPACTION_V2
  );
});

test("codex execute forwards the native compaction beta header and preserves compaction_trigger", async () => {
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
      clientHeaders: { "x-codex-beta-features": "remote_compaction_v2" },
      credentials: CREDENTIALS,
    });
  } finally {
    globalThis.fetch = originalFetch;
  }

  assert.match(headers["x-codex-beta-features"] ?? "", /\bremote_compaction_v2\b/);
  const input = Array.isArray(body.input) ? body.input : [];
  assert.ok(
    input.some((item) => (item as Record<string, unknown> | null)?.type === "compaction_trigger"),
    "compaction_trigger must reach the upstream Codex Responses request"
  );
});
