import assert from "node:assert/strict";
import test from "node:test";

import { countCompletedToolRounds } from "../../open-sse/services/agenticLoopGuard.ts";
import {
  captureOrchestrationResponse,
  FINAL_RESPONSE_BYTES,
} from "../../open-sse/services/orchestration/response.ts";
import {
  handleVersionTwoOrchestration,
  type OrchestrationTarget,
} from "../../open-sse/services/orchestration/runtime.ts";
import {
  OrchestrationLimitError,
  runWithOrchestrationRequest,
} from "../../open-sse/services/orchestrationRequest.ts";

const log = { info() {}, warn() {} };
const planner = model("openai/o3-mini", "plan");
const executor = model("openai/o4-mini", "run");
const reviewer = model("openai/o4-mini", "review");
const reasoning = { mode: "inherit" as const };
const request = { messages: [{ role: "user", content: "Describe the returned result." }] };
const callerTools = {
  ...request,
  tools: [{ type: "function", function: { name: "lookup" } }],
  tool_choice: "auto",
};

function model(modelStr: string, id: string): OrchestrationTarget {
  const unit = {
    kind: "model" as const,
    modelStr,
    stepId: id,
    executionKey: id,
    provider: "openai",
    providerId: "openai",
    connectionId: id,
    label: null,
    weight: 1,
  };
  return { unit, members: [unit] };
}

function answer(text: string): Response {
  return Response.json({ choices: [{ message: { content: text } }] });
}

function decision(action: "execute" | "finalize"): Response {
  return answer(JSON.stringify({ action, instructions: "Use the available evidence." }));
}

function verdict(value: "approve" | "revise"): Response {
  return answer(
    JSON.stringify({ verdict: value, reason: value === "approve" ? "" : "Update the result" })
  );
}

function toolTurn(): Response {
  return Response.json({
    choices: [
      {
        message: {
          tool_calls: [
            { id: "request-1", type: "function", function: { name: "lookup", arguments: "{}" } },
          ],
        },
        finish_reason: "tool_calls",
      },
    ],
  });
}

function errorCode(response: Response): Promise<string> {
  return response.json().then((value: { error: { code: string } }) => value.error.code);
}

type Options = Parameters<typeof handleVersionTwoOrchestration>[0];

function run(
  dispatch: Options["dispatch"],
  overrides: Partial<Omit<Options, "dispatch">> = {}
): Promise<Response> {
  const opts: Options = {
    body: request,
    roles: {
      planner: { targets: [planner], reasoning },
      executor: { targets: [executor], reasoning },
    },
    config: { version: 2, enabled: true },
    signal: AbortSignal.timeout(10_000),
    log,
    ...overrides,
    dispatch,
  };
  return runWithOrchestrationRequest(opts.config.limits, opts.signal, (signal) =>
    handleVersionTwoOrchestration({ ...opts, signal })
  );
}

const reviewedRoles = {
  planner: { targets: [planner], reasoning },
  executor: { targets: [executor], reasoning },
  reviewer: { targets: [reviewer], reasoning },
};

test("four native formats count ten parallel results as one completed batch", () => {
  const ids = Array.from({ length: 10 }, (_, index) => `id-${index}`);
  const reversed = ids.toReversed();
  const openai = {
    messages: [
      { role: "user", content: "Read the entries" },
      { role: "assistant", tool_calls: ids.map((id) => ({ id, function: { name: "lookup" } })) },
      ...reversed.map((id) => ({ role: "tool", tool_call_id: id, content: "found" })),
      { role: "tool", tool_call_id: ids[0], content: "found" },
    ],
  };
  const anthropic = {
    messages: [
      { role: "assistant", content: ids.map((id) => ({ type: "tool_use", id, name: "lookup" })) },
      {
        role: "user",
        content: [
          ...reversed.map((id) => ({ type: "tool_result", tool_use_id: id, content: "found" })),
          { type: "text", text: "Ancillary evidence" },
        ],
      },
    ],
  };
  const responses = {
    input: [
      ...ids.map((id) => ({ type: "function_call", call_id: id, name: "lookup" })),
      ...reversed.map((id) => ({ type: "function_call_output", call_id: id, output: "found" })),
    ],
  };
  const gemini = {
    contents: [
      { role: "model", parts: ids.map((id) => ({ functionCall: { id, name: "lookup" } })) },
      {
        role: "user",
        parts: reversed.map((id) => ({
          functionResponse: { id, name: "lookup", response: { found: true } },
        })),
      },
    ],
  };
  for (const body of [openai, anthropic, responses, gemini]) {
    assert.equal(countCompletedToolRounds(body), 1);
  }
  assert.equal(
    countCompletedToolRounds({
      messages: [...openai.messages, { role: "user", content: "A new request" }],
    }),
    0
  );
});

