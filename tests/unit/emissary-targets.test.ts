import assert from "node:assert/strict";
import { after, test } from "node:test";

import type { ResolvedComboTarget } from "../../open-sse/services/combo/types.ts";
import { emissaryRoutingConfigSchema } from "../../open-sse/services/emissary/schema.ts";
import {
  emissaryUsageRequiredResponse,
  findUsageBlocks,
  resolveEmissaryPool,
} from "../../open-sse/services/emissary/targets.ts";
import { addCustomModel } from "../../src/lib/db/models.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { createProviderNode } from "../../src/lib/db/providers/nodes.ts";
import { emissaryHost } from "../../src/lib/emissary/host.ts";

after(() => resetDbInstance());

const OPUS = "anthropic/claude-opus-5-5";
const GPT = "openai/gpt-5.2"; // sent as Chat Completions

type Row = {
  id: string;
  provider: string;
  authType?: string;
  isActive?: boolean;
  providerSpecificData?: Record<string, unknown>;
};

const off = { disableStreamOptions: true };

function connections(...rows: Row[]) {
  return async (filter?: Record<string, unknown>) =>
    rows.filter((row) => row.provider === filter?.provider);
}

function target(modelStr: string, over: Partial<ResolvedComboTarget> = {}): ResolvedComboTarget {
  const provider = modelStr.split("/")[0];
  return {
    kind: "model",
    stepId: modelStr,
    executionKey: modelStr,
    modelStr,
    provider,
    providerId: null,
    connectionId: null,
    weight: 0,
    label: null,
    ...over,
  };
}

function config(...targets: string[]) {
  return emissaryRoutingConfigSchema.parse({
    routerModel: "router-1",
    default: "m0",
    models: targets.map((t, i) => ({ label: `m${i}`, targets: [t] })),
  });
}

function pool(args: Partial<Parameters<typeof resolveEmissaryPool>[0]>) {
  return resolveEmissaryPool({
    host: emissaryHost,
    targets: [target(GPT)],
    config: config(GPT),
    streaming: true,
    sourceFormat: "openai",
    checkUsage: true,
    getConnections: connections(),
    ...args,
  });
}

test("pool: unmapped targets are dropped, mapped ones kept in order", async () => {
  const targets = [target(GPT), target("openai/unmapped"), target("kiro/x"), target(OPUS)];
  const result = await pool({
    targets,
    config: config(OPUS, GPT, "kiro/x"),
    checkUsage: false,
    getConnections: connections({ id: "c1", provider: "openai", providerSpecificData: off }),
  });
  assert.deepEqual(result.usable, [targets[0], targets[2], targets[3]]);
  assert.deepEqual(result.blocked, []);
});

test("pool: two connections, one with usage off", async () => {
  const getConnections = connections(
    { id: "c1", provider: "openai", providerSpecificData: off },
    { id: "c2", provider: "openai" },
    { id: "c3", provider: "openai" }
  );
  const open = target(GPT);
  const scoped = target(GPT, { allowedConnectionIds: ["c1", "c2"] });
  const result = await pool({ targets: [open, scoped], getConnections });
  assert.deepEqual(
    result.usable.map((t) => t.allowedConnectionIds),
    [["c2", "c3"], ["c2"]]
  );
  assert.deepEqual(result.blocked, []);
  assert.equal(open.allowedConnectionIds, undefined);
  assert.deepEqual(scoped.allowedConnectionIds, ["c1", "c2"]);

  const allOff = connections(
    { id: "c1", provider: "openai", providerSpecificData: off },
    { id: "c2", provider: "openai", providerSpecificData: off }
  );
  const none = await pool({
    targets: [target(GPT), target(GPT, { executionKey: "again" })],
    getConnections: allOff,
  });
  assert.deepEqual(none.usable, []);
  assert.deepEqual(none.blocked, [
    { modelStr: GPT, provider: "openai", reason: "stream_usage_disabled" },
  ]);
});

test("pool: nothing to narrow leaves the target as it is", async () => {
  const open = target(GPT);
  const result = await pool({
    targets: [open],
    getConnections: connections({ id: "c1", provider: "openai" }),
  });
  assert.equal(result.usable[0], open);
});

test("pool: the key's allowed connections decide which accounts count", async () => {
  const getConnections = connections(
    { id: "c1", provider: "openai", providerSpecificData: off },
    { id: "c2", provider: "openai" }
  );
  const result = await pool({ getConnections, apiKeyAllowedConnections: ["c1"] });
  assert.deepEqual(result.usable, []);
  assert.equal(result.blocked.length, 1);
});

