import test from "node:test";
import assert from "node:assert/strict";

// #24229 - Opt-in plaintext collaboration rewrite for Codex Responses requests
// so multi_agent_v2 sub-agents routed to non-Codex providers receive plaintext
// tasks instead of Codex-encrypted ciphertext.

const { CodexExecutor, __setCodexWebSocketTransportForTesting } =
  await import("../../open-sse/executors/codex.ts");
const { NonStreamingResponseTooLargeError, readResponseTextWithinCap } =
  await import("../../open-sse/utils/responseBodyCap.ts");
const { rewriteCodexCollaborationRequest, rewriteCodexCollaborationResponse } =
  await import("../../open-sse/executors/codex/collaborationPlaintext.ts");

const ENV_KEY = "OMNIROUTE_CODEX_PLAINTEXT_COLLABORATION";

function withEnv<T>(value: string | undefined, fn: () => Promise<T> | T): Promise<T> | T {
  const prev = process.env[ENV_KEY];
  const restore = () => {
    if (prev === undefined) delete process.env[ENV_KEY];
    else process.env[ENV_KEY] = prev;
  };
  if (value === undefined) delete process.env[ENV_KEY];
  else process.env[ENV_KEY] = value;

  try {
    const out = fn();
    if (out && typeof (out as Promise<T>).finally === "function") {
      return (out as Promise<T>).finally(restore);
    }
    restore();
    return out;
  } catch (err) {
    restore();
    throw err;
  }
}

function makeCollaborationNamespace(name = "collaboration") {
  return {
    type: "namespace",
    name,
    tools: [
      {
        type: "function",
        name: "spawn_agent",
        description: "Spawn a sub-agent",
        parameters: {
          type: "object",
          properties: {
            message: { type: "string", description: "Task prompt", encrypted: true },
            fork_turns: { type: "string" },
          },
          required: ["message"],
        },
      },
      {
        type: "function",
        name: "send_message",
        description: "Send message to a sub-agent",
        parameters: {
          type: "object",
          properties: {
            target: { type: "string" },
            message: { type: "string", encrypted: true },
          },
          required: ["target", "message"],
        },
      },
      {
        type: "function",
        name: "followup_task",
        description: "Send a follow-up task",
        parameters: {
          type: "object",
          properties: {
            target: { type: "string" },
            message: { type: "string", encrypted: true },
          },
          required: ["target", "message"],
        },
      },
      {
        type: "function",
        name: "wait",
        description: "Wait for sub-agent completion",
        parameters: {
          type: "object",
          properties: {
            ids: { type: "array", items: { type: "string" } },
          },
        },
      },
    ],
  };
}

function makeCodexCredentials(extra: Record<string, unknown> = {}) {
  return {
    accessToken: "test-access-token",
    connectionId: "conn-24229",
    providerSpecificData: {
      chatgptAccountId: "acct-24229",
      ...extra,
    },
  };
}

function makeNativeRequest(overrides: Record<string, unknown> = {}) {
  return {
    _nativeCodexPassthrough: true,
    model: "gpt-6.1-sol",
    stream: true,
    tools: [makeCollaborationNamespace()],
    input: [
      {
        type: "message",
        role: "user",
        content: [{ type: "input_text", text: "Spawn a sub-agent to reply pong" }],
      },
      {
        type: "function_call",
        call_id: "call_prev_1",
        namespace: "collaboration",
        name: "spawn_agent",
        arguments: '{"message":"prior task"}',
      },
      {
        type: "function_call_output",
        call_id: "call_prev_1",
        output: '{"agent_id":"sub-1"}',
      },
      {
        type: "function_call",
        call_id: "call_prev_2",
        namespace: "collaboration",
        name: "wait",
        arguments: '{"ids":["sub-1"]}',
      },
      {
        type: "function_call_output",
        call_id: "call_prev_2",
        output: '{"status":"done"}',
      },
    ],
    ...overrides,
  };
}

