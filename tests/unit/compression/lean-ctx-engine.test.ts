/**
 * Optional lean-ctx sidecar engine.
 *
 * The sidecar speaks POST /v1/compress (messages in, messages out) and may
 * require a Bearer token. Documents, images, thinking and tool-use blocks stay
 * on the original body. Timeout, 401 and a body without messages[] fail open.
 */

import { after, describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  leanCtxEngine,
  setLeanCtxFetch,
  type LeanCtxFetch,
} from "../../../open-sse/services/compression/engines/leanCtx/index.ts";

const DOCUMENT_BYTES = "JVBERi0xLjQK";
const THINKING = "private reasoning that must stay local";

after(() => {
  setLeanCtxFetch(null);
});

function makeBody(): Record<string, unknown> {
  return {
    model: "claude-sonnet",
    system: "long system instructions that stay put",
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: "long question about the attached document and the build log" },
          {
            type: "document",
            source: { type: "base64", media_type: "application/pdf", data: DOCUMENT_BYTES },
            title: "report.pdf",
          },
          { type: "image", source: { type: "base64", media_type: "image/png", data: "aGVsbG8=" } },
        ],
      },
      {
        role: "assistant",
        content: [
          { type: "thinking", thinking: THINKING, signature: "signed-thinking" },
          { type: "tool_use", id: "toolu_pdf", name: "read_pdf", input: { path: "report.pdf" } },
        ],
      },
      {
        role: "user",
        content: [
          {
            type: "tool_result",
            tool_use_id: "toolu_pdf",
            is_error: false,
            content: "line of tool output\n".repeat(40),
          },
        ],
      },
    ],
  };
}

function stepConfig(extra: Record<string, unknown> = {}): Record<string, unknown> {
  return { baseUrl: "http://127.0.0.1:4444", apiKey: "", ...extra };
}

function installFetch(fetchImpl: LeanCtxFetch): {
  calls: Array<{ url: string; init: RequestInit }>;
} {
  const calls: Array<{ url: string; init: RequestInit }> = [];
  setLeanCtxFetch(async (url, init) => {
    calls.push({ url, init });
    return fetchImpl(url, init);
  });
  return { calls };
}

function shorten(messages: Array<Record<string, unknown>>): Array<Record<string, unknown>> {
  return messages.map((message) => ({ ...message, content: "short" }));
}

