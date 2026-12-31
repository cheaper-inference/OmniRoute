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
