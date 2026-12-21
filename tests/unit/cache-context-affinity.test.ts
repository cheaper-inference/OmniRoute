import assert from "node:assert/strict";
import { after, test } from "node:test";
import { prepareUpstreamBody } from "../../open-sse/handlers/chatCore/upstreamBody.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

after(() => resetDbInstance());

function assertGeneratedCacheKey(key: unknown): void {
  const value = String(key ?? "");
  assert.ok(value.length <= 64, "the generated key must fit OpenAI and Codex validation");
  assert.match(value, /^omni-session-[A-Za-z0-9_-]{43}$/);
}
const messages = [
  { role: "system", content: "Stable instructions" },
  { role: "user", content: "Hello" },
];
async function prepare(
  session: string,
  principal = "tenant-a",
  extra: Record<string, unknown> = {}
) {
  return prepareUpstreamBody({
    translatedBody: { messages },
    modelToCall: "gpt-5.5",
    provider: "openai",
    targetFormat: "openai",
    credentials: { connectionId: "account-a" },
    rawBody: { messages },
    clientRawRequest: { headers: new Headers({ "X-Claude-Code-Session-Id": session }) },
    cachePrincipalId: principal,
    ...extra,
  });
}
test("real preparation scopes opaque cache keys to session and authenticated tenant before prefix fallback", async () => {
  const a = await prepare("session-a");
  assert.equal(a.prompt_cache_key, (await prepare("session-a")).prompt_cache_key);
  assert.notEqual(a.prompt_cache_key, (await prepare("session-b")).prompt_cache_key);
  assert.notEqual(a.prompt_cache_key, (await prepare("session-a", "tenant-b")).prompt_cache_key);
  assertGeneratedCacheKey(a.prompt_cache_key);
  assert.equal(String(a.prompt_cache_key).includes("tenant-a"), false);
  assert.deepEqual(messages, [
    { role: "system", content: "Stable instructions" },
    { role: "user", content: "Hello" },
  ]);
});
test("metadata-only sessions survive translation; explicit caller keys retain precedence", async () => {
  const headers = { headers: {} };
  const opts = {
    clientRawRequest: headers,
    rawBody: { metadata: { user_id: JSON.stringify({ session_id: "metadata-a" }) } },
  };
  const a = await prepare("unused", "tenant-a", opts);
  const b = await prepare("unused", "tenant-a", { ...opts, rawBody: { session_id: "metadata-b" } });
  assert.notEqual(a.prompt_cache_key, b.prompt_cache_key);
  const explicitKey = `client-key-${"x".repeat(80)}`;
  assert.equal(
    (
      await prepare("s", "tenant-a", {
        translatedBody: { messages, prompt_cache_key: explicitKey },
      })
    ).prompt_cache_key,
    explicitKey
  );
});

const codexMetadataSession = "019a0000-1111-4222-8333-123456789abc";
for (const [label, metadata] of [
  ["metadata.session_id", { session_id: codexMetadataSession }],
  ["metadata.sessionId", { sessionId: codexMetadataSession }],
  [
    "metadata.user_id.session_id",
    { user_id: JSON.stringify({ session_id: codexMetadataSession }) },
  ],
  ["metadata.user_id.sessionId", { user_id: JSON.stringify({ sessionId: codexMetadataSession }) }],
] as const) {
  test(`Codex preparation scopes a session from ${label} to the same key as a session header`, async () => {
    const opts = { provider: "codex", targetFormat: "openai-responses" };
    const expected = (await prepare(codexMetadataSession, "tenant-a", opts)).prompt_cache_key;
    assertGeneratedCacheKey(expected);
    const actual = await prepare("unused", "tenant-a", {
      ...opts,
      clientRawRequest: { headers: {} },
      rawBody: { metadata },
    });
    assert.equal(actual.prompt_cache_key, expected);
  });
}

test("valid header and body hints take precedence over Codex metadata", async () => {
  const opts = { provider: "codex", targetFormat: "openai-responses" };
  const metadata = {
    session_id: "bad/session",
    sessionId: "direct-session",
    user_id: JSON.stringify({ sessionId: "nested-session" }),
  };
  const direct = (await prepare("direct-session", "tenant-a", opts)).prompt_cache_key;
  const header = (await prepare("header-session", "tenant-a", opts)).prompt_cache_key;
  const body = (await prepare("body-session", "tenant-a", opts)).prompt_cache_key;
  assertGeneratedCacheKey(direct);
  assert.equal(
    (
      await prepare("header-session", "tenant-a", {
        ...opts,
        rawBody: { conversation_id: "body-session", metadata },
      })
    ).prompt_cache_key,
    header
  );
  assert.equal(
    (
      await prepare("unused", "tenant-a", {
        ...opts,
        clientRawRequest: { headers: {} },
        rawBody: { conversation_id: "body-session", metadata },
      })
    ).prompt_cache_key,
    body
  );
  assert.equal(
    (
      await prepare("unused", "tenant-a", {
        ...opts,
        clientRawRequest: { headers: {} },
        rawBody: { metadata },
      })
    ).prompt_cache_key,
    direct
  );
});

test("account, provider and model boundaries remain distinct across OpenAI and Codex", async () => {
  const base = (await prepare("session-a")).prompt_cache_key;
  for (const extra of [
    { credentials: { connectionId: "account-b" } },
    { modelToCall: "gpt-5.4" },
    { provider: "codex", targetFormat: "codex" },
  ]) {
    const out = await prepare("session-a", "tenant-a", extra);
    assertGeneratedCacheKey(out.prompt_cache_key);
    assert.notEqual(out.prompt_cache_key, base);
  }
  const rawKey = await prepare("s", "tenant-a", {
    rawBody: { prompt_cache_key: "explicit-original" },
    translatedBody: { messages, prompt_cache_key: "" },
  });
  assert.equal(rawKey.prompt_cache_key, "explicit-original");
  for (const user_id of [
    "{",
    "[]",
    JSON.stringify({ session_id: "bad/session" }),
    "x".repeat(8193),
  ]) {
    const out = await prepare("s", "tenant-a", {
      clientRawRequest: { headers: {} },
      rawBody: { metadata: { user_id } },
    });
    assert.equal(String(out.prompt_cache_key || "").startsWith("omni-session-"), false);
  }
});
test("unsupported formats, missing trusted principals and cache opt-out never synthesize session keys", async () => {
  for (const extra of [
    { targetFormat: "claude" },
    { provider: "anthropic" },
    { cachePrincipalId: null },
    { credentials: { providerSpecificData: { cache: { supportsPromptCaching: false } } } },
  ]) {
    const out = await prepare("session-a", "tenant-a", extra);
    assert.equal(String(out.prompt_cache_key || "").startsWith("omni-session-"), false);
  }
  for (const session of ["bad space", "a".repeat(129), "bad/session"]) {
    assert.equal(
      String((await prepare(session)).prompt_cache_key || "").startsWith("omni-session-"),
      false
    );
  }
});

test("the explicit OmniRoute session header distinguishes sessions and outranks generic hints", async () => {
  const forSession = (session: string, generic?: string) =>
    prepare("unused", "tenant-a", {
      clientRawRequest: {
        headers: new Headers({
          "X-OmniRoute-Session-Id": session,
          ...(generic ? { "Session-Id": generic } : {}),
        }),
      },
    });
  const first = (await forSession("page-one")).prompt_cache_key;
  assertGeneratedCacheKey(first);
  assert.notEqual(first, (await forSession("page-two")).prompt_cache_key);
  assert.equal(first, (await forSession("page-one", "different-generic")).prompt_cache_key);
});
