/**
 * A retired or renamed model id is answered by its replacement. A rule that refuses the replacement
 * (blocked for the key, denied by a key group, hidden) refuses the old id too. An allow rule keeps
 * naming what the client asks for.
 */
import test, { after, beforeEach } from "node:test";
import assert from "node:assert/strict";

const { createChatPipelineHarness } = await import("../integration/_chatPipelineHarness.ts");
const harness = await createChatPipelineHarness("replaced-model-deny-rules");
const { addGroupPermission, addKeyToGroup, createKeyGroup } =
  await import("../../src/lib/db/apiKeyGroups.ts");
const { createApiKey, isModelAllowedForKey, isModelBlockedByPatterns, updateApiKeyPermissions } =
  await import("../../src/lib/db/apiKeys.ts");
const { mergeModelCompatOverride, setModelAlias } = await import("../../src/lib/db/models.ts");
const { createProviderNode } = await import("../../src/lib/db/providers.ts");
const { replacementTarget, setCustomAliases } =
  await import("../../open-sse/services/modelDeprecation.ts");

const OLD = "openai/gpt-old-name";
const NEW = "openai/gpt-4o-mini";
const OTHER = "openai/gpt-4o";

let sent: string[] = [];

beforeEach(async () => {
  await harness.resetStorage();
  harness.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await harness.seedConnection("openai", { apiKey: "sk-fixture-openai" });
  setCustomAliases({ "gpt-old-name": "gpt-4o-mini" });
  sent = [];
  globalThis.fetch = (async (_url: unknown, init: { body?: unknown } = {}) => {
    const { model } = JSON.parse(String(init.body ?? "{}"));
    sent.push(String(model));
    return harness.buildOpenAIResponse("answer from " + model, model);
  }) as typeof fetch;
});

after(async () => {
  setCustomAliases({});
  await harness.cleanup();
});

type KeyRules = Parameters<typeof updateApiKeyPermissions>[1];

async function keyWith(rules: KeyRules, groupRules: [string, "allow" | "deny"][] = []) {
  const created = await createApiKey("key", "0000000000000000");
  await updateApiKeyPermissions(created.id, rules);
  if (groupRules.length) {
    const group = createKeyGroup("group");
    for (const [pattern, access] of groupRules) addGroupPermission(group.id, pattern, access);
    addKeyToGroup(created.id, group.id);
  }
  return created.key as string;
}

async function ask(authKey: string, model: string): Promise<number> {
  const body = { model, stream: false, messages: [{ role: "user", content: "Hello" }] };
  const response = await harness.handleChat(harness.buildRequest({ authKey, body }));
  await response.text();
  return response.status;
}

test("a model blocked for the key is refused under its old name too", async () => {
  const key = await keyWith({ blockedModels: [NEW] });
  assert.equal(await ask(key, NEW), 403);
  assert.equal(await ask(key, OLD), 403);
  assert.deepEqual(sent, []);
  assert.equal(await ask(key, OTHER), 200);
});

test("a model denied by a key group is refused under its old name too", async () => {
  const key = await keyWith({}, [
    ["*", "allow"],
    [NEW, "deny"],
  ]);
  assert.equal(await ask(key, OLD), 403);
  assert.deepEqual(sent, []);
  assert.equal(await ask(key, OTHER), 200);
});

test("a hidden model is refused under its old name too", async () => {
  mergeModelCompatOverride("openai", "gpt-4o-mini", { isHidden: true });
  const key = await keyWith({});
  assert.equal(await ask(key, OLD), 404);
  assert.deepEqual(sent, []);
  assert.equal(await ask(key, OTHER), 200);
});

test("a key that allows only the old name keeps working", async () => {
  const key = await keyWith({ modelAccessMode: "restricted", allowedModels: [OLD] });
  assert.equal(await ask(key, OLD), 200);
  assert.deepEqual(sent, ["gpt-4o-mini"]);
  assert.equal(await ask(key, NEW), 403);

  const grouped = await keyWith({}, [[OLD, "allow"]]);
  assert.equal(await ask(grouped, OLD), 200);
});

test("a combo target follows the same rule, unless the key names the combo", async () => {
  await harness.combosDb.createCombo({
    name: "team-combo",
    strategy: "priority",
    models: [OLD],
    config: { maxRetries: 0, retryDelayMs: 0 },
  });
  const any = await keyWith({ blockedModels: [NEW], allowedCombos: ["combo/*"] });
  assert.notEqual(await ask(any, "team-combo"), 200);
  assert.deepEqual(sent, []);

  const named = await keyWith({ blockedModels: [NEW], allowedCombos: ["team-combo"] });
  assert.equal(await ask(named, "team-combo"), 200);
  assert.deepEqual(sent, ["gpt-4o-mini"]);
});

