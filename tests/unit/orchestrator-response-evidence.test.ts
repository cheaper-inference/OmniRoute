import assert from "node:assert/strict";
import test from "node:test";

import { captureOrchestrationResponse } from "../../open-sse/services/orchestration/response.ts";
import {
  handleVersionTwoOrchestration,
  type OrchestrationTarget,
} from "../../open-sse/services/orchestration/runtime.ts";
import { runWithOrchestrationRequest } from "../../open-sse/services/orchestrationRequest.ts";

function target(id: string): OrchestrationTarget {
  const unit = {
    kind: "model" as const,
    modelStr: "openai/gpt-4o-mini",
    stepId: id,
    executionKey: id,
    provider: "openai",
    providerId: "openai",
    connectionId: null,
    label: null,
    weight: 1,
  };
  return { unit, members: [unit] };
}

const planner = target("planner");
const executor = target("executor");
const reviewer = target("reviewer");
const reasoning = { mode: "inherit" as const };
const log = { info() {}, warn() {} };
const hidden = "synthetic-hidden-role-evidence";

type Body = Record<string, unknown>;
type Dispatch = Parameters<typeof handleVersionTwoOrchestration>[0]["dispatch"];

function orchestrate(body: Body, format: string, dispatch: Dispatch, review = false) {
  return runWithOrchestrationRequest(undefined, AbortSignal.timeout(10_000), (signal) =>
    handleVersionTwoOrchestration({
      body,
      roles: {
        planner: { targets: [planner], reasoning },
        executor: { targets: [executor], reasoning },
        ...(review ? { reviewer: { targets: [reviewer], reasoning } } : {}),
      },
      config: { version: 2, enabled: true },
      signal,
      sourceFormat: format,
      log,
      dispatch,
    })
  );
}

function sse(...frames: Body[]) {
  return frames.map((frame) => `data: ${JSON.stringify(frame)}\n\n`).join("");
}

function stream(...frames: Body[]) {
  return new Response(sse(...frames), { headers: { "content-type": "text/event-stream" } });
}

function responsesText(text: string): Body {
  return { type: "message", content: [{ type: "output_text", text }] };
}

function responsesTerminal(output?: Body[]): Body {
  return { type: "response.completed", response: { status: "completed", output } };
}

function capture(response: Response) {
  return captureOrchestrationResponse(response, {
    format: "openai-responses",
    model: "fixture",
    limit: 32_000,
    signal: AbortSignal.timeout(10_000),
    review: false,
  });
}

const toolParameters = { type: "object", properties: {} };
const simpleMessages = [{ role: "user", content: "Check the fixture." }];

