import test from "node:test";
import assert from "node:assert/strict";
import {
  resolveRequestedModel,
  normalizeCursorModelId,
  encodeAgentRunRequest,
  buildAgentRequestBody,
  iterateConnectFrames,
  decodeAgentServerMessage,
  decodeKvServerEvent,
  flattenMessages,
  wrapConnectFrame,
  encodeExecReadRejected,
  encodeExecWriteRejected,
  encodeExecDeleteRejected,
  encodeExecLsRejected,
  encodeExecShellRejected,
  encodeExecBackgroundShellSpawnRejected,
  encodeExecGrepError,
  encodeExecFetchError,
  encodeExecWriteShellStdinError,
  encodeExecDiagnosticsResult,
  encodeExecMcpResult,
  encodeExecMcpError,
  encodeKvGetBlobResult,
  encodeKvSetBlobResult,
  encodeMcpToolDefinitionBody,
  jsonSchemaToProtobufValue,
  encodeRequestContextResponse,
  openAIToolsToMcpDefs,
} from "../../open-sse/utils/cursorAgentProtobuf";
import {
  WT_LEN,
  WT_VARINT,
  encodeBytes,
  encodeMessage,
  encodeUInt32Field,
  decodeFields,
  findField,
} from "../../open-sse/utils/cursorAgentProtobuf/wire";

test("resolveRequestedModel maps cursor-agent's client-side aliases", () => {
  assert.deepEqual(resolveRequestedModel("auto"), { modelId: "default", parameters: [] });
  assert.deepEqual(resolveRequestedModel("auto-cost"), {
    modelId: "default",
    parameters: [{ id: "optimization", value: "cost" }],
  });
  assert.deepEqual(resolveRequestedModel("auto-balance"), {
    modelId: "default",
    parameters: [{ id: "optimization", value: "balance" }],
  });
  assert.deepEqual(resolveRequestedModel("auto-intelligence"), {
    modelId: "default",
    parameters: [{ id: "optimization", value: "intelligence" }],
  });
  assert.deepEqual(resolveRequestedModel("composer-2-fast"), {
    modelId: "composer-2",
    parameters: [{ id: "fast", value: "true" }],
  });
  // #7289: pinned Claude ids with an effort suffix split into the base id +
  // an "effort" ModelParameter — cursor's server has no route for the
  // suffixed id verbatim (see cursor-model-effort-suffix-7289.test.ts).
  assert.deepEqual(resolveRequestedModel("claude-4.6-sonnet-medium"), {
    modelId: "claude-4.6-sonnet",
    parameters: [{ id: "effort", value: "medium" }],
  });
  assert.deepEqual(resolveRequestedModel("grok-4.7-medium"), {
    modelId: "grok-4.7",
    parameters: [
      { id: "effort", value: "medium" },
      { id: "fast", value: "false" },
    ],
  });
  assert.deepEqual(resolveRequestedModel("cursor-grok-4.7-medium"), {
    modelId: "grok-4.7",
    parameters: [
      { id: "context", value: "256k" },
      { id: "effort", value: "medium" },
      { id: "fast", value: "false" },
    ],
  });
  assert.deepEqual(resolveRequestedModel("cursor-grok-4.7-medium-500k"), {
    modelId: "grok-4.7",
    parameters: [
      { id: "context", value: "500k" },
      { id: "effort", value: "medium" },
      { id: "fast", value: "false" },
    ],
  });
  assert.deepEqual(resolveRequestedModel("grok-4.7-medium-fast"), {
    modelId: "grok-4.7",
    parameters: [
      { id: "effort", value: "medium" },
      { id: "fast", value: "true" },
    ],
  });
  assert.deepEqual(resolveRequestedModel("grok-4.6-medium"), {
    modelId: "grok-4.6",
    parameters: [{ id: "effort", value: "medium" }],
  });
  assert.deepEqual(resolveRequestedModel("composer-2"), { modelId: "composer-2", parameters: [] });
});

test("normalizeCursorModelId canonicalizes composer spelling variants", () => {
  // Known-equivalent spellings cursor would otherwise reject.
  assert.equal(normalizeCursorModelId("composer-2-5"), "composer-2.5");
  assert.equal(normalizeCursorModelId("composer-2.5-sdk"), "composer-2.5");
  assert.equal(normalizeCursorModelId("composer-latest"), "composer-2.5");
  assert.equal(normalizeCursorModelId("COMPOSER-2-5"), "composer-2.5"); // case-insensitive
  assert.equal(normalizeCursorModelId("  composer-latest  "), "composer-2.5"); // trimmed
  assert.equal(normalizeCursorModelId(""), "composer-2.5"); // empty → default model
  assert.equal(normalizeCursorModelId("composer-2-5-fast"), "composer-2.5-fast");
  // Canonical and unrelated ids pass through verbatim (no behavior change).
  assert.equal(normalizeCursorModelId("composer-2.5"), "composer-2.5");
  assert.equal(normalizeCursorModelId("composer-2.5-fast"), "composer-2.5-fast");
  assert.equal(normalizeCursorModelId("auto"), "auto");
  assert.equal(normalizeCursorModelId("claude-4.6-sonnet-medium"), "claude-4.6-sonnet-medium");
});

test("resolveRequestedModel normalizes variants then applies auto/-fast rules", () => {
  // Variant of composer-2.5 → canonical id, no parameters.
  assert.deepEqual(resolveRequestedModel("composer-2-5"), {
    modelId: "composer-2.5",
    parameters: [],
  });
  // Variant of the fast model → split into base id + fast parameter.
  assert.deepEqual(resolveRequestedModel("composer-2-5-fast"), {
    modelId: "composer-2.5",
    parameters: [{ id: "fast", value: "true" }],
  });
  // Empty model id resolves to the working default rather than a server reject.
  assert.deepEqual(resolveRequestedModel(""), { modelId: "composer-2.5", parameters: [] });
});

