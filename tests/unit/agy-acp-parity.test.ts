import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { connectionMatchesProviderCard } from "../../src/app/(dashboard)/dashboard/providers/providerPageUtils.ts";
import { getWizardOAuthProviderOptions } from "../../src/app/(dashboard)/dashboard/providers/components/onboarding/providerOnboardingCatalog.ts";
import {
  normalizePlanTier,
  parseQuotaData,
  resolvePlanValue,
} from "../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/utils.tsx";
import {
  getQuotaFetchScope,
  quotaWindowNamesForScope,
} from "../../open-sse/services/antigravityQuotaFamily.ts";
import { sanitizeUsageQuotasForProvider } from "../../src/lib/usage/providerLimits/quotaNormalize.ts";
import { buildAgyCliUsage } from "../../open-sse/services/usage/agyCli.ts";

const provider = "agy-acp";
const directory = mkdtempSync(join(tmpdir(), "agy-parity-"));
process.env.DATA_DIR = directory;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const core = await import("../../src/lib/db/core.ts");
test.after(() => {
  core.resetDbInstance();
  rmSync(directory, { recursive: true, force: true, maxRetries: 5 });
});

test("the ACP translation pipeline never fills in missing or ambiguous tool replies", async () => {
  const { translateRequest } = await import("../../open-sse/translator/index.ts");
  const translate = (results: Record<string, unknown>[]) =>
    translateRequest(
      "claude",
      "antigravity",
      "gemini-4-neon",
      {
        messages: [
          { role: "user", content: "inspect" },
          {
            role: "assistant",
            content: [
              { type: "tool_use", id: "agy_call_0", name: "list", input: {} },
              { type: "tool_use", id: "agy_call_1", name: "read", input: {} },
            ],
          },
          { role: "user", content: results },
        ],
      },
      true,
      { projectId: "fixture" },
      provider
    );
  const first = { type: "tool_result", tool_use_id: "agy_call_0", content: "" };
  const second = { type: "tool_result", tool_use_id: "agy_call_1", content: "data" };
  for (const batch of [[first], [first, first], [first, { ...second, tool_use_id: undefined }]]) {
    assert.throws(() => translate(batch), { statusCode: 400 });
  }
  const { antigravityBodyToMessages } = await import("../../open-sse/services/agyPromptRender.ts");
  const { messages } = antigravityBodyToMessages(translate([second, first]));
  assert.deepEqual(messages.at(-1)?.toolResults, [
    { id: "agy_call_0", response: { result: "" } },
    { id: "agy_call_1", response: { result: "data" } },
  ]);
  for (const content of [
    [{ type: "text", text: "" }],
    [
      { type: "thinking", thinking: "private" },
      { type: "redacted_thinking", data: "hidden" },
    ],
  ]) {
    const reply = antigravityBodyToMessages(translate([second, { ...first, content }]));
    assert.deepEqual(reply.messages.at(-1)?.toolResults?.[0], {
      id: "agy_call_0",
      response: { result: "" },
    });
  }
  const failed = antigravityBodyToMessages(translate([{ ...second, is_error: true }, first]));
  assert.deepEqual(failed.messages.at(-1)?.toolResults?.[1], {
    id: "agy_call_1",
    response: { result: "data", isError: true },
  });
});

test("ACP keeps public instructions without flattening private Claude system parts", async () => {
  const { translateRequest } = await import("../../open-sse/translator/index.ts");
  const wire = translateRequest(
    "claude",
    "antigravity",
    "gemini-4-neon",
    {
      system: [
        "public instruction",
        { type: "text", text: "private system thought", thought: true },
        { type: "text", text: "public block" },
      ],
      messages: [{ role: "user", content: "inspect" }],
    },
    false,
    { projectId: "fixture" },
    provider
  );
  assert.match(JSON.stringify(wire), /public instruction.*public block/);
  assert.doesNotMatch(JSON.stringify(wire), /private system thought/);
});

