import assert from "node:assert/strict";
import test from "node:test";

import { handleComboChat } from "../../open-sse/services/combo.ts";
import type { ComboLike, HandleComboChatOptions } from "../../open-sse/services/combo/types.ts";
import { setModelCapabilityOverride } from "../../src/lib/db/modelCapabilityOverrides.ts";

const noop = () => undefined;
const log = { info: noop, warn: noop, debug: noop, error: noop };
const request = { messages: [{ role: "user", content: "Check the inventory." }] };
const callerTools = {
  ...request,
  tools: [{ type: "function", function: { name: "lookup_inventory" } }],
};
const planner = { kind: "model", id: "planner-main", model: "openai/o3-mini" };
const executor = { kind: "model", id: "executor-main", model: "openai/o4-mini" };

function combo(
  name: string,
  models: ComboLike["models"],
  plannerIds: string[],
  executorIds = [executor.id],
  reasoning?: { mode: "explicit"; effort: string },
  reviewerIds?: string[]
): ComboLike {
  return {
    name,
    strategy: "pipeline",
    models,
    config: {
      maxRetries: 0,
      agenticOrchestration: {
        version: 2,
        enabled: true,
        roles: {
          planner: { targetStepIds: plannerIds, ...(reasoning && { reasoning }) },
          executor: { targetStepIds: executorIds },
          ...(reviewerIds && { reviewer: { targetStepIds: reviewerIds } }),
        },
      },
    },
  };
}

function answer(content: string): Response {
  return Response.json({
    choices: [{ index: 0, message: { role: "assistant", content }, finish_reason: "stop" }],
  });
}

function dispatch(
  route: ComboLike,
  callback: HandleComboChatOptions["handleSingleModel"],
  options: Partial<HandleComboChatOptions> = {}
): Promise<Response> {
  return handleComboChat({
    body: request,
    combo: route,
    allCombos: [route],
    handleSingleModel: callback,
    isModelAvailable: async () => true,
    log,
    ...options,
  });
}

test("a hidden planner uses its own backup, and an unavailable planner never promotes the executor", async () => {
  const backup = { kind: "model", id: "planner-backup", model: "openai/gpt-4o-mini" };
  const route = combo(
    "orchestration-hidden-planner",
    [planner, executor, backup],
    [planner.id, backup.id]
  );
  const calls: string[] = [];
  const invoke: HandleComboChatOptions["handleSingleModel"] = async (_body, model) => {
    calls.push(model);
    return answer("Inventory verified.");
  };

  const hidden = await dispatch(route, invoke, {
    hiddenModelsByProvider: new Map([["openai", new Set(["o3-mini"])]]),
  });
  assert.equal(hidden.status, 200);
  assert.deepEqual(calls, [backup.model]);
  await hidden.body?.cancel();

  calls.length = 0;
  const unavailable = await dispatch(route, invoke, {
    isModelAvailable: async (model) => model === executor.model,
  });
  assert.equal(unavailable.status, 503);
  assert.deepEqual(calls, []);
  assert.match(
    await unavailable.text(),
    /orchestration_target_unavailable|orchestration_role_unavailable/
  );
});

test("a fallback without compatible explicit reasoning effort is skipped before dispatch", async () => {
  const unsupported = { kind: "model", id: "planner-low", model: "openai/gpt-4.1-mini" };
  const supported = { kind: "model", id: "planner-high", model: "openai/gpt-5-mini" };
  assert.ok(setModelCapabilityOverride(planner.model, "reasoning_efforts", ["high"]));
  assert.ok(setModelCapabilityOverride(unsupported.model, "reasoning_efforts", ["low"]));
  assert.ok(setModelCapabilityOverride(supported.model, "reasoning_efforts", ["high"]));
  const route = combo(
    "orchestration-effort-fallback",
    [planner, executor, unsupported, supported],
    [planner.id, unsupported.id, supported.id],
    [executor.id],
    { mode: "explicit", effort: "high" }
  );
  const calls: Array<{ model: string; effort: unknown; inherited: unknown }> = [];
  const warnings: string[] = [];
  const response = await dispatch(
    route,
    async (body, model) => {
      calls.push({ model, effort: body.reasoning_effort, inherited: body.thinking });
      return model === planner.model ? new Response("Busy", { status: 503 }) : answer("Verified.");
    },
    {
      body: { ...request, reasoning_effort: "low", thinking: { budget_tokens: 100 } },
      log: {
        ...log,
        warn: (_tag, message) => {
          warnings.push(String(message));
        },
      },
    }
  );
  assert.equal(response.status, 200);
  assert.deepEqual(calls, [
    { model: planner.model, effort: "high", inherited: undefined },
    { model: supported.model, effort: "high", inherited: undefined },
  ]);
  assert.ok(warnings.some((message) => message.includes("unsupported_effort")));
  await response.body?.cancel();
});

