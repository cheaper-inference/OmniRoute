import assert from "node:assert/strict";
import test from "node:test";

import { translateNonStreamingResponse } from "../../open-sse/handlers/responseTranslator.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { openaiToClaudeResponse } from "../../open-sse/translator/response/openai-to-claude.ts";

type ClaudeUsage = {
  input_tokens: number;
  output_tokens: number;
  cache_read_input_tokens?: number;
  cache_creation_input_tokens?: number;
};

type TranslatorState = Record<string, unknown> & {
  toolCalls: Map<number, unknown>;
  usage?: ClaudeUsage;
};

const TRAILING_USAGE = {
  prompt_tokens: 6103,
  completion_tokens: 16,
  total_tokens: 6119,
  prompt_tokens_details: {
    cached_tokens: 6000,
    cache_creation_tokens: 100,
  },
};

function createState(): TranslatorState {
  return { toolCalls: new Map() };
}

function collectEvents(
  chunks: Array<Record<string, unknown> | null>,
  state: TranslatorState
): Array<Record<string, unknown>> {
  return chunks.flatMap((chunk) => openaiToClaudeResponse(chunk, state) ?? []);
}

test("usage-only choices-empty chunk updates Claude usage without emitting a content delta", () => {
  const state = createState();

  const events = openaiToClaudeResponse(
    {
      id: "chatcmpl-11817",
      model: "accounts/fireworks/models/kimi-k3",
      choices: [],
      usage: TRAILING_USAGE,
    },
    state
  );

  assert.equal(events, null);
  assert.deepEqual(state.usage, {
    prompt_tokens: 6103,
    input_tokens: 3,
    output_tokens: 16,
    cache_read_input_tokens: 6000,
    cache_creation_input_tokens: 100,
  });
});

test("trailing choices-empty usage completes the stream with real cache accounting", () => {
  const state = createState();
  const events = collectEvents(
    [
      {
        id: "chatcmpl-11817",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [{ index: 0, delta: { content: "OK" }, finish_reason: null }],
      },
      {
        id: "chatcmpl-11817",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
      },
      {
        id: "chatcmpl-11817",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [],
        usage: TRAILING_USAGE,
      },
    ],
    state
  );

  assert.equal(events[0].type, "message_start");
  assert.equal(events[1].type, "content_block_start");
  assert.equal(events[2].type, "content_block_delta");
  assert.equal(events[2].delta?.text, "OK");
  assert.equal(events[3].type, "content_block_stop");
  assert.equal(events[4].type, "message_delta");
  assert.equal(events[4].delta?.stop_reason, "end_turn");
  assert.deepEqual(events[4].usage, {
    input_tokens: 3,
    output_tokens: 16,
    cache_read_input_tokens: 6000,
    cache_creation_input_tokens: 100,
  });
  assert.equal(events[5].type, "message_stop");
  assert.equal(events.length, 6);
});

test("stream-end flush still emits terminal events when upstream omits usage", () => {
  const state = createState();
  const events = collectEvents(
    [
      {
        id: "chatcmpl-11817-no-usage",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [{ index: 0, delta: { content: "OK" }, finish_reason: null }],
      },
      {
        id: "chatcmpl-11817-no-usage",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
      },
      null,
    ],
    state
  );

  assert.deepEqual(
    events.filter((event) => event.type === "message_delta" || event.type === "message_stop"),
    [
      {
        type: "message_delta",
        delta: { stop_reason: "end_turn" },
        usage: { input_tokens: 0, output_tokens: 0 },
      },
      { type: "message_stop" },
    ]
  );
});

test("trailing chunk without choices property updates usage and flushes finish", () => {
  const state = createState();
  const events = collectEvents(
    [
      {
        id: "chatcmpl-11817-no-choices-key",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [{ index: 0, delta: { content: "Done" }, finish_reason: null }],
      },
      {
        id: "chatcmpl-11817-no-choices-key",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
      },
      {
        id: "chatcmpl-11817-no-choices-key",
        model: "accounts/fireworks/models/kimi-k3",
        usage: TRAILING_USAGE,
      },
    ],
    state
  );

  const terminalEvents = events.filter(
    (event) => event.type === "message_delta" || event.type === "message_stop"
  );
  assert.deepEqual(terminalEvents, [
    {
      type: "message_delta",
      delta: { stop_reason: "end_turn" },
      usage: {
        input_tokens: 3,
        output_tokens: 16,
        cache_read_input_tokens: 6000,
        cache_creation_input_tokens: 100,
      },
    },
    { type: "message_stop" },
  ]);
});