test("pool: a pinned target is judged by its pinned connection alone", async () => {
  const getConnections = connections(
    { id: "c1", provider: "openai", providerSpecificData: off },
    { id: "c2", provider: "openai" }
  );
  const pinnedOff = target(GPT, { connectionId: "c1", allowedConnectionIds: ["c1"] });
  const pinnedOn = target(GPT, { connectionId: "c2", executionKey: "on" });
  assert.equal((await pool({ targets: [pinnedOff], getConnections })).blocked.length, 1);
  const both = await pool({ targets: [pinnedOff, pinnedOn], getConnections });
  assert.deepEqual(both.usable, [pinnedOn]);
  assert.deepEqual(both.blocked, []); // the model is still served
});

test("pool: no active connection, or the lookup throws → usable", async () => {
  const inactive = connections({
    id: "c1",
    provider: "openai",
    isActive: false,
    providerSpecificData: off,
  });
  const throwing = async () => {
    throw new Error("db down");
  };
  for (const getConnections of [connections(), inactive, throwing]) {
    const open = target(GPT);
    const result = await pool({ targets: [open], getConnections });
    assert.deepEqual(result.usable, [open]);
    assert.deepEqual(result.blocked, []);
  }
});

test("pool: a provider without counts is blocked even with no connection", async () => {
  const result = await pool({ targets: [target("kiro/x")], config: config("kiro/x") });
  assert.deepEqual(result.usable, []);
  assert.equal(result.blocked[0].reason, "provider_has_no_counts");
});

test("pool: a target served by a subscription account is in subscriptionModels", async () => {
  const result = await pool({
    targets: [target(GPT), target(OPUS)],
    config: config(GPT, OPUS),
    getConnections: connections(
      { id: "c1", provider: "openai", authType: "apikey" },
      { id: "c2", provider: "anthropic", authType: "oauth" }
    ),
  });
  assert.deepEqual([...result.subscriptionModels], [OPUS]);
});

test("pool: a provider alias in the config or the combo still matches", async () => {
  const getConnections = connections({ id: "c1", provider: "codex", authType: "oauth" });
  for (const [combo, mapped] of [
    ["codex/gpt-5.2", "cx/gpt-5.2"],
    ["cx/gpt-5.2", "codex/gpt-5.2"],
  ]) {
    const result = await pool({
      targets: [target(combo)],
      config: config(mapped),
      getConnections,
    });
    assert.deepEqual(
      result.usable.map((t) => t.modelStr),
      [combo]
    );
    // the config's own string, which is what buildRouterConfig compares with
    assert.deepEqual([...result.subscriptionModels], [mapped]);
  }
});

test("save check: reports only models that no connection can serve with usage", async () => {
  const getConnections = connections(
    { id: "c1", provider: "openai", providerSpecificData: off },
    { id: "c2", provider: "openai" }
  );
  const step = (modelStr: string, connectionId: string | null = null) =>
    target(modelStr, { connectionId });
  assert.deepEqual(await findUsageBlocks([step(GPT)], emissaryHost, getConnections), []);
  assert.deepEqual(
    await findUsageBlocks([step(GPT, "c1"), step(GPT, "c2")], emissaryHost, getConnections),
    []
  );
  assert.deepEqual(await findUsageBlocks([step(GPT, "c1")], emissaryHost, getConnections), [
    { modelStr: GPT, provider: "openai", reason: "stream_usage_disabled" },
  ]);
  // no connection yet: allowed, unless the provider itself has no counts
  assert.deepEqual(
    await findUsageBlocks([step(OPUS), step("kiro/x")], emissaryHost, connections()),
    [{ modelStr: "kiro/x", provider: "kiro", reason: "provider_has_no_counts" }]
  );
});

const offOpenai = () => connections({ id: "c1", provider: "openai", providerSpecificData: off });

test("pool: per-model overrides are looked up, and a failed lookup keeps the model", async () => {
  for (const formats of [{ apiFormat: "responses" }, { targetFormat: "claude" }]) {
    const host = { ...emissaryHost, modelFormats: async () => formats };
    const result = await pool({ host, getConnections: offOpenai() });
    assert.equal(result.usable.length, 1);
    assert.deepEqual(result.blocked, []);
  }
  const failing = {
    ...emissaryHost,
    modelFormats: async (): Promise<never> => {
      throw new Error("no lookup");
    },
  };
  const result = await pool({ host: failing, getConnections: offOpenai() });
  assert.equal(result.usable.length, 1);
  assert.deepEqual(result.blocked, []);
});

