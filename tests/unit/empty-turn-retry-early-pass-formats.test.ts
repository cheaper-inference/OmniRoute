import test from "node:test";
import assert from "node:assert/strict";
import { runEmptyTurnRetryLoop } from "../../open-sse/handlers/chatCore/emptyTurnRetryLoop.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

test("runEmptyTurnRetryLoop early-pass works across openai, claude, and openai-responses client formats", async () => {
  const encoder = new TextEncoder();
  for (const clientResponseFormat of [
    FORMATS.OPENAI,
    FORMATS.CLAUDE,
    FORMATS.OPENAI_RESPONSES,
  ] as const) {
    let releaseTail!: () => void;
    const tailGate = new Promise<void>((resolve) => {
      releaseTail = resolve;
    });
    const upstreamStream = new ReadableStream<Uint8Array>({
      async start(controller) {
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({
              candidates: [{ content: { parts: [{ text: "thinking...", thought: true }] } }],
            })}\n\n`
          )
        );
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({
              candidates: [{ content: { parts: [{ text: "FirstToken " }] } }],
            })}\n\n`
          )
        );
        await tailGate;
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({
              candidates: [
                { content: { parts: [{ text: "TailAfterPause" }] }, finishReason: "STOP" },
              ],
            })}\n\ndata: [DONE]\n\n`
          )
        );
        controller.close();
      },
    });
    const logs: Array<{ level: string; tag: string; line: string }> = [];
    let retries = 0;
    const result = await Promise.race([
      runEmptyTurnRetryLoop({
        providerResponse: new Response(upstreamStream, {
          status: 200,
          headers: { "Content-Type": "text/event-stream" },
        }),
        credentials: { connectionId: "conn-1" },
        provider: "antigravity",
        currentModel: "gemini-2.5-pro",
        model: "gemini-2.5-pro",
        targetFormat: FORMATS.ANTIGRAVITY,
        clientResponseFormat,
        isAborted: () => false,
        timeoutMs: 2000,
        maxTimeoutMs: 5000,
        maxRetries: 1,
        translatedBody: {},
        finalBody: {},
        providerUrl: "https://example.test",
        providerHeaders: {},
        correlationId: "corr-1",
        traceId: "trace-1",
        log: {
          info: (tag: string, line: string) => logs.push({ level: "info", tag, line }),
          warn: (tag: string, line: string) => logs.push({ level: "warn", tag, line }),
        },
        getProviderCredentials: async () => ({ connectionId: "conn-2" }),
        executeProviderRequest: async () => {
          retries += 1;
          return { response: new Response("", { status: 500 }) };
        },
        noteOutcome: () => {},
        logTargetRequest: () => {},
        captureBody: (b: unknown) => b,
      }),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error(`early-pass timed out for ${clientResponseFormat}`)), 1000)
      ),
    ]);
    releaseTail();
    assert.equal(result.adopted, false, `${clientResponseFormat}: early-pass must not retry`);
    assert.equal(retries, 0, `${clientResponseFormat}: zero retries on early-pass`);
    assert.ok(
      logs.some(
        (entry) =>
          entry.tag === "FLUSH_EMPTY_RETRY" &&
          entry.line.includes("verdict=pass") &&
          entry.line.includes("turn already carries usable content")
      ),
      `${clientResponseFormat}: expected early-pass verdict log`
    );
    await result.providerResponse.body?.cancel().catch(() => {});
  }
});

test("runEmptyTurnRetryLoop retries thought-only empty 200 turn (openai) and zero-chunk empty 200 turn (claude)", async () => {
  const thoughtOnly =
    `data: ${JSON.stringify({
      candidates: [{ content: { parts: [{ text: "only thinking", thought: true }] } }],
    })}\n\n` +
    `data: ${JSON.stringify({
      candidates: [{ finishReason: "STOP" }],
    })}\n\ndata: [DONE]\n\n`;
  const zeroChunk =
    `data: ${JSON.stringify({ candidates: [] })}\n\n` +
    `data: ${JSON.stringify({ candidates: [] })}\n\ndata: [DONE]\n\n`;
  const validReply =
    `data: ${JSON.stringify({
      candidates: [{ content: { parts: [{ text: "recovered-answer" }] }, finishReason: "STOP" }],
    })}\n\ndata: [DONE]\n\n`;

  const cases = [
    { clientResponseFormat: FORMATS.OPENAI, emptyBody: thoughtOnly },
    { clientResponseFormat: FORMATS.CLAUDE, emptyBody: zeroChunk },
  ] as const;

  for (const { clientResponseFormat, emptyBody } of cases) {
    let retries = 0;
    const result = await runEmptyTurnRetryLoop({
      providerResponse: new Response(emptyBody, {
        status: 200,
        headers: { "Content-Type": "text/event-stream" },
      }),
      credentials: { connectionId: "conn-1" },
      provider: "antigravity",
      currentModel: "gemini-2.5-pro",
      model: "gemini-2.5-pro",
      targetFormat: FORMATS.ANTIGRAVITY,
      clientResponseFormat,
      isAborted: () => false,
      timeoutMs: 0,
      maxTimeoutMs: 0,
      maxRetries: 1,
      translatedBody: {},
      finalBody: {},
      providerUrl: "https://example.test",
      providerHeaders: {},
      correlationId: "corr-2",
      traceId: "trace-2",
      log: null,
      getProviderCredentials: async () => ({ connectionId: "conn-2" }),
      executeProviderRequest: async () => {
        retries += 1;
        return {
          response: new Response(validReply, {
            status: 200,
            headers: { "Content-Type": "text/event-stream" },
          }),
        };
      },
      noteOutcome: () => {},
      logTargetRequest: () => {},
      captureBody: (b: unknown) => b,
    });
    assert.equal(retries, 1, `${clientResponseFormat}: expected 1 retry`);
    assert.equal(result.adopted, true, `${clientResponseFormat}: expected adopted retry`);
    const text = await result.providerResponse.text();
    assert.match(text, /recovered-answer/);
  }
});