test("trailing choices-empty chunk with tool_calls finish_reason preserves tool_use stop_reason and usage", () => {
  const state = createState();
  const events = collectEvents(
    [
      {
        id: "chatcmpl-11817-tool",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [
          {
            index: 0,
            delta: {
              tool_calls: [
                {
                  index: 0,
                  id: "call_123",
                  function: { name: "get_weather", arguments: '{"city":"Beijing"}' },
                },
              ],
            },
            finish_reason: null,
          },
        ],
      },
      {
        id: "chatcmpl-11817-tool",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [{ index: 0, delta: {}, finish_reason: "tool_calls" }],
      },
      {
        id: "chatcmpl-11817-tool",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [],
        usage: TRAILING_USAGE,
      },
    ],
    state
  );

  const terminalEvents = events.filter(
    (event) => event.type === "message_delta" || event.type === "message_stop"
  );
  assert.deepEqual(terminalEvents, [
    {
      type: "message_delta",
      delta: { stop_reason: "tool_use" },
      usage: {
        input_tokens: 3,
        output_tokens: 16,
        cache_read_input_tokens: 6000,
        cache_creation_input_tokens: 100,
      },
    },
    { type: "message_stop" },
  ]);
});

function joinDeltas(events: Array<Record<string, unknown>>, deltaType: string): string {
  return events
    .filter((event) => (event.delta as Record<string, unknown> | undefined)?.type === deltaType)
    .map((event) =>
      String(
        (event.delta as Record<string, unknown>).partial_json ??
          (event.delta as Record<string, unknown>).text ??
          ""
      )
    )
    .join("");
}

// The deferred finish chunk is re-processed when the trailing usage chunk (or EOF)
// arrives. Its delta was already emitted on the pass that received it, so the
// replay must not re-emit the trailing fragment — otherwise an OpenAI→Claude
// client concatenating input_json_delta receives the final fragment twice and the
// assembled tool input is no longer valid JSON.
test("trailing usage flush does not replay the finish chunk's tool-arg fragment", () => {
  const state = createState();
  const events = collectEvents(
    [
      {
        id: "chatcmpl-18065-tool-tail",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [
          {
            index: 0,
            delta: {
              tool_calls: [
                {
                  index: 0,
                  id: "call_tail",
                  function: { name: "run_python", arguments: '{"code":"print(1)' },
                },
              ],
            },
            finish_reason: null,
          },
        ],
      },
      {
        id: "chatcmpl-18065-tool-tail",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [
          {
            index: 0,
            delta: { tool_calls: [{ index: 0, function: { arguments: '"}' } }] },
            finish_reason: "tool_calls",
          },
        ],
      },
      {
        id: "chatcmpl-18065-tool-tail",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [],
        usage: TRAILING_USAGE,
      },
    ],
    state
  );

  assert.equal(joinDeltas(events, "input_json_delta"), '{"code":"print(1)"}');
  assert.equal(events.filter((event) => event.type === "message_stop").length, 1);
  const messageDelta = events.find((event) => event.type === "message_delta");
  assert.equal(messageDelta?.delta?.stop_reason, "tool_use");
});

test("stream-end flush does not replay the finish chunk's tool-arg fragment", () => {
  const state = createState();
  const events = collectEvents(
    [
      {
        id: "chatcmpl-18065-tool-tail-eof",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [
          {
            index: 0,
            delta: {
              tool_calls: [
                {
                  index: 0,
                  id: "call_tail_eof",
                  function: { name: "run_python", arguments: '{"code":"print(1)' },
                },
              ],
            },
            finish_reason: null,
          },
        ],
      },
      {
        id: "chatcmpl-18065-tool-tail-eof",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [
          {
            index: 0,
            delta: { tool_calls: [{ index: 0, function: { arguments: '"}' } }] },
            finish_reason: "tool_calls",
          },
        ],
      },
      null,
    ],
    state
  );

  assert.equal(joinDeltas(events, "input_json_delta"), '{"code":"print(1)"}');
  assert.equal(events.filter((event) => event.type === "message_stop").length, 1);
});

test("trailing usage flush does not replay the finish chunk's trailing text", () => {
  const state = createState();
  const events = collectEvents(
    [
      {
        id: "chatcmpl-18065-text-tail",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [{ index: 0, delta: { content: "Hello" }, finish_reason: null }],
      },
      {
        id: "chatcmpl-18065-text-tail",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [{ index: 0, delta: { content: " world" }, finish_reason: "stop" }],
      },
      {
        id: "chatcmpl-18065-text-tail",
        model: "accounts/fireworks/models/kimi-k3",
        choices: [],
        usage: TRAILING_USAGE,
      },
    ],
    state
  );

  assert.equal(joinDeltas(events, "text_delta"), "Hello world");
  assert.equal(events.filter((event) => event.type === "message_stop").length, 1);
});

