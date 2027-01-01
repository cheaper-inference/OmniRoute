import test from "node:test";
import assert from "node:assert/strict";

import { CodeBuddyIntlExecutor } from "../../open-sse/executors/codebuddy-intl.ts";
import { CodeBuddyCnExecutor } from "../../open-sse/executors/codebuddy-cn.ts";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";

const FLAG = "CODEBUDDY_PREFIX_STABLE_CONVERSATION_ID";
const RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");

function withFlag<T>(on: boolean, fn: () => T): T {
  const store = globalThis as unknown as Record<symbol, unknown>;
  const prev = store[RESOLVER_KEY];
  store[RESOLVER_KEY] = (key: string) => key === FLAG && on;
  try {
    return fn();
  } finally {
    if (prev === undefined) delete store[RESOLVER_KEY];
    else store[RESOLVER_KEY] = prev;
  }
}

const SYSTEM = { role: "system", content: "You are a coding agent." };
const turn = (...texts: string[]) => ({
  messages: [
    SYSTEM,
    ...texts.flatMap((text, i) => [
      { role: "user", content: text },
      ...(i < texts.length - 1 ? [{ role: "assistant", content: `answer ${i}` }] : []),
    ]),
  ],
});

function intl(connectionId: string | undefined, body: unknown, clientHeaders = null) {
  return new CodeBuddyIntlExecutor().buildHeaders(
    { accessToken: "token-fixture", connectionId },
    true,
    clientHeaders,
    "m",
    null,
    body
  )["X-Conversation-ID"];
}

const cn = (connectionId: string | undefined, body: unknown) =>
  new CodeBuddyCnExecutor("codebuddy-cn").buildHeaders(
    { accessToken: "token-fixture", connectionId },
    true,
    null,
    "m",
    null,
    body
  )["X-Conversation-ID"];

test("the flag is registered, boolean and off by default", () => {
  const def = FEATURE_FLAG_DEFINITIONS.find((d) => d.key === FLAG);
  assert.ok(def, `${FLAG} is in the flag catalog`);
  assert.equal(def.type, "boolean");
  assert.equal(def.defaultValue, "false");
});

test("flag off: a request without a session identity gets a fresh id every time", () => {
  withFlag(false, () => {
    const body = turn("same opening message");
    assert.notEqual(intl("conn-a", body), intl("conn-a", body));
    assert.notEqual(cn("conn-a", body), cn("conn-a", body));
  });
});

test("flag on: turn N and turn N+1 of one conversation share one id", () => {
  withFlag(true, () => {
    const first = intl("conn-a", turn("open the repo"));
    const second = intl("conn-a", turn("open the repo", "now run the tests"));
    const third = intl("conn-a", turn("open the repo", "now run the tests", "and commit"));
    assert.equal(second, first);
    assert.equal(third, first);
    assert.match(first, /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
  });
});

test("flag on: two chats that open with different text, or on another account, get different ids", () => {
  withFlag(true, () => {
    const a = intl("conn-a", turn("open the repo"));
    assert.notEqual(a, intl("conn-a", turn("write a poem")));
    assert.notEqual(a, intl("conn-b", turn("open the repo")));
  });
});

test("flag on: a client system prompt does not change the conversation id", () => {
  withFlag(true, () => {
    const withSystem = turn("open the repo");
    const withoutSystem = { messages: withSystem.messages.slice(1) };
    assert.equal(intl("conn-a", withSystem), intl("conn-a", withoutSystem));
  });
});

test("flag on: an explicit session identity and a client conversation id still win", () => {
  withFlag(true, () => {
    const body = turn("open the repo");
    const bySession = (value: string) => intl("conn-a", body, { "x-session-id": value } as never);
    const viaHeader = bySession("sess-1");
    withFlag(false, () => assert.equal(bySession("sess-1"), viaHeader));
    assert.notEqual(viaHeader, intl("conn-a", body));
    assert.equal(
      intl("conn-a", body, { "x-conversation-id": "client-owned" } as never),
      "client-owned"
    );
    assert.equal(
      intl("conn-a", { ...body, session_id: "sess-b" }),
      intl("conn-a", { ...body, session_id: "sess-b" })
    );
  });
});

test("flag on: a request with no user text keeps a fresh id", () => {
  withFlag(true, () => {
    const body = { messages: [SYSTEM] };
    assert.notEqual(intl("conn-a", body), intl("conn-a", body));
    assert.notEqual(intl("conn-a", { messages: [] }), intl("conn-a", { messages: [] }));
  });
});

test("flag on: the CN executor, which shares the header builder, follows the flag too", () => {
  withFlag(true, () => {
    assert.equal(cn("conn-a", turn("open the repo")), cn("conn-a", turn("open the repo", "next")));
  });
});