test("a referenced ordinary Combo retains its own round-robin strategy inside a planner role", async () => {
  const child: ComboLike = {
    name: "orchestration-nested-round-robin",
    strategy: "round-robin",
    models: ["openai/gpt-4o-mini", "openai/gpt-4.1-mini"],
    config: { maxRetries: 0 },
  };
  const reference = { kind: "combo-ref", id: "planner-ref", comboName: child.name };
  const route = combo("orchestration-opaque-parent", [reference, executor], [reference.id]);
  const calls: Array<{ model: string; strategy: string | null | undefined }> = [];
  for (let turn = 0; turn < 2; turn++) {
    const response = await dispatch(
      route,
      async (_body, model, target) => {
        const strategy =
          target && "effectiveComboStrategy" in target ? target.effectiveComboStrategy : undefined;
        calls.push({ model, strategy });
        return answer("Verified.");
      },
      { allCombos: [route, child] }
    );
    assert.equal(response.status, 200);
    await response.body?.cancel();
  }
  assert.deepEqual(calls, [
    { model: "openai/gpt-4o-mini", strategy: "round-robin" },
    { model: "openai/gpt-4.1-mini", strategy: "round-robin" },
  ]);
});

test("a failed tool stream never publishes partial arguments or starts a replacement executor", async () => {
  const backup = { kind: "model", id: "executor-backup", model: "openai/gpt-4o-mini" };
  const route = combo(
    "orchestration-interrupted-tool-stream",
    [planner, executor, backup],
    [planner.id],
    [executor.id, backup.id]
  );
  const calls: string[] = [];
  const response = await dispatch(
    route,
    async (_body, model) => {
      calls.push(model);
      if (model === planner.model)
        return answer(JSON.stringify({ action: "execute", instructions: "Check inventory." }));
      if (model !== executor.model) return answer("Unexpected fallback.");
      const fragment =
        'data: {"choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"id":"call_interrupted","type":"function","function":{"name":"lookup_inventory","arguments":"{"}}]}}]}';
      const failure =
        'data: {"error":{"message":"The upstream stream stopped","type":"upstream_error","code":"stream_error"}}';
      return new Response(`${fragment}\n\n${failure}\n\n`, {
        headers: { "content-type": "text/event-stream" },
      });
    },
    { body: { ...callerTools, stream: true } }
  );
  assert.equal(response.status, 502);
  const failure = await response.text();
  assert.match(failure, /orchestration_upstream_stream_failed/);
  assert.doesNotMatch(failure, /call_interrupted/);
  assert.deepEqual(calls, [planner.model, executor.model]);
});

const imageRequest = {
  messages: [
    {
      role: "user",
      content: [{ type: "image_url", image_url: { url: "data:image/png;base64,AA==" } }],
    },
  ],
};
const textOnly = "openai/gpt-4.1-mini";
const visionA = "openai/gpt-4o-mini";
const visionB = "openai/gpt-4o";

function setVisionFixtures() {
  assert.ok(setModelCapabilityOverride(textOnly, "vision", false));
  assert.ok(setModelCapabilityOverride(visionA, "vision", true));
  assert.ok(setModelCapabilityOverride(visionB, "vision", true));
}

function roleReference(child: ComboLike) {
  return { kind: "combo-ref", id: "planner-ref", comboName: child.name } as const;
}

function dispatchVisionRoute(
  route: ComboLike,
  choices: ComboLike[],
  callback: HandleComboChatOptions["handleSingleModel"]
) {
  return dispatch(route, callback, { body: imageRequest, allCombos: [route, ...choices] });
}

test("a referenced priority Combo applies its vision fallback to the same eligible models as direct dispatch", async () => {
  setVisionFixtures();
  const child: ComboLike = {
    name: "orchestration-mixed-vision-priority",
    strategy: "priority",
    models: [textOnly, visionA, visionB],
    config: { maxRetries: 0 },
  };
  const reference = roleReference(child);
  const route = combo("orchestration-image-planner", [reference, executor], [reference.id]);
  const calls: string[] = [];
  const invoke: HandleComboChatOptions["handleSingleModel"] = async (_body, model) => {
    calls.push(model);
    return answer("Verified.");
  };
  const direct = await dispatchVisionRoute(child, [], invoke);
  assert.equal(direct.status, 200);
  assert.deepEqual(calls.splice(0), [visionA]);
  await direct.body?.cancel();

  const throughRole = await dispatchVisionRoute(route, [child], invoke);
  assert.equal(throughRole.status, 200);
  assert.deepEqual(calls.splice(0), [visionA]);
  await throughRole.body?.cancel();

  const fallback = await dispatch(route, invoke, {
    body: imageRequest,
    allCombos: [route, child],
    isModelAvailable: async (model) => model !== visionA,
  });
  assert.equal(fallback.status, 200);
  assert.deepEqual(calls, [visionB]);
  await fallback.body?.cancel();
});