test("ACP filters nested search results without rewriting tool data or arguments", async () => {
  const { translateRequest } = await import("../../open-sse/translator/index.ts");
  const { antigravityBodyToMessages } = await import("../../open-sse/services/agyPromptRender.ts");
  const { convertResponsesApiFormat } =
    await import("../../open-sse/translator/helpers/responsesApiHelper.ts");
  const args = { content: [{ thought: true, text: "original argument" }] };
  const output = [
    {
      type: "search_result",
      content: [
        { type: "text", text: "public match" },
        { type: "text", thought: true, text: "private match" },
        { type: "thought", text: "private note" },
        { type: "thinking", thinking: "private plan" },
        { type: "redacted_thinking", data: "private bytes" },
      ],
    },
    { type: "row", content: [{ thought: true, text: "ordinary data" }] },
  ];
  const before = JSON.stringify({ args, output });
  const claude = {
    messages: [
      { role: "user", content: "inspect" },
      { role: "assistant", content: [{ type: "tool_use", id: "scan", name: "list", input: args }] },
      {
        role: "user",
        content: [{ type: "tool_result", tool_use_id: "scan", content: output, is_error: true }],
      },
    ],
  };
  const responses = {
    input: [
      { role: "user", content: "inspect" },
      { type: "function_call", name: "list", call_id: "scan", arguments: JSON.stringify(args) },
      { type: "function_call_output", call_id: "scan", output, is_error: true },
    ],
  };
  const worker = convertResponsesApiFormat(responses, null, provider);
  assert.match(JSON.stringify(worker.messages), /public match.*ordinary data/);
  const privateParts = /private (?:match|plan|note|bytes)/;
  assert.doesNotMatch(JSON.stringify(worker.messages), privateParts);
  assert.match(JSON.stringify(convertResponsesApiFormat(responses, null, "gau")), /private match/);
  const bare = (part: unknown) =>
    convertResponsesApiFormat(
      { input: [...responses.input.slice(0, 2), { ...responses.input[2], output: part }] },
      null,
      provider
    ).messages;
  const match = bare(output[0]);
  assert.match(JSON.stringify(match), /public match/);
  assert.doesNotMatch(JSON.stringify(match), privateParts);
  assert.match(JSON.stringify(bare({ thought: true, text: "opaque data" })), /opaque data/);
  const hidden = bare({ type: "text", text: "private match", thought: true });
  assert.ok(Array.isArray(hidden));
  assert.deepEqual(hidden.at(-1), {
    role: "tool",
    tool_call_id: "scan",
    content: "",
    is_error: true,
  });
  for (const [format, body] of [
    ["claude", claude],
    ["openai-responses", responses],
  ] as const) {
    const wire = translateRequest(
      format,
      "antigravity",
      "gemini-4-neon",
      body,
      false,
      { projectId: "fixture" },
      provider
    );
    const [reply] = antigravityBodyToMessages(wire).messages.at(-1)?.toolResults ?? [];
    assert.equal(reply?.id, "scan");
    assert.equal(reply.response.isError, true);
    assert.match(String(reply.response.result), /public match.*ordinary data/s);
    assert.match(JSON.stringify(wire), /original argument/);
    assert.doesNotMatch(JSON.stringify(wire), privateParts);
  }
  assert.equal(JSON.stringify({ args, output }), before);
});

test("ACP rejects excessive search result nesting before the JSON fallback", async () => {
  const { convertResponsesApiFormat } =
    await import("../../open-sse/translator/helpers/responsesApiHelper.ts");
  let output: unknown[] = [{ type: "text", text: "private match", thought: true }];
  for (let i = 0; i < 70; i++) output = [{ type: "search_result", content: output }];
  const input = [
    { type: "function_call", name: "list", call_id: "scan", arguments: "{}" },
    { type: "function_call_output", call_id: "scan", output },
  ];
  assert.throws(() => convertResponsesApiFormat({ input }, null, provider), { statusCode: 400 });
});

