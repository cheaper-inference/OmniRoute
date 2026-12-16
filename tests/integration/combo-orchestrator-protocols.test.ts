import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("combo-orchestrator-protocols");
const { POST: postMessages } = await import("../../src/app/api/v1/messages/route.ts");
const { POST: postResponses } = await import("../../src/app/api/v1/responses/route.ts");
const { POST: postGemini } = await import("../../src/app/api/v1beta/models/[...path]/route.ts");
const { setModelCapabilityOverride } = await import("../../src/lib/db/modelCapabilityOverrides.ts");
const { deleteProviderConnection } = await import("../../src/lib/db/providers.ts");

const COMBO = "orchestrator-protocol-fixture";
const REQUEST = "Look up availability for the blue and green items.";
const TOOL_NAME = "lookup_inventory";
const PARAMETERS = {
  type: "object",
  properties: { color: { type: "string" } },
  required: ["color"],
};
const CALLS = [
  { id: "call_inventory_blue", name: TOOL_NAME, args: { color: "blue" } },
  { id: "call_inventory_green", name: TOOL_NAME, args: { color: "green" } },
];
const FOLLOW_UP = [{ id: "call_inventory_red", name: TOOL_NAME, args: { color: "red" } }];
const RESULTS = [
  { id: CALLS[1].id, output: "inventory_access_denied", isError: true },
  { id: CALLS[0].id, output: "inventory_available_7", isError: false },
];
const PLAN_KEY = "fixture-orchestration-planner";
const EXECUTE_KEY = "fixture-orchestration-executor";
const PLAN_MODEL = "openai/o3-mini";
const EXECUTE_MODEL = "openai/o4-mini";

type WireCall = (typeof CALLS)[number];
type JsonRecord = Record<string, unknown>;
type ClientName = "chat" | "anthropic" | "responses" | "gemini";
type Client = {
  send: (key: string, continuation: boolean) => Promise<Response>;
  readTools: (body: JsonRecord) => WireCall[];
};

function record(value: unknown): JsonRecord {
  assert.ok(value && typeof value === "object" && !Array.isArray(value));
  return value as JsonRecord;
}

function records(value: unknown): JsonRecord[] {
  assert.ok(Array.isArray(value));
  return value.map(record);
}

function asString(value: unknown): string {
  assert.equal(typeof value, "string");
  return value as string;
}

function wireCall(id: unknown, name: unknown, args: unknown): WireCall {
  const values = record(args);
  return { id: asString(id), name: asString(name), args: { color: asString(values.color) } };
}

function chatCall(call: WireCall) {
  return {
    id: call.id,
    type: "function",
    function: { name: call.name, arguments: JSON.stringify(call.args) },
  };
}

function responsesCall(call: WireCall) {
  return {
    type: "function_call",
    call_id: call.id,
    name: call.name,
    arguments: JSON.stringify(call.args),
  };
}

function chatChoice(body: JsonRecord): JsonRecord {
  return records(body.choices)[0];
}

function geminiParts(body: JsonRecord): JsonRecord[] {
  return records(record(records(body.candidates)[0].content).parts);
}

function sendGemini(
  key: string,
  contents: JsonRecord[],
  functionCallingConfig?: JsonRecord
): Promise<Response> {
  const modelAction = `${COMBO}:generateContent`;
  return postGemini(
    harness.buildRequest({
      url: `http://localhost/v1beta/models/${modelAction}`,
      authKey: key,
      body: {
        contents,
        ...(functionCallingConfig && { toolConfig: { functionCallingConfig } }),
        tools: [{ functionDeclarations: [{ name: TOOL_NAME, parameters: PARAMETERS }] }],
      },
    }),
    { params: Promise.resolve({ path: [modelAction] }) }
  );
}