test("incomplete, missing and contradictory result identities do not invent rounds", () => {
  const call = (id: string) => ({ id, function: { name: "lookup" } });
  const result = (id: string | null, content = "found") => ({
    role: "tool",
    tool_call_id: id,
    content,
  });
  const assistant = { role: "assistant", tool_calls: [call("a"), call("b")] };
  for (const messages of [
    [assistant, result("a"), result("unknown")],
    [assistant, result("a"), result(null)],
    [assistant, result("a"), result("b"), result("b", "contradiction")],
    [{ role: "assistant", tool_calls: [call("a"), call("a")] }, result("a")],
  ])
    assert.equal(countCompletedToolRounds({ messages }), 0);
});

test("the planner alone answers a tool-free request with no reviewer", async () => {
  const seen: string[] = [];
  const response = await run(async (_body, target) => {
    seen.push(target.unit.executionKey);
    return answer("Done");
  });
  assert.equal(response.status, 200);
  assert.deepEqual(seen, ["plan"]);
});

test("the internal planner repairs once outside the client's strict final contract", async () => {
  const seen: Array<Record<string, unknown>> = [];
  const stop = ["stop-here"];
  const format = { type: "json_object" };
  const response = await run(
    async (body) => {
      seen.push(body);
      if (seen.length === 1) return answer("prose is not a decision");
      if (seen.length === 2) return decision("finalize");
      return answer('{"result":"done"}');
    },
    { body: { ...callerTools, response_format: format, stop } }
  );
  assert.equal(response.status, 200);
  assert.equal(seen.length, 3);
  assert.equal(seen[0].stop, undefined);
  assert.notDeepEqual(seen[0].response_format, format);
  assert.equal(seen[0].tools, undefined);
  assert.equal(seen[1].stop, undefined);
  assert.deepEqual(seen[2].stop, stop);
  assert.deepEqual(seen[2].response_format, format);
});

test("retryable executor failure falls back within its role and preserves the selected account", async () => {
  const secondary = model("openai/o4-mini", "backup");
  const calls: string[] = [];
  const response = await run(
    async (_body, target) => {
      calls.push(target.unit.executionKey);
      if (target === planner) return decision("execute");
      if (target === executor) return new Response("busy", { status: 503 });
      return toolTurn();
    },
    {
      body: callerTools,
      roles: {
        planner: { targets: [planner], reasoning },
        executor: { targets: [executor, secondary], reasoning },
      },
    }
  );
  assert.equal(response.status, 200);
  assert.deepEqual(calls, ["plan", "run", "backup"]);
  assert.match(await response.text(), /request-1/);
});

test("authorization failure does not retry another candidate", async () => {
  const calls: string[] = [];
  const response = await run(
    async (_body, target) => {
      calls.push(target.unit.executionKey);
      if (target === planner) return decision("execute");
      return new Response("denied", { status: 403 });
    },
    {
      body: callerTools,
      roles: {
        planner: { targets: [planner], reasoning },
        executor: { targets: [executor, model("openai/o4-mini", "backup")], reasoning },
      },
    }
  );
  assert.equal(response.status, 403);
  assert.deepEqual(calls, ["plan", "run"]);
});

