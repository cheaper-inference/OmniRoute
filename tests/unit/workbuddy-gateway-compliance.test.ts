import assert from "node:assert/strict";
import test from "node:test";

import {
  WORKBUDDY_DEFAULT_HEADERS,
  WORKBUDDY_USER_AGENT,
  NEUTRAL_PROMPT,
  withWorkbuddyHeaders,
  fitTools,
  fitSchema,
  fitShape,
  sanitizeToolChoice,
  sanitizeWorkbuddyBody,
} from "../../open-sse/utils/workbuddyGateway.ts";
import { getWorkbuddyClientHeaders } from "../../open-sse/config/providerHeaderProfiles.ts";

test("workbuddy default headers enforce client identity and craft purpose", () => {
  assert.equal(WORKBUDDY_DEFAULT_HEADERS["User-Agent"], WORKBUDDY_USER_AGENT);
  assert.equal(WORKBUDDY_DEFAULT_HEADERS["X-Product"], "SaaS");
  assert.equal(WORKBUDDY_DEFAULT_HEADERS["X-IDE-Type"], "WorkBuddy");
  assert.equal(WORKBUDDY_DEFAULT_HEADERS["X-IDE-Name"], "WorkBuddy");
  assert.equal(WORKBUDDY_DEFAULT_HEADERS["X-IDE-Version"], "5.12.5");
  assert.equal(WORKBUDDY_DEFAULT_HEADERS["X-Requested-With"], "XMLHttpRequest");
  assert.equal(WORKBUDDY_DEFAULT_HEADERS["X-Domain"], "www.workbuddy.ai");
  assert.equal(WORKBUDDY_DEFAULT_HEADERS["X-Agent-Intent"], "craft");
  assert.equal(WORKBUDDY_DEFAULT_HEADERS["X-Agent-Purpose"], "conversation");
  assert.equal(WORKBUDDY_DEFAULT_HEADERS["X-Agent-Type"], "main");
});

test("withWorkbuddyHeaders derives stable turn and conversation keys", async (t) => {
  const body = {
    messages: [
      { role: "user", content: "hello world" },
      { role: "assistant", content: "hi" },
      { role: "user", content: "list files" },
    ],
  };

  await t.test("attaches conversation, turn and message tracking headers", () => {
    const headers = withWorkbuddyHeaders({}, body);
    assert.ok(headers["X-Conversation-ID"]);
    assert.ok(headers["X-Conversation-Request-ID"]);
    assert.ok(headers["X-Conversation-Message-ID"]);
    assert.equal(headers["X-Request-ID"], headers["X-Conversation-Message-ID"]);
  });

  await t.test("does not collide conversation ids on matching user text without a session", () => {
    const h1 = withWorkbuddyHeaders({}, body);
    const h2 = withWorkbuddyHeaders({}, body);
    assert.ok(h1["X-Conversation-ID"]);
    assert.ok(h2["X-Conversation-ID"]);
    assert.notEqual(h1["X-Conversation-ID"], h2["X-Conversation-ID"]);
    assert.notEqual(h1["X-Conversation-Request-ID"], h2["X-Conversation-Request-ID"]);
    assert.notEqual(h1["X-Conversation-Message-ID"], h2["X-Conversation-Message-ID"]);
  });

  await t.test("keeps conversation and turn ids stable for an explicit session", () => {
    const h1 = withWorkbuddyHeaders({}, body, "sess_1");
    const h2 = withWorkbuddyHeaders({}, body, "sess_1");
    assert.equal(h1["X-Conversation-ID"], h2["X-Conversation-ID"]);
    assert.equal(h1["X-Conversation-Request-ID"], h2["X-Conversation-Request-ID"]);
    assert.notEqual(h1["X-Conversation-Message-ID"], h2["X-Conversation-Message-ID"]);
  });

  await t.test("honors explicit session key over message signature", () => {
    const h1 = withWorkbuddyHeaders({}, body, "sess_1");
    const h2 = withWorkbuddyHeaders({}, body, "sess_2");
    assert.notEqual(h1["X-Conversation-ID"], h2["X-Conversation-ID"]);
  });

  await t.test("scopes session-derived ids to connectionId and adopts client headers", () => {
    const connA = withWorkbuddyHeaders({}, body, undefined, {
      clientHeaders: { "x-session-id": "cli-sess-1" },
      connectionId: "conn-a",
    });
    const connARetry = withWorkbuddyHeaders({}, body, undefined, {
      clientHeaders: { "x-session-id": "cli-sess-1" },
      connectionId: "conn-a",
    });
    const connB = withWorkbuddyHeaders({}, body, undefined, {
      clientHeaders: { "x-session-id": "cli-sess-1" },
      connectionId: "conn-b",
    });
    assert.equal(connA["X-Conversation-ID"], connARetry["X-Conversation-ID"]);
    assert.notEqual(connA["X-Conversation-ID"], connB["X-Conversation-ID"]);

    const adopted = withWorkbuddyHeaders({}, body, "ignored-sess", {
      clientHeaders: {
        "x-conversation-id": "inbound-conv-id",
        "x-conversation-request-id": "inbound-req-id",
        "x-conversation-message-id": "inbound-msg-id",
      },
    });
    assert.equal(adopted["X-Conversation-ID"], "inbound-conv-id");
    assert.equal(adopted["X-Conversation-Request-ID"], "inbound-req-id");
    assert.equal(adopted["X-Conversation-Message-ID"], "inbound-msg-id");
    assert.equal(adopted["X-Request-ID"], "inbound-msg-id");

    const convOnly1 = withWorkbuddyHeaders({}, body, undefined, {
      clientHeaders: { "x-conversation-id": "inbound-conv-only" },
      connectionId: "conn-a",
    });
    const convOnly2 = withWorkbuddyHeaders({}, body, undefined, {
      clientHeaders: { "x-conversation-id": "inbound-conv-only" },
      connectionId: "conn-a",
    });
    const convOnlyB = withWorkbuddyHeaders({}, body, undefined, {
      clientHeaders: { "x-conversation-id": "inbound-conv-only" },
      connectionId: "conn-b",
    });
    assert.equal(convOnly1["X-Conversation-Request-ID"], convOnly2["X-Conversation-Request-ID"]);
    assert.notEqual(convOnly1["X-Conversation-Request-ID"], convOnlyB["X-Conversation-Request-ID"]);
  });

  await t.test("always emits X-Conversation-ID even when messages are empty", () => {
    const headers = withWorkbuddyHeaders({}, { messages: [] });
    assert.ok(headers["X-Conversation-ID"]);
    assert.ok(headers["X-Conversation-Request-ID"]);
    assert.ok(headers["X-Conversation-Message-ID"]);
  });

  await t.test("applies WORKBUDDY_CLIENT_VERSION override to client and chat headers", () => {
    const saved = process.env.WORKBUDDY_CLIENT_VERSION;
    process.env.WORKBUDDY_CLIENT_VERSION = "5.14.2";
    try {
      const clientHeaders = getWorkbuddyClientHeaders();
      assert.equal(clientHeaders["User-Agent"], "WorkBuddy/5.14.2");
      assert.equal(clientHeaders["X-IDE-Version"], "5.14.2");

      const chatHeaders = withWorkbuddyHeaders({ "User-Agent": WORKBUDDY_USER_AGENT }, body);
      assert.equal(chatHeaders["User-Agent"], "WorkBuddy/5.14.2");
      assert.equal(chatHeaders["X-IDE-Version"], "5.14.2");

      process.env.WORKBUDDY_CLIENT_VERSION = "invalid;version";
      assert.equal(getWorkbuddyClientHeaders()["User-Agent"], WORKBUDDY_USER_AGENT);
    } finally {
      if (saved === undefined) delete process.env.WORKBUDDY_CLIENT_VERSION;
      else process.env.WORKBUDDY_CLIENT_VERSION = saved;
    }
  });
});