const clients: Record<ClientName, Client> = {
  chat: {
    send(key, continuation) {
      const messages: JsonRecord[] = [{ role: "user", content: REQUEST }];
      if (continuation) {
        messages.push({ role: "assistant", content: null, tool_calls: CALLS.map(chatCall) });
        messages.push(
          ...RESULTS.map((result) => ({
            role: "tool",
            tool_call_id: result.id,
            content: result.output,
          }))
        );
      }
      return harness.handleChat(
        harness.buildRequest({
          authKey: key,
          body: {
            model: COMBO,
            stream: false,
            messages,
            tools: [{ type: "function", function: { name: TOOL_NAME, parameters: PARAMETERS } }],
          },
        })
      );
    },
    readTools(body) {
      assert.equal(chatChoice(body).finish_reason, "tool_calls");
      return records(record(chatChoice(body).message).tool_calls).map((call) => {
        const func = record(call.function);
        return wireCall(call.id, func.name, JSON.parse(asString(func.arguments)));
      });
    },
  },
  anthropic: {
    async send(key, continuation) {
      const messages: JsonRecord[] = [{ role: "user", content: REQUEST }];
      if (continuation) {
        messages.push({
          role: "assistant",
          content: CALLS.map((call) => ({
            type: "tool_use",
            id: call.id,
            name: call.name,
            input: call.args,
          })),
        });
        messages.push({
          role: "user",
          content: RESULTS.map((result) => ({
            type: "tool_result",
            tool_use_id: result.id,
            content: result.output,
            ...(result.isError ? { is_error: true } : {}),
          })),
        });
      }
      return postMessages(
        harness.buildRequest({
          url: "http://localhost/v1/messages",
          authKey: key,
          body: {
            model: COMBO,
            max_tokens: 512,
            stream: false,
            messages,
            tools: [{ name: TOOL_NAME, input_schema: PARAMETERS }],
          },
        })
      );
    },
    readTools(body) {
      assert.equal(body.stop_reason, "tool_use");
      return records(body.content)
        .filter((part) => part.type === "tool_use")
        .map((part) => wireCall(part.id, part.name, part.input));
    },
  },
  responses: {
    send(key, continuation) {
      const input: JsonRecord[] = [
        { type: "message", role: "user", content: [{ type: "input_text", text: REQUEST }] },
      ];
      if (continuation) {
        input.push(...CALLS.map(responsesCall));
        input.push(
          ...RESULTS.map((result) => ({
            type: "function_call_output",
            call_id: result.id,
            output: result.output,
          }))
        );
      }
      return postResponses(
        harness.buildRequest({
          url: "http://localhost/v1/responses",
          authKey: key,
          body: {
            model: COMBO,
            stream: false,
            input,
            tools: [{ type: "function", name: TOOL_NAME, parameters: PARAMETERS }],
          },
        })
      );
    },
    readTools(body) {
      assert.equal(body.object, "response");
      return records(body.output)
        .filter((item) => item.type === "function_call")
        .map((item) => wireCall(item.call_id, item.name, JSON.parse(asString(item.arguments))));
    },
  },
  gemini: {
    send(key, continuation) {
      const contents: JsonRecord[] = [{ role: "user", parts: [{ text: REQUEST }] }];
      if (continuation) {
        contents.push({ role: "model", parts: CALLS.map((functionCall) => ({ functionCall })) });
        contents.push({
          role: "user",
          parts: RESULTS.map((result) => ({
            functionResponse: {
              id: result.id,
              name: TOOL_NAME,
              response: result.isError ? { error: result.output } : { result: result.output },
            },
          })),
        });
      }
      return sendGemini(key, contents);
    },
    readTools(body) {
      return geminiParts(body)
        .filter((part) => part.functionCall)
        .map((part) => {
          const call = record(part.functionCall);
          return wireCall(call.id, call.name, call.args);
        });
    },
  },
};

function completion(model: string, content: string | null, toolCalls: WireCall[] = []): Response {
  return Response.json({
    id: "chatcmpl_orchestrator_fixture",
    object: "chat.completion",
    created: 1,
    model,
    choices: [
      {
        index: 0,
        message: {
          role: "assistant",
          content,
          ...(toolCalls.length > 0 ? { tool_calls: toolCalls.map(chatCall) } : {}),
        },
        finish_reason: toolCalls.length > 0 ? "tool_calls" : "stop",
      },
    ],
    usage: { prompt_tokens: 8, completion_tokens: 4, total_tokens: 12 },
  });
}