test("pool: no override lookup unless a serving connection turned usage off", async () => {
  const calls: string[] = [];
  const host = {
    ...emissaryHost,
    modelFormats: async (modelStr: string) => {
      calls.push(modelStr);
      return {};
    },
  };
  await pool({ host, getConnections: connections({ id: "c1", provider: "openai" }) });
  await pool({ host, getConnections: offOpenai(), checkUsage: false });
  await pool({ host, getConnections: offOpenai(), apiKeyAllowedConnections: ["other"] });
  assert.deepEqual(calls, []);
  await pool({ host, getConnections: offOpenai() });
  assert.deepEqual(calls, [GPT]);
});

test("the app's override lookup reads the model's saved formats", async () => {
  await addCustomModel("openai", "my-responses-model", "Mine", "manual", "responses");
  assert.equal(
    (await emissaryHost.modelFormats("openai/my-responses-model")).apiFormat,
    "responses"
  );
  const result = await pool({
    targets: [target("openai/my-responses-model")],
    config: config("openai/my-responses-model"),
    getConnections: offOpenai(),
  });
  assert.deepEqual(result.blocked, []);
});

test("pool: a prefix-named compatible node is judged by its connection's node", async () => {
  const getConnections = async () => [
    { id: "c1", provider: "openai-compatible-responses-abc", providerSpecificData: off },
  ];
  const result = await pool({
    targets: [target("mynode/m")],
    config: config("mynode/m"),
    getConnections,
  });
  assert.equal(result.usable.length, 1);
});

test("pool: a subscription account that was narrowed out doesn't count", async () => {
  const getConnections = connections(
    { id: "c1", provider: "openai", authType: "oauth", providerSpecificData: off },
    { id: "c2", provider: "openai", authType: "apikey" }
  );
  assert.deepEqual([...(await pool({ getConnections })).subscriptionModels], []);
  const unchecked = await pool({ getConnections, checkUsage: false });
  assert.deepEqual([...unchecked.subscriptionModels], [GPT]);
});

test("save check: an alias spelling that is served clears the model", async () => {
  const getConnections = connections(
    { id: "c1", provider: "github", providerSpecificData: off },
    { id: "c2", provider: "github" }
  );
  const steps = [
    target("github/gpt-4.1", { connectionId: "c1" }),
    target("gh/gpt-4.1", { connectionId: "c2" }),
  ];
  assert.equal((await findUsageBlocks([steps[0]], emissaryHost, getConnections)).length, 1);
  assert.deepEqual(await findUsageBlocks(steps, emissaryHost, getConnections), []);
});

test("pool: a raw vendor/model on a node is looked up under the node", async () => {
  const node = "openai-compatible-chat-abc";
  await createProviderNode({ id: node, type: "openai-compatible", name: "Acme", prefix: "acme-n" });
  const save = (model: string, targetFormat?: string) =>
    addCustomModel(node, model, model, "manual", "chat-completions", ["chat"], targetFormat);
  await save("anthropic/claude-sonnet-5", "claude");
  await save("acme/plain-model", "openai-responses");
  await save("anthropic/claude-opus-5-5");

  const judge = (modelStr: string) =>
    pool({
      targets: [target(modelStr, { provider: node, providerId: node })],
      config: config(modelStr),
      getConnections: connections({ id: "c1", provider: node, providerSpecificData: off }),
    });
  for (const modelStr of ["anthropic/claude-sonnet-5", "acme/plain-model"]) {
    const result = await judge(modelStr);
    assert.deepEqual(result.blocked, [], modelStr);
    assert.equal(result.usable.length, 1, modelStr);
  }
  const plain = await judge("anthropic/claude-opus-5-5"); // saved without a format override
  assert.equal(plain.blocked[0]?.reason, "stream_usage_disabled");
});

test("400 names every model and what to do", async () => {
  const response = emissaryUsageRequiredResponse([
    {
      modelStr: "openai-compatible/my-model",
      provider: "openai-compatible",
      reason: "stream_usage_disabled",
    },
    { modelStr: "kiro/claude-opus-5.5", provider: "kiro", reason: "provider_has_no_counts" },
  ]);
  assert.equal(response.status, 400);
  const { error } = await response.json();
  assert.equal(error.code, "emissary_usage_required");
  assert.equal(error.type, "invalid_request_error");
  assert.match(
    error.message,
    /^Emissary routing needs token usage, and no model in this combo can report it\./
  );
  assert.match(
    error.message,
    /openai-compatible\/my-model: usage is turned off on this connection; set disableStreamOptions to false\./
  );
  assert.match(
    error.message,
    /kiro\/claude-opus-5\.5: this provider doesn't reliably return token counts; map a different model\./
  );
  assert.equal(response.headers.get("x-omniroute-combo-attempted"), "0");
  assert.equal(
    response.headers.get("x-omniroute-combo-terminal-reason"),
    "emissary_usage_required"
  );
});