test("fitTools sanitizes tool names and parameter schemas", () => {
  const body = {
    tools: [
      {
        type: "function",
        function: {
          name: "mcp:read.file",
          parameters: {
            type: "object",
            pattern: "test\\0end",
            items: [{ type: "string" }, { type: "number" }],
            enum: ["a", "b"],
          },
        },
      },
    ],
    messages: [
      {
        role: "assistant",
        tool_calls: [{ function: { name: "mcp:read.file" } }],
      },
    ],
  };

  const { changed, names } = fitTools(body);
  assert.equal(changed, true);
  const fn = body.tools[0].function;
  assert.equal(fn.name, "mcp_read_file");
  assert.equal(names.get("mcp_read_file"), "mcp:read.file");
  assert.equal(body.messages[0].tool_calls[0].function.name, "mcp_read_file");
  assert.equal(fn.parameters.pattern, "test\\u0000end");
  assert.deepEqual(fn.parameters.items, { anyOf: [{ type: "string" }, { type: "number" }] });
});

test("sanitizeToolChoice converts OpenAI object format to string", () => {
  const b1: Record<string, unknown> = { tool_choice: "none", tools: [{ name: "t" }] };
  sanitizeToolChoice(b1);
  assert.equal(b1.tool_choice, undefined);
  assert.equal(b1.tools, undefined);

  const b2: Record<string, unknown> = {
    tool_choice: { type: "function", function: { name: "search" } },
  };
  sanitizeToolChoice(b2);
  assert.equal(b2.tool_choice, "search");

  const b3: Record<string, unknown> = { tool_choice: { type: "auto" } };
  sanitizeToolChoice(b3);
  assert.equal(b3.tool_choice, "auto");
});

