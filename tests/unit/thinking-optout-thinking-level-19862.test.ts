// #19862: a `thinking_level` / `thinkingLevel` "none" the client sends becomes a disabled thinking
// object (normalizeThinkingLevel). Outside config/thinkingDisabledProviders.ts that object still
// reaches the provider when the same request also carries an effort opt-out, as on the release
// branch: the opt-out gate in handlers/chatCore/upstreamBody.ts counts it as the client's own
// disabled thinking object.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";

const coreDb = await import("../../src/lib/db/core.ts");
const { prepareUpstreamBody } = await import("../../open-sse/handlers/chatCore/upstreamBody.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { applyNoThinkingAlias } = await import("../../open-sse/utils/noThinkingAlias.ts");
const { normalizeReasoningRequest } =
  await import("../../src/shared/reasoning/effortStandardization.ts");
const { captureDeferredClientRawBody } = await import("../../src/sse/handlers/chatAdmission.ts");
const { setThinkingBudgetConfig } = await import("../../open-sse/services/thinkingBudget.ts");
const { sanitizeReasoningEffortForProvider } =
  await import("../../open-sse/executors/base/reasoningEffort.ts");
const { attachReasoningRuleDirective } = await import("../../src/lib/reasoningRouting/policy.ts");

type Body = Record<string, unknown>;

const CLAUDE_TARGET = ["agentrouter", FORMATS.CLAUDE, "claude-sonnet-4-6"] as const;
const OPENAI_TARGET = ["openai-compatible-test", FORMATS.OPENAI, "gpt-5"] as const;
const MESSAGES = [{ role: "user", content: "Hello" }];

before(async () => {
  await coreDb.ensureDbInitialized();
});

after(() => {
  setThinkingBudgetConfig({ mode: "passthrough" });
  coreDb.resetDbInstance();
});

function withNoneRule(model: string) {
  return (clientBody: Body) =>
    attachReasoningRuleDirective(structuredClone(clientBody), {
      rule: {
        id: "rule-off",
        name: "off",
        scope: "connection",
        effortMode: "default",
        budgetAction: "preserve",
        budgetTokens: null,
      },
      sourceModel: model,
      targetModel: model,
      sourceEffort: null,
      targetEffort: "none",
      capability: "supported",
      warnings: [],
    } as unknown as Parameters<typeof attachReasoningRuleDirective>[1]);
}

// The Chat route (src/sse/handlers/chat.ts) or, when messagesRoute is set, the Claude-source
// translation (translateRequest from a Claude body, not the /v1/messages route handler): alias,
// reasoning fold, a routing rule on the routed body, translateRequest with the routed provider,
// prepareUpstreamBody and the executor's last effort sanitizer.
async function send(
  [provider, target, model]: readonly [string, string, string],
  client: Body,
  route: (body: Body) => Body = (body) => body,
  messagesRoute = false
): Promise<Body> {
  const body = route(structuredClone(client));
  const deferred = captureDeferredClientRawBody(body);
  applyNoThinkingAlias(body, { claudeFormat: messagesRoute });
  const routed = normalizeReasoningRequest(body);
  const clientBody = deferred.withClientBody((value: Body) => structuredClone(value));
  const translatedBody = await translateRequest(
    messagesRoute ? FORMATS.CLAUDE : FORMATS.OPENAI,
    target,
    model,
    structuredClone({ ...routed, model }),
    false,
    null,
    provider
  );
  const prepared = await prepareUpstreamBody({
    translatedBody,
    modelToCall: model,
    provider,
    targetFormat: target,
    credentials: null,
    originModel: model,
    rawBody: routed,
    clientRawRequest: { body: clientBody, headers: new Headers() },
  });
  return sanitizeReasoningEffortForProvider(
    structuredClone(prepared),
    provider,
    model,
    null
  ) as Body;
}

const request = (target: readonly [string, string, string], extra: Body, alias = false): Body => ({
  model: `${alias ? "no-think/" : ""}${target[0]}/${target[2]}`,
  messages: MESSAGES,
  max_tokens: 4000,
  ...extra,
});

async function withMode(mode: string, run: () => Promise<void>) {
  setThinkingBudgetConfig({ mode });
  try {
    await run();
  } finally {
    setThinkingBudgetConfig({ mode: "passthrough" });
  }
}

for (const mode of ["passthrough", "adaptive"]) {
  test(`${mode}: a thinking level of none with an effort opt-out keeps the disabled thinking outside the list`, async () => {
    await withMode(mode, async () => {
      for (const target of [CLAUDE_TARGET, OPENAI_TARGET]) {
        for (const levelKey of ["thinking_level", "thinkingLevel"]) {
          const level = { [levelKey]: "none" };
          const cases: Array<[string, Body, ((body: Body) => Body) | undefined, boolean]> = [
            ["reasoning_effort none", { reasoning_effort: "none" }, undefined, false],
            ["reasoning.effort none", { reasoning: { effort: "none" } }, undefined, false],
            ["no-think/ alias", {}, undefined, true],
            ["default none rule", {}, withNoneRule(target[2]), false],
          ];
          for (const [label, extra, route, alias] of cases) {
            const body = await send(target, request(target, { ...level, ...extra }, alias), route);
            const thinking = body.thinking as Body | undefined;
            assert.equal(thinking?.type, "disabled", `${target[0]} ${levelKey} ${label}`);
          }
        }
      }
    });
  });
}

test("the body matches the release branch for both provider formats", async () => {
  await withMode("passthrough", async () => {
    assert.deepEqual(
      await send(
        CLAUDE_TARGET,
        request(CLAUDE_TARGET, { thinking_level: "none", reasoning_effort: "none" })
      ),
      {
        model: "claude-sonnet-4-6",
        max_tokens: 4000,
        stream: false,
        messages: [{ role: "user", content: [{ type: "text", text: "Hello" }] }],
        thinking: { type: "disabled" },
      }
    );
    assert.deepEqual(
      await send(
        OPENAI_TARGET,
        request(OPENAI_TARGET, { thinkingLevel: "none", reasoning_effort: "none" })
      ),
      {
        model: "gpt-5",
        messages: MESSAGES,
        max_tokens: 4000,
        reasoning_effort: "none",
        thinking: { type: "disabled", budget_tokens: 0 },
      }
    );
    assert.deepEqual(
      await send(
        CLAUDE_TARGET,
        request(CLAUDE_TARGET, { thinking_level: "none", reasoning_effort: "none" }),
        undefined,
        true
      ),
      {
        model: "claude-sonnet-4-6",
        messages: [{ role: "user", content: [{ type: "text", text: "Hello" }] }],
        max_tokens: 4000,
        reasoning_effort: "none",
        thinking: { type: "disabled", budget_tokens: 0 },
      }
    );
  });
});

test("without a thinking level the effort opt-out still sends no thinking field outside the list", async () => {
  for (const extra of [{ reasoning_effort: "none" }, { reasoning: { effort: "none" } }]) {
    const body = await send(CLAUDE_TARGET, request(CLAUDE_TARGET, extra));
    assert.equal(Object.hasOwn(body, "thinking"), false, JSON.stringify(extra));
  }
});

test("a thinking level that is not none does not count as a disabled thinking object", async () => {
  const body = await send(
    CLAUDE_TARGET,
    request(CLAUDE_TARGET, { thinking_level: "high", reasoning_effort: "none" })
  );
  assert.notEqual((body.thinking as Body | undefined)?.type, "disabled");
});
