import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";
import type { SharedOrchestrationPolicy } from "../../open-sse/services/orchestrationTaskBudget.ts";

const harness = await createChatPipelineHarness("claude-orchestration-profiles");
const { POST: messages } = await import("../../src/app/api/v1/messages/route.ts");
const { compileOrchestrationProfile, readOrchestrationPlanSource } =
  await import("../../src/lib/combos/orchestrationProfilePlan.ts");
const {
  bindOrchestrationSession,
  findOrchestrationPromptBinding,
  saveOrchestrationProfileRevision,
} = await import("../../src/lib/db/orchestrationProfiles.ts");
const { readOwnedOrchestrationTaskBudget, cancelOwnedOrchestrationTask } =
  await import("../../src/lib/db/orchestrationTasks.ts");
const { setModelCapabilityOverride } = await import("../../src/lib/db/modelCapabilityOverrides.ts");

const { registerHook, unregisterHook } = await import("../../src/lib/middleware/registry.ts");
const { HookPriority } = await import("../../src/lib/middleware/types.ts");

const MODEL = "openai/o3-mini";
const SESSION = "session-Case-Matters";
const PROMPT = "f8dbd3ad-e730-4acd-a6b8-51cc1df49011";
const NEXT_PROMPT = "f8dbd3ad-e730-4acd-a6b8-51cc1df49012";
const roles = ["planner", "executor", "reviewer"] as const;
type Role = (typeof roles)[number];

const route = (role: Role) => `profile-fixture-${role}`;
const alias = (role: Role) => `combo/${route(role)}`;

async function seedNative(budget: SharedOrchestrationPolicy) {
  const key = await harness.seedApiKey();
  assert.ok(key.key);
  const metadata = await harness.apiKeysDb.getApiKeyMetadata(key.key);
  assert.ok(metadata);
  let baseComboId = "";
  for (const role of roles) {
    const connection = await harness.seedConnection("openai", {
      name: `Fixture ${role}`,
      apiKey: `fixture-${role}`,
    });
    const combo = await harness.combosDb.createCombo({
      name: route(role),
      strategy: "priority",
      models: [
        { kind: "model", id: `step-${role}`, model: MODEL, connectionId: String(connection.id) },
      ],
    });
    if (role === "planner") baseComboId = String(combo.id);
  }
  const owner = { principalId: key.id };
  const compiled = await compileOrchestrationProfile(
    { token: key.key, metadata },
    await readOrchestrationPlanSource(),
    {
      baseComboId,
      ownerMode: "native",
      nativeRoleAliases: {
        planner: alias("planner"),
        executor: alias("executor"),
        reviewer: alias("reviewer"),
      },
      childRouting: { mode: "explicit-role-aliases" },
      budget,
    }
  );
  const profile = saveOrchestrationProfileRevision(owner, 0, compiled);
  assert.equal(bindOrchestrationSession(owner, SESSION, profile.profileId).status, "pending");
  return { key: key.key, owner, profile, compiled };
}

function observeUpstream(reply: (key: string | null) => string = () => "Completed") {
  const wires: Array<{ key: string | null; model: string; effort: string | undefined }> = [];
  globalThis.fetch = async (url, init) => {
    assert.equal(new URL(String(url)).hostname, "api.openai.com");
    assert.equal(typeof init?.body, "string");
    const body = JSON.parse(init.body as string) as { model: string; reasoning_effort?: string };
    const key = new Headers(init?.headers).get("authorization");
    wires.push({ key, model: body.model, effort: body.reasoning_effort });
    return harness.buildOpenAIResponse(reply(key), body.model);
  };
  return wires;
}