test("a referenced round-robin Combo rotates only among eligible vision leaves", async () => {
  setVisionFixtures();
  const child: ComboLike = {
    name: "orchestration-mixed-vision-round-robin",
    strategy: "round-robin",
    models: [textOnly, visionA, visionB],
    config: { maxRetries: 0, disableSessionStickiness: true },
  };
  const reference = roleReference(child);
  const route = combo(
    "orchestration-image-rotating-planner",
    [reference, executor],
    [reference.id]
  );
  const calls: string[] = [];
  for (let turn = 0; turn < 3; turn++) {
    const response = await dispatchVisionRoute(route, [child], async (_body, model) => {
      calls.push(model);
      return answer("Verified.");
    });
    assert.equal(response.status, 200);
    await response.body?.cancel();
  }
  assert.deepEqual(calls, [visionA, visionB, visionA]);
});

test("all-incompatible choice targets and an incompatible required pipeline stage refuse before dispatch", async () => {
  setVisionFixtures();
  for (const [strategy, models] of [
    ["priority", [textOnly]],
    ["pipeline", [visionA, textOnly]],
  ] as const) {
    const child: ComboLike = {
      name: `orchestration-incompatible-${strategy}`,
      strategy,
      models: [...models],
      config: { maxRetries: 0 },
    };
    const reference = roleReference(child);
    const route = combo(`orchestration-blocked-${strategy}`, [reference, executor], [reference.id]);
    const calls: string[] = [];
    const response = await dispatchVisionRoute(route, [child], async (_body, model) => {
      calls.push(model);
      return answer("Unexpected incompatible send.");
    });
    assert.equal(response.status, 413);
    assert.match(await response.text(), /orchestration_target_compatibility/);
    assert.deepEqual(calls, []);
  }
});

test("a fusion role preserves its media filtering but requires every remaining panel member to support explicit effort", async () => {
  setVisionFixtures();
  assert.ok(setModelCapabilityOverride(visionA, "reasoning_efforts", ["high"]));
  assert.ok(setModelCapabilityOverride(visionB, "reasoning_efforts", ["low"]));
  const child: ComboLike = {
    name: "orchestration-required-fusion-effort",
    strategy: "fusion",
    models: [visionA, visionB, textOnly],
    config: { maxRetries: 0 },
  };
  const reference = roleReference(child);
  const route = combo(
    "orchestration-fusion-effort-parent",
    [reference, executor],
    [reference.id],
    [executor.id],
    { mode: "explicit", effort: "high" }
  );
  const calls: string[] = [];
  const response = await dispatchVisionRoute(route, [child], async (_body, model) => {
    calls.push(model);
    return answer("Verified.");
  });
  assert.equal(response.status, 413);
  assert.match(await response.text(), /orchestration_target_compatibility/);
  assert.deepEqual(calls, []);
});

test("a referenced executor emits tools and its explicit effort only on a compatible leaf", async () => {
  const valid = "openai/gpt-5-mini";
  const noTools = "openai/gpt-4.1-mini";
  const noEffort = "openai/gpt-4o-mini";
  assert.ok(setModelCapabilityOverride(valid, "tool_calling", true));
  assert.ok(setModelCapabilityOverride(valid, "reasoning_efforts", ["high"]));
  assert.ok(setModelCapabilityOverride(noTools, "tool_calling", false));
  assert.ok(setModelCapabilityOverride(noTools, "reasoning_efforts", ["high"]));
  assert.ok(setModelCapabilityOverride(noEffort, "tool_calling", true));
  assert.ok(setModelCapabilityOverride(noEffort, "reasoning_efforts", ["low"]));
  const child: ComboLike = {
    name: "orchestration-constrained-executor-choice",
    strategy: "priority",
    models: [noTools, noEffort, valid],
    config: { maxRetries: 0 },
  };
  const reference = { kind: "combo-ref", id: "executor-ref", comboName: child.name };
  const route: ComboLike = {
    name: "orchestration-executor-tool-effort-parent",
    strategy: "pipeline",
    models: [planner, reference],
    config: {
      agenticOrchestration: {
        version: 2,
        enabled: true,
        roles: {
          planner: { targetStepIds: [planner.id] },
          executor: {
            targetStepIds: [reference.id],
            reasoning: { mode: "explicit", effort: "high" },
          },
        },
      },
    },
  };
  const calls: string[] = [];
  const response = await dispatch(
    route,
    async (body, model) => {
      calls.push(model);
      if (calls.length === 1)
        return answer(JSON.stringify({ action: "execute", instructions: "Check inventory." }));
      if (model === valid) {
        assert.equal(body.reasoning_effort, "high");
        assert.deepEqual(body.tools, callerTools.tools);
      }
      return answer("Verified.");
    },
    { body: callerTools, allCombos: [route, child] }
  );
  assert.equal(response.status, 200);
  assert.deepEqual(calls, [planner.model, valid, planner.model]);
  await response.body?.cancel();
});

