import assert from "node:assert/strict";
import test from "node:test";
import { extractUsage } from "../../open-sse/utils/usageTracking.ts";
import { openaiResponsesToOpenAIResponse } from "../../open-sse/translator/response/openai-responses.ts";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

type ChunkWithUsage = {
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
};

type StreamPayloadResult = {
  status?: number;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
  responseBody?: {
    usage?: {
      prompt_tokens?: number;
      completion_tokens?: number;
      total_tokens?: number;
    };
  };
};

test("#21334 extractUsage retains positive total_tokens from response.completed", () => {
  const usage = extractUsage({
    type: "response.completed",
    response: {
      usage: {
        input_tokens: 80,
        output_tokens: 9,
        total_tokens: 109,
      },
    },
  });

  assert.ok(usage, "usage must be extracted");
  assert.equal(usage.prompt_tokens, 80);
  assert.equal(usage.completion_tokens, 9);
  assert.equal(usage.total_tokens, 109, "must preserve upstream reported total_tokens of 109");
});

test("#21334 extractUsage derives total_tokens when receipt has non-positive or missing total", () => {
  for (const invalidTotal of [undefined, 0, -1, NaN]) {
    const usage = extractUsage({
      type: "response.completed",
      response: {
        usage: {
          input_tokens: 80,
          output_tokens: 9,
          total_tokens: invalidTotal,
        },
      },
    });

    assert.ok(usage, "usage must be extracted");
    assert.equal(
      usage.total_tokens,
      undefined,
      "extractUsage leaves non-positive total_tokens undefined"
    );
  }
});

test("#21334 openaiResponsesToOpenAIResponse preserves reported total_tokens on translated chunk", () => {
  const state: Record<string, unknown> = {
    started: true,
    chatId: "chatcmpl-test",
    created: 123456789,
    model: "test-model",
  };

  const completed = openaiResponsesToOpenAIResponse(
    {
      type: "response.completed",
      response: {
        output: [],
        usage: {
          input_tokens: 80,
          output_tokens: 9,
          total_tokens: 109,
        },
      },
    },
    state
  ) as ChunkWithUsage;

  assert.ok(completed, "completed chunk must be returned");
  assert.equal(completed.usage?.total_tokens, 109, "chunk usage.total_tokens must be 109, not 89");
  assert.equal(completed.usage?.prompt_tokens, 80);
  assert.equal(completed.usage?.completion_tokens, 9);
});

test("#21334 openaiResponsesToOpenAIResponse falls back to input + output when total is missing or non-positive", () => {
  for (const invalidTotal of [undefined, 0, -5]) {
    const state: Record<string, unknown> = {
      started: true,
      chatId: "chatcmpl-test",
      created: 123456789,
      model: "test-model",
    };

    const completed = openaiResponsesToOpenAIResponse(
      {
        type: "response.completed",
        response: {
          output: [],
          usage: {
            input_tokens: 80,
            output_tokens: 9,
            total_tokens: invalidTotal,
          },
        },
      },
      state
    ) as ChunkWithUsage;

    assert.ok(completed, "completed chunk must be returned");
    assert.equal(completed.usage?.total_tokens, 89, "must derive 80 + 9 = 89");
  }
});

test("#21334 createSSEStream translate mode retains reported total_tokens in onComplete and responseBody", async () => {
  let onCompletePayload: StreamPayloadResult | null = null;
  const sse = createSSEStream({
    targetFormat: FORMATS.OPENAI_RESPONSES,
    sourceFormat: FORMATS.OPENAI,
    onComplete: (payload) => {
      onCompletePayload = payload as StreamPayloadResult;
    },
  });

  const writer = sse.writable.getWriter();
  await writer.write(
    new TextEncoder().encode(
      `data: ${JSON.stringify({
        type: "response.output_text.delta",
        delta: "Hello world",
      })}\n\n`
    )
  );
  await writer.write(
    new TextEncoder().encode(
      `data: ${JSON.stringify({
        type: "response.completed",
        response: {
          output: [],
          usage: {
            input_tokens: 80,
            output_tokens: 9,
            total_tokens: 109,
          },
        },
      })}\n\n`
    )
  );
  await writer.close();

  // Read through stream to completion
  const reader = sse.readable.getReader();
  while (true) {
    const { done } = await reader.read();
    if (done) break;
  }

  assert.ok(onCompletePayload, "onComplete must be called");
  const payload = onCompletePayload as StreamPayloadResult;
  assert.equal(payload.status, 200);
  assert.equal(payload.usage?.total_tokens, 109, "onComplete usage.total_tokens must be 109");
  assert.equal(
    payload.responseBody?.usage?.total_tokens,
    109,
    "onComplete responseBody.usage.total_tokens must be 109"
  );
});