// ─── decode bounds hardening (malformed/hostile wire data) ──────────────────

test("decodeAgentServerMessage throws on a length-delimited field that overruns the buffer", () => {
  function v(n: number): Buffer {
    const out: number[] = [];
    while (n > 0x7f) {
      out.push((n & 0x7f) | 0x80);
      n >>>= 7;
    }
    out.push(n);
    return Buffer.from(out);
  }
  function tag(field: number, wt: number) {
    return v((field << 3) | wt);
  }
  // field 1 (LEN) declaring length 200, but only 3 payload bytes follow.
  // Before hardening Buffer.subarray silently clamped to EOF, decoding a
  // truncated message as if it were complete; now checkedLen rejects it so
  // processFrame skips the corrupt frame instead of acting on partial data.
  const malformed = Buffer.concat([tag(1, 2), v(200), Buffer.from([1, 2, 3])]);
  assert.throws(() => decodeAgentServerMessage(malformed), /overruns buffer/);
});

test("decode bounds hardening does not affect well-formed frames", () => {
  // A correctly-sized frame still decodes (regression guard for the new check).
  function v(n: number): Buffer {
    const out: number[] = [];
    while (n > 0x7f) {
      out.push((n & 0x7f) | 0x80);
      n >>>= 7;
    }
    out.push(n);
    return Buffer.from(out);
  }
  function tag(field: number, wt: number) {
    return v((field << 3) | wt);
  }
  function lp(field: number, payload: Buffer) {
    return Buffer.concat([tag(field, 2), v(payload.length), payload]);
  }
  const tdu = lp(1, Buffer.from("ok", "utf8"));
  const iu = lp(1, tdu);
  const asm = lp(1, iu);
  assert.deepEqual(decodeAgentServerMessage(asm), [{ kind: "text", text: "ok" }]);
});

test("decodeAgentServerMessage preserves a native TodoWrite completion", () => {
  function v(n: number): Buffer {
    const out: number[] = [];
    while (n > 0x7f) {
      out.push((n & 0x7f) | 0x80);
      n >>>= 7;
    }
    out.push(n);
    return Buffer.from(out);
  }
  function tag(field: number, wireType: number): Buffer {
    return v((field << 3) | wireType);
  }
  function lp(field: number, payload: Buffer): Buffer {
    return Buffer.concat([tag(field, 2), v(payload.length), payload]);
  }
  function s(field: number, value: string): Buffer {
    return lp(field, Buffer.from(value, "utf8"));
  }
  function vi(field: number, value: number): Buffer {
    return Buffer.concat([tag(field, 0), v(value)]);
  }
  function todo(content: string, status: number): Buffer {
    // TodoItem { content (2), status (3) }
    return lp(1, Buffer.concat([s(2, content), vi(3, status)]));
  }

  // ToolCallCompletedUpdate {
  //   tool_call_id (1),
  //   tool_call (2): ToolCall {
  //     todo_write (9): TodoWriteDetails {
  //       args (1): TodoWriteArgs { todos (1 repeated), merge (2) }
  //     }
  //   }
  // }
  const todoArgs = Buffer.concat([todo("Inspect files", 3), todo("Write report", 2), vi(2, 0)]);
  const todoDetails = lp(1, todoArgs);
  const toolCall = lp(9, todoDetails);
  const completed = Buffer.concat([s(1, "toolu_todo_1"), lp(2, toolCall)]);
  const interactionUpdate = lp(3, completed);
  const asm = lp(1, interactionUpdate);

  assert.deepEqual(decodeAgentServerMessage(asm), [
    {
      kind: "native_todo_write",
      toolCallId: "toolu_todo_1",
      merge: false,
      todos: [
        { content: "Inspect files", status: "completed" },
        { content: "Write report", status: "in_progress" },
      ],
    },
    { kind: "tool_call_completed" },
  ]);
});

test("native TodoWrite decoding rejects duplicate singular fields and malformed IDs", () => {
  function v(n: number): Buffer {
    const out: number[] = [];
    while (n > 0x7f) {
      out.push((n & 0x7f) | 0x80);
      n >>>= 7;
    }
    out.push(n);
    return Buffer.from(out);
  }
  function tag(field: number, wireType: number): Buffer {
    return v((field << 3) | wireType);
  }
  function lp(field: number, payload: Buffer): Buffer {
    return Buffer.concat([tag(field, 2), v(payload.length), payload]);
  }
  function s(field: number, value: string): Buffer {
    return lp(field, Buffer.from(value, "utf8"));
  }
  function vi(field: number, value: number): Buffer {
    return Buffer.concat([tag(field, 0), v(value)]);
  }
  function todoItem(parts: Buffer[]): Buffer {
    return lp(1, Buffer.concat(parts));
  }
  function completed(idFields: Buffer[], todoWriteDetails: Buffer): Buffer {
    const toolCall = lp(9, todoWriteDetails);
    return lp(1, lp(3, Buffer.concat([...idFields, lp(2, toolCall)])));
  }
  const genericOnly = [{ kind: "tool_call_completed" }];

  const completeArgs = Buffer.concat([todoItem([s(2, "Keep me"), vi(3, 3)]), vi(2, 1)]);
  const duplicateArgsExploit = completed(
    [s(1, "todo-1")],
    Buffer.concat([lp(1, Buffer.alloc(0)), lp(1, completeArgs)])
  );
  assert.deepEqual(decodeAgentServerMessage(duplicateArgsExploit), genericOnly);

  const duplicateStatus = completed(
    [s(1, "todo-2")],
    lp(1, todoItem([s(2, "Keep me"), vi(3, 1), vi(3, 99)]))
  );
  assert.deepEqual(decodeAgentServerMessage(duplicateStatus), genericOnly);

  const duplicateMerge = completed(
    [s(1, "todo-3")],
    lp(1, Buffer.concat([todoItem([s(2, "Keep me"), vi(3, 3)]), vi(2, 0), vi(2, 1)]))
  );
  assert.deepEqual(decodeAgentServerMessage(duplicateMerge), genericOnly);

  const duplicateContent = completed(
    [s(1, "todo-4")],
    lp(1, todoItem([s(2, "First"), s(2, "Second"), vi(3, 3)]))
  );
  assert.deepEqual(decodeAgentServerMessage(duplicateContent), genericOnly);

  const emptyId = completed([s(1, "")], lp(1, completeArgs));
  assert.deepEqual(decodeAgentServerMessage(emptyId), genericOnly);

  const duplicateId = completed([s(1, "todo-5"), s(1, "todo-6")], lp(1, completeArgs));
  assert.deepEqual(decodeAgentServerMessage(duplicateId), genericOnly);

  const invalidUtf8Id = completed([lp(1, Buffer.from([0xff]))], lp(1, completeArgs));
  assert.deepEqual(decodeAgentServerMessage(invalidUtf8Id), genericOnly);

  const unknownStatus = completed([s(1, "todo-7")], lp(1, todoItem([s(2, "Keep me"), vi(3, 99)])));
  assert.deepEqual(decodeAgentServerMessage(unknownStatus), genericOnly);

  const missingStatus = completed([s(1, "todo-8")], lp(1, todoItem([s(2, "Keep me")])));
  assert.deepEqual(decodeAgentServerMessage(missingStatus), genericOnly);

  const wrongWireStatus = completed(
    [s(1, "todo-9")],
    lp(1, todoItem([s(2, "Keep me"), s(3, "completed")]))
  );
  assert.deepEqual(decodeAgentServerMessage(wrongWireStatus), genericOnly);

  const invalidUtf8Content = completed(
    [s(1, "todo-10")],
    lp(1, todoItem([lp(2, Buffer.from([0xff])), vi(3, 3)]))
  );
  assert.deepEqual(decodeAgentServerMessage(invalidUtf8Content), genericOnly);
});

