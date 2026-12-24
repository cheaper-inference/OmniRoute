/**
 * Claude Web sends the completion request the claude.ai web client sends from a
 * free account (captured 2026-12-07): the same body fields in the same order,
 * the thinking mode the model picker offers, the client build stamp read from
 * the page, and a gzip body. A 429 logs the reason claude.ai gives.
 */
import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";

import { ClaudeWebExecutor } from "../../open-sse/executors/claude-web.ts";
import type { ClaudeWebTransportRequest } from "../../open-sse/executors/claude-web/browserTransport.ts";
import { __resetClaudeWebBrowserTemplatesForTesting } from "../../open-sse/executors/claude-web/browserTransport.ts";
import {
  createClaudeWebClientBuildResolver,
  parseClaudeWebClientBuild,
  UNKNOWN_CLAUDE_WEB_CLIENT_BUILD,
} from "../../open-sse/executors/claude-web/clientBuild.ts";
import { transformToClaude } from "../../open-sse/executors/claude-web/payload.ts";
import { __resetClaudeWebSessionForTesting } from "../../open-sse/executors/claude-web/session.ts";
import { __setTlsFetchOverrideForTesting } from "../../open-sse/services/claudeTlsClient.ts";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const SHA = "0123456789abcdef0123456789abcdef01234567";
const PAGE = `<!doctype html><html data-build-id="aa905e3a54" data-git-hash="${SHA}" data-build-timestamp="1796621437" data-version="1.0.0"><head></head></html>`;

function turn(isNewConversation: boolean) {
  return {
    operation: "completion" as const,
    prompt: "Reply with the single word ok.",
    timezone: "Asia/Seoul",
    locale: "en-US",
    ...(isNewConversation ? {} : { parentMessageUuid: "00000000-0000-4000-8000-000000000001" }),
    humanMessageUuid: "00000000-0000-4000-8000-000000000002",
    assistantMessageUuid: "00000000-0000-4000-8000-000000000003",
    isNewConversation,
  };
}

function sse(): ReadableStream<Uint8Array> {
  const events = [
    { type: "message_start", message: { model: "claude-haiku-5-5" } },
    { type: "content_block_start", index: 0, content_block: { type: "text" } },
    { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "ok" } },
    { type: "content_block_stop", index: 0 },
    { type: "message_delta", delta: { stop_reason: "end_turn" } },
    { type: "message_stop" },
  ];
  const bytes = new TextEncoder().encode(
    events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join("")
  );
  return new ReadableStream({
    start(controller) {
      controller.enqueue(bytes);
      controller.close();
    },
  });
}

const executeInput = {
  model: "claude-haiku-5-5",
  body: { messages: [{ role: "user", content: "Reply with the single word ok." }] },
  stream: false,
  credentials: { cookie: "sessionKey=session-secret", orgId: "organization-test" },
  signal: null,
};

beforeEach(() => {
  delete process.env.WEB_COOKIE_USE_BROWSER;
  delete process.env.OMNIROUTE_BROWSER_POOL;
  __resetClaudeWebSessionForTesting();
  __resetClaudeWebBrowserTemplatesForTesting();
});