async function json(response: Response, status = 200): Promise<JsonRecord> {
  const body = await response.text();
  assert.equal(response.status, status, body);
  return record(JSON.parse(body));
}

async function seedCombo(
  plannerModel = PLAN_MODEL,
  maxToolRounds?: number,
  executorTarget = { provider: "openai", model: EXECUTE_MODEL }
): Promise<string> {
  const planner = await harness.seedConnection("openai", {
    name: "Orchestration planner",
    apiKey: PLAN_KEY,
  });
  const executor = await harness.seedConnection(executorTarget.provider, {
    name: "Orchestration executor",
    apiKey: EXECUTE_KEY,
  });
  const plannerId = asString(planner.id);
  const executorId = asString(executor.id);
  const key = await harness.seedApiKey({
    allowedCombos: [COMBO],
    allowedConnections: [plannerId, executorId],
  });
  await harness.combosDb.createCombo({
    name: COMBO,
    strategy: "pipeline",
    models: [
      { kind: "model", id: "plan", model: plannerModel, connectionId: plannerId },
      { kind: "model", id: "execute", model: executorTarget.model, connectionId: executorId },
    ],
    config: {
      agenticOrchestration: {
        version: 2,
        enabled: true,
        maxToolRounds,
        roles: {
          planner: {
            targetStepIds: ["plan"],
            ...(plannerModel === PLAN_MODEL && { reasoning: { mode: "explicit", effort: "low" } }),
          },
          executor: {
            targetStepIds: ["execute"],
            reasoning: { mode: "explicit", effort: "high" },
          },
        },
      },
    },
  });
  return asString(key.key);
}

async function seedRestrictedPlanner(
  scope: { connectionId: string } | { allowedConnectionIds: string[] },
  allowedConnections: string[]
): Promise<string> {
  const key = await harness.seedApiKey({ allowedCombos: [COMBO], allowedConnections });
  await harness.combosDb.createCombo({
    name: COMBO,
    strategy: "pipeline",
    models: [
      { kind: "model", id: "plan", model: PLAN_MODEL, ...scope },
      { kind: "model", id: "execute", model: EXECUTE_MODEL },
    ],
    config: {
      agenticOrchestration: {
        version: 2,
        enabled: true,
        roles: {
          planner: { targetStepIds: ["plan"] },
          executor: { targetStepIds: ["execute"] },
        },
      },
    },
  });
  return asString(key.key);
}

function trackUpstream(respond: (model: string, attempt: number, body: JsonRecord) => Response) {
  const calls: Array<{ authorization: string | null; body: JsonRecord }> = [];
  globalThis.fetch = async (url, init) => {
    assert.equal(new URL(String(url)).hostname, "api.openai.com");
    const body = record(JSON.parse(asString(init?.body)));
    calls.push({ authorization: new Headers(init?.headers).get("authorization"), body });
    return respond(asString(body.model), calls.length, body);
  };
  return calls;
}

function planningResponse(action: "execute" | "finalize"): string {
  return JSON.stringify({ action, instructions: "Use inventory evidence." });
}

function sendChat(key: string, options: JsonRecord): Promise<Response> {
  return harness.handleChat(
    harness.buildRequest({
      authKey: key,
      body: {
        model: COMBO,
        stream: false,
        messages: [{ role: "user", content: REQUEST }],
        tools: [{ type: "function", function: { name: TOOL_NAME, parameters: PARAMETERS } }],
        ...options,
      },
    })
  );
}

test.beforeEach(async () => {
  await harness.resetStorage();
  harness.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  for (const model of [PLAN_MODEL, EXECUTE_MODEL]) {
    assert.ok(setModelCapabilityOverride(model, "reasoning_efforts", ["low", "medium", "high"]));
  }
});