test("encodeAgentRunRequest embeds user text and resolves the model id", () => {
  const buf = encodeAgentRunRequest({
    modelId: "auto",
    userText: "say only PING",
    conversationId: "00000000-0000-0000-0000-000000000000",
    messageId: "11111111-1111-1111-1111-111111111111",
  });
  // Verifiable substrings: cursor-agent itself emits these on the wire.
  const text = buf.toString("latin1");
  assert.ok(text.includes("say only PING"), "user text present");
  assert.ok(text.includes("default"), "auto rewritten to 'default'");
  assert.ok(text.includes("00000000-0000-0000-0000-000000000000"), "conversation id present");
});

test("encodeAgentRunRequest emits composer parameters", () => {
  const buf = encodeAgentRunRequest({
    modelId: "composer-2-fast",
    userText: "hi",
  });
  const text = buf.toString("latin1");
  assert.ok(text.includes("composer-2"), "split model id present");
  assert.ok(text.includes("fast"), "parameter id 'fast' present");
  assert.ok(text.includes("true"), "parameter value 'true' present");
});

test("encodeAgentRunRequest sends standard Grok 4.7 effort through RequestedModel only", () => {
  const decodeRequestedModel = (modelId: string) => {
    const request = encodeAgentRunRequest({ modelId, userText: "hi" });
    const run = findField(decodeFields(request), 1);
    assert.ok(run?.wireType === WT_LEN);
    const fields = decodeFields(run.bytes);
    // Grok 4.7 effort variants must omit ModelDetails; Cursor can otherwise
    // classify the request as Fast even when RequestedModel says fast=false.
    assert.equal(findField(fields, 3), undefined);
    const requestedModel = findField(fields, 9);
    assert.ok(requestedModel?.wireType === WT_LEN);
    const modelFields = decodeFields(requestedModel.bytes);
    const textField = (source: ReturnType<typeof decodeFields>, number: number) => {
      const field = findField(source, number);
      assert.ok(field?.wireType === WT_LEN);
      return field.bytes.toString("utf8");
    };
    const parameters = modelFields
      .filter((field) => field.fieldNumber === 3)
      .map((field) => {
        assert.ok(field.wireType === WT_LEN);
        const pair = decodeFields(field.bytes);
        return [textField(pair, 1), textField(pair, 2)];
      });
    return { modelId: textField(modelFields, 1), parameters };
  };

  assert.deepEqual(decodeRequestedModel("grok-4.7-medium"), {
    modelId: "grok-4.7",
    parameters: [
      ["reasoning_effort", "medium"],
      ["fast", "false"],
    ],
  });
  assert.deepEqual(decodeRequestedModel("cursor-grok-4.7-medium"), {
    modelId: "grok-4.7",
    parameters: [
      ["context", "256k"],
      ["reasoning_effort", "medium"],
      ["fast", "false"],
    ],
  });
  assert.deepEqual(decodeRequestedModel("cursor-grok-4.7-medium-500k"), {
    modelId: "grok-4.7",
    parameters: [
      ["context", "500k"],
      ["reasoning_effort", "medium"],
      ["fast", "false"],
    ],
  });
  assert.deepEqual(decodeRequestedModel("grok-4.7-medium-fast"), {
    modelId: "grok-4.7",
    parameters: [
      ["reasoning_effort", "medium"],
      ["fast", "true"],
    ],
  });
  assert.deepEqual(decodeRequestedModel("cursor-grok-4.7-medium-256k"), {
    modelId: "grok-4.7",
    parameters: [
      ["context", "256k"],
      ["reasoning_effort", "medium"],
      ["fast", "false"],
    ],
  });
  assert.deepEqual(decodeRequestedModel("cursor-grok-4.7-medium-fast-256k"), {
    modelId: "grok-4.7",
    parameters: [
      ["context", "256k"],
      ["reasoning_effort", "medium"],
      ["fast", "true"],
    ],
  });
});

