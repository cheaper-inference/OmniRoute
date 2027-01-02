import test from "node:test";
import assert from "node:assert/strict";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import { applyDashScopeRequestShape } from "../../open-sse/executors/default/dashscopeRequest.ts";
import { resolveConnectionTargetFormat } from "../../open-sse/handlers/chatCore/targetFormat.ts";
import { parseImageModel } from "../../open-sse/config/imageRegistry.ts";
import { parseVideoModel } from "../../open-sse/config/videoRegistry.ts";
import { parseSpeechModel } from "../../open-sse/config/audioRegistry.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { fetchAlibabaPlanQuota } from "../../open-sse/services/bailianQuotaFetcher.ts";
import { usesCustomAddress } from "../../open-sse/services/usage/customAddress.ts";
import { resolveProviderAlias } from "../../open-sse/services/providerAlias.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { resolveProviderId } from "../../src/shared/constants/providers.ts";
import { isReservedProviderPrefix } from "../../src/shared/constants/reservedProviderPrefixes.ts";
import { findUnlistedRelayModel } from "../../src/app/api/v1/relay/chat/completions/relayModelList.ts";

const PLAN = "qwen-cloud-token-plan";
const HOST = "https://token-plan.maas.qwencloudapi.com";
const CHINA_HOST = "https://token-plan.maas.qianwenaiapi.com";

test.after(() => resetDbInstance());

/** What one request looks like on the wire: its protocol, address and key header. */
function wire(sourceFormat: string, data: Record<string, unknown> = {}, provider = PLAN) {
  const model = "qwen3.8-max";
  const { targetFormat, credentials } = resolveConnectionTargetFormat(
    { apiKey: "KEY", providerSpecificData: data },
    {
      provider,
      resolvedModel: model,
      apiFormat: undefined,
      sourceFormat,
      customModelTargetFormat: undefined,
    }
  );
  const executor = new DefaultExecutor(provider);
  const headers = new Headers(executor.buildHeaders(credentials, true) as Record<string, string>);
  return {
    targetFormat,
    url: executor.buildUrl(model, true, 0, credentials),
    // The name and the value of each key header that is sent.
    key: ["authorization", "x-api-key"].flatMap((name) => {
      const value = headers.get(name);
      return value === null ? [] : [`${name}: ${value}`];
    }),
  };
}

test("a request keeps the protocol of its client", () => {
  assert.deepEqual(wire("openai"), {
    targetFormat: "openai",
    url: `${HOST}/compatible-mode/v1/chat/completions`,
    key: ["authorization: Bearer KEY"],
  });
  assert.deepEqual(wire("openai-responses"), {
    targetFormat: "openai-responses",
    url: `${HOST}/compatible-mode/v1/responses`,
    key: ["authorization: Bearer KEY"],
  });
  assert.deepEqual(wire("claude"), {
    targetFormat: "claude",
    url: `${HOST}/apps/anthropic/v1/messages`,
    key: ["x-api-key: KEY"],
  });
  // A protocol that the plan does not speak goes out as Chat Completions.
  assert.equal(wire("gemini").targetFormat, "openai");
});

test("a protocol chosen on the connection applies to every client", () => {
  for (const sourceFormat of ["openai", "openai-responses", "claude"]) {
    for (const targetFormat of ["openai", "openai-responses", "claude"]) {
      assert.equal(wire(sourceFormat, { targetFormat }).targetFormat, targetFormat, sourceFormat);
    }
  }
});

test("other providers do not follow the client", () => {
  assert.equal(wire("claude", {}, "deepseek").targetFormat, "openai");
  assert.equal(wire("openai-responses", {}, "deepseek").targetFormat, "openai");
});

test("the China region uses its own host for the three protocols", () => {
  const region = "china-beijing";
  assert.equal(wire("openai", { region }).url, `${CHINA_HOST}/compatible-mode/v1/chat/completions`);
  assert.equal(
    wire("openai-responses", { region }).url,
    `${CHINA_HOST}/compatible-mode/v1/responses`
  );
  assert.equal(wire("claude", { region }).url, `${CHINA_HOST}/apps/anthropic/v1/messages`);
});

test("a saved former preset follows the region and the client", () => {
  for (const host of [
    "https://token-plan.ap-southeast-1.maas.aliyuncs.com",
    "https://token-plan.cn-beijing.maas.aliyuncs.com",
  ]) {
    for (const path of ["/apps/anthropic/v1", "/compatible-mode/v1", "/compatible-mode/v1/"]) {
      const baseUrl = `${host}${path}`;
      assert.equal(wire("claude", { baseUrl }).url, `${HOST}/apps/anthropic/v1/messages`, baseUrl);
      assert.equal(
        wire("openai", { baseUrl }).url,
        `${HOST}/compatible-mode/v1/chat/completions`,
        baseUrl
      );
      assert.equal(usesCustomAddress(PLAN, { providerSpecificData: { baseUrl } }), false, baseUrl);
    }
  }
});