test("Claude translation keeps ACP hooks beside the replies they describe", async () => {
  const { translateRequest } = await import("../../open-sse/translator/index.ts");
  const { antigravityBodyToMessages } = await import("../../open-sse/services/agyPromptRender.ts");
  const text = (text: string) => ({ type: "text", text });
  const denied = { type: "tool_result", tool_use_id: "b", content: "denied", is_error: true };
  const empty = { type: "tool_result", tool_use_id: "a", content: "" };
  const translate = (model: string, replies: unknown[]) => {
    const messages = [
      { role: "user", content: "inspect" },
      {
        role: "assistant",
        content: [
          { type: "thinking", thinking: "private thought" },
          { type: "tool_use", id: "a", name: "read", input: {} },
          { type: "tool_use", id: "b", name: "list", input: {} },
        ],
      },
      ...replies,
    ];
    const wire = translateRequest(
      "claude",
      "antigravity",
      model,
      { messages },
      true,
      { projectId: "fixture" },
      provider
    );
    return antigravityBodyToMessages(wire).messages;
  };
  for (const model of ["gemini-4-neon", "claude-opus-5-5"]) {
    const messages = translate(model, [
      { role: "user", content: [text("before"), denied, text("between")] },
      {
        role: "system",
        content: [text("PostToolUse"), { ...text("private thought"), thought: true }],
      },
      {
        role: "user",
        content: [
          { ...empty, content: [{ ...text("private thought"), thought: true }] },
          text("after"),
        ],
      },
    ]);
    assert.deepEqual(messages.at(-1)?.toolResults, [
      { id: "b", response: { result: "denied", isError: true } },
      { id: "a", response: { result: "" } },
    ]);
    assert.deepEqual(messages.at(-1)?.toolContext, [
      ["[User message]\nbefore"],
      ["[User message]\nbetween", "[System message]\nPostToolUse"],
      ["[User message]\nafter"],
    ]);
    assert.doesNotMatch(JSON.stringify(messages), /private thought/);
  }
  const { messages: history } = antigravityBodyToMessages(
    translateRequest(
      "openai",
      "antigravity",
      "gemini-4-neon",
      {
        messages: [
          { role: "user", content: "question" },
          {
            role: "assistant",
            content: [{ ...text("private thought"), thought: true }, text("done")],
          },
          { role: "user", content: "continue" },
        ],
      },
      false,
      { projectId: "fixture" },
      provider
    )
  );
  assert.match(JSON.stringify(history), /done/);
  assert.doesNotMatch(JSON.stringify(history), /private thought/);
  const plain = translate("gemini-4-neon", [
    { role: "user", content: [denied, empty] },
    { role: "assistant", content: "done" },
    { role: "system", content: "New reminder" },
    { role: "user", content: "continue" },
  ]);
  assert.doesNotMatch(JSON.stringify(plain[0]), /New reminder/);
  assert.match(JSON.stringify(plain.at(-1)), /New reminder.*continue/);
  const image = {
    type: "image",
    source: { type: "base64", media_type: "image/png", data: "YQ==" },
  };
  const replay = translate("gemini-4-neon", [
    {
      role: "user",
      content: [denied, text("between"), { ...empty, content: [image] }, text("after")],
    },
  ]).at(-1);
  assert.equal(replay?.toolResults, undefined);
  assert.deepEqual(
    replay?.parts.filter((part) => part.type === "image"),
    [{ type: "image", mimeType: "image/png", data: "YQ==" }]
  );
  assert.match(JSON.stringify(replay?.parts), /denied.*between.*YQ==.*after/);
});