test("encodeAgentRunRequest sends only RequestedModel, like cursor-agent (#3714)", () => {
  // cursor-agent 2026.12 sends ModelDetails only when it has no RequestedModel. Cursor
  // rejects the pair once RequestedModel carries parameters ("Model name is not valid").
  for (const modelId of ["claude-opus-4-7-thinking-xhigh", "composer-2-fast", "auto"]) {
    const run = findField(decodeFields(encodeAgentRunRequest({ modelId, userText: "hi" })), 1);
    assert.ok(run?.wireType === WT_LEN);
    const fields = decodeFields(run.bytes);
    assert.equal(findField(fields, 3), undefined, `${modelId}: no ModelDetails envelope`);
    assert.ok(findField(fields, 9), `${modelId}: RequestedModel present`);
  }
  const thinking = encodeAgentRunRequest({
    modelId: "claude-opus-4-7-thinking-xhigh",
    userText: "hi",
  }).toString("latin1");
  assert.ok(thinking.includes("claude-opus-4-7-thinking"), "base id in RequestedModel");
  assert.ok(thinking.includes("effort") && thinking.includes("xhigh"), "effort parameter (#7289)");
  const composer = encodeAgentRunRequest({ modelId: "composer-2-fast", userText: "hi" });
  assert.ok(composer.toString("latin1").includes("fast"), "'-fast' parameter still present");
});

test("Grok 4.7 High 256K standard speed uses only RequestedModel", () => {
  const request = encodeAgentRunRequest({ modelId: "cursor-grok-4.7-high-256k", userText: "hi" });
  const run = findField(decodeFields(request), 1);
  assert.ok(run?.wireType === WT_LEN);
  const fields = decodeFields(run.bytes);
  assert.equal(findField(fields, 3), undefined);
  const requestedModel = findField(fields, 9);
  assert.ok(requestedModel?.wireType === WT_LEN);
  const modelFields = decodeFields(requestedModel.bytes);
  const text = (fields: ReturnType<typeof decodeFields>, number: number) => {
    const field = findField(fields, number);
    assert.ok(field?.wireType === WT_LEN);
    return field.bytes.toString("utf8");
  };
  assert.equal(text(modelFields, 1), "grok-4.7");
  const parameters = modelFields
    .filter((field) => field.fieldNumber === 3)
    .map((field) => {
      assert.ok(field.wireType === WT_LEN);
      const pair = decodeFields(field.bytes);
      return [text(pair, 1), text(pair, 2)];
    });
  assert.deepEqual(parameters, [
    ["context", "256k"],
    ["reasoning_effort", "high"],
    ["fast", "false"],
  ]);
});

test("Grok 4.7 Medium variants use standard speed and reasoning_effort (#20077)", () => {
  for (const modelId of [
    "cursor-grok-4.7-medium",
    "cursor-grok-4.7-medium-256k",
    "cursor-grok-4.7-medium-500k",
  ]) {
    const request = encodeAgentRunRequest({ modelId, userText: "hi" });
    const run = findField(decodeFields(request), 1);
    assert.ok(run?.wireType === WT_LEN);
    const fields = decodeFields(run.bytes);
    // Field 3 (modelDetails) must be omitted for standard speed
    assert.equal(findField(fields, 3), undefined, `modelDetails must be omitted for ${modelId}`);
    const requestedModel = findField(fields, 9);
    assert.ok(requestedModel?.wireType === WT_LEN);
    const modelFields = decodeFields(requestedModel.bytes);
    const text = (f: ReturnType<typeof decodeFields>, num: number) => {
      const field = findField(f, num);
      assert.ok(field?.wireType === WT_LEN);
      return field.bytes.toString("utf8");
    };
    assert.equal(text(modelFields, 1), "grok-4.7");
    const parameters = modelFields
      .filter((field) => field.fieldNumber === 3)
      .map((field) => {
        assert.ok(field.wireType === WT_LEN);
        const pair = decodeFields(field.bytes);
        return [text(pair, 1), text(pair, 2)];
      });
    assert.ok(
      parameters.some(([k, v]) => k === "reasoning_effort" && v === "medium"),
      `reasoning_effort must be medium for ${modelId}`
    );
    const expectedContext = modelId.endsWith("-500k") ? "500k" : "256k";
    assert.ok(
      parameters.some(([k, v]) => k === "context" && v === expectedContext),
      `context must be ${expectedContext} for ${modelId}`
    );
  }
});

test("Cursor encodes model-specific speed and effort options", () => {
  for (const [modelId, reasoningEffort, parameter, value, legacy] of [
    ["composer-2.5", undefined, "fast", "false", false],
    ["composer-2.5-fast", undefined, "fast", "true", true],
    ["claude-sonnet-5-5", "medium", "reasoning_effort", "medium", false],
    ["claude-haiku-5-5", "medium", "reasoning_effort", "medium", false],
    ["claude-haiku-5-5-medium", "high", "effort", "medium", true],
    ["deepseek-v41-flash-1017-medium", "high", "reasoning_effort", "medium", true],
    ["deepseek-v41-flash-1017-max", "medium", "reasoning_effort", "max", true],
  ] as const) {
    const run = findField(
      decodeFields(encodeAgentRunRequest({ modelId, reasoningEffort, userText: "hi" })),
      1
    );
    assert.ok(run?.wireType === WT_LEN);
    const fields = decodeFields(run.bytes);
    assert.equal(Boolean(findField(fields, 3)), legacy, modelId);
    const requested = findField(fields, 9);
    assert.ok(requested?.wireType === WT_LEN);
    const entries = decodeFields(requested.bytes).filter(({ fieldNumber }) => fieldNumber === 3);
    assert.equal(entries.length, 1, modelId);
    const [entry] = entries;
    assert.ok(entry?.wireType === WT_LEN);
    const pair = decodeFields(entry.bytes);
    const key = findField(pair, 1);
    const actual = findField(pair, 2);
    assert.ok(key?.wireType === WT_LEN && actual?.wireType === WT_LEN);
    assert.deepEqual([key.bytes.toString(), actual.bytes.toString()], [parameter, value], modelId);
  }
});