const fixtures = [
  {
    format: "openai",
    body: {
      messages: simpleMessages,
      tools: [{ type: "function", function: { name: "lookup", parameters: toolParameters } }],
    },
    json(text: string, secret?: string) {
      return {
        choices: [
          { message: { content: text, reasoning_content: secret, reasoning_details: secret } },
        ],
        ...(secret ? { debug_meta: secret } : {}),
      };
    },
    streaming(text: string, secret: string) {
      return stream(
        {
          choices: [
            { delta: { content: text, reasoning_content: secret, reasoning_details: secret } },
          ],
        },
        { choices: [{ delta: {}, finish_reason: "stop" }] }
      );
    },
  },
  {
    format: "claude",
    body: {
      messages: simpleMessages,
      max_tokens: 300,
      tools: [{ name: "lookup", input_schema: toolParameters }],
    },
    json(text: string, secret?: string) {
      return {
        content: [
          { type: "text", text },
          ...(secret
            ? [
                { type: "thinking", thinking: secret, signature: secret },
                { type: "redacted_thinking", data: secret },
              ]
            : []),
        ],
        stop_reason: "end_turn",
      };
    },
    streaming(text: string, secret: string) {
      return stream(
        {
          type: "content_block_start",
          content_block: { type: "thinking", thinking: secret, signature: secret },
        },
        { type: "content_block_delta", delta: { type: "signature_delta", signature: secret } },
        { type: "content_block_start", content_block: { type: "redacted_thinking", data: secret } },
        { type: "content_block_start", content_block: { type: "text", text } },
        { type: "message_delta", delta: { stop_reason: "end_turn" } },
        { type: "message_stop" }
      );
    },
  },
  {
    format: "openai-responses",
    body: {
      input: "Check the fixture.",
      tools: [{ type: "function", name: "lookup", parameters: toolParameters }],
    },
    json(text: string, secret?: string) {
      return {
        status: "completed",
        output: [
          responsesText(text),
          ...(secret
            ? [{ type: "reasoning", summary: [{ type: "summary_text", text: secret }] }]
            : []),
        ],
      };
    },
    streaming(text: string, secret: string) {
      const reasoningItem = {
        type: "reasoning",
        summary: [{ type: "summary_text", text: secret }],
      };
      return stream(
        { type: "response.output_item.done", item: reasoningItem },
        { type: "response.reasoning_summary_text.delta", delta: secret },
        { type: "response.output_text.delta", delta: text },
        responsesTerminal([reasoningItem, responsesText(text)])
      );
    },
  },
  {
    format: "gemini",
    body: {
      contents: [{ role: "user", parts: [{ text: "Check the fixture." }] }],
      tools: [{ functionDeclarations: [{ name: "lookup", parameters: toolParameters }] }],
    },
    json(text: string, secret?: string) {
      return {
        candidates: [
          {
            content: {
              parts: [
                { text, thoughtSignature: secret, thought_signature: secret },
                ...(secret ? [{ text: secret, thought: true }] : []),
              ],
            },
            finishReason: "STOP",
          },
        ],
      };
    },
    streaming(text: string, secret: string) {
      return stream(this.json(text, secret));
    },
  },
];

for (const fixture of fixtures) {
  for (const streamed of [false, true]) {
    test(`cross-role ${fixture.format} ${streamed ? "stream" : "JSON"} evidence is visible only and native replay stays exact`, async () => {
      const executorEvidence: string[] = [];
      const reviewerEvidence: string[] = [];
      for (const review of [false, true]) {
        const responseBody = (text: string) =>
          streamed ? fixture.streaming(text, hidden) : Response.json(fixture.json(text, hidden));
        const final = responseBody("Visible final candidate.");
        const expected = await final.clone().text();
        const observed: string[] = [];
        const output = await orchestrate(
          { ...fixture.body, stream: streamed },
          fixture.format,
          async (request, selected) => {
            observed.push(selected.unit.stepId);
            if (observed.length === 1) {
              return Response.json(
                fixture.json(
                  JSON.stringify({ action: "execute", instructions: "Use the supplied evidence." })
                )
              );
            }
            if (selected === executor) return responseBody("Visible executor evidence.");
            if (selected === planner) {
              executorEvidence.push(JSON.stringify(request));
              return final;
            }
            reviewerEvidence.push(JSON.stringify(request));
            return Response.json(fixture.json(JSON.stringify({ verdict: "approve", reason: "" })));
          },
          review
        );
        assert.equal(output.status, 200);
        assert.equal(await output.text(), expected);
        assert.ok(
          expected.includes(hidden),
          "the client still receives its native protocol fields"
        );
        assert.deepEqual(
          observed,
          review
            ? ["planner", "executor", "planner", "reviewer"]
            : ["planner", "executor", "planner"]
        );
      }
      for (const received of executorEvidence) {
        assert.match(received, /Visible executor evidence/);
        assert.ok(!received.includes(hidden), "the planner received hidden metadata");
      }
      assert.equal(executorEvidence[0], executorEvidence[1]);
      assert.equal(reviewerEvidence.length, 1);
      assert.match(reviewerEvidence[0], /Visible final candidate/);
      assert.ok(!reviewerEvidence[0].includes(hidden), "the reviewer received hidden metadata");
    });
  }
}

