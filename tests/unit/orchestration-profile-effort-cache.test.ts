import assert from "node:assert/strict";
import { test } from "node:test";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { resolveAgentRequestIdentity } from "../../open-sse/services/agentRequestContext.ts";
import { OrchestrationLimitError } from "../../open-sse/services/orchestrationLimitError.ts";
import { compactAgenticBody } from "../../open-sse/services/agenticCompaction.ts";
import { buildOrchestrationBody } from "../../open-sse/services/orchestration/bodies.ts";
import {
  applyProfileEffort,
  assertProfileWireEffort,
  ProfileEffortConflict,
  readProfileCallerEffort,
  readSerializedProfileEffort,
  resolveProfileEffort,
} from "../../open-sse/services/orchestration/profileEffort.ts";
import {
  deriveProfileCacheScope,
  scopeAntigravityProfileEnvelope,
} from "../../open-sse/services/orchestration/profileCacheScope.ts";

const claude = { provider: "anthropic", model: "claude-opus-4-6" };
const literal = { provider: "antigravity", model: "claude-opus-5-5-high" };

test("profile role effort and configured adjustment have separate evidence", () => {
  const chosen = resolveProfileEffort(claude, { mode: "explicit", effort: "high" }, "medium");
  assert.equal(chosen.callerEffort, "medium");
  assert.equal(chosen.requestedEffort, "high");
  assert.equal(chosen.effectiveEffort, "high");
  assert.equal(chosen.effortSource, "role");
  assert.equal(chosen.policyAdjustment, null);

  const clamped = resolveProfileEffort(
    claude,
    { mode: "explicit", effort: "high" },
    "medium",
    "low"
  );
  assert.deepEqual(clamped.policyAdjustment, {
    requested: "high",
    effective: "low",
    reason: "server_reasoning_rule",
  });
  assert.throws(
    () => resolveProfileEffort(claude, { mode: "explicit", effort: "ultra" }, null, "low"),
    ProfileEffortConflict
  );
});

test("immutable model tiers reject conflicting inherited and explicit efforts before dispatch", () => {
  assert.throws(
    () => resolveProfileEffort(literal, { mode: "inherit" }, "medium"),
    ProfileEffortConflict
  );
  assert.throws(
    () => resolveProfileEffort(literal, { mode: "explicit", effort: "xhigh" }, null),
    ProfileEffortConflict
  );
  const inherited = resolveProfileEffort(literal, { mode: "provider-default" }, "medium");
  assert.equal(inherited.effectiveEffort, "high");
  assert.equal(inherited.effortSource, "target-preset");
  assert.deepEqual(
    readSerializedProfileEffort(literal.provider, literal.model, {
      model: literal.model,
      request: { generationConfig: { thinkingConfig: { thinkingBudget: 1200 } } },
    }),
    { parameter: "model", value: literal.model }
  );
});

test("provider-default clears client hints without installing another explicit override", () => {
  const body = {
    model: claude.model,
    thinking: { type: "adaptive", display: "omitted" },
    output_config: { effort: "high", format: { type: "json_schema" } },
    system: [{ type: "text", text: "Stable", cache_control: { type: "ephemeral", ttl: "1h" } }],
  };
  const defaultEffort = resolveProfileEffort(
    { ...claude, defaultThinkingEffort: "medium" },
    { mode: "provider-default" },
    "high"
  );
  const outbound = applyProfileEffort(body, defaultEffort, FORMATS.CLAUDE);
  assert.equal(defaultEffort.effectiveEffort, "medium");
  assert.deepEqual(outbound.output_config, { format: { type: "json_schema" } });
  assert.equal(outbound.thinking, undefined);
  assert.deepEqual(outbound.system, body.system);
  assert.equal(readSerializedProfileEffort(claude.provider, claude.model, outbound), null);
});

