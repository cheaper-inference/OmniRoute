import test from "node:test";
import assert from "node:assert/strict";
import { runEmptyTurnRetryLoop } from "../../open-sse/handlers/chatCore/emptyTurnRetryLoop.ts";
import {
  clientFormatShowsReasoning,
  readBoundedResponseOutcome,
  FLUSH_EMPTY_RETRY_MAX_BYTES,
} from "../../open-sse/utils/emptyTurnRetry.ts";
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
        setTimeout(
          () => reject(new Error(`early-pass timed out for ${clientResponseFormat}`)),
          1000
        )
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

test("runEmptyTurnRetryLoop early-passes a thought-only 200 turn (openai) and retries a zero-chunk empty 200 turn (claude)", async () => {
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
  const validReply = `data: ${JSON.stringify({
    candidates: [{ content: { parts: [{ text: "recovered-answer" }] }, finishReason: "STOP" }],
  })}\n\ndata: [DONE]\n\n`;

  const cases = [
    {
      clientResponseFormat: FORMATS.OPENAI,
      emptyBody: thoughtOnly,
      expectedRetries: 0,
      expectedPattern: /only thinking|thought/,
    },
    {
      clientResponseFormat: FORMATS.CLAUDE,
      emptyBody: zeroChunk,
      expectedRetries: 1,
      expectedPattern: /recovered-answer/,
    },
    {
      // A client format without a reasoning-visible projection must keep the
      // turn on the bounded-read/retry path instead of early-passing it.
      clientResponseFormat: FORMATS.CLOVA,
      emptyBody: thoughtOnly,
      expectedRetries: 1,
      expectedPattern: /recovered-answer/,
    },
  ] as const;

  for (const { clientResponseFormat, emptyBody, expectedRetries, expectedPattern } of cases) {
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
    assert.equal(
      retries,
      expectedRetries,
      `${clientResponseFormat}: expected ${expectedRetries} retries`
    );
    assert.equal(
      result.adopted,
      expectedRetries > 0,
      `${clientResponseFormat}: adopted state follows the retry decision`
    );
    const text = await result.providerResponse.text();
    assert.match(text, expectedPattern);
  }
});

test("runEmptyTurnRetryLoop keeps draft-only and banner content classified when reasoning arrives first", async () => {
  const encoder = new TextEncoder();
  const validReply = `data: ${JSON.stringify({
    candidates: [{ content: { parts: [{ text: "recovered-classifier" }] }, finishReason: "STOP" }],
  })}\n\ndata: [DONE]\n\n`;
  const heldContents = [
    "<summary>draft only</summary>",
    "⚠ Could not execute tool(s): invalid argument",
  ];
  for (const held of heldContents) {
    let retries = 0;
    const reasoningFirst = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({
              candidates: [{ content: { parts: [{ text: "reasoning first", thought: true }] } }],
            })}\n\n`
          )
        );
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({
              candidates: [
                {
                  content: { parts: [{ text: held }] },
                  finishReason: "STOP",
                },
              ],
            })}\n\ndata: [DONE]\n\n`
          )
        );
        controller.close();
      },
    });
    const result = await runEmptyTurnRetryLoop({
      providerResponse: new Response(reasoningFirst, {
        status: 200,
        headers: { "Content-Type": "text/event-stream" },
      }),
      credentials: { connectionId: "conn-1" },
      provider: "antigravity",
      currentModel: "gemini-2.5-pro",
      model: "gemini-2.5-pro",
      targetFormat: FORMATS.ANTIGRAVITY,
      clientResponseFormat: FORMATS.OPENAI,
      isAborted: () => false,
      timeoutMs: 0,
      maxTimeoutMs: 0,
      maxRetries: 1,
      translatedBody: {},
      finalBody: {},
      providerUrl: "https://example.test",
      providerHeaders: {},
      correlationId: "corr-classifier",
      traceId: "trace-classifier",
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
    assert.equal(retries, 1, `held content must still retry: ${held}`);
    assert.equal(result.adopted, true);
    assert.match(await result.providerResponse.text(), /recovered-classifier/);
  }
});