test("ACP rejects missing call IDs and never assigns an unlabelled output to the oldest call", async () => {
  const { translateRequest } = await import("../../open-sse/translator/index.ts");
  const call = { type: "function", id: "agy_call_0", function: { name: "list", arguments: "{}" } };
  const request = (format: string, body: Record<string, unknown>) =>
    translateRequest(
      format,
      "antigravity",
      "gemini-4-neon",
      body,
      false,
      { projectId: "fixture" },
      provider
    );
  assert.throws(
    () =>
      request("openai", {
        messages: [
          { role: "assistant", tool_calls: [{ ...call, id: undefined }] },
          { role: "user", content: "continue" },
        ],
      }),
    { statusCode: 400 }
  );
  const assistant = { role: "assistant", tool_calls: [call] };
  const tool = { role: "tool", tool_call_id: call.id, content: "" };
  assert.throws(
    () => request("openai", { messages: [assistant, { ...tool, content: undefined }] }),
    {
      statusCode: 400,
    }
  );
  assert.throws(
    () =>
      request("openai", {
        messages: [
          { ...assistant, tool_calls: [{ ...call, function: { name: "list", arguments: "{" } }] },
          tool,
        ],
      }),
    { statusCode: 400 }
  );
  assert.throws(
    () => request("openai-responses", { input: [assistant, { role: "tool", content: "wrong" }] }),
    { statusCode: 400 }
  );
  const { antigravityBodyToMessages } = await import("../../open-sse/services/agyPromptRender.ts");
  const wire = request("openai-responses", {
    input: [
      { role: "user", content: "read" },
      { type: "function_call", name: "list", call_id: call.id, arguments: "{}" },
      { type: "function_call_output", call_id: call.id, output: "" },
    ],
  });
  assert.deepEqual(antigravityBodyToMessages(wire).messages.at(-1)?.toolResults, [
    { id: call.id, response: { result: "" } },
  ]);
});

test("ACP pairs mixed Responses and chat tool history by exact ID before the pivot", async () => {
  const { translateRequest } = await import("../../open-sse/translator/index.ts");
  const { antigravityBodyToMessages } = await import("../../open-sse/services/agyPromptRender.ts");
  const translate = (input: unknown[], previous_response_id?: string) => {
    const wire = translateRequest(
      "openai-responses",
      "antigravity",
      "gemini-4-neon",
      { input: [{ role: "user", content: "inspect" }, ...input], previous_response_id },
      false,
      { projectId: "fixture" },
      provider
    );
    return antigravityBodyToMessages(wire).messages.at(-1);
  };
  const id = " agy_call_0 ";
  const fn = { name: "list", arguments: "{}" };
  const call = { type: "function_call", call_id: id, ...fn };
  const result = { type: "function_call_output", call_id: id, output: "data" };
  const assistant = { role: "assistant", tool_calls: [{ type: "function", id, function: fn }] };
  const tool = { role: "tool", tool_call_id: id, content: "" };

  assert.deepEqual(translate([call, tool])?.toolResults, [{ id, response: { result: "" } }]);
  assert.deepEqual(translate([assistant, result])?.toolResults, [
    { id, response: { result: "data" } },
  ]);
  const displaced = translate([call, { role: "user", content: "continue" }, result]);
  assert.ok(displaced?.parts.some((part) => part.type === "text" && part.text.includes("data")));
  assert.deepEqual(displaced?.toolContext, [["[User message]\ncontinue"]]);
  const other = id.trim();
  const split = translate([
    call,
    { type: "message", role: "system", content: "PreToolUse" },
    { ...call, call_id: other, name: "read" },
    { ...result, call_id: other, output: "second", is_error: true },
    { type: "message", role: "developer", content: "PostToolUse" },
    result,
  ]);
  assert.deepEqual(split?.toolResults, [
    { id: other, response: { result: "second", isError: true } },
    { id, response: { result: "data" } },
  ]);
  assert.deepEqual(split?.toolContext, [
    ["[System message]\nPreToolUse"],
    ["[System message]\nPostToolUse"],
  ]);
  const hook = { role: "developer", content: "PreToolUse" };
  const mixed = (content: unknown) =>
    translate([
      { ...call, call_id: other },
      hook,
      { ...assistant, content },
      result,
      { ...tool, tool_call_id: other },
    ]);
  const batch = mixed([]);
  assert.deepEqual(batch?.toolResults, [
    { id, response: { result: "data" } },
    { id: other, response: { result: "" } },
  ]);
  assert.deepEqual(batch?.toolContext, [["[System message]\nPreToolUse"]]);
  assert.throws(() => mixed("new turn"), { statusCode: 400 });
  for (const flag of ["is_error", "isError"]) {
    assert.deepEqual(translate([call, { ...tool, [flag]: true }])?.toolResults, [
      { id, response: { result: "", isError: true } },
    ]);
    const parallel = translate([
      { ...call, call_id: other },
      assistant,
      { ...result, [flag]: true },
      { ...tool, type: "message", tool_call_id: other, [flag]: false },
    ]);
    assert.deepEqual(parallel?.toolResults, [
      { id: other, response: { result: "" } },
      { id, response: { result: "data", isError: true } },
    ]);
  }
  assert.throws(() => translate([result]), { statusCode: 400 });
  const continued = translate([result], "resp_previous");
  assert.equal(continued?.toolResults, undefined);
  assert.ok(
    continued?.parts.some(
      (part) => part.type === "text" && part.text.includes(`[Unpaired tool result ${id}]\ndata`)
    )
  );
  for (const input of [
    [{ ...call, call_id: undefined }, tool],
    [{ ...assistant, tool_calls: [{ type: "function", function: fn }] }, result],
    [call, { ...tool, tool_call_id: undefined }],
    [call, { ...tool, content: undefined }],
    [assistant, { ...result, output: undefined }],
    [{ ...call, name: " " }, tool],
    [assistant, { ...result, call_id: undefined }],
    [call, { ...tool, tool_call_id: other }],
    [{ ...call, arguments: "{" }, tool],
    [tool, call],
    [call, assistant, result],
    [call, result, tool],
    [assistant, { ...result, type: "custom_tool_call_output" }],
    [{ ...assistant, tool_calls: [{ id, function: { ...fn, arguments: "{" } }] }, result],
  ]) {
    assert.throws(() => translate(input, "resp_previous"), { statusCode: 400 });
  }
});