test("sanitizeWorkbuddyBody handles system prompt injection, token aliases and Gemini turn alignment", () => {
  const input = {
    max_completion_tokens: 1024,
    messages: [
      { role: "developer", content: "x-anthropic-billing-header: test\nAct as expert" },
      { role: "user", content: "solve this" },
      { role: "assistant", tool_calls: [{ id: "c1", function: { name: "tool" } }] },
      { role: "tool", tool_call_id: "c1", content: "result" },
      { role: "user", content: "next instruction" },
    ],
  };

  const out = sanitizeWorkbuddyBody(input) as {
    max_tokens?: number;
    max_completion_tokens?: number;
    messages: Array<{ role: string; content?: unknown }>;
  };
  assert.equal(out.max_tokens, 1024);
  assert.equal(out.max_completion_tokens, undefined);
  assert.equal(out.messages[0].role, "system");
  assert.equal(out.messages[0].content, "Act as expert");

  // Gemini turn alignment check: empty assistant message padded before user message
  const lastToolIdx = out.messages.findIndex((m) => m.role === "tool");
  assert.equal(out.messages[lastToolIdx + 1].role, "assistant");
  assert.equal(out.messages[lastToolIdx + 1].content, "");
  assert.equal(out.messages[lastToolIdx + 2].role, "user");
  assert.equal(out.messages[lastToolIdx + 2].content, "next instruction");
});

test("sanitizeWorkbuddyBody strips billing headers in blocks/system, sanitizes agent markers, compacts large tools, and preserves _toolNameMap", () => {
  const input: Record<string, unknown> = {
    system: [
      {
        type: "text",
        text: "x-anthropic-billing-header: cc_version=2.1; cc_entrypoint=cli; cch=abc\n",
      },
      { type: "text", text: "You are Claude Code, Anthropic's official CLI for Claude.\nBe brief." },
    ],
    messages: [
      { role: "system", content: "  Keep surrounding spaces  " },
      { role: "user", content: "Check my OpenAI snippet" },
    ],
    tools: [
      {
        type: "function",
        function: {
          name: "mcp:big.tool",
          description: "x".repeat(70_000),
          parameters: { type: "object" },
        },
      },
    ],
  };
  const preExisting = new Map<string, string>([["pre_alias", "pre:alias"]]);
  Object.defineProperty(input, "_toolNameMap", {
    value: preExisting,
    enumerable: false,
    configurable: true,
    writable: true,
  });

  const out = sanitizeWorkbuddyBody(input) as {
    system: Array<{ type: string; text: string }>;
    messages: Array<{ role: string; content: string }>;
    tools: Array<{ function: { name: string; description?: string } }>;
    _toolNameMap?: Map<string, string>;
  };

  assert.deepEqual(out.system, [{ type: "text", text: `${NEUTRAL_PROMPT}\nBe brief.` }]);
  assert.equal(out.messages[0].content, "  Keep surrounding spaces  ");
  assert.equal(out.messages[1].content, "Check my OpenAI snippet");
  assert.equal(out.tools[0].function.name, "mcp_big_tool");
  assert.equal(out.tools[0].function.description, undefined);
  assert.equal(out._toolNameMap?.get("pre_alias"), "pre:alias");
  assert.equal(out._toolNameMap?.get("mcp_big_tool"), "mcp:big.tool");
});

test("fitSchema and fitShape normalize nested schemas and report whether they changed", () => {
  const schema: Record<string, unknown> = {
    type: ["OBJECT", "bogus"],
    required: ["a", 1],
    properties: {
      a: { type: "string", pattern: "x\\0y" },
      b: false,
      c: { enum: [1, 2.5, "s", null] },
    },
    anyOf: [true, { type: "integer" }],
    items: [{ type: "string" }],
  };

  assert.equal(fitSchema(schema), true);
  assert.equal(fitShape(schema), true);
  assert.equal(schema.type, "object");
  assert.deepEqual(schema.required, ["a"]);
  assert.deepEqual(schema.items, { type: "string" });
  const props = schema.properties as Record<string, Record<string, unknown>>;
  assert.equal(props.a.pattern, "x\\u0000y");
  assert.deepEqual(props.b, { not: {} });
  assert.deepEqual(props.c.anyOf, [
    { type: "number", enum: [2.5, 1] },
    { type: "string", enum: ["s"] },
    { type: "null" },
  ]);
  assert.deepEqual(schema.anyOf, [{}, { type: "integer" }]);

  // Already normalized: a second pass is a no-op.
  assert.equal(fitSchema(schema), false);
  assert.equal(fitShape(schema), false);
});

test("workbuddy token refresh sends the full client identity headers as chat", async (t) => {
  const { refreshWorkbuddyToken } =
    await import("../../open-sse/services/tokenRefresh/providers/workbuddy.ts");
  let sent: Record<string, string> = {};
  t.mock.method(globalThis, "fetch", async (_url: unknown, init: RequestInit) => {
    sent = init.headers as Record<string, string>;
    return Response.json({ code: 0, data: { accessToken: "new-access", expiresIn: 3600 } });
  });

  await refreshWorkbuddyToken("refresh-token", null as never);

  const expected = getWorkbuddyClientHeaders();
  for (const [name, value] of Object.entries(expected)) {
    assert.equal(sent[name], value, `refresh header ${name}`);
  }
  assert.equal(sent["X-Refresh-Token"], "refresh-token");
});
