/**
 * Regression test for #13431.
 *
 * `withEarlyStreamKeepalive`'s dynamic real-upstream-body branch
 * (`open-sse/utils/earlyStreamKeepalive.ts`) only distinguished Anthropic's named
 * `event: error` framing from a plain `data:` line. It did not distinguish Chat
 * Completions' `data: {"error":...}` shape from Responses' `data: {"type":"error",...}`
 * shape, so on `/v1/responses` the raw upstream body (Chat-Completions-shaped) went out
 * untouched, with no top-level `type` field. Responses clients (openai-python's Responses
 * stream iterator, Codex's own SSE parser) dispatch on `type` and silently drop a frame
 * without it, so the stream ends with no `response.completed`/`response.failed` and the
 * client reports "stream disconnected before completion" instead of the real upstream
 * error.
 */
import test from "node:test";
import assert from "node:assert/strict";

import {
  withEarlyStreamKeepalive,
  OPENAI_RESPONSES_ERROR_FRAME,
  OPENAI_CHAT_ERROR_FRAME,
  ANTHROPIC_PING_FRAME,
} from "../../open-sse/utils/earlyStreamKeepalive.ts";

async function readAll(response: Response): Promise<string> {
  const reader = response.body!.getReader();
  const decoder = new TextDecoder();
  let out = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    out += decoder.decode(value);
  }
  return out;
}

function lastDataPayload(body: string): Record<string, unknown> {
  const dataLines = [...body.matchAll(/^data: (.+)$/gm)]
    .map((m) => m[1])
    .filter((payload) => payload !== "[DONE]");
  return JSON.parse(dataLines[dataLines.length - 1]);
}

test(
  "Responses route: post-keepalive JSON error body must carry a `type` field (#13431)",
  { timeout: 5_000 },
  async () => {
    // Shape actually produced by combo failure (Chat-Completions-shaped: top-level
    // `error` key, no `type` discriminator) — this is the real body from the issue.
    const upstreamErrorBody = JSON.stringify({
      error: {
        message: 'Unknown name "encrypted" ... Cannot find field.',
        type: "invalid_request_error",
        code: "bad_request",
      },
      diagnostics: { attempted: 9, terminalReason: "[400]: ..." },
    });

    // Resolve the upstream only after the real keepalive threshold commits SSE.
    const { promise: slowFail, resolve: resolveFailure } = Promise.withResolvers<Response>();

    const result = await withEarlyStreamKeepalive(slowFail, {
      thresholdMs: 20,
      intervalMs: 20,
      errorFrame: OPENAI_RESPONSES_ERROR_FRAME, // exactly what src/app/api/v1/responses/route.ts passes
    });
    resolveFailure(
      new Response(upstreamErrorBody, {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    );

    assert.equal(result.status, 200, "already committed to 200 SSE before the error surfaced");

    const lastPayload = lastDataPayload(await readAll(result));

    assert.ok(
      typeof lastPayload.type === "string" && lastPayload.type.length > 0,
      `Responses API events must be discriminated by a top-level \`type\` field; ` +
        `got ${JSON.stringify(lastPayload)} — a Responses client (Codex) drops any ` +
        `frame without \`type\` and reports "stream disconnected before completion" ` +
        `instead of surfacing the real upstream error.`
    );
    assert.equal(lastPayload.type, "response.failed");
    assert.equal(typeof lastPayload.sequence_number, "number");
    assert.equal(
      (lastPayload.response as { error?: { message?: string } })?.error?.message,
      'Unknown name "encrypted" ... Cannot find field.'
    );
    assert.equal(
      (lastPayload.response as { error?: { code?: string } })?.error?.code,
      "bad_request"
    );
  }
);

test(
  "Responses route: non-JSON/empty post-keepalive error body falls back to a safe `type:error` frame (#13431)",
  { timeout: 5_000 },
  async () => {
    // Resolve the upstream only after the real keepalive threshold commits SSE.
    const { promise: slowFail, resolve: resolveFailure } = Promise.withResolvers<Response>();

    const result = await withEarlyStreamKeepalive(slowFail, {
      thresholdMs: 20,
      intervalMs: 20,
      errorFrame: OPENAI_RESPONSES_ERROR_FRAME,
    });
    resolveFailure(
      new Response("not json at all", {
        status: 502,
        headers: { "Content-Type": "text/plain" },
      })
    );

    const lastPayload = lastDataPayload(await readAll(result));

    assert.equal(lastPayload.type, "response.failed");
    assert.equal(typeof lastPayload.sequence_number, "number");
    assert.ok(
      typeof (lastPayload.response as { error?: { message?: string } })?.error?.message ===
        "string" &&
        ((lastPayload.response as { error?: { message?: string } })?.error?.message || "").length >
          0
    );
  }
);

test(
  "Chat Completions route: post-keepalive JSON error preserves its identifier and terminal framing (#13431, #18557)",
  { timeout: 5_000 },
  async () => {
    const upstreamErrorBody = JSON.stringify({
      error: { message: "boom", type: "invalid_request_error", code: "bad_request" },
    });

    // Resolve the upstream only after the real keepalive threshold commits SSE.
    const { promise: slowFail, resolve: resolveFailure } = Promise.withResolvers<Response>();

    const result = await withEarlyStreamKeepalive(slowFail, {
      thresholdMs: 20,
      intervalMs: 20,
      errorFrame: OPENAI_CHAT_ERROR_FRAME,
    });
    resolveFailure(
      new Response(upstreamErrorBody, {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    );

    const body = await readAll(result);
    const lastPayload = lastDataPayload(body);

    // Chat remains a top-level error object, retaining its public identifier while
    // adding the status lost once the keepalive committed HTTP 200.
    assert.equal(lastPayload.type, undefined);
    assert.equal((lastPayload as { error: { message: string } }).error.message, "boom");
    assert.equal((lastPayload as { error: { code: string } }).error.code, "bad_request");
    assert.equal((lastPayload as { error: { status: number } }).error.status, 400);
    assert.equal((body.match(/^data: \[DONE\]$/gm) ?? []).length, 1);
  }
);

test(
  "Anthropic /v1/messages route: post-keepalive named event: error framing stays unaffected (regression guard) (#13431)",
  { timeout: 5_000 },
  async () => {
    // Resolve the upstream only after the real keepalive threshold commits SSE.
    const { promise: slowFail, resolve: resolveFailure } = Promise.withResolvers<Response>();

    const result = await withEarlyStreamKeepalive(slowFail, {
      thresholdMs: 20,
      intervalMs: 20,
      keepaliveFrame: ANTHROPIC_PING_FRAME,
      // default errorFrame (Anthropic `event: error`) is used when omitted.
    });
    resolveFailure(
      new Response(JSON.stringify({ type: "error", error: { message: "boom" } }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    );

    const body = await readAll(result);
    assert.match(body, /^event: error\n/m, "Anthropic path must keep its named SSE event line");
  }
);