test("the Responses worker preserves failed tool results only on ACP and never guesses their IDs", async () => {
  const { convertResponsesApiFormat } =
    await import("../../open-sse/translator/helpers/responsesApiHelper.ts");
  const call = { type: "function_call", call_id: "call_1", name: "read", arguments: "{}" };
  const result = { role: "tool", tool_call_id: "call_1", content: "denied", is_error: true };
  const custom = { type: "custom_tool_call", call_id: "call_2", name: "patch", input: "diff" };
  const output = {
    type: "custom_tool_call_output",
    call_id: "call_2",
    output: '{"output":"failed"}',
    isError: true,
  };
  const body = { input: [call, result, custom, output] };
  const tools = (target: string) => {
    const { messages } = convertResponsesApiFormat(body, null, target);
    assert.ok(Array.isArray(messages));
    return messages.filter((item) => item.role === "tool");
  };
  assert.deepEqual(tools(provider), [
    result,
    { role: "tool", tool_call_id: "call_2", content: "failed", is_error: true },
  ]);
  assert.deepEqual(tools("openai"), [
    { role: "tool", tool_call_id: "call_1", content: "denied" },
    { role: "tool", tool_call_id: "call_2", content: "failed" },
  ]);
  assert.throws(
    () =>
      convertResponsesApiFormat(
        { input: [call, { ...result, tool_call_id: undefined }] },
        null,
        provider
      ),
    { statusCode: 400 }
  );
});

test("ACP filters thought parts before Responses messages and tool outputs become text", async () => {
  const { translateRequest } = await import("../../open-sse/translator/index.ts");
  const { convertResponsesApiFormat } =
    await import("../../open-sse/translator/helpers/responsesApiHelper.ts");
  const hidden = { type: "input_text", text: "private marker", thought: true };
  const body = {
    input: [
      { role: "user", content: [{ type: "input_text", text: "inspect" }, hidden] },
      {
        type: "agent_message",
        content: [{ type: "output_text", text: "working" }, hidden],
      },
      { type: "function_call", name: "list", call_id: "scan", arguments: "{}" },
      {
        type: "function_call_output",
        call_id: "scan",
        output: [hidden, { type: "input_text", text: "public result" }],
      },
    ],
  };
  const worker = convertResponsesApiFormat(body, null, provider);
  const wire = translateRequest(
    "openai-responses",
    "antigravity",
    "gemini-4-neon",
    body,
    false,
    { projectId: "fixture" },
    provider
  );
  for (const translated of [worker.messages, wire]) {
    assert.doesNotMatch(JSON.stringify(translated), /private marker/);
    assert.match(JSON.stringify(translated), /inspect.*working.*public result/);
  }
  assert.match(JSON.stringify(body.input), /private marker/);
});