test("runEmptyTurnRetryLoop waits on split draft block across Antigravity SSE frames and retries draft-only turn", async () => {
  const encoder = new TextEncoder();
  const splitCases = [
    ["<summary>draft", "</summary>"],
    ["<sum", "mary>draft", "</summary>"],
  ];
  const validReply = `data: ${JSON.stringify({
    candidates: [
      { content: { parts: [{ text: "recovered-after-split-draft" }] }, finishReason: "STOP" },
    ],
  })}\n\ndata: [DONE]\n\n`;

  for (const parts of splitCases) {
    const splitDraftStream = new ReadableStream<Uint8Array>({
      start(controller) {
        for (let i = 0; i < parts.length; i++) {
          const isLast = i === parts.length - 1;
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({
                candidates: [
                  {
                    content: { parts: [{ text: parts[i] }] },
                    ...(isLast ? { finishReason: "STOP" } : {}),
                  },
                ],
              })}\n\n${isLast ? "data: [DONE]\n\n" : ""}`
            )
          );
        }
        controller.close();
      },
    });

    let retries = 0;
    const result = await runEmptyTurnRetryLoop({
      providerResponse: new Response(splitDraftStream, {
        status: 200,
        headers: { "Content-Type": "text/event-stream" },
      }),
      credentials: { connectionId: "conn-1" },
      provider: "antigravity",
      currentModel: "gemini-2.5-pro",
      model: "gemini-2.5-pro",
      targetFormat: FORMATS.ANTIGRAVITY,
      clientResponseFormat: FORMATS.OPENAI,
      isAborted: () => false,
      timeoutMs: 2000,
      maxTimeoutMs: 5000,
      maxRetries: 1,
      translatedBody: {},
      finalBody: {},
      providerUrl: "https://example.test",
      providerHeaders: {},
      correlationId: "corr-split-draft",
      traceId: "trace-split-draft",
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

    assert.equal(
      retries,
      1,
      `split draft-only turn (${parts.join("|")}) must not early-pass and must retry`
    );
    assert.equal(result.adopted, true, "expected retry response to be adopted");
    const text = await result.providerResponse.text();
    assert.match(text, /recovered-after-split-draft/);
  }
});

test("runEmptyTurnRetryLoop retains EOF pass for unclosed draft tag when stream ends", async () => {
  const encoder = new TextEncoder();
  const unclosedStream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(
        encoder.encode(
          `data: ${JSON.stringify({
            candidates: [
              { content: { parts: [{ text: "<summary>unclosed" }] }, finishReason: "STOP" },
            ],
          })}\n\ndata: [DONE]\n\n`
        )
      );
      controller.close();
    },
  });

  let retries = 0;
  const result = await runEmptyTurnRetryLoop({
    providerResponse: new Response(unclosedStream, {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    }),
    credentials: { connectionId: "conn-1" },
    provider: "antigravity",
    currentModel: "gemini-2.5-pro",
    model: "gemini-2.5-pro",
    targetFormat: FORMATS.ANTIGRAVITY,
    clientResponseFormat: FORMATS.OPENAI,
    isAborted: () => false,
    timeoutMs: 2000,
    maxTimeoutMs: 5000,
    maxRetries: 1,
    translatedBody: {},
    finalBody: {},
    providerUrl: "https://example.test",
    providerHeaders: {},
    correlationId: "corr-unclosed-draft",
    traceId: "trace-unclosed-draft",
    log: null,
    getProviderCredentials: async () => ({ connectionId: "conn-2" }),
    executeProviderRequest: async () => {
      retries += 1;
      return { response: new Response("", { status: 500 }) };
    },
    noteOutcome: () => {},
    logTargetRequest: () => {},
    captureBody: (b: unknown) => b,
  });

  assert.equal(retries, 0, "unclosed draft tag at EOF retains existing EOF pass classification");
  assert.equal(result.adopted, false);
  await result.providerResponse.body?.cancel().catch(() => {});
});

test("clientFormatShowsReasoning gates Claude on requested thinking", () => {
  assert.equal(clientFormatShowsReasoning(FORMATS.CLAUDE, {}), false);
  assert.equal(
    clientFormatShowsReasoning(FORMATS.CLAUDE, { thinking: { type: "disabled" } }),
    false
  );
  assert.equal(clientFormatShowsReasoning(FORMATS.CLAUDE, { thinking: { type: "enabled" } }), true);
  assert.equal(clientFormatShowsReasoning(FORMATS.OPENAI, {}), true);
  assert.equal(clientFormatShowsReasoning(FORMATS.CLOVA, {}), false);
});

test("readBoundedResponseOutcome gates Claude reasoning early-pass on requested thinking", async () => {
  const thoughtOnly =
    `data: ${JSON.stringify({
      candidates: [{ content: { parts: [{ text: "claude thinking", thought: true }] } }],
    })}

` +
    `data: ${JSON.stringify({ candidates: [{ finishReason: "STOP" }] })}

data: [DONE]

`;
  for (const [requestBody, expectedKind] of [
    [{}, "text"],
    [{ thinking: { type: "enabled" } }, "early-pass"],
  ] as const) {
    const outcome = await readBoundedResponseOutcome(
      new Response(thoughtOnly, {
        status: 200,
        headers: { "Content-Type": "text/event-stream" },
      }),
      FLUSH_EMPTY_RETRY_MAX_BYTES,
      0,
      {
        targetFormat: FORMATS.ANTIGRAVITY,
        sourceFormat: FORMATS.OPENAI,
        reasoningVisible: clientFormatShowsReasoning(FORMATS.CLAUDE, requestBody),
      }
    );
    assert.equal(outcome.kind, expectedKind, JSON.stringify(requestBody));
  }
});

test("reasoning frame followed by a held banner after the settle window commits without retry", async () => {
  const encoder = new TextEncoder();
  const delayedHeldStream = new ReadableStream<Uint8Array>({
    async start(controller) {
      controller.enqueue(
        encoder.encode(
          `data: ${JSON.stringify({
            candidates: [{ content: { parts: [{ text: "reasoning first", thought: true }] } }],
          })}\n\n`
        )
      );
      await new Promise((resolve) => setTimeout(resolve, 25));
      controller.enqueue(
        encoder.encode(
          `data: ${JSON.stringify({
            candidates: [
              {
                content: { parts: [{ text: "⚠ Could not execute tool(s): invalid argument" }] },
                finishReason: "STOP",
              },
            ],
          })}\n\ndata: [DONE]\n\n`
        )
      );
      controller.close();
    },
  });
  let retries = 0;
  const result = await runEmptyTurnRetryLoop({
    providerResponse: new Response(delayedHeldStream, {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    }),
    credentials: { connectionId: "conn-1" },
    provider: "antigravity",
    currentModel: "gemini-2.5-pro",
    model: "gemini-2.5-pro",
    targetFormat: FORMATS.ANTIGRAVITY,
    clientResponseFormat: FORMATS.OPENAI,
    isAborted: () => false,
    timeoutMs: 100,
    maxTimeoutMs: 100,
    maxRetries: 1,
    translatedBody: {},
    finalBody: {},
    providerUrl: "https://example.test",
    providerHeaders: {},
    correlationId: "corr-delayed-held",
    traceId: "trace-delayed-held",
    log: null,
    getProviderCredentials: async () => ({ connectionId: "conn-2" }),
    executeProviderRequest: async () => {
      retries += 1;
      return { response: new Response("", { status: 500 }) };
    },
    noteOutcome: () => {},
    logTargetRequest: () => {},
    captureBody: (b: unknown) => b,
  });
  assert.equal(retries, 0, "reasoning frame commits before a later held banner arrives");
  assert.equal(result.adopted, false);
  const text = await result.providerResponse.text();
  assert.match(text, /Could not execute tool/);
});