test("a rule without a provider covers a request without one", async () => {
  for (const pattern of ["gpt-4o-mini", "*mini"]) {
    const key = await keyWith({ blockedModels: [pattern] });
    assert.equal(await ask(key, "gpt-old-name"), 403, pattern);
  }
  await harness.combosDb.createCombo({
    name: "bare-combo",
    strategy: "priority",
    models: ["gpt-old-name"],
    config: { maxRetries: 0, retryDelayMs: 0 },
  });
  const combo = await keyWith({ blockedModels: ["gpt-4o-mini"], allowedCombos: ["combo/*"] });
  assert.notEqual(await ask(combo, "bare-combo"), 200);
  assert.deepEqual(sent, []);

  const free = await keyWith({ blockedModels: ["gpt-4o"] });
  assert.equal(await ask(free, "gpt-old-name"), 200);
  const named = await keyWith({ blockedModels: ["gpt-4o-mini"], allowedCombos: ["bare-combo"] });
  assert.equal(await ask(named, "bare-combo"), 200);
  assert.deepEqual(sent, ["gpt-4o-mini", "gpt-4o-mini"]);
});

test("a rule without a provider says nothing about an alias or about a name with a slash", async () => {
  await createProviderNode({
    id: "openai-compatible-chat-slash",
    type: "openai-compatible",
    name: "Slash",
    prefix: "slash",
    apiType: "chat",
    baseUrl: "https://slash.example.test/v1",
  });
  setCustomAliases({
    "gpt-old-name": "gpt-4o-mini",
    "anthropic/old-name": "anthropic/new-name",
    "plain-old-name": "anthropic/new-name",
  });
  // Each target answers 200 today under the alias, and its current name does too.
  const cases = [
    ["gpt-4o-mini", "openai/gpt-old-name"],
    ["gpt-4o-mini", "openai/gpt-4o-mini"],
    ["gpt-4o-mini", "slash/gpt-old-name"],
    ["gpt-4o-mini", "slash/gpt-4o-mini"],
    ["anthropic/*", "slash/anthropic/some-model"],
    ["anthropic/*", "slash/anthropic/old-name"],
  ];
  for (const [pattern, target] of cases) {
    const key = await keyWith({ blockedModels: [pattern] });
    assert.equal(await isModelAllowedForKey(key, "house-model", target), true, target);
  }
  const plain = await keyWith({ blockedModels: ["anthropic/*"] });
  assert.equal(await isModelAllowedForKey(plain, "plain-old-name", "slash/plain-old-name"), true);
  const full = await keyWith({ blockedModels: ["slash/anthropic/new-name"] });
  assert.equal(await isModelAllowedForKey(full, "house-model", "slash/anthropic/old-name"), false);

  for (const [index, target] of ["openai/gpt-old-name", "openai/anthropic/old-name"].entries()) {
    const name = "alias-combo-" + index;
    await setModelAlias("house-model-" + index, target);
    await harness.combosDb.createCombo({
      name,
      strategy: "priority",
      models: ["house-model-" + index],
      config: { maxRetries: 0, retryDelayMs: 0 },
    });
    const blockedModels = ["gpt-4o-mini", "anthropic/*"];
    const combo = await keyWith({ blockedModels, allowedCombos: ["combo/*"] });
    assert.equal(await ask(combo, name), 200, target);
  }
  assert.deepEqual(sent, ["gpt-4o-mini", "anthropic/new-name"]);
});

test("the [1m] suffix does not hide the replacement from a deny rule", async () => {
  setCustomAliases({ "claude-old-name": "claude-sonnet-4-5" });
  const key = await keyWith({ blockedModels: ["claude/claude-sonnet-4-5"] });
  assert.equal(await isModelAllowedForKey(key, "claude/claude-old-name[1m]"), false);
  assert.equal(await isModelAllowedForKey(key, "claude/claude-haiku-4-5[1m]"), true);
});

test("the built-in replacements count, except where the provider still serves the old id", async () => {
  setCustomAliases({});
  const pair = ["gemini/gemini-1.5-pro", "gemini/gemini-2.5-pro"];
  assert.equal(replacementTarget(pair[0]), pair[1]);
  assert.equal(await isModelBlockedByPatterns([pair[1]], pair[0]), true);
  const key = await keyWith({ blockedModels: [pair[1]] });
  assert.equal(await isModelAllowedForKey(key, pair[0]), false);

  // OpenCode Go serves qwen3.8-max itself, so a rule on the other id says nothing about it.
  const served = "opencode-go/qwen3.8-max";
  assert.equal(replacementTarget("openai/qwen3.8-max"), "openai/qwen3.8-max-preview");
  assert.equal(replacementTarget(served), null);
  assert.equal(await isModelBlockedByPatterns([served + "-preview"], served), false);

  assert.equal(replacementTarget("combo/gemini-1.5-pro"), null);
  assert.equal(replacementTarget("gemini-1.5-pro"), null);
  assert.equal(replacementTarget(OTHER), null);
});