test("a role may replace an unpriced target but must stop after the request budget is exhausted", async () => {
  const secondary = model("openai/o4-mini", "backup");
  const roles = {
    planner: { targets: [planner], reasoning },
    executor: { targets: [executor, secondary], reasoning },
  };
  const reached: string[] = [];
  const response = await run(
    async (_body, target) => {
      reached.push(target.unit.executionKey);
      if (target === planner) return decision("execute");
      if (target === executor) {
        throw new OrchestrationLimitError(
          422,
          "orchestration_price_unavailable",
          "Selected target lacks price data"
        );
      }
      return toolTurn();
    },
    { body: callerTools, roles }
  );
  assert.equal(response.status, 200);
  assert.deepEqual(reached, ["plan", "run", "backup"]);

  const capped = await run(
    async (_body, target) => {
      assert.notEqual(target, secondary);
      if (target === planner) return decision("execute");
      throw new OrchestrationLimitError(429, "orchestration_call_limit", "Call limit reached");
    },
    { body: callerTools, roles }
  );
  assert.equal(await errorCode(capped), "orchestration_call_limit");
});

test("an explicit policy refusal does not fall back even when wrapped in a retryable status", async () => {
  const reached: string[] = [];
  const response = await run(
    async (_body, target) => {
      reached.push(target.unit.executionKey);
      if (target === planner) return decision("execute");
      return Response.json(
        { error: { code: "content_policy_violation", message: "Request refused" } },
        { status: 503 }
      );
    },
    {
      body: callerTools,
      roles: {
        planner: { targets: [planner], reasoning },
        executor: { targets: [executor, model("openai/o4-mini", "backup")], reasoning },
      },
    }
  );
  assert.equal(response.status, 503);
  assert.equal(await errorCode(response), "content_policy_violation");
  assert.deepEqual(reached, ["plan", "run"]);
});

test("a required allowed-tools selection preserves its subset", async () => {
  const toolChoice = {
    type: "allowed_tools",
    allowed_tools: {
      mode: "required",
      tools: [{ type: "function", function: { name: "lookup" } }],
    },
  };
  const response = await run(
    async (body, target) => {
      if (target === planner) return decision("finalize");
      assert.deepEqual(body.tool_choice, toolChoice);
      return toolTurn();
    },
    { body: { ...callerTools, tool_choice: toolChoice } }
  );
  assert.equal(response.status, 200);
  assert.match(await response.text(), /request-1/);
});

test("a required tool cannot be replaced by a planner decision or executor text", async () => {
  const seen: string[] = [];
  const response = await run(
    async (body, target) => {
      seen.push(target.unit.executionKey);
      if (target === planner) return decision("finalize");
      assert.equal(body.tool_choice, "required");
      return answer("I would call it later.");
    },
    { body: { ...callerTools, tool_choice: "required" } }
  );
  assert.equal(response.status, 422);
  assert.equal(await errorCode(response), "orchestration_required_tool");
  assert.deepEqual(seen, ["plan", "run"]);
});

const finalFrames = [
  'data: {"choices":[{"index":0,"delta":{"content":"Verified result.","annotations":[{"url":"https://example.test/evidence"}]}}]}',
  'data: {"choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}',
  "data: [DONE]",
  "",
].join("\n\n");

function eventResponse(body: BodyInit): Response {
  return new Response(body, { headers: { "content-type": "text/event-stream" } });
}

function responsesStream(...events: Record<string, unknown>[]): string {
  return events.map((event) => `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`).join("");
}

test("Responses streaming decisions and tool fragments retain their native terminal sequence", async () => {
  const planned = responsesStream(
    {
      type: "response.output_text.delta",
      delta: JSON.stringify({ action: "execute", instructions: "Check the inventory." }),
    },
    { type: "response.completed", response: { status: "completed", output: [] } }
  );
  const executed = responsesStream(
    {
      type: "response.output_item.done",
      item: { type: "function_call", call_id: "resp-call", name: "lookup", arguments: "{}" },
    },
    { type: "response.completed", response: { status: "completed", output: [] } }
  );
  const response = await run(
    async (_body, target) => eventResponse(target === planner ? planned : executed),
    {
      body: {
        input: "Check the inventory.",
        tools: [{ type: "function", name: "lookup" }],
        tool_choice: "required",
        stream: true,
      },
      sourceFormat: "openai-responses",
    }
  );
  assert.equal(response.status, 200);
  assert.equal(await response.text(), executed);
});