test.after(async () => {
  await harness.cleanup();
});

test("A15 a deleted planner pin cannot broaden to an active account in the same provider", async () => {
  const pinned = await harness.seedConnection("openai", {
    name: "Original planner",
    apiKey: PLAN_KEY,
  });
  const unrelated = await harness.seedConnection("openai", {
    name: "Unrelated active account",
    apiKey: EXECUTE_KEY,
  });
  const pinnedId = asString(pinned.id);
  const key = await seedRestrictedPlanner({ connectionId: pinnedId }, [
    pinnedId,
    asString(unrelated.id),
  ]);
  const calls = trackUpstream((model) => completion(model, "Inventory verified."));

  await json(await sendChat(key, { tools: [] }));
  assert.deepEqual(
    calls.map(({ authorization }) => authorization),
    [`Bearer ${PLAN_KEY}`]
  );
  calls.length = 0;
  assert.equal(await deleteProviderConnection(pinnedId), true);

  const failed = await json(await sendChat(key, { tools: [] }), 403);
  assert.equal(record(failed.error).code, "permission_denied");
  assert.deepEqual(calls, []);
});

test("A15 an empty intersection of key and planner allowlists cannot broaden the provider pool", async () => {
  const scoped = await harness.seedConnection("openai", {
    name: "Planner scope",
    apiKey: PLAN_KEY,
  });
  const allowed = await harness.seedConnection("openai", {
    name: "API key scope",
    apiKey: EXECUTE_KEY,
  });
  const key = await seedRestrictedPlanner({ allowedConnectionIds: [asString(scoped.id)] }, [
    asString(allowed.id),
  ]);
  const calls = trackUpstream((model) => completion(model, "Unexpected dispatch."));

  const failed = await json(await sendChat(key, { tools: [] }), 503);
  assert.equal(record(failed.error).code, "orchestration_target_unavailable");
  assert.deepEqual(calls, []);
});

for (const [format, client] of Object.entries(clients)) {
  test(`A21 ${format}: explicit roles preserve native parallel calls and reordered results`, async () => {
    const key = await seedCombo();
    const calls = trackUpstream((model, attempt) => {
      if (attempt === 2) return completion(model, null, CALLS);
      assert.ok(attempt <= 4, "a continuation must use the planned attempt count");
      if (attempt === 4) return completion(model, null, FOLLOW_UP);
      return completion(model, planningResponse("execute"));
    });

    const first = await json(await client.send(key, false));
    assert.deepEqual(client.readTools(first), CALLS);
    const next = await json(await client.send(key, true));
    assert.deepEqual(client.readTools(next), FOLLOW_UP);

    assert.deepEqual(
      calls.map(({ authorization, body }) => [authorization, body.model, body.reasoning_effort]),
      [
        [`Bearer ${PLAN_KEY}`, "o3-mini", "low"],
        [`Bearer ${EXECUTE_KEY}`, "o4-mini", "high"],
        [`Bearer ${PLAN_KEY}`, "o3-mini", "low"],
        [`Bearer ${EXECUTE_KEY}`, "o4-mini", "high"],
      ]
    );
    for (const index of [0, 2]) {
      assert.equal(calls[index].body.tools, undefined);
    }
    const deliveredResults = records(calls[3].body.messages).filter(
      (message) => message.role === "tool"
    );
    assert.equal(deliveredResults.length, RESULTS.length);
    for (const result of RESULTS) {
      const message = deliveredResults.find((item) => item.tool_call_id === result.id);
      assert.ok(message, `missing continuation evidence for ${result.id}`);
      assert.match(JSON.stringify(message.content), new RegExp(result.output));
      if (format === "anthropic" && result.isError) {
        assert.match(asString(message.content), /\[tool_error: true\]/);
      }
      if (format === "gemini" && result.isError) {
        assert.deepEqual(JSON.parse(asString(message.content)), { error: result.output });
      }
    }
  });
}

