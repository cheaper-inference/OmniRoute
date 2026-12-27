/**
 * codex app-server `thread/start` dynamicTools acceptance — t_a49bee33.
 *
 * The 2026-11-29 Codex turn failed because the app-server rejected the harness's
 * dynamicTools: a wire name using codex's reserved `mcp__` prefix (`-32600 dynamic
 * tool name is reserved`) and a deep-truncated recursive schema (`-32600 dynamic tool
 * input schema is not supported … invalid type: string "[MaxDepth]", expected a
 * sequence`). Both texts were captured live from codex-cli 0.172.0 over the same WS
 * path (the acceptance matrix is documented on codex-app-server.ts:toCodexDynamicToolName).
 *
 * Split out of codex-app-server.test.ts when these cases pushed that file past the
 * 1440-line test cap; the fake transport comes from ./_helpers/codexAppServerFakes.ts.
 *
 * DESKTOP_HARNESS_TOOLS below is the reduced shape of the real failing request's
 * `tools` array (call-log 2026-11-29T17:09:42.325Z): an MCP `namespace` group, a
 * freeform `custom` tool, `tool_search`, and a tool whose recursive schema the
 * harness serialized with the "[MaxDepth]" placeholder.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { CodexAppServerExecutor } from "../../open-sse/executors/codex-app-server.ts";
import type { ExecuteInput } from "../../open-sse/executors/base.ts";
import { fakeTransport, makeExecuteInput, makeFakeSocket } from "./_helpers/codexAppServerFakes.ts";

/** Emulates codex's DynamicToolSpec validation, verbatim in its failure messages. */
function assertCodexAcceptableDynamicTools(specs: Array<Record<string, unknown>>) {
  const seen = new Set<string>();
  for (const spec of specs) {
    const name = String(spec.name);
    if (typeof spec.description !== "string") {
      throw new Error("-32600: Invalid request: missing field `description`");
    }
    if (name.startsWith("mcp__")) {
      throw new Error(`-32600: dynamic tool name is reserved: ${name}`);
    }
    if (!/^[a-zA-Z0-9_-]+$/.test(name)) {
      throw new Error(
        `-32600: dynamic tool name must match ^[a-zA-Z0-9_-]+$ to match Responses API: ${name}`
      );
    }
    if (seen.has(name)) throw new Error(`-32600: duplicate dynamic tool name: ${name}`);
    seen.add(name);
    assertCodexAcceptableSchema(name, spec.inputSchema);
  }
}

/** Rejects exactly the schema constructs the live probe saw codex refuse. */
function assertCodexAcceptableSchema(toolName: string, schema: unknown) {
  const fail = (detail: string) => {
    throw new Error(
      `-32600: dynamic tool input schema is not supported for ${toolName}: ${detail}`
    );
  };
  const ARRAY_KEYS = new Set(["enum", "required", "anyOf", "oneOf", "allOf", "prefixItems"]);
  const walk = (value: unknown) => {
    if (Array.isArray(value)) {
      value.forEach(walk);
      return;
    }
    if (!value || typeof value !== "object") return;
    for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
      if (typeof child === "string" && child === "[MaxDepth]") {
        fail(
          ARRAY_KEYS.has(key)
            ? 'invalid type: string "[MaxDepth]", expected a sequence'
            : 'invalid type: string "[MaxDepth]", expected struct JsonSchema'
        );
      }
      if (
        ARRAY_KEYS.has(key) &&
        child !== null &&
        typeof child === "object" &&
        !Array.isArray(child)
      ) {
        fail("invalid type: map, expected a sequence");
      }
      walk(child);
    }
  };
  walk(schema);
}

/** The harness tool set that broke the turn, reduced to its decisive entries. */
const DESKTOP_HARNESS_TOOLS = [
  {
    type: "function",
    name: "exec_command",
    description: "Run a command",
    parameters: { type: "object", properties: { cmd: { type: "string" } }, required: ["cmd"] },
  },
  { type: "custom", name: "apply_patch", description: "Apply a patch" },
  {
    type: "namespace",
    name: "mcp__codex_app",
    tools: [
      {
        type: "function",
        name: "archive_worktree",
        description: "Archive a worktree",
        parameters: {
          type: "object",
          properties: { path: { type: "string" } },
          required: ["path"],
        },
      },
      {
        type: "function",
        name: "create_thread",
        description: "Create a thread",
        // Deep-truncated recursive schema: the placeholder landed in an `enum`
        // and `anyOf`/`required` were collapsed the same way in the real payload.
        parameters: {
          type: "object",
          properties: {
            prompt: { type: "string" },
            target: {
              anyOf: [
                {
                  type: "object",
                  properties: {
                    environment: {
                      anyOf: [
                        { type: "string" },
                        {
                          type: "object",
                          properties: {
                            startingState: {
                              anyOf: [
                                {
                                  type: "object",
                                  properties: { type: { type: "string", enum: "[MaxDepth]" } },
                                },
                                {
                                  type: "object",
                                  properties: {
                                    type: { type: "string", enum: "[MaxDepth]" },
                                    onMissing: { type: "string", enum: "[MaxDepth]" },
                                  },
                                },
                              ],
                            },
                          },
                        },
                      ],
                    },
                  },
                },
              ],
            },
          },
          required: ["prompt"],
        },
      },
    ],
  },
  { type: "tool_search" },
];