test("Responses stream EOF without a native terminal event cannot publish a reviewed result", async () => {
  const partial = responsesStream({ type: "response.output_text.delta", delta: "Partial result." });
  const calls: string[] = [];
  const response = await run(
    async (_body, target) => {
      calls.push(target.unit.executionKey);
      return eventResponse(`${partial}data: [DONE]\n\n`);
    },
    {
      body: { input: "Check the inventory.", stream: true },
      roles: reviewedRoles,
      sourceFormat: "openai-responses",
    }
  );
  assert.equal(response.status, 502);
  assert.equal(await errorCode(response), "orchestration_invalid_response");
  assert.deepEqual(calls, ["plan"]);
});

test("review holds complete streaming content and replays exactly the approved candidate", async () => {
  const started = Promise.withResolvers<void>();
  const approve = Promise.withResolvers<void>();
  let delivered = false;
  const pending = run(
    async (body, target) => {
      if (target === planner) return eventResponse(finalFrames);
      const serialized = JSON.stringify(body.messages);
      assert.ok(serialized.includes("Verified result."));
      assert.ok(serialized.includes("https://example.test/evidence"));
      assert.equal(body.tools, undefined);
      started.resolve();
      await approve.promise;
      return verdict("approve");
    },
    { body: { ...request, stream: true }, roles: reviewedRoles }
  );
  void pending.then(() => {
    delivered = true;
  });
  try {
    await Promise.race([
      started.promise,
      pending.then(() => assert.fail("The response completed before review began")),
    ]);
    assert.equal(delivered, false);
  } finally {
    approve.resolve();
  }
  const response = await pending;
  assert.equal(response.headers.get("content-type"), "text/event-stream");
  assert.equal(await response.text(), finalFrames);
});

function captureCandidate(response: Response, format: string) {
  return captureOrchestrationResponse(response, {
    format,
    model: "fixture",
    limit: FINAL_RESPONSE_BYTES,
    signal: AbortSignal.timeout(1_000),
    review: true,
  });
}

function nativeAnswer(format: string, text: string): Response {
  if (format === "claude") return Response.json({ content: [{ type: "text", text }] });
  if (format === "gemini")
    return Response.json({ candidates: [{ content: { parts: [{ text }] } }] });
  if (format === "openai-responses") {
    return Response.json({
      output: [{ type: "message", content: [{ type: "output_text", text }] }],
    });
  }
  return answer(text);
}

const invalidCandidates = [
  {
    label: "Chat length truncation",
    format: "openai",
    candidate: { choices: [{ message: { content: '{"result":' }, finish_reason: "length" }] },
  },
  {
    label: "Claude max_tokens truncation",
    format: "claude",
    candidate: { content: [{ type: "text", text: '{"result":' }], stop_reason: "max_tokens" },
  },
  {
    label: "Gemini MAX_TOKENS truncation",
    format: "gemini",
    candidate: {
      candidates: [{ content: { parts: [{ text: '{"result":' }] }, finishReason: "MAX_TOKENS" }],
    },
  },
  {
    label: "Responses in progress",
    format: "openai-responses",
    candidate: {
      status: "in_progress",
      output: [{ type: "message", content: [{ type: "output_text", text: '{"result":' }] }],
    },
  },
  {
    label: "Responses queued",
    format: "openai-responses",
    candidate: {
      status: "queued",
      output: [{ type: "message", content: [{ type: "output_text", text: "Result." }] }],
    },
  },
  {
    label: "unrelated object",
    format: "openai",
    candidate: { unrelated: "not a completion" },
  },
];

test("capture rejects malformed, truncated and nonfinal answers for review", async (t) => {
  for (const { label, format, candidate } of invalidCandidates) {
    await t.test(label, async () =>
      assert.rejects(() => captureCandidate(Response.json(candidate), format), {
        code: "orchestration_invalid_response",
      })
    );
  }
});

test("an always-approve reviewer cannot authorize an incomplete or invalid candidate", async (t) => {
  for (const { label, format, candidate } of invalidCandidates) {
    await t.test(label, async () => {
      let reviewerCalled = false;
      const response = await run(
        async (_body, target) => {
          if (target === planner) return Response.json(candidate);
          reviewerCalled = true;
          return nativeAnswer(format, JSON.stringify({ verdict: "approve", reason: "" }));
        },
        { sourceFormat: format, roles: reviewedRoles }
      );
      assert.equal(response.status, 502);
      assert.equal(await errorCode(response), "orchestration_invalid_response");
      assert.equal(reviewerCalled, false);
    });
  }
});