test("A32 Gemini stops the executor when one completed idless batch reaches the round limit", async () => {
  const key = await seedCombo(PLAN_MODEL, 1);
  const limit = /limit on observed completed tool rounds/;
  const final = "Inventory is available for the blue item.";
  const calls = trackUpstream((model, _attempt, body) => {
    if (limit.test(JSON.stringify(body.messages))) return completion(model, final);
    if (model === "o3-mini") return completion(model, planningResponse("execute"));
    return completion(model, null, FOLLOW_UP);
  });
  const result = await json(
    await sendGemini(key, [
      { role: "user", parts: [{ text: REQUEST }] },
      {
        role: "model",
        parts: [{ functionCall: { name: TOOL_NAME, args: CALLS[0].args } }],
      },
      {
        role: "user",
        parts: [{ functionResponse: { name: TOOL_NAME, response: { available: true } } }],
      },
    ])
  );

  assert.deepEqual(geminiParts(result), [{ text: final }]);
  assert.deepEqual(
    calls.map(({ authorization, body }) => [authorization, body.model]),
    [[`Bearer ${PLAN_KEY}`, "o3-mini"]]
  );
  assert.match(JSON.stringify(calls[0].body.messages), limit);
  assert.equal(calls[0].body.tools, undefined);
});

test("A32 Gemini does not count ambiguous same-name idless calls as a completed batch", async () => {
  const key = await seedCombo(PLAN_MODEL, 1);
  const limit = /limit on observed completed tool rounds/;
  const calls = trackUpstream((model, _attempt, body) => {
    if (limit.test(JSON.stringify(body.messages))) {
      return completion(model, "The session stopped before another tool turn.");
    }
    if (model === "o3-mini") return completion(model, planningResponse("execute"));
    return completion(model, null, FOLLOW_UP);
  });
  const result = await json(
    await sendGemini(key, [
      { role: "user", parts: [{ text: REQUEST }] },
      {
        role: "model",
        parts: CALLS.map(({ name, args }) => ({ functionCall: { name, args } })),
      },
      {
        role: "user",
        parts: ["available", "unavailable"].map((status) => ({
          functionResponse: { name: TOOL_NAME, response: { status } },
        })),
      },
    ])
  );

  assert.deepEqual(clients.gemini.readTools(result), FOLLOW_UP);
  assert.deepEqual(
    calls.map(({ body }) => body.model),
    ["o3-mini", "o4-mini"]
  );
  assert.doesNotMatch(JSON.stringify(calls[0].body.messages), limit);
});

const NAMED_TOOL = { type: "function", function: { name: TOOL_NAME } };

for (const toolChoice of ["required", NAMED_TOOL, "none"] as const) {
  const label = typeof toolChoice === "string" ? toolChoice : "named";
  test(`A27 Chat tool choice ${label} is preserved through role dispatch`, async () => {
    const key = await seedCombo();
    const calls = trackUpstream((model, attempt) => {
      if (toolChoice === "none") return completion(model, "I cannot check inventory here.");
      if (attempt === 1) return completion(model, planningResponse("finalize"));
      return toolChoice === "required"
        ? completion(model, "This ordinary answer cannot satisfy required tools.")
        : completion(model, null, [CALLS[0]]);
    });

    const response = await sendChat(key, { tool_choice: toolChoice });
    if (toolChoice === "required") {
      const failure = await json(response, 422);
      assert.match(asString(record(failure.error).message), /requested tool choice/);
    } else {
      const body = await json(response);
      if (toolChoice === "none") {
        assert.equal(chatChoice(body).finish_reason, "stop");
        assert.equal(record(chatChoice(body).message).tool_calls, undefined);
      } else {
        assert.deepEqual(clients.chat.readTools(body), [CALLS[0]]);
      }
    }

    const hasExecutor = toolChoice !== "none";
    assert.equal(calls.length, hasExecutor ? 2 : 1);
    assert.equal(calls[0].body.tools, undefined);
    assert.equal(calls[0].body.tool_choice, undefined);
    if (hasExecutor) {
      assert.deepEqual(calls[1].body.tool_choice, toolChoice);
      assert.equal(records(calls[1].body.tools).length, 1);
    }
  });
}

