import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-chatgpt-messages-cache-"));
process.env.DATA_DIR = dataDir;
process.env.STORAGE_ENCRYPTION_KEY = "chatgpt-messages-cache-test-key";

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { CHATGPT_PLAN_SCOPE } = await import("../../open-sse/config/chatgpt.ts");
const { providerSupportsCaching, providerUsesAutomaticPrefixCaching } =
  await import("../../open-sse/utils/cacheControlPolicy.ts");
const { detectCachingContext, getCacheAwareStrategy } =
  await import("../../open-sse/services/compression/cachingAware.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");

const UUID_V4_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const MODEL = "gpt-6.3-astra";
const SESSION_A = "019a0000-1111-4222-8333-aaaaaaaaaaaa";
const SESSION_B = "019a0000-1111-4222-8333-bbbbbbbbbbbb";

test.after(async () => {
  await waitForCallLogSaves(5_000);
  core.resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

type Captured = { headers: Headers; body: Record<string, unknown> };

function claudeMessagesBody(
  firstUserText: string,
  options: { metadataSessionId?: string; promptCacheKey?: string } = {}
): Record<string, unknown> {
  return {
    model: MODEL,
    max_tokens: 1024,
    stream: true,
    system: [{ type: "text", text: "You are Claude Code.", cache_control: { type: "ephemeral" } }],
    ...(options.metadataSessionId
      ? {
          metadata: {
            user_id: JSON.stringify({
              device_id: "dev-1",
              session_id: options.metadataSessionId,
            }),
          },
        }
      : {}),
    ...(options.promptCacheKey ? { prompt_cache_key: options.promptCacheKey } : {}),
    messages: [{ role: "user", content: [{ type: "text", text: firstUserText }] }],
    tools: [
      {
        name: "Read",
        description: "Read a file",
        input_schema: { type: "object", properties: { file: { type: "string" } } },
      },
    ],
  };
}

async function sendMessagesTurn(
  t: TestContext,
  body: Record<string, unknown>,
  headers: Record<string, string> = {},
  connectionId = "conn-chatgpt-cache",
  apiKeyId?: string
): Promise<Captured> {
  const sent: Captured[] = [];
  t.mock.method(globalThis, "fetch", async (_url: unknown, init?: RequestInit) => {
    sent.push({
      headers: new Headers(init?.headers as HeadersInit),
      body: JSON.parse(String(init?.body ?? "{}")),
    });
    return new Response(
      'event: response.completed\ndata: {"type":"response.completed","response":{"id":"resp_test","status":"completed","output":[]}}\n\n',
      { status: 200, headers: { "content-type": "text/event-stream" } }
    );
  });
  const result = await handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider: "chatgpt", model: MODEL, extendedContext: false },
    credentials: {
      accessToken: "test-access-token",
      connectionId,
      providerSpecificData: { scopes: [CHATGPT_PLAN_SCOPE] },
    },
    connectionId,
    ...(apiKeyId ? { apiKeyInfo: { id: apiKeyId, name: apiKeyId } } : {}),
    log: { debug() {}, info() {}, warn() {}, error() {} },
    clientRawRequest: {
      endpoint: "/v1/messages",
      body: structuredClone(body),
      headers: new Headers({
        accept: "text/event-stream",
        "content-type": "application/json",
        ...headers,
      }),
    },
    userAgent: "claude-cli/2.1.154",
  } as never);
  const response = result instanceof Response ? result : result.response;
  assert.equal(response.status, 200);
  await response.text();
  t.mock.restoreAll();
  assert.equal(sent.length, 1);
  return sent[0];
}

test("chatgpt is a caching provider using automatic prefix caching", () => {
  assert.equal(providerSupportsCaching("chatgpt"), true);
  assert.equal(providerUsesAutomaticPrefixCaching("chatgpt"), true);
  const context = detectCachingContext(claudeMessagesBody("hello"), {
    provider: "chatgpt",
    targetFormat: "openai-responses",
    model: MODEL,
  });
  assert.equal(context.isCachingProvider, true);
  assert.equal(context.usesAutomaticPrefixCaching, true);
  assert.equal(getCacheAwareStrategy("aggressive", context).skipSystemPrompt, true);
});