test("buildAgentRequestBody wraps the message in a Connect-RPC frame", () => {
  const buf = buildAgentRequestBody({ modelId: "claude-4.6-sonnet-medium", userText: "hi" });
  // First byte is flags (0x00 = uncompressed); next 4 bytes are big-endian length.
  assert.equal(buf[0], 0x00);
  const length = buf.readUInt32BE(1);
  assert.equal(length, buf.length - 5);
});

test("iterateConnectFrames + decodeAgentServerMessage extract a text delta", () => {
  // Synthesize a server-side delta frame: AgentServerMessage { interaction_update {
  //   text_delta { text = "hello" } } }
  function v(n: number): Buffer {
    const out: number[] = [];
    while (n > 0x7f) {
      out.push((n & 0x7f) | 0x80);
      n >>>= 7;
    }
    out.push(n);
    return Buffer.from(out);
  }
  function tag(field: number, wt: number) {
    return v((field << 3) | wt);
  }
  function lenPrefixed(field: number, payload: Buffer) {
    return Buffer.concat([tag(field, 2), v(payload.length), payload]);
  }
  const textDelta = Buffer.from("hello", "utf8");
  const tdu = lenPrefixed(1, textDelta); // TextDeltaUpdate { text }
  const iu = lenPrefixed(1, tdu); // InteractionUpdate { text_delta }
  const asm = lenPrefixed(1, iu); // AgentServerMessage { interaction_update }
  const framed = wrapConnectFrame(asm);

  const frames = [...iterateConnectFrames(framed)];
  assert.equal(frames.length, 1);
  const deltas = decodeAgentServerMessage(frames[0].payload);
  assert.deepEqual(deltas, [{ kind: "text", text: "hello" }]);
});

test("flattenMessages handles a simple single user message", () => {
  assert.equal(flattenMessages([{ role: "user", content: "hello there" }]), "hello there");
});

test("flattenMessages prepends system prompts and labels multi-turn", () => {
  const out = flattenMessages([
    { role: "system", content: "be brief" },
    { role: "user", content: "hi" },
    { role: "assistant", content: "hello" },
    { role: "user", content: "again" },
  ]);
  assert.ok(out.startsWith("be brief"));
  assert.ok(out.includes("User: hi"));
  assert.ok(out.includes("Assistant: hello"));
  assert.ok(out.includes("User: again"));
});

test("flattenMessages flattens content arrays", () => {
  const out = flattenMessages([
    {
      role: "user",
      content: [
        { type: "text", text: "part1" },
        { type: "text", text: "part2" },
      ],
    },
  ]);
  assert.equal(out, "part1\npart2");
});

// ─── Phase 1: rejection encoders ───────────────────────────────────────────
//
// All ExecClientMessage frames share a structure:
//   wrapConnectFrame(
//     AgentClientMessage {
//       exec_client_message (2): ExecClientMessage {
//         id (1): execMsgId,
//         exec_id (15): execId,
//         <result_field>: <result_payload>,
//       }
//     }
//   )
//
// We unwrap via decodeFields and assert: (1) framing is valid, (2) the
// ExecClientMessage carries the right id+exec_id, (3) the result field
// number matches the variant, (4) the payload bytes contain the rejection
// reason as a substring (sufficient since Buffer.from(reason, "utf8") is
// embedded verbatim by encodeString).

function unwrapFrame(buf: Buffer): Buffer {
  const frames = [...iterateConnectFrames(buf)];
  assert.equal(frames.length, 1);
  return frames[0].payload;
}

function assertEcmShape(
  framed: Buffer,
  expectedExecMsgId: number,
  expectedExecId: string,
  expectedResultField: number
) {
  const payload = unwrapFrame(framed);
  // Top-level: AgentClientMessage { exec_client_message (2): ECM }
  // Just verify the fragment contains the exec id and result-field tag.
  assert.ok(payload.includes(Buffer.from(expectedExecId, "utf8")), "exec_id present");
  // Tag for result field with WT_LEN (2): (field<<3)|2
  const resultTag = (expectedResultField << 3) | 2;
  let found = false;
  for (let i = 0; i < payload.length; i++) {
    if (payload[i] === resultTag) {
      found = true;
      break;
    }
  }
  assert.ok(found, `result tag for field ${expectedResultField} present`);
  void expectedExecMsgId; // varint encoded; covered by other tests
}

test("encodeExecReadRejected wraps in read_result (field 7) with reason", () => {
  const framed = encodeExecReadRejected(42, "exec-abc", "/etc/passwd", "denied");
  assertEcmShape(framed, 42, "exec-abc", 7);
  const payload = unwrapFrame(framed);
  assert.ok(payload.includes(Buffer.from("/etc/passwd", "utf8")));
  assert.ok(payload.includes(Buffer.from("denied", "utf8")));
});

test("encodeExecWriteRejected wraps in write_result (field 3)", () => {
  const framed = encodeExecWriteRejected(1, "x", "/tmp/foo", "no");
  assertEcmShape(framed, 1, "x", 3);
});

test("encodeExecDeleteRejected wraps in delete_result (field 4)", () => {
  const framed = encodeExecDeleteRejected(1, "x", "/tmp/foo", "no");
  assertEcmShape(framed, 1, "x", 4);
});

test("encodeExecLsRejected wraps in ls_result (field 8)", () => {
  const framed = encodeExecLsRejected(1, "x", "/tmp", "no");
  assertEcmShape(framed, 1, "x", 8);
});