describe("Claude Web completion body", () => {
  it("starts a conversation with the web client's fields, in its order", () => {
    const payload = transformToClaude(
      { messages: [{ role: "user", content: "Reply with the single word ok." }] },
      "claude-haiku-5-5",
      turn(true)
    );

    assert.deepEqual(Object.keys(payload), [
      "prompt",
      "timezone",
      "locale",
      "model",
      "effort",
      "thinking_mode",
      "turn_message_uuids",
      "attachments",
      "files",
      "sync_sources",
      "completion_request_id",
      "rendering_mode",
      "create_conversation_params",
      "tools",
    ]);
    assert.match(payload.completion_request_id, UUID);
    assert.deepEqual(payload.create_conversation_params, {
      name: "",
      model: "claude-haiku-5-5",
      include_conversation_preferences: true,
      paprika_mode: "auto",
      compass_mode: null,
      tool_search_mode: "auto",
      is_temporary: true,
      enabled_imagine: true,
    });
  });

  it("continues a conversation with a parent message and a fresh request id", () => {
    const body = { messages: [{ role: "user", content: "Now reply with yes." }] };
    const first = transformToClaude(body, "claude-haiku-5-5", turn(false));
    const second = transformToClaude(body, "claude-haiku-5-5", turn(false));

    assert.deepEqual(Object.keys(first), [
      "prompt",
      "parent_message_uuid",
      "timezone",
      "locale",
      "model",
      "effort",
      "thinking_mode",
      "turn_message_uuids",
      "attachments",
      "files",
      "sync_sources",
      "completion_request_id",
      "rendering_mode",
      "tools",
    ]);
    assert.notEqual(first.completion_request_id, second.completion_request_id);
  });

  it("uses the thinking mode the claude.ai picker offers for each model", () => {
    const thinking = (model: string, reasoning_effort?: string) => {
      const payload = transformToClaude(
        {
          messages: [{ role: "user", content: "hi" }],
          ...(reasoning_effort && { reasoning_effort }),
        },
        model
      );
      return [payload.effort, payload.thinking_mode];
    };

    // Auto-only models have no off switch: the picker's default effort applies.
    assert.deepEqual(thinking("claude-haiku-5-5"), ["medium", "auto"]);
    assert.deepEqual(thinking("claude-sonnet-5-5", "xhigh"), ["xhigh", "auto"]);
    // Auto/off models stay off until an effort is asked for.
    assert.deepEqual(thinking("claude-sonnet-5"), ["low", "off"]);
    assert.deepEqual(thinking("claude-sonnet-5", "high"), ["high", "auto"]);
    // Opus 3 has no thinking at all.
    assert.deepEqual(thinking("claude-3-opus-20240229", "high"), ["low", "off"]);
  });

  it("refuses a model the claude-web registry does not list", () => {
    for (const model of ["claude-opus-5", "claude-fable-5-2", "claude-made-up-9"]) {
      assert.throws(
        () => transformToClaude({ messages: [{ role: "user", content: "hi" }] }, model),
        /does not offer this model/,
        model
      );
    }
  });
});

describe("Claude Web client build stamp", () => {
  it("reads the build stamp from the page's html element", () => {
    assert.deepEqual(parseClaudeWebClientBuild(PAGE), { sha: SHA, build: "1796621437" });
    assert.equal(parseClaudeWebClientBuild('<!doctype html><html lang="en"></html>'), null);
    assert.equal(parseClaudeWebClientBuild('<html data-git-hash="nothex">'), null);
  });

  it("reads the page once, keeps the stamp, and refreshes it in the background when stale", async () => {
    let clock = 0;
    const urls: string[] = [];
    const resolve = createClaudeWebClientBuildResolver(
      async (url) => {
        urls.push(url);
        return { status: 200, headers: new Headers(), text: PAGE, body: null };
      },
      () => clock
    );
    const request = { cookieHeader: "sessionKey=session-secret", headers: {} };

    assert.deepEqual(await resolve(request), { sha: SHA, build: "1796621437" });
    assert.deepEqual(await resolve(request), { sha: SHA, build: "1796621437" });
    assert.deepEqual(urls, ["https://claude.ai/new"]);

    clock = 31 * 60 * 1000;
    assert.deepEqual(await resolve(request), { sha: SHA, build: "1796621437" });
    await new Promise((settle) => setImmediate(settle));
    assert.equal(urls.length, 2);
  });

  it("lets one caller cancel its wait without costing the others the stamp", async () => {
    let finishRead: (page: string) => void = () => {};
    let reads = 0;
    const resolve = createClaudeWebClientBuildResolver(async () => {
      reads += 1;
      const text = await new Promise<string>((settle) => {
        finishRead = settle;
      });
      return { status: 200, headers: new Headers(), text, body: null };
    });
    const leaving = new AbortController();
    const first = resolve({ cookieHeader: "sessionKey=a", headers: {}, signal: leaving.signal });
    const second = resolve({ cookieHeader: "sessionKey=b", headers: {} });

    leaving.abort();
    assert.deepEqual(await first, UNKNOWN_CLAUDE_WEB_CLIENT_BUILD);
    finishRead(PAGE);
    assert.deepEqual(await second, { sha: SHA, build: "1796621437" });
    assert.deepEqual(await resolve({ cookieHeader: "sessionKey=c", headers: {} }), {
      sha: SHA,
      build: "1796621437",
    });
    assert.equal(reads, 1);
  });

  it("falls back to the web client's unknown stamp when the page cannot be read", async () => {
    let clock = 0;
    let reads = 0;
    const resolve = createClaudeWebClientBuildResolver(
      async () => {
        reads += 1;
        return { status: 403, headers: new Headers(), text: "challenge", body: null };
      },
      () => clock
    );
    const request = { cookieHeader: "sessionKey=session-secret", headers: {} };

    assert.deepEqual(await resolve(request), UNKNOWN_CLAUDE_WEB_CLIENT_BUILD);
    clock = 4 * 60 * 1000;
    await resolve(request);
    await new Promise((settle) => setImmediate(settle));
    assert.equal(reads, 1);
    clock = 6 * 60 * 1000;
    await resolve(request);
    await new Promise((settle) => setImmediate(settle));
    assert.equal(reads, 2);
  });
});