test("terminal observation rejects a missing carrier on known scalar and literal lanes", () => {
  const chosen = resolveProfileEffort(claude, { mode: "explicit", effort: "high" }, null);
  assert.throws(() => assertProfileWireEffort(chosen, "anthropic", null), OrchestrationLimitError);
  assert.throws(
    () =>
      assertProfileWireEffort(chosen, "anthropic", {
        parameter: "thinking.type",
        value: "adaptive",
      }),
    { code: "orchestration_unsupported_effort" }
  );
  assert.doesNotThrow(() =>
    assertProfileWireEffort(chosen, "anthropic", {
      parameter: "thinking.budget_tokens",
      value: 32000,
    })
  );
  assert.doesNotThrow(() => assertProfileWireEffort(chosen, "unmeasured-transport", null));
  assert.doesNotThrow(() => assertProfileWireEffort(chosen, "anthropic", null, false));

  const fixed = resolveProfileEffort(literal, { mode: "provider-default" }, null);
  assert.throws(() => assertProfileWireEffort(fixed, "antigravity", null), ProfileEffortConflict);
  assert.doesNotThrow(() =>
    assertProfileWireEffort(fixed, "antigravity", {
      parameter: "model",
      value: literal.model,
    })
  );
});

test("native thinking mechanics remain distinct from scalar caller effort", () => {
  assert.equal(readProfileCallerEffort({ thinking: { type: "adaptive" } }), null);
  assert.equal(
    readProfileCallerEffort({ thinking: { type: "enabled", budget_tokens: 4000 } }),
    null
  );
  assert.equal(readProfileCallerEffort({ thinking: { type: "disabled" } }), "none");
  assert.equal(readProfileCallerEffort({ output_config: { effort: "high" } }), "high");
  const native = { thinking: { type: "enabled", budget_tokens: 4000 } };
  assert.deepEqual(
    applyProfileEffort(native, resolveProfileEffort(claude, null, null), FORMATS.CLAUDE),
    native
  );
});

const hints = {
  sessionId: "session-id",
  agentId: "child-a",
  parentAgentId: null,
  promptId: null,
  requestClass: "subagent",
  malformed: false,
};
const actor = resolveAgentRequestIdentity({ ownerId: "owner", hints });
const phase = { role: "executor", phase: "execute" };
const destination = { provider: literal.provider, model: literal.model, connectionId: "account-a" };
const prefix = {
  system: [{ type: "text", text: "Same stable prefix" }],
  messages: [{ role: "user", content: "First turn" }],
  tools: [{ name: "read", input_schema: { type: "object", properties: {} } }],
};

test("the cache key follows actor, actual destination, role, phase and stable configuration", () => {
  const key = deriveProfileCacheScope(actor, phase, destination, prefix, "high");
  const continuation = resolveAgentRequestIdentity({
    ownerId: "owner",
    hints: { ...hints, promptId: "different-prompt" },
  });
  assert.equal(
    deriveProfileCacheScope(
      continuation,
      phase,
      destination,
      { ...prefix, messages: [...prefix.messages, { role: "user", content: "Later turn" }] },
      "high"
    ),
    key
  );
  const attributed = (hash: string) => ({
    ...prefix,
    system: [
      {
        type: "text",
        text: `x-anthropic-billing-header: cch=${hash};`,
      },
      ...prefix.system,
    ],
  });
  const firstAttribution = attributed("first");
  assert.equal(deriveProfileCacheScope(actor, phase, destination, firstAttribution, "high"), key);
  assert.equal(
    deriveProfileCacheScope(actor, phase, destination, attributed("second"), "high"),
    key
  );
  assert.match(firstAttribution.system[0].text, /cch=first/);

  const otherActor = resolveAgentRequestIdentity({
    ownerId: "owner",
    hints: { ...hints, agentId: "child-b" },
  });
  const changed = [
    deriveProfileCacheScope(otherActor, phase, destination, prefix, "high"),
    deriveProfileCacheScope(actor, { ...phase, role: "reviewer" }, destination, prefix, "high"),
    deriveProfileCacheScope(actor, { ...phase, phase: "review" }, destination, prefix, "high"),
    deriveProfileCacheScope(
      actor,
      phase,
      { ...destination, connectionId: "account-b" },
      prefix,
      "high"
    ),
    deriveProfileCacheScope(
      actor,
      phase,
      { ...destination, model: "claude-sonnet-5-5-high" },
      prefix,
      "high"
    ),
    deriveProfileCacheScope(actor, phase, destination, prefix, "medium"),
    deriveProfileCacheScope(actor, phase, destination, { ...prefix, tools: [] }, "high"),
  ];
  assert.ok(changed.every((scope) => scope !== key));
  const missing = { ...hints, sessionId: null };
  const first = resolveAgentRequestIdentity({ ownerId: "owner", hints: missing });
  const second = resolveAgentRequestIdentity({ ownerId: "owner", hints: missing });
  assert.notEqual(
    deriveProfileCacheScope(first, phase, destination, prefix, "high"),
    deriveProfileCacheScope(second, phase, destination, prefix, "high")
  );
});