test("the ACP OAuth card counts only ACP accounts, including CLI-owned rows", () => {
  const rows = ["none", "oauth", "cli", "apikey"].map((authType) => ({ provider, authType }));
  rows.push({ provider: "agy", authType: "oauth" });
  assert.equal(
    rows.filter((row) => connectionMatchesProviderCard(row, provider, "oauth")).length,
    3
  );
  assert.equal(connectionMatchesProviderCard(rows[0], "agy", "oauth"), false);
  assert.equal(connectionMatchesProviderCard(rows[0], provider, "apikey"), false);
  assert.ok(getWizardOAuthProviderOptions().some((option) => option.id === provider));
});

test("ACP matches exact account offers, effort variants and opaque ids before plan labels", async () => {
  const { canServeAgyAcpModel } = await import("../../open-sse/services/agyAcpEligibility.ts");
  const trial = { agyTier: "Google AI Pro", agyTierId: "pro-trial" };
  assert.equal(canServeAgyAcpModel("gemini-4-neon", trial), false);
  assert.equal(canServeAgyAcpModel("gemini-4-neon", { ...trial, agyIsTrial: false }), true);
  assert.equal(canServeAgyAcpModel("gemini-4-neon", { agyTier: "Bundled Trial" }), true);
  const offers = new Set(["gemini-4-neon", "opaque/native-v2"]);
  assert.equal(canServeAgyAcpModel("agy-acp/gemini-4-neon-high[1m]", trial, offers), true);
  assert.equal(canServeAgyAcpModel("opaque/native-v2", trial, offers), true);
  assert.equal(canServeAgyAcpModel("other/native-v2", trial, offers), false);
  assert.equal(
    canServeAgyAcpModel("gemini-4-neon-low", trial, new Set(["gemini-4-neon-high"])),
    false
  );
});

test("a trial is distinct from a subscription, even when its label includes Pro", () => {
  for (const value of ["Google AI Pro · Trial", "pro-trial", "pro trial"]) {
    for (const key of ["agyTier", "agyPlanType", "plan"]) {
      const plan = resolvePlanValue("Unknown", { [key]: value }, provider);
      const tier = normalizePlanTier(plan, provider);
      assert.equal(tier.key, "trial");
      assert.equal(tier.label, "Pro Trial");
    }
  }
  assert.equal(normalizePlanTier("Google AI Pro", provider).key, "pro");
  assert.equal(normalizePlanTier("Google AI Ultra", provider).key, "ultra");
  assert.equal(resolvePlanValue(null, { agyModels: ["gemini"] }, provider), null);
});

test("a full Claude window without a reset survives CLI, router, and dashboard parsing", async () => {
  const { normalizeConnectionQuotas } = await import("../../src/domain/quotaCache.ts");
  const groups = [
    {
      name: "Claude and GPT models",
      models: ["claude-opus-test"],
      buckets: [
        { window: "weekly", remaining_fraction: 1, models: [{ id: "claude-sonnet-test" }] },
        { window: "5h", remaining_fraction: 0.7 },
      ],
    },
  ];
  const usage = buildAgyCliUsage(JSON.stringify({ command: { data: { groups } } }));
  assert.deepEqual(usage.quotaGroups[0].models, ["claude-opus-test", "claude-sonnet-test"]);
  const weekly = usage.quotas.claude_gpt_weekly;
  assert.equal(weekly.unlimited, false);
  assert.equal(weekly.total, 100);
  assert.equal(weekly.used, 0);
  assert.equal(weekly.resetAt, null);
  assert.equal(usage.quotas.claude_gpt_session.used, 30);
  assert.equal(parseQuotaData(provider, usage).length, 2);
  const old = {
    claude_gpt_weekly: { ...weekly, total: 0, unlimited: true },
    claude_gpt_session: { unlimited: true, remainingFraction: 0.7 },
  };
  const normalized = normalizeConnectionQuotas(old, provider);
  assert.equal(normalized.claude_gpt_weekly.remainingPercentage, 100);
  assert.equal(normalized.claude_gpt_session.remainingPercentage, 70);
  assert.equal(parseQuotaData(provider, { quotas: old }).length, 2);
  assert.equal(parseQuotaData(provider, { quotas: { empty: { unlimited: true } } }).length, 0);
});