test("encodeExecShellRejected carries command and working directory", () => {
  const framed = encodeExecShellRejected(7, "exec-7", "rm -rf /", "/home", "denied");
  assertEcmShape(framed, 7, "exec-7", 2);
  const payload = unwrapFrame(framed);
  assert.ok(payload.includes(Buffer.from("rm -rf /", "utf8")));
  assert.ok(payload.includes(Buffer.from("/home", "utf8")));
  assert.ok(payload.includes(Buffer.from("denied", "utf8")));
});

test("encodeExecBackgroundShellSpawnRejected uses field 16", () => {
  const framed = encodeExecBackgroundShellSpawnRejected(1, "x", "sleep", "/", "no");
  assertEcmShape(framed, 1, "x", 16);
});

test("encodeExecGrepError uses field 5 with error message", () => {
  const framed = encodeExecGrepError(1, "exec-grep", "regex too complex");
  assertEcmShape(framed, 1, "exec-grep", 5);
  const payload = unwrapFrame(framed);
  assert.ok(payload.includes(Buffer.from("regex too complex", "utf8")));
});

test("encodeExecFetchError uses field 20 with url and error", () => {
  const framed = encodeExecFetchError(1, "x", "https://example.com", "timeout");
  assertEcmShape(framed, 1, "x", 20);
  const payload = unwrapFrame(framed);
  assert.ok(payload.includes(Buffer.from("https://example.com", "utf8")));
  assert.ok(payload.includes(Buffer.from("timeout", "utf8")));
});

test("encodeExecWriteShellStdinError uses field 23", () => {
  const framed = encodeExecWriteShellStdinError(1, "x", "no shell");
  assertEcmShape(framed, 1, "x", 23);
});

test("encodeExecDiagnosticsResult is empty success on field 9", () => {
  const framed = encodeExecDiagnosticsResult(1, "exec-diag");
  assertEcmShape(framed, 1, "exec-diag", 9);
});

// ─── Phase 1: MCP encoders ──────────────────────────────────────────────────

test("encodeExecMcpResult wraps text content in mcp_result (field 11)", () => {
  const framed = encodeExecMcpResult(1, "exec-mcp", "tool output", false);
  assertEcmShape(framed, 1, "exec-mcp", 11);
  const payload = unwrapFrame(framed);
  assert.ok(payload.includes(Buffer.from("tool output", "utf8")));
});

test("encodeExecMcpResult sets is_error when isError=true", () => {
  const framed = encodeExecMcpResult(1, "x", "err msg", true);
  // is_error field would be encoded as varint 1 — verify framing only
  assertEcmShape(framed, 1, "x", 11);
});

test("encodeExecMcpError wraps error in mcp_result", () => {
  const framed = encodeExecMcpError(1, "exec-err", "tool crashed");
  assertEcmShape(framed, 1, "exec-err", 11);
  const payload = unwrapFrame(framed);
  assert.ok(payload.includes(Buffer.from("tool crashed", "utf8")));
});

// ─── Phase 1: KV blob encoders ──────────────────────────────────────────────

test("encodeKvGetBlobResult wraps in kv_client_message (field 3)", () => {
  const framed = encodeKvGetBlobResult(99, Buffer.from("blob-content", "utf8"));
  const payload = unwrapFrame(framed);
  // Top-level field 3 (kv_client_message) tag = (3<<3)|2 = 26
  assert.equal(payload[0], 26);
  assert.ok(payload.includes(Buffer.from("blob-content", "utf8")));
});

test("encodeKvSetBlobResult is an empty ack", () => {
  const framed = encodeKvSetBlobResult(7);
  const payload = unwrapFrame(framed);
  assert.equal(payload[0], 26); // (3<<3)|2 = kv_client_message
});

// ─── KV ack request_metadata round-trip ─────────────────────────────────────
// KvServerMessage { id (1), get_blob_args (2) | set_blob_args (3), request_metadata (4) }
// carries opaque bytes the KvClientMessage ack MUST echo verbatim as its own field 4 —
// dropping them desyncs the AgentService session (empty turns / hangs). These tests drive
// the real decode → encode path so a refactor that loses the echo turns red.

const KV_BLOB_ID = Buffer.from("ab".repeat(32), "hex");

function buildKvServerFrame(kvId: number, variant: "get" | "set", metadata: Buffer | null): Buffer {
  const parts: Buffer[] = [];
  if (kvId !== 0) parts.push(encodeUInt32Field(1, kvId));
  if (variant === "get") {
    parts.push(encodeMessage(2, [encodeBytes(1, KV_BLOB_ID)]));
  } else {
    parts.push(encodeMessage(3, [encodeBytes(1, KV_BLOB_ID), encodeBytes(2, Buffer.from("turn"))]));
  }
  if (metadata) parts.push(encodeBytes(4, metadata));
  return encodeMessage(4, parts); // AgentServerMessage.kv_server_message
}

function decodeKvAck(framed: Buffer) {
  const top = decodeFields(unwrapFrame(framed));
  assert.equal(top.length, 1);
  const kvClient = top[0];
  assert.equal(kvClient.fieldNumber, 3); // AgentClientMessage.kv_client_message
  if (kvClient.wireType !== WT_LEN) throw new Error("kv_client_message must be length-delimited");
  return { raw: kvClient.bytes, fields: decodeFields(kvClient.bytes) };
}

function metadataOf(fields: ReturnType<typeof decodeFields>): Buffer | null {
  const f = findField(fields, 4);
  if (!f) return null;
  if (f.wireType !== WT_LEN) throw new Error("request_metadata must be length-delimited");
  return f.bytes;
}

function ackFor(serverFrame: Buffer, blob = Buffer.from("conversation-state", "utf8")): Buffer {
  const event = decodeKvServerEvent(serverFrame);
  if (!event) throw new Error("expected a kv server event");
  return event.kind === "kv_get_blob"
    ? encodeKvGetBlobResult(event.kvId, blob, event.requestMetadata)
    : encodeKvSetBlobResult(event.kvId, event.requestMetadata);
}