/**
 * Drive one streaming turn for an arbitrary harness tool set, with codex invoking
 * one advertised function tool via `item/tool/call` — using the spec name it was
 * handed, exactly as the real app-server echoed `tool: "codex_app__archive_worktree"`
 * for the rewritten spec in the live probe. `pickSpec` chooses which advertised
 * spec the fake codex calls (defaults to the first).
 */
async function runToolTurnFromBody(
  body: Record<string, unknown>,
  pickSpec?: (names: string[]) => string | undefined
): Promise<{ sent: Array<Record<string, unknown>>; sseText: string }> {
  const ctrl = makeFakeSocket();
  const { fn } = fakeTransport(ctrl);
  const executor = new CodexAppServerExecutor({ websocketFn: fn });
  let specName: string | null = null;

  const originalSend = ctrl.socket.send;
  ctrl.socket.send = (data: string) => {
    originalSend(data);
    const frame = JSON.parse(data) as Record<string, unknown>;
    if (frame.id == null || !frame.method) return;
    queueMicrotask(() => {
      if (frame.method === "thread/start") {
        const specs = (frame.params as Record<string, unknown>).dynamicTools as
          Array<Record<string, unknown>> | undefined;
        const names = (specs ?? []).map((s) => String(s.name));
        specName = (pickSpec ? pickSpec(names) : names[0]) ?? null;
        ctrl.emit({ jsonrpc: "2.0", id: frame.id, result: { threadId: "thr_1" } });
      } else if (frame.method === "turn/start") {
        if (specName) {
          ctrl.emit({
            jsonrpc: "2.0",
            id: 5000,
            method: "item/tool/call",
            params: {
              threadId: "thr_1",
              turnId: "turn_1",
              callId: "call_abc",
              namespace: null,
              tool: specName,
              arguments: { path: "/tmp/x" },
            },
          });
        } else {
          // No spec matched the caller's predicate (a regression the test is
          // asserting on). Complete the turn anyway so the assertion fails fast
          // instead of waiting on a turn that can never reach a terminal state.
          ctrl.emit({ jsonrpc: "2.0", method: "turn/completed", params: { turn: {} } });
        }
        ctrl.emit({ jsonrpc: "2.0", id: frame.id, result: {} });
      } else {
        ctrl.emit({ jsonrpc: "2.0", id: frame.id, result: {} });
      }
    });
  };

  const result = await executor.execute(
    makeExecuteInput({ body: body as unknown as ExecuteInput["body"] })
  );
  const response = "response" in result ? result.response : result;
  assert.equal(response.status, 200);
  const sseText = await response.text();
  return { sent: ctrl.sent, sseText };
}

test("cxa dynamicTools: the name and schema that failed the 17:09:42Z turn are exactly what codex rejects", async () => {
  // Pins the two documented rejection messages against the real payload shape, so
  // the fix below is provably aimed at the observed failure and not a guess.
  assert.throws(
    () =>
      assertCodexAcceptableDynamicTools([
        {
          type: "function",
          name: "mcp__codex_app__archive_worktree",
          description: "Archive a worktree",
          inputSchema: { type: "object" },
        },
      ]),
    /-32600: dynamic tool name is reserved: mcp__codex_app__archive_worktree/
  );
  assert.throws(
    () =>
      assertCodexAcceptableDynamicTools([
        {
          type: "function",
          name: "create_thread",
          description: "Create a thread",
          inputSchema: {
            type: "object",
            properties: { type: { type: "string", enum: "[MaxDepth]" } },
          },
        },
      ]),
    /dynamic tool input schema is not supported for create_thread: invalid type: string "\[MaxDepth\]", expected a sequence/
  );

  // And the specs the executor now builds for that same harness set pass.
  const { sent } = await runToolTurnFromBody({
    input: "archive it",
    tools: DESKTOP_HARNESS_TOOLS,
  });
  const threadStart = sent.find((f) => f.method === "thread/start");
  assert.ok(threadStart, "thread/start must be sent");
  const specs = (threadStart!.params as Record<string, unknown>).dynamicTools as Array<
    Record<string, unknown>
  >;
  assert.ok(specs.length >= 4, "every harness tool is advertised");
  assertCodexAcceptableDynamicTools(specs);
});