test("Antigravity session scoping preserves the existing envelope and separates an actual retry", () => {
  const source = {
    model: "gemini-4-neon-low",
    request: {
      sessionId: "legacy-account-session",
      systemInstruction: { parts: [{ text: "Stable system" }] },
      contents: [{ role: "user", parts: [{ text: "One request" }] }],
      generationConfig: { thinkingConfig: { thinkingLevel: "LOW" } },
    },
  };
  const credential = { connectionId: "account-a" };
  const first = scopeAntigravityProfileEnvelope(source, credential, "antigravity", actor, phase);
  const afterRetry = scopeAntigravityProfileEnvelope(
    { ...source, model: "gemini-4-neon-medium" },
    credential,
    "antigravity",
    actor,
    phase
  );
  const firstRequest = first.request as typeof source.request;
  const retryRequest = afterRetry.request as typeof source.request;
  assert.notEqual(firstRequest.sessionId, source.request.sessionId);
  assert.notEqual(firstRequest.sessionId, retryRequest.sessionId);
  assert.deepEqual(firstRequest, { ...source.request, sessionId: firstRequest.sessionId });
  assert.deepEqual(
    scopeAntigravityProfileEnvelope(source, credential, "antigravity", actor, phase),
    first
  );
  assert.equal(source.request.sessionId, "legacy-account-session");
});

test("compacted tool history keeps stable Claude system blocks and adjacent active tool groups", () => {
  const system = [
    {
      type: "text",
      text: "Stable instructions",
      cache_control: { type: "ephemeral", ttl: "1h" },
    },
  ];
  const active = [
    { role: "assistant", content: [{ type: "tool_use", id: "use", name: "read", input: {} }] },
    { role: "user", content: [{ type: "tool_result", tool_use_id: "use", content: "result" }] },
  ];
  const body = buildOrchestrationBody({
    body: {
      system,
      messages: [
        { role: "user", content: "old user message".repeat(250) },
        { role: "assistant", content: "old reply".repeat(250) },
        { role: "user", content: "current task" },
        ...active,
      ],
    },
    phase: "execute",
    format: FORMATS.CLAUDE,
    model: claude.model,
    instruction: "Executor instructions",
    reasoning: { mode: "inherit" },
    structured: false,
  });
  const compacted = compactAgenticBody(
    body,
    claude.model,
    {
      enabled: true,
      defaultMaxChars: 1300,
      targetRatio: 0.9,
    },
    true,
    FORMATS.CLAUDE
  );
  assert.ok(compacted.compacted);
  assert.deepEqual(compacted.body.system, [
    ...system,
    { type: "text", text: "Executor instructions" },
  ]);
  assert.deepEqual((compacted.body.messages as unknown[]).slice(-2), active);
  assert.match(JSON.stringify(compacted.body.messages), /Earlier history compacted/);
  assert.ok((compacted.body.messages as { role: string }[]).every(({ role }) => role !== "system"));
});