test("review replays valid native completions with optional metadata omitted", async () => {
  for (const format of ["openai", "claude", "gemini", "openai-responses"]) {
    const expected = await nativeAnswer(format, "Final answer").text();
    let reviewerCalled = false;
    const response = await run(
      async (_body, target) => {
        if (target === planner) return nativeAnswer(format, "Final answer");
        reviewerCalled = true;
        return nativeAnswer(format, JSON.stringify({ verdict: "approve", reason: "" }));
      },
      { sourceFormat: format, roles: reviewedRoles }
    );
    assert.equal(response.status, 200);
    assert.equal(await response.text(), expected);
    assert.equal(reviewerCalled, true);
  }
});

test("review can approve and replay native refusals", async () => {
  const refusals = [
    {
      format: "openai",
      candidate: { choices: [{ message: { content: null, refusal: "Cannot answer." } }] },
    },
    { format: "claude", candidate: { content: [], stop_reason: "refusal" } },
    { format: "gemini", candidate: { promptFeedback: { blockReason: "SAFETY" } } },
    {
      format: "openai-responses",
      candidate: {
        status: "completed",
        output: [{ type: "message", content: [{ type: "refusal", refusal: "Cannot answer." }] }],
      },
    },
  ];
  for (const { format, candidate } of refusals) {
    const response = await run(
      async (_body, target) =>
        target === planner
          ? Response.json(candidate)
          : nativeAnswer(format, JSON.stringify({ verdict: "approve", reason: "" })),
      { sourceFormat: format, roles: reviewedRoles }
    );
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), candidate);
  }
});

test("review preserves valid streamed Claude, Gemini and Responses candidates", async () => {
  const candidates = [
    {
      format: "claude",
      stream: responsesStream(
        { type: "content_block_start", index: 0, content_block: { type: "text", text: "Result." } },
        { type: "message_delta", delta: { stop_reason: "end_turn" } },
        { type: "message_stop" }
      ),
    },
    {
      format: "gemini",
      stream:
        'data: {"candidates":[{"content":{"parts":[{"text":"Result."}]},"finishReason":"STOP"}]}\n\n',
    },
    {
      format: "openai-responses",
      stream: responsesStream(
        { type: "response.output_text.delta", delta: "Result." },
        { type: "response.completed", response: { status: "completed", output: [] } }
      ),
    },
  ];
  for (const { format, stream } of candidates) {
    const response = await run(
      async (_body, target) =>
        target === planner
          ? eventResponse(stream)
          : nativeAnswer(format, JSON.stringify({ verdict: "approve", reason: "" })),
      { sourceFormat: format, roles: reviewedRoles }
    );
    assert.equal(response.status, 200);
    assert.equal(await response.text(), stream);
  }
});

test("review preserves a Gemini stream that ends with a native prompt block", async () => {
  const stream = 'data: {"promptFeedback":{"blockReason":"SAFETY"}}\n\n';
  const response = await run(
    async (_body, target) =>
      target === planner
        ? eventResponse(stream)
        : nativeAnswer("gemini", JSON.stringify({ verdict: "approve", reason: "" })),
    { sourceFormat: "gemini", roles: reviewedRoles }
  );
  assert.equal(response.status, 200);
  assert.equal(await response.text(), stream);
});

test("streamed completion markers cannot turn truncation or arbitrary data into an answer", async () => {
  const invalidStreams = [
    {
      format: "openai",
      stream: finalFrames.replace('"finish_reason":"stop"', '"finish_reason":"length"'),
    },
    { format: "openai", stream: 'data: {"unrelated":true}\n\ndata: [DONE]\n\n' },
    {
      format: "openai-responses",
      stream: responsesStream(
        { type: "response.output_text.delta", delta: "Partial result." },
        { type: "response.incomplete", response: { status: "incomplete", output: [] } }
      ),
    },
  ];
  for (const { format, stream } of invalidStreams) {
    await assert.rejects(() => captureCandidate(eventResponse(stream), format), {
      code: "orchestration_invalid_response",
    });
  }
});