function parseSseDataEvents(raw: string): Record<string, unknown>[] {
  return raw
    .split(/\r?\n\r?\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .flatMap((block) => {
      const dataLines = block
        .split(/\r?\n/)
        .filter((line) => line.startsWith("data:"))
        .map((line) => line.slice("data:".length).trimStart());
      if (dataLines.length === 0) return [];
      const payload = dataLines.join("\n");
      if (payload === "[DONE]") return [];
      return [JSON.parse(payload) as Record<string, unknown>];
    });
}

test("setting off leaves collaboration tools, additional_tools, and replayed calls unchanged (#24229)", async () => {
  await withEnv(undefined, () => {
    const executor = new CodexExecutor();
    const request = makeNativeRequest({
      input: [
        {
          type: "additional_tools",
          tools: [makeCollaborationNamespace()],
        },
        ...makeNativeRequest().input,
      ],
      tool_choice: {
        type: "function",
        namespace: "collaboration",
        name: "spawn_agent",
      },
    });

    const transformed = executor.transformRequest(
      "gpt-6.1-sol",
      request,
      true,
      makeCodexCredentials()
    ) as Record<string, unknown>;

    const tools = transformed.tools as Array<Record<string, unknown>>;
    assert.equal(tools[0].name, "collaboration");
    const spawnTool = (tools[0].tools as Array<Record<string, unknown>>)[0];
    const spawnMsg = (
      (spawnTool.parameters as Record<string, unknown>).properties as Record<
        string,
        Record<string, unknown>
      >
    ).message;
    assert.equal(spawnMsg.encrypted, true);

    const input = transformed.input as Array<Record<string, unknown>>;
    const addTools = input.find((item) => item.type === "additional_tools") as Record<
      string,
      unknown
    >;
    assert.equal((addTools.tools as Array<Record<string, unknown>>)[0].name, "collaboration");

    const replayedCalls = input.filter((item) => item.type === "function_call");
    assert.equal(replayedCalls[0].namespace, "collaboration");
    assert.equal(replayedCalls[1].namespace, "collaboration");

    const choice = transformed.tool_choice as Record<string, unknown>;
    assert.equal(choice.namespace, "collaboration");
  });
});

test("setting on rewrites collaboration namespace, strips message.encrypted, and updates additional_tools, replayed calls, and tool_choice (#24229)", async () => {
  await withEnv("true", () => {
    const executor = new CodexExecutor();
    const original = makeNativeRequest({
      input: [
        {
          type: "additional_tools",
          tools: [makeCollaborationNamespace()],
        },
        ...makeNativeRequest().input,
      ],
      tool_choice: {
        type: "function",
        namespace: "collaboration",
        name: "spawn_agent",
      },
    });
    const originalSnapshot = structuredClone(original);

    const transformed = executor.transformRequest(
      "gpt-6.1-sol",
      original,
      true,
      makeCodexCredentials()
    ) as Record<string, unknown>;

    // Caller-owned request must not be mutated.
    assert.deepEqual(original, originalSnapshot);

    const tools = transformed.tools as Array<Record<string, unknown>>;
    assert.equal(tools[0].name, "agents");
    const subTools = tools[0].tools as Array<Record<string, unknown>>;
    for (const toolName of ["spawn_agent", "send_message", "followup_task"]) {
      const tool = subTools.find((t) => t.name === toolName) as Record<string, unknown>;
      const props = (tool.parameters as Record<string, unknown>).properties as Record<
        string,
        Record<string, unknown>
      >;
      assert.equal("encrypted" in props.message, false, `${toolName} should drop encrypted`);
      assert.equal(props.message.type, "string");
    }

    const input = transformed.input as Array<Record<string, unknown>>;
    const addTools = input.find((item) => item.type === "additional_tools") as Record<
      string,
      unknown
    >;
    const addNs = (addTools.tools as Array<Record<string, unknown>>)[0];
    assert.equal(addNs.name, "agents");
    const addSpawn = (addNs.tools as Array<Record<string, unknown>>)[0];
    const addSpawnMsg = (
      (addSpawn.parameters as Record<string, unknown>).properties as Record<
        string,
        Record<string, unknown>
      >
    ).message;
    assert.equal("encrypted" in addSpawnMsg, false);

    const replayedCalls = input.filter((item) => item.type === "function_call");
    assert.equal(replayedCalls[0].namespace, "agents");
    assert.equal(replayedCalls[1].namespace, "agents");

    const choice = transformed.tool_choice as Record<string, unknown>;
    assert.equal(choice.namespace, "agents");
  });
});

test("avoids colliding with an existing agents namespace on request and response (#24229)", async () => {
  await withEnv("1", async () => {
    const executor = new CodexExecutor();
    const existingAgentsNs = {
      type: "namespace",
      name: "agents",
      tools: [
        {
          type: "function",
          name: "list",
          parameters: { type: "object", properties: {} },
        },
      ],
    };

    let sentBody: Record<string, unknown> | null = null;
    const origFetch = globalThis.fetch;
    globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
      sentBody = JSON.parse(String(init?.body ?? "{}")) as Record<string, unknown>;
      const tools = sentBody.tools as Array<Record<string, unknown>>;
      const rewrittenNsName = tools.find((t) =>
        (t.tools as Array<Record<string, unknown>>).some((sub) => sub.name === "spawn_agent")
      )?.name as string;

      const body = JSON.stringify({
        id: "resp_collision",
        object: "response",
        status: "completed",
        output: [
          {
            id: "fc_1",
            type: "function_call",
            call_id: "call_1",
            namespace: rewrittenNsName,
            name: "spawn_agent",
            arguments: '{"message":"pong"}',
          },
          {
            id: "fc_2",
            type: "function_call",
            call_id: "call_2",
            namespace: "agents",
            name: "list",
            arguments: "{}",
          },
        ],
      });
      return new Response(body, {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }) as typeof fetch;

    try {
      const result = await executor.execute({
        model: "gpt-6.1-sol",
        body: makeNativeRequest({
          tools: [existingAgentsNs, makeCollaborationNamespace()],
          input: [
            {
              type: "message",
              role: "user",
              content: [{ type: "input_text", text: "hi" }],
            },
          ],
        }),
        stream: false,
        credentials: makeCodexCredentials(),
      });

      assert.ok(sentBody);
      const sentTools = (sentBody as Record<string, unknown>).tools as Array<
        Record<string, unknown>
      >;
      assert.equal(sentTools[0].name, "agents");
      assert.notEqual(sentTools[1].name, "agents");
      assert.notEqual(sentTools[1].name, "collaboration");

      const json = (await result.response.json()) as {
        output: Array<Record<string, unknown>>;
      };
      assert.equal(json.output[0].namespace, "collaboration");
      assert.equal(json.output[0].name, "spawn_agent");
      assert.deepEqual(json.output[0].encrypted_function_args, []);

      // User's own `agents` namespace must remain untouched.
      assert.equal(json.output[1].namespace, "agents");
      assert.equal(json.output[1].name, "list");
      assert.equal("encrypted_function_args" in json.output[1], false);
    } finally {
      globalThis.fetch = origFetch;
    }
  });
});

test("HTTP streaming SSE response rewrites alias back to collaboration and stamps encrypted_function_args:[] on the three calls (#24229)", async () => {
  await withEnv("true", async () => {
    const executor = new CodexExecutor();
    let capturedBody: Record<string, unknown> | null = null;
    const origFetch = globalThis.fetch;

    const ssePayload = [
      `event: response.output_item.added\ndata: ${JSON.stringify({
        type: "response.output_item.added",
        output_index: 0,
        item: {
          id: "fc_spawn",
          type: "function_call",
          call_id: "call_spawn",
          namespace: "agents",
          name: "spawn_agent",
          arguments: "",
        },
      })}\n\n`,
      `event: response.output_item.done\ndata: ${JSON.stringify({
        type: "response.output_item.done",
        output_index: 0,
        item: {
          id: "fc_spawn",
          type: "function_call",
          call_id: "call_spawn",
          namespace: "agents",
          name: "spawn_agent",
          arguments: '{"message":"reply with pong"}',
        },
      })}\n\n`,
      `event: response.output_item.done\ndata: ${JSON.stringify({
        type: "response.output_item.done",
        output_index: 1,
        item: {
          id: "fc_send",
          type: "function_call",
          call_id: "call_send",
          namespace: "agents",
          name: "send_message",
          arguments: '{"target":"sub-1","message":"continue"}',
        },
      })}\n\n`,
      `event: response.output_item.done\ndata: ${JSON.stringify({
        type: "response.output_item.done",
        output_index: 2,
        item: {
          id: "fc_followup",
          type: "function_call",
          call_id: "call_followup",
          namespace: "agents",
          name: "followup_task",
          arguments: '{"target":"sub-1","message":"verify"}',
        },
      })}\n\n`,
      `event: response.output_item.done\ndata: ${JSON.stringify({
        type: "response.output_item.done",
        output_index: 3,
        item: {
          id: "fc_wait",
          type: "function_call",
          call_id: "call_wait",
          namespace: "agents",
          name: "wait",
          arguments: '{"ids":["sub-1"]}',
        },
      })}\n\n`,
      `event: response.completed\ndata: ${JSON.stringify({
        type: "response.completed",
        response: {
          id: "resp_sse",
          status: "completed",
          output: [
            {
              id: "fc_spawn",
              type: "function_call",
              call_id: "call_spawn",
              namespace: "agents",
              name: "spawn_agent",
              arguments: '{"message":"reply with pong"}',
            },
            {
              id: "fc_wait",
              type: "function_call",
              call_id: "call_wait",
              namespace: "agents",
              name: "wait",
              arguments: '{"ids":["sub-1"]}',
            },
            {
              id: "fc_other",
              type: "function_call",
              call_id: "call_other",
              namespace: "mcp__git",
              name: "status",
              arguments: "{}",
            },
          ],
        },
      })}\n\n`,
      `data: [DONE]\n\n`,
    ].join("");

    globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
      capturedBody = JSON.parse(String(init?.body ?? "{}")) as Record<string, unknown>;
      const encoder = new TextEncoder();
      const bytes = encoder.encode(ssePayload);
      // Deliver in small arbitrary chunks to verify frame buffering across chunk splits.
      const stream = new ReadableStream<Uint8Array>({
        start(controller) {
          for (let offset = 0; offset < bytes.length; offset += 37) {
            controller.enqueue(bytes.subarray(offset, offset + 37));
          }
          controller.close();
        },
      });
      return new Response(stream, {
        status: 200,
        headers: { "Content-Type": "text/event-stream" },
      });
    }) as typeof fetch;

    try {
      const result = await executor.execute({
        model: "gpt-6.1-sol",
        body: makeNativeRequest(),
        stream: true,
        credentials: makeCodexCredentials(),
      });

      assert.ok(capturedBody);
      assert.equal(
        ((capturedBody as Record<string, unknown>).tools as Array<Record<string, unknown>>)[0].name,
        "agents"
      );

      const raw = await result.response.text();
      const events = parseSseDataEvents(raw);

      const added = events.find((e) => e.type === "response.output_item.added")?.item as Record<
        string,
        unknown
      >;
      assert.equal(added.namespace, "collaboration");
      assert.equal(added.name, "spawn_agent");
      assert.deepEqual(added.encrypted_function_args, []);

      const doneItems = events
        .filter((e) => e.type === "response.output_item.done")
        .map((e) => e.item as Record<string, unknown>);
      assert.equal(doneItems.length, 4);
      for (const name of ["spawn_agent", "send_message", "followup_task"]) {
        const item = doneItems.find((i) => i.name === name)!;
        assert.equal(item.namespace, "collaboration");
        assert.deepEqual(item.encrypted_function_args, []);
      }
      const waitDone = doneItems.find((i) => i.name === "wait")!;
      assert.equal(waitDone.namespace, "collaboration");
      assert.equal("encrypted_function_args" in waitDone, false);

      const completed = events.find((e) => e.type === "response.completed")?.response as {
        output: Array<Record<string, unknown>>;
      };
      assert.equal(completed.output[0].namespace, "collaboration");
      assert.deepEqual(completed.output[0].encrypted_function_args, []);
      assert.equal(completed.output[1].namespace, "collaboration");
      assert.equal("encrypted_function_args" in completed.output[1], false);
      assert.equal(completed.output[2].namespace, "mcp__git");
      assert.equal("encrypted_function_args" in completed.output[2], false);
    } finally {
      globalThis.fetch = origFetch;
    }
  });
});