test("an opaque choice skips an incompatible multi-member child without invoking part of it", async () => {
  setVisionFixtures();
  const pipeline: ComboLike = {
    name: "orchestration-opaque-required-vision-stages",
    strategy: "pipeline",
    models: [visionA, textOnly],
    config: { maxRetries: 0 },
  };
  const child: ComboLike = {
    name: "orchestration-opaque-vision-choice",
    strategy: "priority",
    models: [roleReference(pipeline), visionB],
    config: { maxRetries: 0, nestedComboMode: "execute" },
  };
  const reference = roleReference(child);
  const route = combo("orchestration-opaque-vision-parent", [reference, executor], [reference.id]);
  const calls: string[] = [];
  const response = await dispatchVisionRoute(route, [child, pipeline], async (_body, model) => {
    calls.push(model);
    return answer("Verified.");
  });
  assert.equal(response.status, 200);
  assert.deepEqual(calls, [visionB]);
  await response.body?.cancel();
});

test("legacy planning keeps the remaining reference leaves ahead of later executors", async () => {
  const child: ComboLike = {
    name: "legacy-planner-chain",
    strategy: "priority",
    models: [planner, executor],
  };
  const last = "openai/gpt-4o-mini";
  const route: ComboLike = {
    name: "legacy-agentic",
    strategy: "pipeline",
    models: [roleReference(child), last],
    config: { agenticOrchestration: { enabled: true } },
  };
  const calls: string[] = [];
  const result = await dispatch(
    route,
    async (_body, model) => {
      calls.push(model);
      if (model === planner.model) return answer("OMNIROUTE_ROUTE: TOOLS\nCheck the inventory.");
      return model === executor.model ? new Response("Busy", { status: 503 }) : answer("Done.");
    },
    { body: callerTools, allCombos: [route, child] }
  );
  assert.equal(result.status, 200);
  assert.deepEqual(calls, [planner.model, executor.model, last]);
  await result.body?.cancel();
});

const backupPlanner = { kind: "model", id: "plan-backup", model: "openai/gpt-4o-mini" };
const backupExecutor = { kind: "model", id: "run-backup", model: "openai/gpt-5-mini" };
const requiredBody = {
  ...callerTools,
  tool_choice: { type: "function", function: { name: "lookup_inventory" } },
};
const executePlan = JSON.stringify({ action: "execute", instructions: "Check inventory." });

function inventoryTurn(name = "lookup_inventory") {
  const call = { type: "function", id: "call_inventory", function: { name, arguments: "{}" } };
  return Response.json({
    choices: [{ message: { tool_calls: [call] }, finish_reason: "tool_calls" }],
  });
}

test("repair the planner once, then validate each backup without replaying failed roles", async () => {
  assert.ok(setModelCapabilityOverride(backupExecutor.model, "tool_calling", true));
  const route = combo(
    "orchestration-repair-and-fallback",
    [planner, backupPlanner, executor, backupExecutor],
    [planner.id, backupPlanner.id],
    [executor.id, backupExecutor.id]
  );
  const calls: string[] = [];
  const response = await dispatch(
    route,
    async (body, model) => {
      calls.push(model);
      if (model === planner.model) return answer("Not a plan.");
      if (model === backupPlanner.model) {
        assert.doesNotMatch(JSON.stringify(body.messages), /Follow the JSON format exactly/);
        return answer(executePlan);
      }
      assert.deepEqual(body.tool_choice, requiredBody.tool_choice);
      return model === executor.model ? answer("No call.") : inventoryTurn();
    },
    { body: requiredBody }
  );
  assert.equal(response.status, 200);
  assert.deepEqual(calls, [
    planner.model,
    planner.model,
    backupPlanner.model,
    executor.model,
    backupExecutor.model,
  ]);
  assert.match(await response.text(), /call_inventory/);
});