describe("lean-ctx engine", () => {
  it("projects only nested tool text and joins mixed response parts", async () => {
    const text = { type: "text", text: "long tool result ".repeat(50) };
    const image = { type: "image", text: "unprojected" };
    const block = { type: "tool_result", tool_use_id: "call_1", content: [null, [], image, text] };
    const body = { messages: [{ role: "user", content: [null, block] }] };
    const { calls } = installFetch(async () =>
      Response.json({
        messages: [
          {
            role: "tool",
            tool_call_id: "call_1",
            content: ["one", null, { text: 3 }, { text: "two" }],
          },
        ],
      })
    );

    assert.ok(leanCtxEngine.applyAsync);
    const result = await leanCtxEngine.applyAsync(body, { stepConfig: stepConfig() });
    assert.equal(result.compressed, true);
    assert.equal(calls.length, 1);
    assert.doesNotMatch(String(calls[0].init.body), /unprojected/);
    assert.equal(text.text, "one\ntwo");
    assert.equal(image.text, "unprojected");
  });

  it("sync apply() leaves the body unchanged", () => {
    const body = makeBody();
    const original = structuredClone(body);
    const result = leanCtxEngine.apply(body, { stepConfig: stepConfig({ apiKey: "tok" }) });
    assert.equal(result.compressed, false);
    assert.equal(result.stats, null);
    assert.deepEqual(body, original);
  });

  it("sends Bearer, maps sidecar token stats, and keeps documents and tool blocks", async () => {
    const body = makeBody();
    const original = structuredClone(body);
    const { calls } = installFetch(async (_url, init) => {
      const payload = JSON.parse(String(init.body)) as { messages: Array<Record<string, unknown>> };
      return Response.json({
        messages: shorten(payload.messages),
        stats: { original_tokens: 10778, compressed_tokens: 492, saved_tokens: 10286 },
      });
    });

    const result = await leanCtxEngine.applyAsync!(body, {
      model: "claude-sonnet",
      stepConfig: stepConfig({ apiKey: "proxy-token", compressUserMessages: true }),
    });

    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, "http://127.0.0.1:4444/v1/compress");
    const headers = calls[0].init.headers as Record<string, string>;
    assert.equal(headers.Authorization, "Bearer proxy-token");
    assert.equal(headers["Content-Type"], "application/json");
    const sent = JSON.parse(String(calls[0].init.body)) as {
      model: string;
      config?: { compress_user_messages?: boolean };
      messages: Array<{ role: string; tool_call_id?: string; content: string }>;
    };
    assert.equal(sent.model, "claude-sonnet");
    assert.deepEqual(sent.config, { compress_user_messages: true });
    assert.equal(JSON.stringify(sent).includes(DOCUMENT_BYTES), false);
    assert.equal(JSON.stringify(sent).includes(THINKING), false);
    assert.equal(JSON.stringify(sent).includes("read_pdf"), false);
    assert.ok(
      sent.messages.some(
        (message) => message.role === "tool" && message.tool_call_id === "toolu_pdf"
      )
    );

    assert.equal(result.compressed, true);
    assert.equal(result.stats?.originalTokens, 10778);
    assert.equal(result.stats?.compressedTokens, 492);
    assert.ok((result.stats?.savingsPercent ?? 0) > 90);

    const next = result.body;
    const user = (next.messages as Array<{ content: Array<Record<string, unknown>> }>)[0];
    assert.equal(user.content[0].text, "short");
    assert.deepEqual(
      user.content[1],
      (original.messages as Array<{ content: unknown[] }>)[0].content[1]
    );
    assert.deepEqual(
      user.content[2],
      (original.messages as Array<{ content: unknown[] }>)[0].content[2]
    );
    const assistant = (next.messages as Array<{ content: unknown[] }>)[1];
    assert.deepEqual(
      assistant.content,
      (original.messages as Array<{ content: unknown[] }>)[1].content
    );
    const toolResult = (next.messages as Array<{ content: Array<Record<string, unknown>> }>)[2]
      .content[0];
    assert.equal(toolResult.tool_use_id, "toolu_pdf");
    assert.equal(toolResult.is_error, false);
    assert.equal(toolResult.content, "short");
    assert.equal(next.system, original.system);
  });

  it("does not send a Bearer header when no API key is configured", async () => {
    const { calls } = installFetch(async (_url, init) => {
      const payload = JSON.parse(String(init.body)) as { messages: Array<Record<string, unknown>> };
      return Response.json({
        messages: shorten(payload.messages),
        tokens_before: 100,
        tokens_after: 40,
      });
    });
    const result = await leanCtxEngine.applyAsync!(makeBody(), { stepConfig: stepConfig() });
    const headers = calls[0].init.headers as Record<string, string>;
    assert.equal(headers.Authorization, undefined);
    assert.equal(result.stats?.originalTokens, 100);
    assert.equal(result.stats?.compressedTokens, 40);
  });

  it("passes the original body through on 401", async () => {
    const body = makeBody();
    const original = structuredClone(body);
    installFetch(async () => new Response("no", { status: 401 }));
    const result = await leanCtxEngine.applyAsync!(body, {
      stepConfig: stepConfig({ apiKey: "bad" }),
    });
    assert.equal(result.compressed, false);
    assert.equal(result.stats, null);
    assert.deepEqual(body, original);
  });

  it("passes the original body through when the sidecar times out", async () => {
    const body = makeBody();
    const original = structuredClone(body);
    let aborted = false;
    installFetch((_url, init) => {
      return new Promise((_resolve, reject) => {
        const timer = setTimeout(() => reject(new Error("fetch was not aborted")), 2000);
        const abort = () => {
          clearTimeout(timer);
          aborted = true;
          reject(init.signal?.reason ?? new Error("aborted"));
        };
        if (init.signal?.aborted) abort();
        else init.signal?.addEventListener("abort", abort, { once: true });
      });
    });
    const started = Date.now();
    const result = await leanCtxEngine.applyAsync!(body, {
      stepConfig: stepConfig({ timeoutMs: 100 }),
    });
    assert.equal(aborted, true);
    assert.ok(Date.now() - started < 1500);
    assert.equal(result.compressed, false);
    assert.deepEqual(body, original);
  });

  it("passes the original body through on an invalid sidecar response", async () => {
    const body = makeBody();
    const original = structuredClone(body);
    installFetch(async () => Response.json({ stats: { original_tokens: 10 } }));
    const missing = await leanCtxEngine.applyAsync!(body, { stepConfig: stepConfig() });
    assert.equal(missing.compressed, false);
    assert.deepEqual(body, original);

    installFetch(async () => new Response("not-json", { status: 200 }));
    const garbage = await leanCtxEngine.applyAsync!(body, { stepConfig: stepConfig() });
    assert.equal(garbage.compressed, false);
    assert.deepEqual(body, original);
  });

  it("rejects a response that drops a projected message and leaves tool blocks intact", async () => {
    const body = makeBody();
    const original = structuredClone(body);
    installFetch(async (_url, init) => {
      const payload = JSON.parse(String(init.body)) as { messages: unknown[] };
      return Response.json({ messages: payload.messages.slice(1) });
    });
    const result = await leanCtxEngine.applyAsync!(body, { stepConfig: stepConfig() });
    assert.equal(result.compressed, false);
    assert.deepEqual(body, original);
  });

  it("does not call the sidecar when the request has only protected blocks", async () => {
    const body = {
      messages: [
        {
          role: "user",
          content: [
            {
              type: "document",
              source: { type: "base64", media_type: "application/pdf", data: DOCUMENT_BYTES },
            },
          ],
        },
      ],
    };
    let called = false;
    setLeanCtxFetch(async () => {
      called = true;
      return Response.json({ messages: [] });
    });
    const result = await leanCtxEngine.applyAsync!(body, { stepConfig: stepConfig() });
    assert.equal(called, false);
    assert.equal(result.compressed, false);
    assert.equal(JSON.stringify(result.body).includes(DOCUMENT_BYTES), true);
  });
});
