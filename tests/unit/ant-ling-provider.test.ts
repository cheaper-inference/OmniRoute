import test from "node:test";
import assert from "node:assert/strict";

import { getRegistryEntry } from "../../open-sse/config/providerRegistry.ts";
import { resolveAlternateFormat } from "../../open-sse/config/providers/alternateFormats.ts";
import { acceptsThinkingDisabled } from "../../open-sse/config/thinkingDisabledProviders.ts";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import { requiredOutputHeadroom } from "../../open-sse/handlers/chatCore/finalOutputBudget.ts";
import { hasUnsupportedRemoteVisionImages } from "../../open-sse/handlers/chatCore/nativeVisionTransport.ts";
import { prepareUpstreamBody } from "../../open-sse/handlers/chatCore/upstreamBody.ts";
import { normalizeAntLingThinking } from "../../open-sse/services/antLingThinking.ts";
import {
  addCustomAlias,
  removeCustomAlias,
  resolveModelAlias,
} from "../../open-sse/services/modelDeprecation.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";
import { parseUpstreamError } from "../../open-sse/utils/error.ts";
import { getResolvedModelCapabilities } from "../../src/lib/modelCapabilities.ts";
import { getPricingForModel } from "../../src/shared/constants/pricing.ts";

// https://developer.ant-ling.com/en/docs/ (checked 2027-01-02).
const ids = () => getRegistryEntry("ant-ling")?.models.map((model) => model.id) ?? [];

test("the list has only the models Ant Ling still serves, newest first", () => {
  assert.deepEqual(ids(), [
    "Ling-3.3-flash",
    "Ling-3.2-flash",
    "Ling-3.2-air",
    "Ling-3.1-flash",
    "Ling-3.0-tiny",
  ]);
});

test("context window and inputs follow the model pages", () => {
  const read = (id: string) => {
    const caps = getResolvedModelCapabilities(`ant-ling/${id}`);
    return [caps.contextWindow, caps.supportsVision, caps.toolCalling, caps.reasoning];
  };
  assert.deepEqual(read("Ling-3.3-flash"), [1_000_000, true, true, true]);
  assert.deepEqual(read("Ling-3.2-flash"), [1_000_000, true, true, true]);
  assert.deepEqual(read("Ling-3.2-air"), [1_000_000, true, true, true]);
  assert.deepEqual(read("Ling-3.1-flash"), [1_000_000, false, true, true]);
  const video = Object.fromEntries(
    getRegistryEntry("ant-ling")!.models.map((model) => [model.id, model.supportsVideo === true])
  );
  assert.deepEqual(
    Object.keys(video).filter((id) => video[id]),
    ["Ling-3.2-flash", "Ling-3.2-air"]
  );
});

const SUCCESSORS: Record<string, string> = {
  "Ling-1T": "Ling-3.3-flash",
  "Ling-2.5-1T": "Ling-3.3-flash",
  "Ling-2.6-1T": "Ling-3.3-flash",
  "Ling-2.6-flash": "Ling-3.3-flash",
  "Ling-3.0-flash": "Ling-3.3-flash",
  "Ling-3.0-flash-VL": "Ling-3.2-flash",
  "Ring-1T": "Ling-3.3-flash",
  "Ring-2.5-1T": "Ling-3.3-flash",
  "Ring-2.6-1T": "Ling-3.3-flash",
};

test("a retired name goes to the replacement Ant Ling recommends", () => {
  for (const [retired, successor] of Object.entries(SUCCESSORS)) {
    assert.equal(resolveModelAlias(retired, "ant-ling"), successor, retired);
    assert.equal(resolveModelAlias(retired, "ling"), successor, `ling/${retired}`);
    assert.ok(ids().includes(successor), successor);
    assert.ok(!ids().includes(retired), retired);
    // Another host may still serve the open weights under the same name.
    assert.equal(resolveModelAlias(retired, "huggingchat"), retired);
  }
  for (const id of ids()) assert.equal(resolveModelAlias(id, "ant-ling"), id);
});