describe("Claude Web completion request", () => {
  it("refuses an unlisted model before organization discovery", async () => {
    let tlsCalls = 0;
    __setTlsFetchOverrideForTesting(async () => {
      tlsCalls += 1;
      return {
        status: 200,
        headers: new Headers({ "Content-Type": "application/json" }),
        text: JSON.stringify([{ uuid: "organization-test" }]),
        body: null,
      };
    });
    try {
      const executor = new ClaudeWebExecutor({
        async sendDirect() {
          throw new Error("must not send an unlisted model");
        },
        async sendBrowser() {
          throw new Error("must not send an unlisted model");
        },
      });

      const execution = await executor.execute({
        ...executeInput,
        model: "claude-sonnet-4-6",
        credentials: { cookie: "sessionKey=session-secret" },
      });

      assert.equal(execution.response.status, 400);
      assert.match(await execution.response.text(), /does not offer this model/);
      assert.equal(tlsCalls, 0, "no request may reach claude.ai before the model check");
    } finally {
      __setTlsFetchOverrideForTesting(null);
    }
  });

  it("stamps the request with the page build and the web client's capabilities", async () => {
    const requests: ClaudeWebTransportRequest[] = [];
    const executor = new ClaudeWebExecutor({
      async sendDirect(request) {
        requests.push(request);
        return { status: 200, headers: new Headers(), body: sse() };
      },
      resolveClientBuild: async () => ({ sha: SHA, build: "1796621437" }),
    });

    const execution = await executor.execute(executeInput);

    assert.equal(execution.response.status, 200);
    const headers = requests[0].headers;
    assert.equal(headers["anthropic-client-sha"], SHA);
    assert.equal(headers["anthropic-client-build"], "1796621437");
    assert.equal(
      headers["anthropic-client-capabilities"],
      "mfa_sms_v1, mfa_email_v1, plugin_reach_v2, saved_notice_line_v1, greeting_timed_line_v1, tawny_sandpiper_v1"
    );
    assert.equal(headers["anthropic-client-platform"], "web_claude_ai");
    assert.equal("Cache-Control" in headers, false);
    assert.equal("Pragma" in headers, false);
  });

  it("sends the unknown stamp when no page reader is wired in", async () => {
    const requests: ClaudeWebTransportRequest[] = [];
    const executor = new ClaudeWebExecutor({
      async sendDirect(request) {
        requests.push(request);
        return { status: 200, headers: new Headers(), body: sse() };
      },
    });

    await executor.execute(executeInput);

    assert.equal(requests[0].headers["anthropic-client-sha"], "unknown");
    assert.equal(requests[0].headers["anthropic-client-build"], "unknown");
  });

  it("logs the reason of a 429 without returning it to the caller", async () => {
    const warnings: string[] = [];
    const reason =
      '{"type":"error","error":{"type":"rate_limit_error","message":"too_many_turns"}}';
    const executor = new ClaudeWebExecutor({
      async sendDirect() {
        return {
          status: 429,
          headers: new Headers(),
          body: new Response(reason).body,
          bodyText: reason,
        };
      },
    });

    const execution = await executor.execute({
      ...executeInput,
      log: { warn: (_tag: string, message: string) => warnings.push(message) },
    });

    assert.equal(execution.response.status, 429);
    assert.match(warnings.join("\n"), /too_many_turns/);
    assert.doesNotMatch(await execution.response.text(), /too_many_turns/);
  });
});