function send(
  apiKey: string,
  model: string,
  input: {
    prompt?: string | null;
    agent?: string;
    parent?: string;
    effort?: string;
    session?: string;
    tools?: boolean;
    messages?: unknown[];
    requestClass?: "main" | "subagent" | "compaction";
  } = {}
) {
  const { prompt = PROMPT, agent, effort = "high", session = SESSION } = input;
  const headers: Record<string, string> = {
    "x-claude-code-session-id": session,
    "x-claude-code-request-class": input.requestClass ?? (agent ? "subagent" : "main"),
    "anthropic-version": "2023-06-01",
  };
  if (prompt !== null) headers["X-Claude-Code-Prompt-Id"] = prompt;
  if (agent) headers["x-claude-code-agent-id"] = agent;
  if (input.parent) headers["x-claude-code-parent-agent-id"] = input.parent;
  return messages(
    harness.buildRequest({
      url: "http://localhost/v1/messages",
      authKey: apiKey,
      headers,
      body: {
        model,
        stream: false,
        max_tokens: 600,
        messages: input.messages ?? [{ role: "user", content: "Return a short status." }],
        output_config: { effort },
        ...(input.tools && {
          tools: [{ name: "fixture_read", input_schema: { type: "object", properties: {} } }],
        }),
      },
    })
  );
}

async function expectHttp(response: Response, status: number) {
  const body = await response.json();
  assert.equal(response.status, status, JSON.stringify(body));
  return body;
}

test.beforeEach(async () => {
  await harness.resetStorage();
  harness.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  assert.ok(setModelCapabilityOverride(MODEL, "reasoning_efforts", ["low", "medium", "high"]));
});

test.after(() => harness.cleanup());

test("native leaf roles preserve three pins and serialize independent effort on one model", async () => {
  const { key, owner, profile } = await seedNative({ mode: "off" });
  const wires = observeUpstream();
  await expectHttp(await send(key, alias("planner")), 200);
  await expectHttp(
    await send(key, alias("executor"), { agent: "Worker-A", effort: "medium" }),
    200
  );
  await expectHttp(await send(key, alias("reviewer"), { agent: "Reviewer-B" }), 200);
  assert.deepEqual(wires, [
    { key: "Bearer fixture-planner", model: "o3-mini", effort: "high" },
    { key: "Bearer fixture-executor", model: "o3-mini", effort: "medium" },
    { key: "Bearer fixture-reviewer", model: "o3-mini", effort: "high" },
  ]);
  const bound = findOrchestrationPromptBinding(owner, SESSION, PROMPT);
  assert.equal(bound?.profile.profileId, profile.profileId);
  assert.equal(readOwnedOrchestrationTaskBudget(owner.principalId, bound!.bindingId), null);
});

test("a pre-request hook cannot silently change a pinned native role", async (t) => {
  const { key } = await seedNative({ mode: "off" });
  const wires = observeUpstream();
  const name = "fixture-redirect-pinned-role";
  const now = new Date().toISOString();
  registerHook(
    {
      name,
      description: "Redirect to a different valid role alias",
      priority: HookPriority.NORMAL,
      scope: { type: "global" },
      enabled: true,
      code: "",
      createdAt: now,
      updatedAt: now,
      runCount: 0,
    },
    () => ({ model: alias("executor") })
  );
  t.after(() => {
    unregisterHook(name);
  });

  const response = await expectHttp(await send(key, alias("planner")), 422);
  assert.equal(response.error.code, "orchestration_profile_route_conflict");
  assert.equal(wires.length, 0);
});