test("failed manual quota reads retain a snapshot only for the current login", async (t) => {
  const { createProviderConnection, updateProviderConnection } =
    await import("../../src/lib/db/providers.ts");
  const { setProviderLimitsCache, getProviderLimitsCache } =
    await import("../../src/lib/db/providerLimits.ts");
  const { fetchAndPersistProviderLimits } = await import("../../src/lib/usage/providerLimits.ts");
  const saved = process.env.AGY_PATH;
  const install = process.env.OMNIROUTE_AGY_AUTOINSTALL;
  process.env.OMNIROUTE_AGY_AUTOINSTALL = "0";
  const binary = join(directory, process.platform === "win32" ? "unavailable.cmd" : "unavailable");
  writeFileSync(binary, process.platform === "win32" ? "@exit /b 1\r\n" : "#!/bin/sh\nexit 1\n", {
    mode: 0o700,
    encoding: "utf8",
  });
  process.env.AGY_PATH = binary;
  t.after(() => {
    if (install === undefined) delete process.env.OMNIROUTE_AGY_AUTOINSTALL;
    else process.env.OMNIROUTE_AGY_AUTOINSTALL = install;
    if (saved === undefined) delete process.env.AGY_PATH;
    else process.env.AGY_PATH = saved;
  });
  const providerSpecificData = { agyHome: "aaaabbbb", agyStorage: "file" };
  const row = await createProviderConnection({
    provider,
    authType: "none",
    name: "Quota",
    providerSpecificData,
  });
  const id = String(row.id);
  const quotas = { claude_gpt_weekly: { remainingPercentage: 80, quotaSource: "agyUsage" } };
  const fetchedAt = new Date(1000).toISOString();
  const previous = {
    quotas,
    quotaGroups: [{ id: "claude_gpt" }],
    fetchedAt,
    plan: "Pro",
    message: null,
  };
  setProviderLimitsCache(id, previous, undefined, undefined, providerSpecificData.agyHome);
  const result = await fetchAndPersistProviderLimits(id, "manual", { allowAgyCli: true });
  assert.deepEqual(result.usage.quotas, quotas);
  assert.deepEqual(result.usage.quotaGroups, previous.quotaGroups);
  assert.equal(result.usage._stale, true);
  assert.equal(result.usage.fetchedAt, fetchedAt);
  assert.equal(getProviderLimitsCache(id)?.fetchedAt, fetchedAt);
  await updateProviderConnection(id, {
    providerSpecificData: {
      ...providerSpecificData,
      agyHome: "ccccdddd",
      importedAt: new Date().toISOString(),
    },
  });
  const next = await fetchAndPersistProviderLimits(id, "manual", { allowAgyCli: true });
  assert.notEqual(next.usage._stale, true);
  assert.deepEqual(next.usage.quotas, {});
});

test("ACP quotas and routing stay in the requested family", () => {
  const names = ["gemini_session", "claude_gpt_weekly", "gemini_4_argon_session"];
  assert.deepEqual(
    quotaWindowNamesForScope(names, { provider, requestedModel: "claude-opus-test" }),
    ["claude_gpt_weekly"]
  );
  assert.equal(getQuotaFetchScope(provider, "agy-acp/claude-sonnet-test"), "family:claude");
  const quotas = Object.fromEntries(names.map((name) => [name, { remainingPercentage: 100 }]));
  const clean = sanitizeUsageQuotasForProvider(provider, { quotas: { ...quotas, bogus: {} } });
  assert.deepEqual(clean.quotas, quotas);
});