function nativeResponsesToolStream(
  model: string,
  calls: WireCall[],
  terminalCalls: WireCall[]
): Response {
  const item = (call: WireCall) => ({
    id: `item_${call.id}`,
    status: "completed",
    ...responsesCall(call),
  });
  const response = (status: string, output: JsonRecord[]) => ({
    id: "resp_orchestration_tool_fixture",
    object: "response",
    status,
    model,
    output,
    usage: { input_tokens: 4, output_tokens: 3, total_tokens: 7 },
  });
  const frames = [
    { type: "response.created", response: response("in_progress", []) },
    ...calls.map((call, output_index) => ({
      type: "response.output_item.done",
      output_index,
      item: item(call),
    })),
    { type: "response.completed", response: response("completed", terminalCalls.map(item)) },
  ];
  return new Response(
    frames
      .map(
        (frame, sequence_number) =>
          `event: ${frame.type}\ndata: ${JSON.stringify({ ...frame, sequence_number })}\n\n`
      )
      .join("") + "data: [DONE]\n\n",
    { headers: { "Content-Type": "text/event-stream" } }
  );
}

for (const shape of ["consistent", "empty"] as const) {
  test(`R04 public Responses validates tool calls when terminal output is ${shape}`, async () => {
    const executorModel = "xai/grok-4.6";
    assert.ok(
      setModelCapabilityOverride(executorModel, "reasoning_efforts", ["low", "medium", "high"])
    );
    const key = await seedCombo(PLAN_MODEL, undefined, { provider: "xai", model: executorModel });
    const calls = shape === "empty" ? [CALLS[0]] : CALLS;
    const finalCalls = shape === "empty" ? [] : calls;
    const seen: string[] = [];
    globalThis.fetch = async (url, init) => {
      const endpoint = new URL(String(url));
      const body = record(JSON.parse(asString(init?.body)));
      seen.push(endpoint.host + endpoint.pathname);
      if (endpoint.hostname === "api.openai.com") {
        assert.equal(body.tools, undefined);
        return completion("o3-mini", planningResponse("execute"));
      }
      assert.equal(endpoint.href, "https://api.x.ai/v1/responses");
      return nativeResponsesToolStream("grok-4.6", calls, finalCalls);
    };
    const response = await postResponses(
      harness.buildRequest({
        url: "http://localhost/v1/responses",
        authKey: key,
        body: {
          model: COMBO,
          stream: true,
          input: [{ role: "user", content: REQUEST }],
          tools: [{ type: "function", name: TOOL_NAME, parameters: PARAMETERS }],
          tool_choice: { type: "function", name: TOOL_NAME },
        },
      })
    );
    const output = await response.text();
    assert.deepEqual(seen, ["api.openai.com/v1/chat/completions", "api.x.ai/v1/responses"]);
    assert.equal(response.status, 200, output);
    assert.match(output, /response\.output_item\.done/);
    for (const call of calls) assert.ok(output.includes(call.id), output);
  });
}