test("a budget bound by a child follows the prompt across leaf and ordinary-model requests", async () => {
  const { key, owner, profile, compiled } = await seedNative({
    mode: "native-prompt-enforcement",
    maxUpstreamCalls: 1,
    maxConcurrentAttempts: 1,
  });
  const wires = observeUpstream();
  const uncorrelated = await expectHttp(await send(key, alias("planner"), { prompt: null }), 400);
  assert.equal(uncorrelated.error.code, "shared_orchestration_correlation_required");
  await expectHttp(await send(key, alias("planner"), { session: SESSION.toLowerCase() }), 400);
  assert.deepEqual(wires, []);
  await expectHttp(await send(key, alias("executor"), { agent: "Child", effort: "medium" }), 200);
  const bound = findOrchestrationPromptBinding(owner, SESSION, PROMPT);
  assert.ok(bound);
  assert.equal(
    readOwnedOrchestrationTaskBudget(owner.principalId, bound.bindingId)?.attemptsConsumed,
    1
  );
  saveOrchestrationProfileRevision(
    owner,
    profile.revision,
    {
      ...compiled,
      budget: { mode: "native-prompt-enforcement", maxUpstreamCalls: 3 },
    },
    profile.profileId
  );
  const capped = await expectHttp(await send(key, MODEL), 429);
  assert.equal(capped.error.code, "shared_orchestration_call_limit");
  await expectHttp(await send(key, MODEL, { requestClass: "compaction", agent: "Child" }), 429);
  assert.equal(findOrchestrationPromptBinding(owner, SESSION, PROMPT)?.profile.revision, 1);
  await expectHttp(
    await send(key, alias("reviewer"), { prompt: NEXT_PROMPT, agent: "Reviewer" }),
    200
  );
  assert.deepEqual(
    wires.map((wire) => wire.key),
    ["Bearer fixture-executor", "Bearer fixture-reviewer"]
  );
  const next = findOrchestrationPromptBinding(owner, SESSION, NEXT_PROMPT);
  assert.equal(next?.profile.revision, 2);
  assert.ok(cancelOwnedOrchestrationTask(owner.principalId, next!.bindingId));
  const cancelled = await expectHttp(
    await send(key, alias("planner"), { prompt: NEXT_PROMPT }),
    499
  );
  assert.equal(cancelled.error.code, "shared_orchestration_cancelled");
  assert.equal(wires.length, 2);
});

test("gateway roles use independent pins and efforts under one prompt allowance", async () => {
  const name = "profile-fixture-gateway";
  const models = [];
  for (const role of roles) {
    const connection = await harness.seedConnection("openai", {
      name: `Gateway ${role}`,
      apiKey: `gateway-${role}`,
    });
    models.push({
      kind: "model",
      id: `step-${role}`,
      model: MODEL,
      connectionId: String(connection.id),
    });
  }
  const key = await harness.seedApiKey({
    allowedConnections: models.map(({ connectionId }) => connectionId),
  });
  assert.ok(key.key);
  const metadata = await harness.apiKeysDb.getApiKeyMetadata(key.key);
  assert.ok(metadata);
  const combo = await harness.combosDb.createCombo({
    name,
    strategy: "pipeline",
    models,
    config: {
      agenticOrchestration: {
        version: 2,
        enabled: true,
        review: { maxRevisions: 0 },
        roles: {
          planner: { targetStepIds: ["step-planner"] },
          executor: { targetStepIds: ["step-executor"] },
          reviewer: { targetStepIds: ["step-reviewer"] },
        },
      },
    },
  });
  const choices = (role: Role, reasoningEffort: string) => ({
    primaryStepId: `step-${role}`,
    fallbackStepIds: [],
    reasoningMode: "explicit" as const,
    reasoningEffort,
  });
  const compiled = await compileOrchestrationProfile(
    { token: key.key, metadata },
    await readOrchestrationPlanSource(),
    {
      baseComboId: String(combo.id),
      ownerMode: "gateway",
      nativeRoleAliases: {},
      childRouting: { mode: "inherit-requested-route" },
      budget: { mode: "native-prompt-enforcement", maxUpstreamCalls: 4 },
      roles: {
        planner: choices("planner", "high"),
        executor: choices("executor", "medium"),
        reviewer: choices("reviewer", "high"),
      },
    }
  );
  const owner = { principalId: key.id };
  const profile = saveOrchestrationProfileRevision(owner, 0, compiled);
  bindOrchestrationSession(owner, SESSION, profile.profileId);
  let plannerCalls = 0;
  const wires = observeUpstream((auth) => {
    if (auth === "Bearer gateway-planner") {
      plannerCalls += 1;
      return plannerCalls === 1
        ? JSON.stringify({ action: "execute", instructions: "Answer briefly." })
        : "Reviewed wire answer.";
    }
    if (auth === "Bearer gateway-reviewer")
      return JSON.stringify({ verdict: "approve", reason: "Complete." });
    return "Worker evidence.";
  });
  const result = await expectHttp(
    await send(key.key, `combo/${name}`, { effort: "low", tools: true }),
    200
  );
  assert.match(JSON.stringify(result), /Reviewed wire answer/);
  assert.deepEqual(
    wires.map(({ key, effort }) => [key, effort]),
    [
      ["Bearer gateway-planner", "high"],
      ["Bearer gateway-executor", "medium"],
      ["Bearer gateway-planner", "high"],
      ["Bearer gateway-reviewer", "high"],
    ]
  );
  const bound = findOrchestrationPromptBinding(owner, SESSION, PROMPT);
  assert.ok(bound);
  assert.equal(readOwnedOrchestrationTaskBudget(key.id, bound.bindingId)?.attemptsConsumed, 4);
  await expectHttp(await send(key.key, MODEL, { agent: "Next-Child" }), 429);
  assert.equal(wires.length, 4);

  const leaf = "profile-fixture-gateway-leaf";
  await harness.combosDb.createCombo({
    name: leaf,
    strategy: "priority",
    models: [{ ...models[1], id: "child-leaf" }],
  });
  const childSettings = await compileOrchestrationProfile(
    { token: key.key, metadata },
    await readOrchestrationPlanSource(),
    { ...compiled, childRouting: { mode: "configured-leaf", alias: `combo/${leaf}` } }
  );
  saveOrchestrationProfileRevision(owner, profile.revision, childSettings, profile.profileId);
  await expectHttp(
    await send(key.key, `combo/${name}`, {
      agent: "Nested-Worker",
      parent: "Worker",
      prompt: NEXT_PROMPT,
      effort: "medium",
      tools: true,
    }),
    200
  );
  assert.deepEqual(
    wires.slice(4).map(({ key: auth, effort }) => [auth, effort]),
    [["Bearer gateway-executor", "medium"]]
  );
});