test("an address of its own keeps one protocol, and a chosen one gets its path there", () => {
  const own = "https://gateway.example/v1";
  assert.equal(wire("claude", { baseUrl: own }).url, `${own}/chat/completions`);
  assert.equal(wire("openai", { baseUrl: own, targetFormat: "claude" }).url, `${own}/messages`);

  const workspace = "https://ws-1.ap-southeast-1.maas.aliyuncs.com";
  assert.equal(
    wire("openai", { baseUrl: `${workspace}/apps/anthropic/v1`, targetFormat: "claude" }).url,
    `${workspace}/apps/anthropic/v1/messages`
  );
  assert.equal(
    wire("openai", { baseUrl: `${workspace}/compatible-mode/v1`, targetFormat: "claude" }).url,
    `${workspace}/apps/anthropic/v1/messages`
  );
});

const shape = (model: string, body: object, targetFormat?: string, provider = PLAN) =>
  applyDashScopeRequestShape(
    provider,
    model,
    { model, ...body },
    { providerSpecificData: { targetFormat } }
  ) as Record<string, unknown>;

// The upstream answers 400 "auto does not support parameter(s): tool_choice" (and thinking_budget).
test("auto is sent without tool_choice and without a thinking budget, over every protocol", () => {
  for (const targetFormat of [undefined, "openai", "openai-responses", "claude"]) {
    const body = { tools: [{}], tool_choice: "auto" };
    assert.deepEqual(shape("auto", body, targetFormat), { model: "auto", tools: [{}] });
  }
  const thinking = { type: "enabled", budget_tokens: 2048 };
  assert.deepEqual(shape("auto", { thinking }, "claude").thinking, { type: "enabled" });
  assert.deepEqual(shape("qwen4-max", { thinking, tool_choice: { type: "auto" } }, "claude"), {
    model: "qwen4-max",
    thinking,
    tool_choice: { type: "auto" },
  });
  assert.deepEqual(
    shape("auto", { tool_choice: "auto" }, undefined, "qwen-cloud").tool_choice,
    "auto"
  );
});

// The upstream answers 400 "The value of the enable_thinking parameter is restricted to True."
test("a model that always reasons is not asked to stop over the Anthropic protocol", () => {
  const thinking = { type: "disabled" };
  for (const model of ["glm-5.4", "glm-5.3"]) {
    assert.equal("thinking" in shape(model, { thinking }, "claude"), false, model);
  }
  assert.deepEqual(shape("glm-5.2", { thinking }, "claude").thinking, thinking);
});

test("the Chat Completions switch for reasoning stays out of the other two protocols", () => {
  const body = { reasoning_effort: "high" };
  assert.equal(shape("qwen3.8-flash", body).enable_thinking, true);
  assert.equal(shape("qwen3.8-flash", body, "openai").enable_thinking, true);
  assert.equal("enable_thinking" in shape("qwen3.8-flash", body, "claude"), false);
  assert.equal("enable_thinking" in shape("qwen3.8-flash", body, "openai-responses"), false);
});

test("a Responses request keeps its own output limit for a model that always reasons", () => {
  const executor = new DefaultExecutor(PLAN);
  const responses = { model: "glm-5.4", input: [], max_output_tokens: 4000 };
  assert.deepEqual(executor.ensureThinkingBudget({ ...responses }, "glm-5.4"), responses);
  const chat = executor.ensureThinkingBudget({ model: "glm-5.4", messages: [] }, "glm-5.4");
  assert.equal(chat.max_tokens, 131_072);
});

test("the names of the merged bailian-coding-plan still work", () => {
  for (const name of ["bcp", "bailian-coding-plan", "qct", PLAN]) {
    assert.equal(resolveProviderAlias(name), PLAN, name);
    assert.equal(resolveProviderId(name), PLAN, name);
    assert.deepEqual(parseImageModel(`${name}/wan2.7-image`), {
      provider: PLAN,
      model: "wan2.7-image",
    });
    assert.deepEqual(parseVideoModel(`${name}/happyhorse-1.1-t2v`), {
      provider: PLAN,
      model: "happyhorse-1.1-t2v",
    });
    assert.deepEqual(parseSpeechModel(`${name}/qwen-audio-3.0-tts-plus`), {
      provider: PLAN,
      model: "qwen-audio-3.0-tts-plus",
    });
  }
  assert.equal(REGISTRY["bailian-coding-plan"], undefined);
  // A custom provider cannot take the old names over.
  assert.equal(isReservedProviderPrefix("bcp"), true);
  assert.equal(isReservedProviderPrefix("bailian-coding-plan"), true);
});

test("the model list of a relay token covers the plan under each of its names", () => {
  const names = ["bcp", "bailian-coding-plan", "qct", PLAN];
  const unlisted = (rule: string, model: string) =>
    findUnlistedRelayModel(JSON.stringify([rule]), new Request("http://localhost"), { model });
  for (const listed of names) {
    for (const asked of names) {
      assert.equal(unlisted(`${listed}/*`, `${asked}/glm-5.4`), null, `${listed} ${asked}`);
    }
  }
  assert.equal(unlisted("bcp*", "bcp/glm-5.4"), null);
  assert.equal(unlisted("bcp/glm*", "bcp/qwen4-max"), "bcp/qwen4-max");
  assert.equal(unlisted("bcp/*", "qwc/glm-5.4"), "qwc/glm-5.4");
});