test("an invalid planner backup repairs in place without retrying the unavailable primary", async () => {
  const route = combo(
    "orchestration-repair-backup",
    [planner, backupPlanner, executor],
    [planner.id, backupPlanner.id]
  );
  const calls: string[] = [];
  const response = await dispatch(
    route,
    async (_body, model) => {
      calls.push(model);
      if (model === planner.model) return new Response("Busy", { status: 503 });
      if (model === backupPlanner.model)
        return answer(calls.length === 2 ? "No decision." : executePlan);
      return inventoryTurn();
    },
    { body: requiredBody }
  );
  assert.equal(response.status, 200);
  assert.deepEqual(calls, [
    planner.model,
    backupPlanner.model,
    backupPlanner.model,
    executor.model,
  ]);
  await response.body?.cancel();
});

test("an invalid verdict can use another reviewer without rebuilding the candidate", async () => {
  const route = combo(
    "orchestration-review-backup",
    [planner, executor, backupPlanner, backupExecutor],
    [planner.id],
    [executor.id],
    undefined,
    [backupPlanner.id, backupExecutor.id]
  );
  const calls: string[] = [];
  const response = await dispatch(route, async (body, model) => {
    calls.push(model);
    if (model === planner.model) return answer("Inventory checked.");
    assert.match(JSON.stringify(body.messages), /Inventory checked/);
    return answer(
      model === backupPlanner.model
        ? "Looks fine"
        : JSON.stringify({ verdict: "approve", reason: "" })
    );
  });
  assert.equal(response.status, 200);
  assert.deepEqual(calls, [planner.model, backupPlanner.model, backupExecutor.model]);
  assert.match(await response.text(), /Inventory checked/);
});

test("required-tool fallback stops on refusals, truncated output, and wrong actions", async () => {
  const route = combo(
    "orchestration-no-replay",
    [planner, executor, backupExecutor],
    [planner.id],
    [executor.id, backupExecutor.id]
  );
  for (const result of [
    inventoryTurn("wrong_tool"),
    Response.json({
      choices: [{ message: { content: "Blocked", refusal: "Denied" }, finish_reason: "stop" }],
    }),
    Response.json({
      choices: [{ message: { content: "Blocked" }, finish_reason: "content_filter" }],
    }),
    Response.json({ choices: [{ message: { content: "Partial" }, finish_reason: "length" }] }),
    Response.json({
      choices: [
        { message: { content: "Action", function_call: { name: "wrong_tool", arguments: "{}" } } },
      ],
    }),
  ]) {
    const calls: string[] = [];
    const response = await dispatch(
      route,
      async (_body, model) => {
        calls.push(model);
        if (model === planner.model) return answer(executePlan);
        return model === executor.model ? result : inventoryTurn();
      },
      { body: requiredBody }
    );
    assert.equal(response.status, 422);
    assert.deepEqual(calls, [planner.model, executor.model]);
    await response.body?.cancel();
  }
});

test("Gemini ANY restricts executor declarations and rejects calls outside the allowed set", async () => {
  const route = combo("orchestration-gemini-subset", [planner, executor], [planner.id]);
  const tools = ["read", "count", "other"].map((name) => ({
    type: "function",
    function: { name },
  }));
  const calls: string[] = [];
  const response = await dispatch(
    route,
    async (body, model) => {
      calls.push(model);
      if (model === planner.model) return answer(executePlan);
      assert.deepEqual(body.tools, tools.slice(0, 2));
      assert.equal(body.tool_choice, "required");
      return inventoryTurn("other");
    },
    {
      body: { ...request, tools },
      orchestrationToolHistory: () => ({
        contents: [],
        toolConfig: {
          functionCallingConfig: { mode: "ANY", allowedFunctionNames: ["read", "count"] },
        },
      }),
    }
  );
  assert.equal(response.status, 422);
  assert.deepEqual(calls, [planner.model, executor.model]);
  await response.body?.cancel();
});

test("named legacy and custom Chat actions remain native on successful dispatch", async () => {
  const route = combo("orchestration-native-actions", [planner, executor], [planner.id]);
  for (const message of [
    { function_call: { name: "lookup_inventory", arguments: "{}" } },
    {
      tool_calls: [
        { id: "custom", type: "custom", custom: { name: "lookup_inventory", input: "blue" } },
      ],
    },
  ]) {
    const reply = { choices: [{ message }] };
    const result = await dispatch(
      route,
      async (_body, model) =>
        model === planner.model ? answer(executePlan) : Response.json(reply),
      { body: requiredBody }
    );
    assert.equal(result.status, 200);
    assert.deepEqual(await result.json(), reply);
  }
});