test("a retired name has the limits and inputs of its replacement", () => {
  const read = (id: string) => {
    const caps = getResolvedModelCapabilities(id);
    return [caps.contextWindow, caps.supportsVision, caps.supportsVideo, caps.toolCalling];
  };
  for (const [retired, successor] of Object.entries(SUCCESSORS)) {
    const served = read(`ant-ling/${successor}`);
    assert.deepEqual(served, [1_000_000, true, successor === "Ling-3.2-flash", true]);
    assert.deepEqual(read(`ant-ling/${retired}`), served, retired);
    assert.deepEqual(read(`ling/${retired}`), served, `ling/${retired}`);
  }
  // An operator's own alias sends the name elsewhere, so the built-in replacement says nothing.
  addCustomAlias("Ling-1T", "my-own-model");
  try {
    assert.equal(read("ant-ling/Ling-1T")[0], null);
  } finally {
    removeCustomAlias("Ling-1T");
  }
});

test("thinking is written as Ling's on/off switch", () => {
  const messages = [{ role: "user", content: "hi" }];
  const cases: Array<[Record<string, unknown>, Record<string, unknown>]> = [
    [{}, {}],
    [{ reasoning_effort: "none" }, { thinking: { type: "disabled" } }],
    [{ reasoning_effort: "OFF" }, { thinking: { type: "disabled" } }],
    [{ reasoning: { effort: "none" } }, { thinking: { type: "disabled" } }],
    [{ reasoning_effort: "high" }, {}],
    [
      { thinking: { type: "disabled" }, reasoning_effort: "high" },
      { thinking: { type: "disabled" } },
    ],
    [{ thinking: { type: "enabled", budget_tokens: 2048 } }, { thinking: { type: "enabled" } }],
    [{ thinking: { type: "adaptive" } }, { thinking: { type: "enabled" } }],
  ];
  for (const [sent, expected] of cases) {
    const body = { model: "Ling-3.3-flash", messages, ...sent };
    const before = structuredClone(body);
    assert.deepEqual(normalizeAntLingThinking(body), {
      model: "Ling-3.3-flash",
      messages,
      ...expected,
    });
    assert.deepEqual(body, before, "the input is not changed");
  }
  assert.equal(acceptsThinkingDisabled("ant-ling"), true);
});

test("a Chat request with effort none reaches Ant Ling with thinking off", async () => {
  const body = {
    model: "Ling-3.3-flash",
    messages: [{ role: "user", content: "hi" }],
    reasoning_effort: "none",
  };
  const sent = (await prepareUpstreamBody({
    translatedBody: body,
    rawBody: body,
    modelToCall: "Ling-3.3-flash",
    originModel: "Ling-3.3-flash",
    provider: "ant-ling",
    targetFormat: FORMATS.OPENAI,
    sourceFormat: FORMATS.OPENAI,
    credentials: null,
  } as unknown as Parameters<typeof prepareUpstreamBody>[0])) as Record<string, unknown>;
  assert.deepEqual(sent.thinking, { type: "disabled" });
  assert.equal("reasoning_effort" in sent, false);
});

test("a connection can use the Anthropic-compatible endpoint", () => {
  const entry = getRegistryEntry("ant-ling");
  const alternate = resolveAlternateFormat(entry, { targetFormat: "claude" });
  assert.equal(alternate?.baseUrl, "https://api.ant-ling.com/anthropic/v1/messages");

  const executor = new DefaultExecutor("ant-ling");
  const url = (providerSpecificData: Record<string, unknown>) =>
    executor.buildUrl("Ling-3.3-flash", true, 0, { providerSpecificData } as never);
  assert.equal(url({}), "https://api.ant-ling.com/v1/chat/completions");
  assert.equal(
    url({ targetFormat: "claude" }).split("?")[0],
    "https://api.ant-ling.com/anthropic/v1/messages"
  );

  const headers = (providerSpecificData: Record<string, unknown>) => {
    const sent = executor.buildHeaders({ apiKey: "k", providerSpecificData } as never, true);
    return Object.fromEntries(Object.entries(sent).map(([name, v]) => [name.toLowerCase(), v]));
  };
  const openai = headers({});
  assert.equal(openai.authorization, "Bearer k");
  assert.equal(openai["x-api-key"], undefined);
  const claude = headers({ targetFormat: "claude" });
  assert.equal(claude["x-api-key"], "k");
  assert.equal(claude.authorization, undefined);
  assert.equal(claude["anthropic-version"], "2023-06-01");
});