test("a model of the plan that the catalog does not list keeps its route and its limits", async () => {
  const { getResolvedModelCapabilities } = await import("../../src/lib/modelCapabilities.ts");
  const { getModelInfoCore } = await import("../../open-sse/services/model.ts");
  // GET /models returns them, without any limit (2027-01-02).
  for (const model of [
    "qwen3.7-max",
    "qwen3.7-plus",
    "qwen3.6-flash",
    "glm-5.3",
    "glm-5.2",
    "deepseek-v4.1-flash",
    "deepseek-v4.1-flash-1017",
    "deepseek-v4-pro-0813",
    "deepseek-v4-pro",
    "deepseek-v4-flash-0731",
  ]) {
    const info = await getModelInfoCore(`qct/${model}`, {});
    assert.deepEqual([info.provider, info.model], [PLAN, model]);
    const { contextWindow } = getResolvedModelCapabilities({ provider: PLAN, model });
    assert.ok(contextWindow && contextWindow >= 1_000_000, `${model}: ${contextWindow}`);
  }
});

test("a model that left the list still finds the provider by its bare name", async () => {
  const { getModelInfoCore } = await import("../../open-sse/services/model.ts");
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  await createProviderConnection({
    provider: PLAN,
    authType: "apikey",
    name: "plan",
    apiKey: "k",
    isActive: true,
  });
  const listed = new Set(REGISTRY[PLAN].models.map(({ id }) => id));
  for (const model of [
    "qwen3.8-max-preview",
    "qwen3.7-max",
    "qwen3.7-plus",
    "qwen3.6-flash",
    "glm-5.2",
    "deepseek-v4-pro",
    "deepseek-v4.1-flash",
    "deepseek-v4-flash-0731",
  ]) {
    assert.equal((await getModelInfoCore(model, {})).provider, PLAN, model);
    assert.equal(listed.has(model), false, `${model} is not listed`);
  }
});

test("a bare name that meant another provider still does, until the plan's models are imported", async () => {
  const { getModelInfo } = await import("../../src/sse/services/model.ts");
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
  const connect = (provider: string) =>
    createProviderConnection({ provider, authType: "apikey", name: provider, apiKey: "k" });
  const provider = async (model: string) => (await getModelInfo(model)).provider;
  resetDbInstance();

  const { id } = (await connect(PLAN)) as { id: string };
  assert.equal(await provider("glm-5.4"), "zai");
  assert.equal(await provider("deepseek-v4.1-flash-1214"), "freetheai");
  assert.equal(await provider("qct/glm-5.4"), PLAN);

  const models = ["glm-5.4", "deepseek-v4.1-flash-1214"].map((model) => ({
    id: model,
    name: model,
    source: "api-sync",
  }));
  await replaceSyncedAvailableModelsForConnection(PLAN, id, models);
  assert.equal(await provider("glm-5.4"), PLAN);
  assert.equal(await provider("deepseek-v4.1-flash-1214"), PLAN);
  await connect("zai");
  assert.equal(await provider("glm-5.4"), "zai");
});

test("the bare name auto stays the auto combo", () => {
  const auto = REGISTRY[PLAN].models.find(({ id }) => id === "auto");
  assert.equal(auto?.requiresProviderPrefix, true);
});

test("the quota preflight reads the console of the cookie, and the Coding Plan API without one", async () => {
  const originalFetch = globalThis.fetch;
  // A cookie in the environment of the developer would stand in for the missing one.
  const saved = { ...process.env };
  delete process.env.QWEN_CLOUD_COOKIE;
  delete process.env.QWEN_CLOUD_SEC_TOKEN;
  const hosts: string[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    hosts.push(new URL(String(input)).hostname);
    const data = String(input).includes("%2Fusage")
      ? { per1WeekPercentage: 0.25, per1WeekResetTime: 1787254140000 }
      : {};
    return Response.json({
      code: "200",
      data: { success: true, DataV2: { data: { code: "SUCCESS", success: true, data } } },
    });
  }) as typeof fetch;
  try {
    const quota = await fetchAlibabaPlanQuota("plan-with-cookie", {
      provider: PLAN,
      apiKey: "k",
      providerSpecificData: {
        qwenCloudCookie: "login_qwencloud_ticket=abc",
        qwenCloudSecToken: "token",
      },
    });
    assert.equal(quota?.percentUsed, 0.25);
    assert.deepEqual([...new Set(hosts)], ["cs-data.qwencloud.com"]);

    hosts.length = 0;
    await fetchAlibabaPlanQuota("plan-without-cookie", { provider: PLAN, apiKey: "k" });
    assert.deepEqual([...new Set(hosts)], ["modelstudio.console.alibabacloud.com"]);
  } finally {
    globalThis.fetch = originalFetch;
    for (const name of ["QWEN_CLOUD_COOKIE", "QWEN_CLOUD_SEC_TOKEN"]) {
      if (saved[name] !== undefined) process.env[name] = saved[name];
    }
  }
});