const CACHE_READ_CASES: Array<[name: string, details: Record<string, unknown>, expected?: number]> =
  [
    ["Chat explicit zero", { prompt_tokens_details: { cached_tokens: 0 } }, 0],
    ["Responses detail explicit zero", { input_tokens_details: { cached_tokens: 0 } }, 0],
    ["flat Claude-compatible explicit zero", { cache_read_input_tokens: 0 }, 0],
    ["flat legacy zero", { cached_tokens: 0 }, 0],
    ["flat legacy positive numeric string", { cached_tokens: "20" }, 20],
    [
      "flat legacy positive before Responses detail",
      { cached_tokens: 20, input_tokens_details: { cached_tokens: 7 } },
      20,
    ],
    [
      "Chat detail zero allows a positive flat counter",
      { prompt_tokens_details: { cached_tokens: 0 }, cached_tokens: 20 },
      20,
    ],
    ["legacy numeric-string zero is not measured", { cached_tokens: "0" }],
    [
      "legacy numeric-string zero falls through",
      { cached_tokens: "0", cache_read_input_tokens: 20 },
      20,
    ],
    ["positive count", { prompt_tokens_details: { cached_tokens: 43264 } }, 43264],
    [
      "flat Chat positive takes precedence over Responses and Claude aliases",
      {
        cached_tokens: 20,
        input_tokens_details: { cached_tokens: 7 },
        cache_read_input_tokens: 99,
      },
      20,
    ],
    [
      "a compatibility zero does not mask a valid positive",
      { cached_tokens: 0, cache_read_input_tokens: 20 },
      20,
    ],
    [
      "oversized read is bounded by the prompt",
      { prompt_tokens_details: { cached_tokens: "60000" } },
      50000,
    ],
    ["omitted count", { prompt_tokens_details: {}, input_tokens_details: {} }],
    [
      "invalid counts",
      {
        prompt_tokens_details: { cached_tokens: -1 },
        input_tokens_details: { cached_tokens: null },
        cache_read_input_tokens: Infinity,
      },
    ],
    [
      "zero fallback alongside an invalid count is unknown",
      {
        prompt_tokens_details: { cached_tokens: NaN },
        input_tokens_details: { cached_tokens: 0 },
      },
    ],
    [
      "positive fallback after invalid count",
      {
        prompt_tokens_details: { cached_tokens: NaN },
        input_tokens_details: { cached_tokens: 24 },
      },
      24,
    ],
  ];

for (const [name, details, expected] of CACHE_READ_CASES) {
  test(`trailing Claude usage keeps the cache-read evidence: ${name}`, () => {
    const state = createState();
    const events = collectEvents(
      [
        { choices: [{ index: 0, delta: { content: "OK" }, finish_reason: null }] },
        { choices: [{ index: 0, delta: {}, finish_reason: "stop" }] },
        {
          choices: [],
          usage: { prompt_tokens: 50000, completion_tokens: 7, ...details },
        },
      ],
      state
    );
    const usage = {
      prompt_tokens: 50000,
      input_tokens: 50000 - (expected ?? 0),
      output_tokens: 7,
      ...(expected === undefined ? {} : { cache_read_input_tokens: expected }),
    };
    const clientUsage = { ...usage } as Record<string, unknown>;
    delete clientUsage.prompt_tokens;

    const response = translateNonStreamingResponse(
      {
        choices: [{ message: { role: "assistant", content: "OK" }, finish_reason: "stop" }],
        usage: { prompt_tokens: 50000, completion_tokens: 7, ...details },
      },
      FORMATS.OPENAI,
      FORMATS.CLAUDE
    );
    assert.deepEqual(response.usage, clientUsage, "JSON");
    assert.deepEqual(state.usage, usage, "SSE state");
    assert.deepEqual(
      events.find((event) => event.type === "message_delta")?.usage,
      clientUsage,
      "SSE wire"
    );
  });
}

test("later chunks without usage retain an explicit cache-read zero", () => {
  const state = createState();
  const events = collectEvents(
    [
      {
        choices: [{ index: 0, delta: { content: "OK" }, finish_reason: null }],
        usage: { prompt_tokens: 100, completion_tokens: 7, cached_tokens: 0 },
      },
      { choices: [{ index: 0, delta: {}, finish_reason: "stop" }] },
      null,
    ],
    state
  );
  assert.deepEqual(events.find((event) => event.type === "message_delta")?.usage, {
    input_tokens: 100,
    output_tokens: 7,
    cache_read_input_tokens: 0,
  });
});

test("shared cache-read evidence bounds the count on both wires", () => {
  const usage = { prompt_tokens: 100, completion_tokens: 7, cached_tokens: 101 };
  const expected = { input_tokens: 0, output_tokens: 7, cache_read_input_tokens: 100 };
  const state = createState();
  collectEvents([{ choices: [], usage }], state);
  // Internal accounting retains the full (bounded) prompt; the Claude wire does not.
  assert.deepEqual(state.usage, { ...expected, prompt_tokens: 100 });

  const response = translateNonStreamingResponse(
    { choices: [{ message: { content: "OK" }, finish_reason: "stop" }], usage },
    FORMATS.OPENAI,
    FORMATS.CLAUDE
  );
  assert.deepEqual(response.usage, expected);
});
