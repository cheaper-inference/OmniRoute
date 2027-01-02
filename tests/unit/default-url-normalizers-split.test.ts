import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Split-guard for the default executor URL-normalizer extraction.
// The pure per-provider chat-URL normalizers live in default/urlNormalizers.ts
// (string transforms only). Host imports them back into buildUrl/transformRequest.
const HERE = dirname(fileURLToPath(import.meta.url));
const EXE = join(HERE, "../../open-sse/executors");
const HOST = join(EXE, "default.ts");
const LEAF = join(EXE, "default/urlNormalizers.ts");

test("leaf hosts the normalizers and does not import the host", () => {
  const src = readFileSync(LEAF, "utf8");
  for (const sym of [
    "normalizeOpenAIChatUrl",
    "normalizeSapChatUrl",
    "getOpenRouterConnectionPreset",
  ]) {
    assert.match(src, new RegExp(`export function ${sym}\\b`));
  }
  assert.doesNotMatch(src, /from "\.\.\/default\.ts"/);
});

test("host imports the normalizers back from the leaf", () => {
  const host = readFileSync(HOST, "utf8");
  assert.match(host, /from "\.\/default\/urlNormalizers\.ts"/);
});

test("normalizeOpenAIChatUrl appends chat/completions for a bare base URL", async () => {
  const { normalizeOpenAIChatUrl } =
    await import("../../open-sse/executors/default/urlNormalizers.ts");
  assert.match(normalizeOpenAIChatUrl("https://api.example.com"), /\/v1\/chat\/completions$/);
});

test("provider URLs keep a single endpoint suffix", async () => {
  const {
    normalizeBailianMessagesUrl,
    normalizeDataRobotChatUrl,
    normalizeSapChatUrl,
    normalizeXiaomiMimoChatUrl,
    normalizeOpenAIChatUrl,
  } = await import("../../open-sse/executors/default/urlNormalizers.ts");
  const base = "https://api.example.com";
  const chat = base + "/chat/completions";
  assert.equal(normalizeBailianMessagesUrl(base + "/messages?beta=true"), base + "/messages");
  assert.equal(normalizeDataRobotChatUrl(chat), chat);
  assert.equal(normalizeSapChatUrl(chat), chat);
  assert.equal(normalizeXiaomiMimoChatUrl(chat), chat);
  assert.equal(normalizeOpenAIChatUrl(base + "/v1/responses"), base + "/v1/responses");
});

test("missing base URLs retain provider defaults", async () => {
  const { normalizeDataRobotChatUrl, normalizeSapChatUrl } =
    await import("../../open-sse/executors/default/urlNormalizers.ts");
  const { DATAROBOT_DEFAULT_BASE_URL } = await import("../../open-sse/config/datarobot.ts");
  const { SAP_DEFAULT_BASE_URL } = await import("../../open-sse/config/sap.ts");
  for (const missing of [null, undefined]) {
    assert.equal(
      normalizeDataRobotChatUrl(missing),
      normalizeDataRobotChatUrl(DATAROBOT_DEFAULT_BASE_URL)
    );
    assert.equal(normalizeSapChatUrl(missing), normalizeSapChatUrl(SAP_DEFAULT_BASE_URL));
  }
});

test("a saved base URL that ends in an API version gets only /chat/completions", async () => {
  const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
  const executor = new DefaultExecutor("volcengine");
  const url = (baseUrl: string) =>
    executor.buildUrl("doubao-seed-2-0-lite-260215", true, 0, {
      providerSpecificData: { baseUrl },
    });
  for (const version of ["v1", "v2", "v3", "v4"]) {
    assert.equal(
      url(`https://ark.example.com/api/${version}/`),
      `https://ark.example.com/api/${version}/chat/completions`
    );
  }
  // A custom path without a version still gets /v1.
  assert.equal(
    url("https://proxy.example.com/v3/openai"),
    "https://proxy.example.com/v3/openai/v1/chat/completions"
  );
});
