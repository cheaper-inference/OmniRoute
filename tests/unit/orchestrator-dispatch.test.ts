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
  reasoning?: { mode: "explicit"; effort: string }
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
          warnings.push(message);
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