test("HTTP non-streaming JSON response rewrites alias back to collaboration and stamps encrypted_function_args:[] (#24229)", async () => {
  await withEnv(undefined, async () => {
    const executor = new CodexExecutor();
    const origFetch = globalThis.fetch;

    globalThis.fetch = (async () => {
      return new Response(
        JSON.stringify({
          id: "resp_json",
          object: "response",
          status: "completed",
          output: [
            {
              id: "fc_1",
              type: "function_call",
              call_id: "call_1",
              namespace: "agents",
              name: "spawn_agent",
              arguments: '{"message":"pong"}',
            },
            {
              id: "fc_2",
              type: "function_call",
              call_id: "call_2",
              namespace: "agents",
              name: "followup_task",
              arguments: '{"target":"sub-1","message":"next"}',
            },
            {
              id: "fc_3",
              type: "function_call",
              call_id: "call_3",
              namespace: "agents",
              name: "wait",
              arguments: '{"ids":["sub-1"]}',
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }) as typeof fetch;

    try {
      // Opt in via per-connection providerSpecificData setting.
      const result = await executor.execute({
        model: "gpt-6.1-sol",
        body: makeNativeRequest(),
        stream: false,
        credentials: makeCodexCredentials({ codexPlaintextCollaboration: true }),
      });

      const json = (await result.response.json()) as {
        output: Array<Record<string, unknown>>;
      };
      assert.equal(json.output[0].namespace, "collaboration");
      assert.deepEqual(json.output[0].encrypted_function_args, []);
      assert.equal(json.output[1].namespace, "collaboration");
      assert.deepEqual(json.output[1].encrypted_function_args, []);
      assert.equal(json.output[2].namespace, "collaboration");
      assert.equal("encrypted_function_args" in json.output[2], false);
    } finally {
      globalThis.fetch = origFetch;
    }
  });
});

test("WebSocket transport rewrites request and response collaboration frames when enabled (#24229)", async () => {
  await withEnv("true", async () => {
    const executor = new CodexExecutor();
    let sentWsPayload: Record<string, unknown> | null = null;

    __setCodexWebSocketTransportForTesting(async () => {
      const socket = {
        onmessage: null as ((event: { data: unknown }) => void) | null,
        onerror: null as ((event: { message?: string }) => void) | null,
        onclose: null as ((event: { code?: number; reason?: string }) => void) | null,
        send(data: string) {
          sentWsPayload = JSON.parse(data) as Record<string, unknown>;
          queueMicrotask(() => {
            socket.onmessage?.({
              data: JSON.stringify({
                type: "response.output_item.done",
                output_index: 0,
                item: {
                  id: "fc_ws_1",
                  type: "function_call",
                  call_id: "call_ws_1",
                  namespace: "agents",
                  name: "spawn_agent",
                  arguments: '{"message":"pong"}',
                },
              }),
            });
            socket.onmessage?.({
              data: JSON.stringify({
                type: "response.completed",
                response: {
                  id: "resp_ws",
                  status: "completed",
                  output: [
                    {
                      id: "fc_ws_1",
                      type: "function_call",
                      call_id: "call_ws_1",
                      namespace: "agents",
                      name: "spawn_agent",
                      arguments: '{"message":"pong"}',
                    },
                  ],
                },
              }),
            });
          });
        },
        close() {},
      };
      return socket;
    });

    try {
      const result = await executor.execute({
        model: "gpt-6.1-sol",
        body: makeNativeRequest(),
        stream: true,
        credentials: makeCodexCredentials({ codexTransport: "websocket" }),
      });

      const raw = await result.response.text();
      assert.ok(sentWsPayload);
      assert.equal(
        ((sentWsPayload as Record<string, unknown>).tools as Array<Record<string, unknown>>)[0]
          .name,
        "agents"
      );

      const events = parseSseDataEvents(raw);
      const doneItem = events.find((e) => e.type === "response.output_item.done")?.item as Record<
        string,
        unknown
      >;
      assert.equal(doneItem.namespace, "collaboration");
      assert.deepEqual(doneItem.encrypted_function_args, []);

      const completed = events.find((e) => e.type === "response.completed")?.response as {
        output: Array<Record<string, unknown>>;
      };
      assert.equal(completed.output[0].namespace, "collaboration");
      assert.deepEqual(completed.output[0].encrypted_function_args, []);
    } finally {
      __setCodexWebSocketTransportForTesting(undefined);
    }
  });
});

test("setting on does not alter requests or responses when no collaboration tools are declared (#24229)", async () => {
  await withEnv("true", async () => {
    const executor = new CodexExecutor();
    const origFetch = globalThis.fetch;

    globalThis.fetch = (async () => {
      return new Response(
        JSON.stringify({
          id: "resp_agents_only",
          object: "response",
          status: "completed",
          output: [
            {
              id: "fc_1",
              type: "function_call",
              call_id: "call_1",
              namespace: "agents",
              name: "spawn_agent",
              arguments: '{"message":"user-owned"}',
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }) as typeof fetch;

    try {
      const result = await executor.execute({
        model: "gpt-6.1-sol",
        body: {
          _nativeCodexPassthrough: true,
          model: "gpt-6.1-sol",
          stream: false,
          tools: [
            {
              type: "namespace",
              name: "agents",
              tools: [
                {
                  type: "function",
                  name: "spawn_agent",
                  parameters: {
                    type: "object",
                    properties: { message: { type: "string" } },
                  },
                },
              ],
            },
          ],
          input: [{ type: "message", role: "user", content: [{ type: "input_text", text: "hi" }] }],
        },
        stream: false,
        credentials: makeCodexCredentials(),
      });

      const json = (await result.response.json()) as {
        output: Array<Record<string, unknown>>;
      };
      assert.equal(json.output[0].namespace, "agents");
      assert.equal("encrypted_function_args" in json.output[0], false);
    } finally {
      globalThis.fetch = origFetch;
    }
  });
});

test("per-connection opt-out overrides global env var and allowed_tools tool_choice is rewritten (#24229)", async () => {
  await withEnv("true", () => {
    const executor = new CodexExecutor();

    const optedOut = executor.transformRequest(
      "gpt-6.1-sol",
      makeNativeRequest(),
      true,
      makeCodexCredentials({ codexPlaintextCollaboration: false })
    ) as Record<string, unknown>;
    assert.equal((optedOut.tools as Array<Record<string, unknown>>)[0].name, "collaboration");

    const withAllowedTools = executor.transformRequest(
      "gpt-6.1-sol",
      makeNativeRequest({
        tool_choice: {
          type: "allowed_tools",
          mode: "auto",
          tools: [
            { type: "function", namespace: "collaboration", name: "spawn_agent" },
            { type: "function", namespace: "mcp__git", name: "status" },
          ],
        },
      }),
      true,
      makeCodexCredentials()
    ) as Record<string, unknown>;

    const choice = withAllowedTools.tool_choice as {
      tools: Array<Record<string, unknown>>;
    };
    assert.equal(choice.tools[0].namespace, "agents");
    assert.equal(choice.tools[1].namespace, "mcp__git");
  });
});

test("object-valued input with additional_tools resolves alias and restores response (#24229)", async () => {
  await withEnv("true", async () => {
    const directBody: Record<string, unknown> = {
      model: "gpt-6.1-sol",
      input: {
        type: "additional_tools",
        tools: [makeCollaborationNamespace()],
      },
    };
    assert.equal(rewriteCodexCollaborationRequest(directBody), "agents");
    assert.equal(
      ((directBody.input as Record<string, unknown>).tools as Array<Record<string, unknown>>)[0]
        .name,
      "agents"
    );

    const executor = new CodexExecutor();
    const origFetch = globalThis.fetch;
    let capturedBody: Record<string, unknown> | null = null;

    globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
      capturedBody = JSON.parse(String(init?.body ?? "{}")) as Record<string, unknown>;
      return new Response(
        JSON.stringify({
          id: "resp_obj_input",
          object: "response",
          status: "completed",
          output: [
            {
              id: "fc_obj_1",
              type: "function_call",
              call_id: "call_obj_1",
              namespace: "agents",
              name: "spawn_agent",
              arguments: '{"message":"from object input"}',
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }) as typeof fetch;

    try {
      const result = await executor.execute({
        model: "gpt-6.1-sol",
        body: {
          _nativeCodexPassthrough: true,
          model: "gpt-6.1-sol",
          stream: false,
          input: {
            type: "additional_tools",
            tools: [makeCollaborationNamespace()],
          },
        },
        stream: false,
        credentials: makeCodexCredentials(),
      });

      assert.ok(capturedBody);
      const sentInput = capturedBody.input as Array<Record<string, unknown>>;
      assert.equal((sentInput[0].tools as Array<Record<string, unknown>>)[0].name, "agents");

      const json = (await result.response.json()) as {
        output: Array<Record<string, unknown>>;
      };
      assert.equal(json.output[0].namespace, "collaboration");
      assert.deepEqual(json.output[0].encrypted_function_args, []);
    } finally {
      globalThis.fetch = origFetch;
    }
  });
});

test("empty Content-Type non-streaming JSON and buffered SSE responses restore collaboration calls without touching body eagerly (#24229)", async () => {
  await withEnv("true", async () => {
    let bodyAccessed = 0;
    const jsonPayload = JSON.stringify({
      id: "resp_untyped_json",
      object: "response",
      status: "completed",
      output: [
        {
          id: "fc_untyped",
          type: "function_call",
          call_id: "call_untyped",
          namespace: "agents",
          name: "send_message",
          arguments: '{"target":"a1","message":"hello untyped"}',
        },
      ],
    });
    const encoder = new TextEncoder();
    const nativeLikeResponse = {
      ok: true,
      status: 200,
      statusText: "OK",
      headers: new Headers(),
      bodyUsed: false,
      get body() {
        bodyAccessed += 1;
        return new ReadableStream<Uint8Array>({
          start(controller) {
            controller.enqueue(encoder.encode(jsonPayload));
            controller.close();
          },
        });
      },
      async text() {
        throw new TypeError("Response body is already used");
      },
    } as unknown as Response;

    const wrapped = rewriteCodexCollaborationResponse(nativeLikeResponse, "agents", false);
    assert.equal(
      bodyAccessed,
      0,
      "wrapping an empty-Content-Type non-streaming response must not touch response.body eagerly (#7536)"
    );

    const parsed = JSON.parse(await readResponseTextWithinCap(wrapped)) as {
      output: Array<Record<string, unknown>>;
    };
    assert.equal(parsed.output[0].namespace, "collaboration");
    assert.deepEqual(parsed.output[0].encrypted_function_args, []);

    const untypedSse = new Response(
      encoder.encode(
        [
          "event: response.output_item.done",
          `data: ${JSON.stringify({
            type: "response.output_item.done",
            item: {
              id: "fc_sse_untyped",
              type: "function_call",
              call_id: "call_sse_untyped",
              namespace: "agents",
              name: "followup_task",
              arguments: '{"target":"a1","message":"untyped sse"}',
            },
          })}`,
          "",
          "",
        ].join("\n")
      ),
      { status: 200 }
    );
    assert.equal(untypedSse.headers.get("content-type"), null);
    const wrappedSse = rewriteCodexCollaborationResponse(untypedSse, "agents", false);
    const sseText = await wrappedSse.text();
    const dataLine = sseText.split("\n").find((line) => line.startsWith("data: "));
    assert.ok(dataLine);
    const event = JSON.parse(dataLine.slice("data: ".length)) as { item: Record<string, unknown> };
    assert.equal(event.item.namespace, "collaboration");
    assert.deepEqual(event.item.encrypted_function_args, []);
  });
});

test("JSON response rewrite enforces OMNIROUTE_MAX_NONSTREAMING_RESPONSE_BYTES and cancels upstream (#24229)", async () => {
  const prevCap = process.env.OMNIROUTE_MAX_NONSTREAMING_RESPONSE_BYTES;
  process.env.OMNIROUTE_MAX_NONSTREAMING_RESPONSE_BYTES = "64";
  try {
    let upstreamCancelled = false;
    const encoder = new TextEncoder();
    const chunkedStream = new ReadableStream<Uint8Array>({
      pull(controller) {
        controller.enqueue(
          encoder.encode(
            JSON.stringify({
              id: "resp_oversized",
              output: [
                {
                  type: "function_call",
                  namespace: "agents",
                  name: "spawn_agent",
                  arguments: JSON.stringify({ message: "x".repeat(200) }),
                },
              ],
            })
          )
        );
      },
      cancel() {
        upstreamCancelled = true;
      },
    });
    const oversized = new Response(chunkedStream, {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

    const wrapped = rewriteCodexCollaborationResponse(oversized, "agents", false);
    await assert.rejects(
      () => readResponseTextWithinCap(wrapped),
      (err: unknown) => err instanceof NonStreamingResponseTooLargeError
    );
    assert.equal(upstreamCancelled, true, "exceeding the byte cap must cancel the upstream stream");
  } finally {
    if (prevCap === undefined) delete process.env.OMNIROUTE_MAX_NONSTREAMING_RESPONSE_BYTES;
    else process.env.OMNIROUTE_MAX_NONSTREAMING_RESPONSE_BYTES = prevCap;
  }
});

test("execute() resolves on JSON headers without awaiting slow body download (#24229)", async () => {
  await withEnv("true", async () => {
    const executor = new CodexExecutor();
    const origFetch = globalThis.fetch;
    const encoder = new TextEncoder();
    let releaseBody!: () => void;
    const bodyGate = new Promise<void>((resolve) => {
      releaseBody = resolve;
    });

    globalThis.fetch = (async () => {
      const delayedStream = new ReadableStream<Uint8Array>({
        async start(controller) {
          await bodyGate;
          controller.enqueue(
            encoder.encode(
              JSON.stringify({
                id: "resp_delayed",
                object: "response",
                status: "completed",
                output: [
                  {
                    id: "fc_delayed",
                    type: "function_call",
                    call_id: "call_delayed",
                    namespace: "agents",
                    name: "spawn_agent",
                    arguments: '{"message":"delayed payload"}',
                  },
                ],
              })
            )
          );
          controller.close();
        },
      });
      return new Response(delayedStream, {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }) as typeof fetch;

    try {
      const result = await Promise.race([
        executor.execute({
          model: "gpt-6.1-sol",
          body: makeNativeRequest({ stream: false }),
          stream: false,
          credentials: makeCodexCredentials(),
        }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error("execute() blocked waiting for JSON body")), 200)
        ),
      ]);

      releaseBody();
      const json = (await result.response.json()) as {
        output: Array<Record<string, unknown>>;
      };
      assert.equal(json.output[0].namespace, "collaboration");
      assert.deepEqual(json.output[0].encrypted_function_args, []);
    } finally {
      releaseBody?.();
      globalThis.fetch = origFetch;
    }
  });
});