test("review revision returns the re-reviewed candidate with no new tool execution", async () => {
  const seen: string[] = [];
  const response = await run(
    async (_body, target) => {
      seen.push(target.unit.executionKey);
      if (target === planner) return answer(seen.length === 1 ? "Original" : "Revision");
      return verdict(seen.length === 2 ? "revise" : "approve");
    },
    { roles: reviewedRoles }
  );
  assert.deepEqual(seen, ["plan", "review", "plan", "review"]);
  assert.match(await response.text(), /Revision/);
});

test("exhausted or malformed review returns a typed terminal error", async () => {
  const exhausted = await run(
    async (_body, target) => (target === planner ? answer("Unreviewed") : verdict("revise")),
    { roles: reviewedRoles, config: { version: 2, enabled: true, review: { maxRevisions: 0 } } }
  );
  assert.equal(await errorCode(exhausted), "orchestration_review_exhausted");
  const malformed = await run(
    async (_body, target) =>
      target === planner ? answer("Unreviewed") : answer("Looks good I think"),
    { roles: reviewedRoles }
  );
  assert.equal(await errorCode(malformed), "orchestration_review_invalid");
});

test("text-only executor output goes through finalization and review", async () => {
  const seen: string[] = [];
  const response = await run(
    async (body, target) => {
      seen.push(target.unit.executionKey);
      if (seen.length === 1) return decision("execute");
      if (target === executor) return answer("Executor evidence");
      if (target === planner) {
        assert.match(JSON.stringify(body.messages), /Executor evidence/);
        return answer("Final candidate");
      }
      assert.match(JSON.stringify(body.messages), /Final candidate/);
      return verdict("approve");
    },
    { body: callerTools, roles: reviewedRoles }
  );
  assert.deepEqual(seen, ["plan", "run", "plan", "review"]);
  assert.match(await response.text(), /Final candidate/);
});

test("a reviewer context cap protects the complete candidate and takes a compatible fallback", async () => {
  const backup = model("openai/o3-mini", "secondary-review");
  const calls: string[] = [];
  const response = await run(
    async (body, target) => {
      calls.push(target.unit.executionKey);
      if (target === planner) return answer("Full candidate ".repeat(120));
      assert.match(JSON.stringify(body.messages), /Full candidate /);
      assert.ok(JSON.stringify(body.messages).includes("Full candidate ".repeat(120)));
      return verdict("approve");
    },
    {
      roles: { ...reviewedRoles, reviewer: { targets: [reviewer, backup], reasoning } },
      config: {
        version: 2,
        enabled: true,
        contextCompaction: {
          enabled: true,
          defaultMaxChars: 20_000,
          modelMaxChars: { "openai/o4-mini": 1000 },
        },
      },
    }
  );
  assert.equal(response.status, 200);
  assert.deepEqual(calls, ["plan", "secondary-review"]);
});

test("overflow cancels the candidate and never creates review success", async () => {
  let canceled = false;
  const response = await run(
    async (_body, target) => {
      assert.equal(target, planner);
      return eventResponse(
        new ReadableStream({
          start(controller) {
            controller.enqueue(new Uint8Array(8 * 1024 * 1024 + 1));
          },
          cancel() {
            canceled = true;
          },
        })
      );
    },
    { roles: reviewedRoles }
  );
  assert.equal(await errorCode(response), "orchestration_response_too_large");
  assert.equal(canceled, true);
});

test("disconnect cancels a never-ending final candidate", async () => {
  const controller = new AbortController();
  const reading = Promise.withResolvers<void>();
  let canceled = false;
  const pending = run(
    async (_body, target) => {
      assert.equal(target, planner);
      return eventResponse(
        new ReadableStream(
          {
            pull() {
              reading.resolve();
            },
            cancel() {
              canceled = true;
            },
          },
          { highWaterMark: 0 }
        )
      );
    },
    { roles: reviewedRoles, signal: controller.signal }
  );
  await Promise.race([
    reading.promise,
    pending.then(() => assert.fail("The response completed before reading began")),
  ]);
  controller.abort();
  const response = await pending;
  assert.equal(response.status, 499);
  assert.equal(canceled, true);
});