test("Claude Code /v1/messages keeps one ChatGPT cache key when the first-turn reminder changes", async (t) => {
  const headers = { "x-claude-code-session-id": SESSION_A };
  const turn1 = await sendMessagesTurn(
    t,
    claudeMessagesBody("First question <system-reminder>time=1</system-reminder>", {
      metadataSessionId: SESSION_A,
    }),
    headers
  );
  const turn2 = await sendMessagesTurn(
    t,
    claudeMessagesBody("First question <system-reminder>time=2</system-reminder>", {
      metadataSessionId: SESSION_A,
    }),
    headers
  );

  for (const request of [turn1, turn2]) {
    assert.match(String(request.body.prompt_cache_key), UUID_V4_RE);
    assert.equal(request.headers.get("session_id"), request.body.prompt_cache_key);
  }
  assert.equal(turn2.body.prompt_cache_key, turn1.body.prompt_cache_key);
  assert.equal(turn2.headers.get("session_id"), turn1.headers.get("session_id"));
});

test("metadata.user_id.session_id alone drives the ChatGPT cache key without the client header", async (t) => {
  const turn1 = await sendMessagesTurn(
    t,
    claudeMessagesBody("Opening request A", { metadataSessionId: SESSION_A })
  );
  const turn2 = await sendMessagesTurn(
    t,
    claudeMessagesBody("Opening request B", { metadataSessionId: SESSION_A })
  );

  assert.match(String(turn1.body.prompt_cache_key), UUID_V4_RE);
  assert.equal(turn2.body.prompt_cache_key, turn1.body.prompt_cache_key);
  assert.equal(turn2.headers.get("session_id"), turn1.headers.get("session_id"));
});

test("identical opening turns in different Claude Code sessions get distinct ChatGPT cache keys", async (t) => {
  const opening = "Same shared preamble for both sessions";
  const sessionA = await sendMessagesTurn(t, claudeMessagesBody(opening), {
    "x-claude-code-session-id": SESSION_A,
  });
  const sessionB = await sendMessagesTurn(t, claudeMessagesBody(opening), {
    "x-claude-code-session-id": SESSION_B,
  });

  assert.match(String(sessionA.body.prompt_cache_key), UUID_V4_RE);
  assert.match(String(sessionB.body.prompt_cache_key), UUID_V4_RE);
  assert.notEqual(sessionB.body.prompt_cache_key, sessionA.body.prompt_cache_key);
  assert.notEqual(sessionB.headers.get("session_id"), sessionA.headers.get("session_id"));
});

test("the same conversation on different connections keeps distinct ChatGPT cache keys", async (t) => {
  const body = claudeMessagesBody("Same opening turn");
  const headers = { "x-claude-code-session-id": SESSION_A };
  const accountA = await sendMessagesTurn(t, body, headers, "conn-chatgpt-a");
  const accountB = await sendMessagesTurn(t, body, headers, "conn-chatgpt-b");

  assert.notEqual(accountB.body.prompt_cache_key, accountA.body.prompt_cache_key);
});

test("the same session from two API keys keeps distinct ChatGPT cache keys", async (t) => {
  const body = claudeMessagesBody("Same opening turn", { metadataSessionId: SESSION_A });
  const send = (apiKeyId: string) =>
    sendMessagesTurn(
      t,
      body,
      { "x-claude-code-session-id": SESSION_A },
      "conn-chatgpt-cache",
      apiKeyId
    );
  const keyA = await send("api-key-a");
  const keyANextTurn = await send("api-key-a");
  const keyB = await send("api-key-b");

  assert.match(String(keyA.body.prompt_cache_key), UUID_V4_RE);
  assert.match(String(keyB.body.prompt_cache_key), UUID_V4_RE);
  assert.equal(keyANextTurn.body.prompt_cache_key, keyA.body.prompt_cache_key);
  assert.notEqual(keyB.body.prompt_cache_key, keyA.body.prompt_cache_key);
  assert.notEqual(keyB.headers.get("session_id"), keyA.headers.get("session_id"));
});

test("an explicit client prompt_cache_key wins and is mirrored as session_id", async (t) => {
  const sent = await sendMessagesTurn(
    t,
    claudeMessagesBody("Explicit key conversation", {
      metadataSessionId: SESSION_A,
      promptCacheKey: "owui-chat-1234",
    }),
    { "x-claude-code-session-id": SESSION_A }
  );

  assert.equal(sent.body.prompt_cache_key, "owui-chat-1234");
  assert.equal(sent.headers.get("session_id"), "owui-chat-1234");
});

test("a sessionless Claude Code request still uses the turn-1 derived ChatGPT cache key", async (t) => {
  const turn1 = await sendMessagesTurn(t, claudeMessagesBody("Derived opening turn"));
  const turn2 = await sendMessagesTurn(t, claudeMessagesBody("Derived opening turn"));

  assert.match(String(turn1.body.prompt_cache_key), UUID_V4_RE);
  assert.equal(turn2.body.prompt_cache_key, turn1.body.prompt_cache_key);
  assert.equal(turn2.headers.get("session_id"), turn1.headers.get("session_id"));
});