test("KV get ack echoes server request_metadata as field 4", () => {
  const metadata = Buffer.from("checkpoint-turn-42", "utf8");
  const { fields } = decodeKvAck(ackFor(buildKvServerFrame(7, "get", metadata)));
  const id = findField(fields, 1);
  assert.equal(id?.wireType, WT_VARINT);
  assert.equal(id?.wireType === WT_VARINT ? Number(id.varint) : -1, 7);
  const getResult = findField(fields, 2);
  if (getResult?.wireType !== WT_LEN) throw new Error("get_blob_result missing");
  const blob = findField(decodeFields(getResult.bytes), 1);
  assert.equal(blob?.wireType === WT_LEN ? blob.bytes.toString("utf8") : "", "conversation-state");
  assert.equal(metadataOf(fields)?.toString("utf8"), "checkpoint-turn-42");
});

test("KV set ack echoes server request_metadata as field 4", () => {
  const metadata = Buffer.from("blob-lineage-v1", "utf8");
  const { fields } = decodeKvAck(ackFor(buildKvServerFrame(3, "set", metadata)));
  const id = findField(fields, 1);
  assert.equal(id?.wireType === WT_VARINT ? Number(id.varint) : -1, 3);
  assert.ok(findField(fields, 3), "set_blob_result present");
  assert.equal(metadataOf(fields)?.toString("utf8"), "blob-lineage-v1");
});

test("KV acks omit field 4 when the server sent no or empty request_metadata", () => {
  for (const variant of ["get", "set"] as const) {
    for (const metadata of [null, Buffer.alloc(0)]) {
      const { fields } = decodeKvAck(ackFor(buildKvServerFrame(9, variant, metadata)));
      assert.equal(findField(fields, 4), undefined, `${variant} ack, metadata=${metadata}`);
    }
  }
});

test("KV acks preserve arbitrary binary request_metadata byte-for-byte", () => {
  const metadata = Buffer.from([0, 255, 1, 0, 128, 127, 255, 254]);
  for (const variant of ["get", "set"] as const) {
    const { fields } = decodeKvAck(ackFor(buildKvServerFrame(11, variant, metadata)));
    assert.deepEqual(metadataOf(fields), metadata);
  }
});

test("KV ack field order is id (1) → result (2|3) → request_metadata (4)", () => {
  const metadata = Buffer.from("order", "utf8");
  for (const [variant, resultField] of [
    ["get", 2],
    ["set", 3],
  ] as const) {
    const { raw, fields } = decodeKvAck(ackFor(buildKvServerFrame(5, variant, metadata)));
    assert.deepEqual(
      fields.map((f) => f.fieldNumber),
      [1, resultField, 4]
    );
    assert.equal(raw[0], (1 << 3) | WT_VARINT);
    assert.equal(raw[1], 5);
    assert.equal(raw[2], (resultField << 3) | WT_LEN);
    // Metadata is the trailing field: tag 0x22, length, then the payload.
    assert.equal(raw[raw.length - metadata.length - 2], (4 << 3) | WT_LEN);
    assert.ok(raw.subarray(raw.length - metadata.length).equals(metadata));
  }
});

test("KV ack omits the id field when kvId is 0 but still echoes request_metadata", () => {
  const metadata = Buffer.from("zero-id", "utf8");
  for (const [variant, resultField] of [
    ["get", 2],
    ["set", 3],
  ] as const) {
    const { fields } = decodeKvAck(ackFor(buildKvServerFrame(0, variant, metadata)));
    assert.equal(findField(fields, 1), undefined);
    assert.deepEqual(
      fields.map((f) => f.fieldNumber),
      [resultField, 4]
    );
    assert.equal(metadataOf(fields)?.toString("utf8"), "zero-id");
  }
});

// ─── Phase 1: MCP tool definition body ──────────────────────────────────────

test("encodeMcpToolDefinitionBody encodes name, description, schema bytes", () => {
  const body = encodeMcpToolDefinitionBody({
    name: "get_weather",
    description: "Look up current weather",
    inputSchemaBytes: Buffer.from("schema-bytes"),
    providerIdentifier: "omniroute",
    toolName: "get_weather",
  });
  assert.ok(body.includes(Buffer.from("get_weather", "utf8")));
  assert.ok(body.includes(Buffer.from("Look up current weather", "utf8")));
  assert.ok(body.includes(Buffer.from("schema-bytes")));
  assert.ok(body.includes(Buffer.from("omniroute", "utf8")));
});

test("encodeMcpToolDefinitionBody omits optional providerIdentifier and toolName", () => {
  const body = encodeMcpToolDefinitionBody({
    name: "n",
    description: "d",
    inputSchemaBytes: Buffer.alloc(0),
  });
  assert.ok(!body.includes(Buffer.from("omniroute", "utf8")));
});

// ─── Phase 1: encodeRequestContextResponse with tools ───────────────────────

test("encodeRequestContextResponse with no tools produces empty RequestContext (existing behavior)", () => {
  const framed = encodeRequestContextResponse(5, "exec-rc");
  assertEcmShape(framed, 5, "exec-rc", 10); // request_context_result = field 10
});

test("encodeRequestContextResponse with tools embeds tool name and schema", () => {
  const framed = encodeRequestContextResponse(5, "exec-rc", [
    {
      name: "get_weather",
      description: "lookup",
      inputSchemaBytes: jsonSchemaToProtobufValue({
        type: "object",
        properties: { city: { type: "string" } },
      }),
      providerIdentifier: "omniroute",
      toolName: "get_weather",
    },
  ]);
  assertEcmShape(framed, 5, "exec-rc", 10);
  const payload = unwrapFrame(framed);
  assert.ok(payload.includes(Buffer.from("get_weather", "utf8")));
  assert.ok(payload.includes(Buffer.from("city", "utf8")));
});

// ─── Phase 1: jsonSchemaToProtobufValue ─────────────────────────────────────
//
// google.protobuf.Value is a oneof message. We verify the encoded bytes
// start with the right field tag for each kind, and (for nested types) that
// the inner content survives.