test("#21334 createSSEStream native Responses mode retains reported total_tokens in onComplete and responseBody", async () => {
  let onCompletePayload: StreamPayloadResult | null = null;
  const sse = createSSEStream({
    targetFormat: FORMATS.OPENAI_RESPONSES,
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    clientResponseFormat: FORMATS.OPENAI_RESPONSES,
    providerWireFormat: FORMATS.OPENAI_RESPONSES,
    onComplete: (payload) => {
      onCompletePayload = payload as StreamPayloadResult;
    },
  });

  const writer = sse.writable.getWriter();
  await writer.write(
    new TextEncoder().encode(
      `data: ${JSON.stringify({
        type: "response.output_text.delta",
        delta: "Hello world",
      })}\n\n`
    )
  );
  await writer.write(
    new TextEncoder().encode(
      `data: ${JSON.stringify({
        type: "response.completed",
        response: {
          output: [],
          usage: {
            input_tokens: 80,
            output_tokens: 9,
            total_tokens: 109,
          },
        },
      })}\n\n`
    )
  );
  await writer.close();

  const reader = sse.readable.getReader();
  while (true) {
    const { done } = await reader.read();
    if (done) break;
  }

  assert.ok(onCompletePayload, "onComplete must be called");
  const payload = onCompletePayload as StreamPayloadResult;
  assert.equal(payload.status, 200);
  assert.equal(payload.usage?.total_tokens, 109, "onComplete usage.total_tokens must be 109");
  assert.equal(
    payload.responseBody?.usage?.total_tokens,
    109,
    "onComplete responseBody.usage.total_tokens must be 109"
  );
});

test("#21334 createSSEStream retains reported total_tokens when response.completed ends directly at EOF", async () => {
  let onCompletePayload: StreamPayloadResult | null = null;
  const sse = createSSEStream({
    targetFormat: FORMATS.OPENAI_RESPONSES,
    sourceFormat: FORMATS.OPENAI,
    onComplete: (payload) => {
      onCompletePayload = payload as StreamPayloadResult;
    },
  });

  const writer = sse.writable.getWriter();
  await writer.write(
    new TextEncoder().encode(
      `data: ${JSON.stringify({
        type: "response.output_text.delta",
        delta: "Hi",
      })}\n\n`
    )
  );
  // Frame ending at EOF without trailing newline
  await writer.write(
    new TextEncoder().encode(
      `data: ${JSON.stringify({
        type: "response.completed",
        response: {
          output: [],
          usage: {
            input_tokens: 80,
            output_tokens: 9,
            total_tokens: 109,
          },
        },
      })}`
    )
  );
  await writer.close();

  const reader = sse.readable.getReader();
  while (true) {
    const { done } = await reader.read();
    if (done) break;
  }

  assert.ok(onCompletePayload, "onComplete must be called");
  const payload = onCompletePayload as StreamPayloadResult;
  assert.equal(payload.status, 200);
  assert.equal(
    payload.usage?.total_tokens,
    109,
    "onComplete usage.total_tokens must be 109 at EOF"
  );
  assert.equal(
    payload.responseBody?.usage?.total_tokens,
    109,
    "onComplete responseBody.usage.total_tokens must be 109 at EOF"
  );
});