test("A28 the planner's routing decision and the client's strict final JSON use separate contracts", async () => {
  const plannerModel = "openai/gpt-4o-mini";
  assert.ok(setModelCapabilityOverride(plannerModel, "structured_output", true));
  const key = await seedCombo(plannerModel);
  const responseFormat = {
    type: "json_schema",
    json_schema: {
      name: "inventory_summary",
      strict: true,
      schema: {
        type: "object",
        properties: { status: { type: "string", enum: ["available"] } },
        required: ["status"],
        additionalProperties: false,
      },
    },
  };
  const stop = ["<inventory-end>"];
  const final = { status: "available" };
  const calls = trackUpstream((model, attempt) =>
    completion(model, attempt === 1 ? planningResponse("finalize") : JSON.stringify(final))
  );

  const body = await json(await sendChat(key, { response_format: responseFormat, stop }));
  assert.deepEqual(JSON.parse(asString(record(chatChoice(body).message).content)), final);
  assert.equal(chatChoice(body).finish_reason, "stop");
  assert.equal(calls.length, 2);
  const [planner, answer] = calls.map(({ body }) => body);
  assert.equal(planner.stop, undefined);
  const internalSchema = record(record(planner.response_format).json_schema);
  assert.equal(internalSchema.name, "omniroute_plan");
  assert.equal(internalSchema.strict, true);
  assert.deepEqual(record(internalSchema.schema).required, ["action", "instructions"]);
  assert.deepEqual(answer.response_format, responseFormat);
  assert.deepEqual(answer.stop, stop);
});

for (const mode of ["ANY", "AUTO", "NONE"]) {
  test(`Gemini ${mode} survives conversion before orchestration decides whether to run tools`, async () => {
    const key = await seedCombo();
    const calls = trackUpstream((model, attempt) => {
      if (mode !== "NONE" && attempt === 1) return completion(model, planningResponse("finalize"));
      return model === "o4-mini" ? completion(model, null, FOLLOW_UP) : completion(model, "Done.");
    });
    const result = await json(
      await sendGemini(key, [{ role: "user", parts: [{ text: REQUEST }] }], {
        mode,
        ...(mode === "ANY" && { allowedFunctionNames: [TOOL_NAME] }),
      })
    );
    const models = calls.map(({ body }) => body.model);
    if (mode === "ANY") {
      assert.deepEqual(models, ["o3-mini", "o4-mini"]);
      assert.deepEqual(calls[1].body.tool_choice, NAMED_TOOL);
      assert.deepEqual(clients.gemini.readTools(result), FOLLOW_UP);
    } else {
      assert.deepEqual(models, mode === "AUTO" ? ["o3-mini", "o3-mini"] : ["o3-mini"]);
      assert.deepEqual(geminiParts(result), [{ text: "Done." }]);
    }
  });
}

for (const scenario of ["limit", "stall", "fresh"]) {
  test(`Gemini tool image retains the native round boundary for ${scenario}`, async () => {
    const key = await seedCombo(PLAN_MODEL, scenario === "stall" ? 3 : 1);
    assert.ok(setModelCapabilityOverride(PLAN_MODEL, "vision", true));
    assert.ok(setModelCapabilityOverride(EXECUTE_MODEL, "vision", true));
    const round = [
      { role: "model", parts: [{ functionCall: { name: TOOL_NAME, args: CALLS[0].args } }] },
      {
        role: "user",
        parts: [
          { functionResponse: { name: TOOL_NAME, response: { available: true } } },
          { inlineData: { mimeType: "image/png", data: "iVBORw0KGgo=" } },
        ],
      },
    ];
    const calls = trackUpstream((model) => {
      if (scenario !== "fresh") return completion(model, "Checked.");
      return model === "o3-mini"
        ? completion(model, planningResponse("execute"))
        : completion(model, null, FOLLOW_UP);
    });
    const result = await json(
      await sendGemini(key, [
        { role: "user", parts: [{ text: REQUEST }] },
        ...round,
        ...(scenario === "stall" ? round : []),
        ...(scenario === "fresh"
          ? [{ role: "user", parts: [{ text: "Check another item." }] }]
          : []),
      ])
    );
    if (scenario === "fresh") {
      assert.deepEqual(clients.gemini.readTools(result), FOLLOW_UP);
      assert.deepEqual(
        calls.map(({ body }) => body.model),
        ["o3-mini", "o4-mini"]
      );
    } else {
      assert.deepEqual(geminiParts(result), [{ text: "Checked." }]);
      assert.equal(calls.length, 1);
      assert.match(
        JSON.stringify(calls[0].body.messages),
        scenario === "stall" ? /same tool calls/ : /limit on observed completed tool rounds/
      );
    }
  });
}