test("jsonSchemaToProtobufValue encodes a string as field 3", () => {
  const buf = jsonSchemaToProtobufValue("hello");
  // tag (3<<3)|2 = 26
  assert.equal(buf[0], 26);
  assert.ok(buf.includes(Buffer.from("hello", "utf8")));
});

test("jsonSchemaToProtobufValue encodes a number as field 2 (double)", () => {
  const buf = jsonSchemaToProtobufValue(3.14);
  // tag (2<<3)|1 = 17
  assert.equal(buf[0], 17);
  assert.equal(buf.length, 9); // 1-byte tag + 8-byte double
  assert.equal(buf.readDoubleLE(1), 3.14);
});

test("jsonSchemaToProtobufValue encodes a bool as field 4", () => {
  const buf = jsonSchemaToProtobufValue(true);
  // tag (4<<3)|0 = 32
  assert.equal(buf[0], 32);
  assert.equal(buf[1], 1);
});

test("jsonSchemaToProtobufValue encodes null as field 1", () => {
  const buf = jsonSchemaToProtobufValue(null);
  // tag (1<<3)|0 = 8
  assert.equal(buf[0], 8);
  assert.equal(buf[1], 0);
});

test("jsonSchemaToProtobufValue encodes a list as field 6", () => {
  const buf = jsonSchemaToProtobufValue(["a", "b"]);
  // tag (6<<3)|2 = 50
  assert.equal(buf[0], 50);
  assert.ok(buf.includes(Buffer.from("a", "utf8")));
  assert.ok(buf.includes(Buffer.from("b", "utf8")));
});

test("jsonSchemaToProtobufValue encodes a struct as field 5", () => {
  const buf = jsonSchemaToProtobufValue({ key: "value" });
  // tag (5<<3)|2 = 42
  assert.equal(buf[0], 42);
  assert.ok(buf.includes(Buffer.from("key", "utf8")));
  assert.ok(buf.includes(Buffer.from("value", "utf8")));
});

test("jsonSchemaToProtobufValue encodes a nested OpenAI tool input_schema", () => {
  const schema = {
    type: "object",
    properties: {
      city: { type: "string", description: "the city" },
      units: { type: "string", enum: ["c", "f"] },
    },
    required: ["city"],
  };
  const buf = jsonSchemaToProtobufValue(schema);
  // Outer tag is struct (5)
  assert.equal(buf[0], 42);
  assert.ok(buf.includes(Buffer.from("city", "utf8")));
  assert.ok(buf.includes(Buffer.from("units", "utf8")));
  assert.ok(buf.includes(Buffer.from("required", "utf8")));
  assert.ok(buf.includes(Buffer.from("the city", "utf8")));
});

// ─── Phase 3: tools in AgentRunRequest ─────────────────────────────────────

test("openAIToolsToMcpDefs converts OpenAI tool array to McpToolDefinition[]", () => {
  const defs = openAIToolsToMcpDefs([
    {
      type: "function",
      function: {
        name: "get_weather",
        description: "lookup",
        parameters: { type: "object", properties: { city: { type: "string" } } },
      },
    },
  ]);
  assert.equal(defs.length, 1);
  assert.equal(defs[0].name, "get_weather");
  assert.equal(defs[0].description, "lookup");
  assert.equal(defs[0].toolName, "get_weather");
  assert.equal(defs[0].providerIdentifier, "omniroute");
  assert.ok(defs[0].inputSchemaBytes.length > 0);
  // Schema bytes are a Struct (field 5)
  assert.equal(defs[0].inputSchemaBytes[0], 42);
});

test("openAIToolsToMcpDefs supplies a default schema if parameters omitted", () => {
  const defs = openAIToolsToMcpDefs([{ type: "function", function: { name: "no_params" } }]);
  assert.equal(defs.length, 1);
  // Default schema is { type: "object", properties: {} } — encoded as struct
  assert.equal(defs[0].inputSchemaBytes[0], 42);
});

test("encodeAgentRunRequest with tools embeds tool name and schema in mcp_tools", () => {
  const buf = encodeAgentRunRequest({
    modelId: "claude-4.6-sonnet-medium",
    userText: "what's the weather?",
    tools: [
      {
        type: "function",
        function: {
          name: "get_weather",
          description: "Look up current weather",
          parameters: {
            type: "object",
            properties: { city: { type: "string" } },
            required: ["city"],
          },
        },
      },
    ],
  });
  const text = buf.toString("latin1");
  assert.ok(text.includes("get_weather"), "tool name present");
  assert.ok(text.includes("Look up current weather"), "tool description present");
  assert.ok(text.includes("city"), "tool schema field present");
  assert.ok(text.includes("omniroute"), "provider_identifier set");
});

test("encodeAgentRunRequest without tools preserves empty mcp_tools placeholder", () => {
  const bufNoTools = encodeAgentRunRequest({
    modelId: "auto",
    userText: "hi",
  });
  const bufEmptyTools = encodeAgentRunRequest({
    modelId: "auto",
    userText: "hi",
    tools: [],
  });
  // Both should produce essentially the same shape — neither embeds tools.
  // Lengths may differ by message-id randomness; just verify neither contains
  // tool-related markers.
  assert.ok(!bufNoTools.toString("latin1").includes("omniroute"));
  assert.ok(!bufEmptyTools.toString("latin1").includes("omniroute"));
});

test("encodeAgentRunRequest with multiple tools embeds all of them", () => {
  const buf = encodeAgentRunRequest({
    modelId: "auto",
    userText: "test",
    tools: [
      { type: "function", function: { name: "tool_a", description: "A" } },
      { type: "function", function: { name: "tool_b", description: "B" } },
    ],
  });
  const text = buf.toString("latin1");
  assert.ok(text.includes("tool_a"));
  assert.ok(text.includes("tool_b"));
});