test("visible evidence keeps tool results, refusals and native incomplete markers", async () => {
  const reply = {
    content: [
      {
        type: "tool_result",
        tool_use_id: "result-1",
        content: [{ type: "text", text: "Result." }],
      },
      { type: "refusal", refusal: "The next operation is unavailable." },
      { type: "thinking", thinking: hidden, signature: hidden },
    ],
    stop_reason: "max_tokens",
  };
  const captured = await captureOrchestrationResponse(Response.json(reply), {
    format: "claude",
    model: "fixture",
    limit: 32_000,
    signal: AbortSignal.timeout(10_000),
    review: false,
    includeEvidence: true,
  });
  assert.deepEqual(JSON.parse(JSON.stringify(captured.reviewable)), {
    content: reply.content.slice(0, 2),
    stop_reason: "max_tokens",
  });
  assert.deepEqual(await captured.replay().json(), reply);
});

function call(id: string, name = "lookup", type = "function_call"): Body {
  return {
    type,
    id: `item-${id}`,
    call_id: id,
    name,
    ...(type === "custom_tool_call" ? { input: "fixture" } : { arguments: "{}" }),
  };
}

function toolFrame(item: Body, type = "response.output_item.done") {
  return { type, item };
}

test("Responses validation deduplicates representations but preserves distinct named tool calls", async () => {
  const first = call("first");
  const second = call("second");
  const custom = call("custom", "render_fixture", "custom_tool_call");
  const frames = [
    toolFrame({ ...first, arguments: "" }, "response.output_item.added"),
    { type: "response.function_call_arguments.done", item_id: first.id, arguments: "{}" },
    toolFrame(first),
    toolFrame(second),
    toolFrame({ ...custom, input: "" }, "response.output_item.added"),
    { type: "response.custom_tool_call_input.done", item_id: custom.id, input: "fixture" },
    toolFrame(custom),
    responsesTerminal([first, second, custom]),
  ];
  const captured = await capture(stream(...frames));
  assert.deepEqual(captured.toolNames, ["lookup", "lookup", "render_fixture"]);
  assert.equal(await captured.replay().text(), sse(...frames));
});

test("Responses validation rejects conflicting and malformed tool identities", async (t) => {
  const first = call("first");
  const cases = [
    { name: "same item with another call ID", item: { ...first, call_id: "second" } },
    { name: "same call with another item ID", item: { ...first, id: "another-item" } },
    {
      name: "same identity with another tool name",
      item: { ...first, name: "other_fixture_tool" },
    },
    { name: "same identity with another tool type", item: { ...first, type: "custom_tool_call" } },
    { name: "missing native IDs", item: { ...first, id: undefined, call_id: undefined } },
    { name: "invalid native ID", item: { ...first, id: { invalid: true } } },
  ];
  for (const { name, item } of cases) {
    await t.test(name, async () => {
      await assert.rejects(capture(stream(toolFrame(first), responsesTerminal([item]))), {
        code: "orchestration_invalid_response",
      });
    });
  }
});

test("Responses validation rejects omissions from a nonempty terminal tool snapshot", async () => {
  const first = call("first");
  const second = call("second");
  await assert.rejects(
    capture(stream(toolFrame(first), toolFrame(second), responsesTerminal([first]))),
    { code: "orchestration_invalid_response" }
  );
});

test("Responses validation preserves empty, absent and terminal-only output", async () => {
  const item = { type: "function_call", call_id: "fixture", name: "lookup", arguments: "{}" };
  const sets = [
    [toolFrame(item), responsesTerminal([])],
    [toolFrame(item), responsesTerminal()],
    [responsesTerminal([item])],
  ];
  for (const frames of sets) {
    const captured = await capture(stream(...frames));
    assert.deepEqual(captured.toolNames, ["lookup"]);
    assert.equal(await captured.replay().text(), sse(...frames));
  }
});