test("an image link is refused where Ant Ling takes Base64 only", () => {
  const image = (url: string) => ({
    messages: [{ role: "user", content: [{ type: "image_url", image_url: { url } }] }],
  });
  const link = image("https://example.com/cat.png");
  const inline = image("data:image/png;base64,iVBORw0KGgo=");
  assert.equal(hasUnsupportedRemoteVisionImages("ant-ling", FORMATS.OPENAI, link), true);
  assert.equal(hasUnsupportedRemoteVisionImages("ant-ling", FORMATS.OPENAI, inline), false);
  assert.equal(hasUnsupportedRemoteVisionImages("openai", FORMATS.OPENAI, link), false);
});

test("a blocked prompt (428) gets the structured refusal code", async () => {
  const read = async (provider: string, status: number, body: string) =>
    (await parseUpstreamError(new Response(body, { status }), provider)).errorCode;
  const blocked = JSON.stringify({
    error: { code: 428, message: "Beyond my scope as an AI, Try another question" },
  });
  assert.equal(await read("ant-ling", 428, blocked), "content_filter");
  assert.equal(await read("ant-ling", 428, "not json"), "content_filter");
  // 428 has no such meaning for other providers, and other Ant Ling errors keep their own code.
  assert.notEqual(await read("openai", 428, blocked), "content_filter");
  assert.notEqual(await read("ant-ling", 429, blocked), "content_filter");
});

test("a small output limit stays as the client set it on the Anthropic endpoint", () => {
  const translate = (extra: Record<string, unknown>) =>
    translateRequest(
      FORMATS.OPENAI,
      FORMATS.CLAUDE,
      "Ling-3.3-flash",
      { max_tokens: 1024, messages: [{ role: "user", content: "hi" }], ...extra },
      true,
      { _provider: "ant-ling" },
      "ant-ling"
    ) as { max_tokens: number; thinking?: Record<string, unknown> };
  for (const effort of ["low", "medium", "high"]) {
    const sent = translate({ reasoning_effort: effort });
    assert.equal(sent.max_tokens, 1024, effort);
    assert.deepEqual(normalizeAntLingThinking({ ...sent }).thinking, { type: "enabled" }, effort);
  }
  for (const off of [{ reasoning_effort: "none" }, { reasoning: { effort: "none" } }]) {
    assert.deepEqual(translate(off).thinking, { type: "disabled" }, JSON.stringify(off));
  }
  assert.equal(translate({ reasoning: { effort: "high" } }).thinking, undefined);
});

test("the output gate reserves no thinking budget that Ant Ling never gets", () => {
  const body = { max_tokens: 1024, reasoning_effort: "high", messages: [] };
  const headroom = (provider: string) =>
    requiredOutputHeadroom(body, FORMATS.OPENAI, FORMATS.CLAUDE, "Ling-3.3-flash", provider);
  assert.equal(headroom("ant-ling"), 0);
  assert.ok(headroom("deepseek") > 1024, "a provider with a thinking budget still reserves it");
});

test("every model with a published price has one", () => {
  const price = (id: string) => {
    const row = getPricingForModel("ant-ling", id);
    return row && [row.input, row.output, row.cached];
  };
  assert.deepEqual(price("Ling-3.3-flash"), [0.33, 1.32, 0.033]);
  assert.deepEqual(price("Ling-3.2-flash"), [0.3, 0.9, 0.06]);
  assert.deepEqual(price("Ling-3.2-air"), [0.075, 0.225, 0.015]);
  assert.deepEqual(price("Ling-3.1-flash"), [0.3, 0.9, 0.06]);
  assert.equal(price("Ling-3.0-tiny"), null);
});