test("cxa dynamicTools: a reserved mcp__ name is advertised legally and maps back to the harness name", async () => {
  const { sent, sseText } = await runToolTurnFromBody(
    { input: "archive it", tools: DESKTOP_HARNESS_TOOLS },
    // Exactly what codex did live: it echoed the rewritten spec name it was handed.
    (names) => names.find((n) => n === "mcp_codex_app__archive_worktree")
  );
  const threadStart = sent.find((f) => f.method === "thread/start");
  assert.ok(threadStart, "thread/start must be sent");
  const specs = (threadStart!.params as Record<string, unknown>).dynamicTools as Array<
    Record<string, unknown>
  >;
  const byName = new Map(specs.map((s) => [s.name, s]));

  // `mcp__codex_app__archive_worktree` -> `mcp_codex_app__archive_worktree`: the
  // reserved prefix is gone, the namespace stays readable for the model.
  assert.ok(
    byName.has("mcp_codex_app__archive_worktree"),
    "the MCP tool is advertised under a non-reserved name"
  );
  assert.ok(
    !byName.has("mcp__codex_app__archive_worktree"),
    "the reserved name is never advertised"
  );
  // Tools codex already accepted keep their exact name.
  assert.ok(byName.has("exec_command"));
  assert.ok(byName.has("apply_patch"));
  assert.ok(byName.has("tool_search"));
  for (const spec of specs) assert.equal(typeof spec.description, "string");

  // codex echoed the rewritten spec name on item/tool/call; the harness must
  // still receive its OWN tool: leaf name + restored namespace.
  const completed = sseText
    .split("\n")
    .filter((line) => line.startsWith("data: {") && line.includes('"response.completed"'))
    .map((line) => JSON.parse(line.slice(6)));
  const call = completed[0].response.output.find(
    (item: { type: string }) => item.type === "function_call"
  );
  assert.ok(call, "the tool call is surfaced to the harness");
  assert.equal(call.name, "archive_worktree");
  assert.equal(call.namespace, "mcp__codex_app");
});

test("cxa dynamicTools: a deep-truncated schema is sanitized instead of reaching codex", async () => {
  const { sent } = await runToolTurnFromBody({
    input: "archive it",
    tools: DESKTOP_HARNESS_TOOLS,
  });
  const threadStart = sent.find((f) => f.method === "thread/start");
  const specs = (threadStart!.params as Record<string, unknown>).dynamicTools as Array<
    Record<string, unknown>
  >;
  const createThread = specs.find((s) => s.name === "mcp_codex_app__create_thread");
  assert.ok(createThread, "the MCP create_thread tool is advertised");

  // assertCodexAcceptableDynamicTools already proved no placeholder survived;
  // pin the shape too — the legal parts of the schema must be preserved, not
  // dropped wholesale.
  const schema = JSON.stringify(createThread!.inputSchema);
  assert.ok(!schema.includes("[MaxDepth]"), "no truncation placeholder reaches codex");
  const parsed = createThread!.inputSchema as Record<string, unknown>;
  assert.equal(parsed.type, "object");
  assert.deepEqual(parsed.required, ["prompt"]);
  assert.ok((parsed.properties as Record<string, unknown>).prompt);
});

test("cxa dynamicTools: rewrites that collide get unique spec names, both still legal", async () => {
  const { sent } = await runToolTurnFromBody({
    input: "x",
    tools: [
      { type: "function", name: "mcp__a", parameters: { type: "object" } },
      // Also rewrites to `mcp_a`, and codex requires unique spec names.
      { type: "function", name: "mcp_a", parameters: { type: "object" } },
    ],
  });
  const threadStart = sent.find((f) => f.method === "thread/start");
  const specs = (threadStart!.params as Record<string, unknown>).dynamicTools as Array<
    Record<string, unknown>
  >;
  assert.deepEqual(
    specs.map((s) => s.name),
    ["mcp_a", "mcp_a_2"]
  );
  assertCodexAcceptableDynamicTools(specs);
});

for (const harnessNames of [
  ["mcp___a"],
  ["mcp_.a"],
  // `mcp__` collides with `mcp_`; the suffix would create `mcp__2`,
  // and removing the reserved prefix from that candidate collides with `mcp_2`.
  ["mcp_", "mcp_2", "mcp__"],
]) {
  const toolIndex = harnessNames.length - 1;
  const harnessName = harnessNames[toolIndex];

  test(`cxa dynamicTools: ${harnessName} uses a legal spec and restores its name`, async () => {
    const { sent, sseText } = await runToolTurnFromBody(
      { input: "x", tools: harnessNames.map((name) => ({ type: "function", name })) },
      (names) => names[toolIndex]
    );
    const threadStart = sent.find((f) => f.method === "thread/start");
    assert.ok(threadStart, "thread/start must be sent");
    const specs = (threadStart.params as Record<string, unknown>).dynamicTools as Array<
      Record<string, unknown>
    >;
    assert.equal(specs.length, harnessNames.length);
    assertCodexAcceptableDynamicTools(specs);

    const completedLine = sseText
      .split("\n")
      .find((line) => line.startsWith("data: {") && line.includes('"response.completed"'));
    assert.ok(completedLine, "the response must complete");
    const completed = JSON.parse(completedLine.slice(6));
    const call = completed.response.output.find(
      (item: { type: string }) => item.type === "function_call"
    );
    assert.ok(call, "the tool call is surfaced to the harness");
    assert.equal(call.name, harnessName);
  });
}