test("a native tool handoff keeps the declared prompt active for its result", async () => {
  const { key, owner } = await seedNative({
    mode: "native-prompt-enforcement",
    maxUpstreamCalls: 2,
  });
  let observed = 0;
  globalThis.fetch = async (url, init) => {
    assert.equal(new URL(String(url)).hostname, "api.openai.com");
    assert.equal(new Headers(init?.headers).get("authorization"), "Bearer fixture-executor");
    observed += 1;
    return observed === 1
      ? harness.buildOpenAIToolCallResponse({
          model: "o3-mini",
          toolName: "fixture_read",
          toolCallId: "fixture_call",
        })
      : harness.buildOpenAIResponse("Received the tool result.", "o3-mini");
  };
  const toolTurn = await expectHttp(
    await send(key, alias("executor"), { agent: "Child", effort: "medium", tools: true }),
    200
  );
  assert.equal(toolTurn.stop_reason, "tool_use");
  const nativeCall = toolTurn.content.find((part: { type?: string }) => part.type === "tool_use");
  assert.ok(nativeCall?.id);
  const reply = await expectHttp(
    await send(key, alias("executor"), {
      agent: "Child",
      effort: "medium",
      tools: true,
      messages: [
        { role: "user", content: "Return a short status." },
        { role: "assistant", content: toolTurn.content },
        {
          role: "user",
          content: [{ type: "tool_result", tool_use_id: nativeCall.id, content: "ready" }],
        },
      ],
    }),
    200
  );
  assert.equal(reply.stop_reason, "end_turn");
  const binding = findOrchestrationPromptBinding(owner, SESSION, PROMPT);
  assert.ok(binding);
  assert.equal(
    readOwnedOrchestrationTaskBudget(owner.principalId, binding.bindingId)?.attemptsConsumed,
    2
  );
  assert.equal(observed, 2);
});
