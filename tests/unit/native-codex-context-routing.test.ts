import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("native-codex-context-routing");
const { getProviderConnectionById } = await import("../../src/lib/db/providers.ts");
const { getCircuitBreaker } = await import("../../src/shared/utils/circuitBreaker.ts");
const { getConnectionLatencyStats } =
  await import("../../open-sse/services/connectionLatencyTracker.ts");
const { getComboMetrics } = await import("../../open-sse/services/comboMetrics.ts");
const originalFetch = globalThis.fetch;

const originalEnv = new Map(
  [
    "NATIVE_CODEX_TRANSPARENT_CONTEXT_ENABLED",
    "NATIVE_CODEX_REACTIVE_COMPACTION_ENABLED",
    "DISABLE_CONTEXT_WINDOW_CHECKS",
    "CONTEXT_LENGTH_CODEX",
    "CONTEXT_LENGTH_DEFAULT",
    "STREAM_RECOVERY_ENABLED",
    "STREAM_RECOVERY_MIDSTREAM_ENABLED",
    "STREAM_READINESS_STALL_RETRY",
  ].map((key) => [key, process.env[key]])
);
for (const key of originalEnv.keys()) delete process.env[key];
process.env.NATIVE_CODEX_TRANSPARENT_CONTEXT_ENABLED = "true";

test.after(async () => {
  for (const [key, value] of originalEnv) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  globalThis.fetch = originalFetch;
  await harness.cleanup();
});

function sendTurn(model: string, size: number, pin?: string, stream = false) {
  return harness.handleChat(
    harness.buildRequest({
      url: "http://localhost/v1/responses",
      headers: {
        originator: "codex_cli_rs",
        "x-session-id": "session-" + model,
        ...(pin ? { "x-omniroute-connection": pin } : {}),
      },
      body: {
        model,
        stream,
        input: [{ type: "message", role: "user", content: "x".repeat(size) }],
        client_metadata: {
          "x-codex-turn-metadata": JSON.stringify({
            thread_id: "thread-" + model,
            turn_id: "turn-" + model,
          }),
        },
      },
    })
  );
}

function recordDispatches() {
  const models: string[] = [];
  globalThis.fetch = async (url, init) => {
    if (String(url).includes("/__omniroute_event")) return new Response(null, { status: 204 });
    const model = JSON.parse(String(init?.body)).model;
    models.push(model);
    return Response.json({
      id: "resp-test",
      object: "response",
      model,
      status: "completed",
      output: [
        { type: "message", role: "assistant", content: [{ type: "output_text", text: "ok" }] },
      ],
      usage: { input_tokens: 100, output_tokens: 1, total_tokens: 101 },
    });
  };
  return models;
}

for (const route of [
  "direct",
  "pinned",
  "priority",
  "round-robin",
  "execute",
  "nested",
  "chaos",
  "chaos-flag",
]) {
  test(`a local context policy failure leaves ${route} account and breaker state intact`, async (t) => {
    await harness.resetStorage();
    const primary = await harness.seedConnection("codex", { priority: 1 });
    const secondary = await harness.seedConnection("codex", { name: "secondary", priority: 2 });
    const target = "codex/gpt-6.2-astra";
    const name = "context-policy-routing-" + route;
    const isCombo = route !== "direct" && route !== "pinned";
    const childName = name + "-child";
    if (isCombo) {
      await harness.seedConnection("openai");
      const fallback = route.startsWith("chaos") ? "codex/gpt-6.2-sol" : "openai/gpt-4.1";
      const models: (string | { kind: string; comboName: string })[] = [target, fallback];
      if (route === "execute" || route === "nested") {
        const index = route === "nested" ? 0 : 1;
        await harness.combosDb.createCombo({
          name: childName,
          strategy: "priority",
          models: [models[index]],
        });
        models[index] = { kind: "combo-ref", comboName: childName };
      }
      await harness.combosDb.createCombo({
        name,
        strategy: route === "round-robin" ? route : "priority",
        models,
        config: {
          nestedComboMode: "execute",
          maxRetries: 0,
          retryDelayMs: 0,
          chaos: { enabled: route.startsWith("chaos") },
        },
      });
    }
    const db = harness.core.getDbInstance();
    if (route === "chaos-flag") {
      const { registerFeatureFlagOverrideFn } =
        await import("../../src/shared/utils/featureFlagOverrideBridge.ts");
      const { getFeatureFlagOverride } = await import("../../src/lib/db/featureFlags.ts");
      t.after(() => registerFeatureFlagOverrideFn(getFeatureFlagOverride));
      registerFeatureFlagOverrideFn((key) => {
        if (key === "NATIVE_CODEX_TRANSPARENT_CONTEXT_ENABLED") throw new Error("unavailable");
        return getFeatureFlagOverride(key);
      });
    } else db.exec("ALTER TABLE model_context_overrides RENAME TO offline_context");
    t.after(() => {
      if (route !== "chaos-flag")
        db.exec("ALTER TABLE offline_context RENAME TO model_context_overrides");
      globalThis.fetch = originalFetch;
    });
    let attempts = 0;
    globalThis.fetch = async (url) => {
      if (String(url).includes("/__omniroute_event")) return new Response(null, { status: 204 });
      attempts++;
      return harness.buildOpenAIResponse();
    };
    const before = getCircuitBreaker("codex").getStatus().failureCount;
    const response = await sendTurn(
      isCombo ? name : target,
      10,
      route === "pinned" ? String(primary.id) : undefined,
      route.startsWith("chaos")
    );
    const text = await response.text();
    assert.equal(response.status, 503, text);
    assert.match(text, /Unable to load context limits/);
    assert.equal(attempts, 0);
    for (const connection of [primary, secondary]) {
      const row = await getProviderConnectionById(String(connection.id));
      assert.ok(row);
      assert.equal(getConnectionLatencyStats(String(connection.id)).samples, 0);
      assert.equal(row.rateLimitedUntil ?? null, null);
      assert.equal(row.testStatus, "active");
    }
    assert.equal(getComboMetrics(name)?.totalRequests ?? 0, 0);
    assert.equal(getComboMetrics(childName)?.totalRequests ?? 0, 0);
    assert.equal(getCircuitBreaker("codex").getStatus().failureCount, before);
  });
}

test("transparent context keeps a priority combo's native primary ahead of larger catalog windows", async () => {
  await harness.resetStorage();
  await harness.seedConnection("codex");
  const name = "context-policy-priority";
  await harness.combosDb.createCombo({
    name,
    strategy: "priority",
    models: ["codex/gpt-6.2-astra", "codex/gpt-6.2-sol"],
    config: { maxRetries: 0, retryDelayMs: 0 },
  });
  const models = recordDispatches();
  const response = await sendTurn(name, 1_120_000);
  const text = await response.text();
  assert.equal(response.status, 200, text.slice(0, 300));
  assert.deepEqual(models, ["gpt-6.2-astra"]);
});

test("a selector-specific cap survives model resolution", async () => {
  await harness.resetStorage();
  await harness.seedConnection("codex");
  const selector = "codex/gpt-6.2-astra-high";
  const { setModelCapabilityOverride } =
    await import("../../src/lib/db/modelCapabilityOverrides.ts");
  assert.ok(setModelCapabilityOverride(selector, "max_input_tokens", 4000));
  const models = recordDispatches();
  const { withCodexPreferredModel } = await import("../../src/app/api/v1/responses/route.ts");
  const resolve = (model = "gpt-6.2-astra-high", headers = {}) =>
    withCodexPreferredModel(
      harness.buildRequest({
        url: "http://localhost/v1/responses",
        headers: { originator: "codex_cli_rs", ...headers },
        body: {
          model,
          stream: false,
          input: "x".repeat(32_000),
          client_metadata: {
            "x-codex-turn-metadata": JSON.stringify({ thread_id: "selector", turn_id: "selector" }),
          },
        },
      })
    );
  process.env.NATIVE_CODEX_TRANSPARENT_CONTEXT_ENABLED = "false";
  try {
    assert.equal((await resolve()).body.model, "codex/gpt-6.2-astra");
  } finally {
    process.env.NATIVE_CODEX_TRANSPARENT_CONTEXT_ENABLED = "true";
  }
  for (const id of ["gpt-6.2-astra-high", "gpt-6.2-astra-high[1m]"]) {
    const resolved = await resolve(id);
    const response = await harness.handleChat(resolved.request);
    const text = await response.text();
    assert.equal(response.status, 400, text.slice(0, 300));
    assert.match(text, /context_length_exceeded/);
    assert.deepEqual(models, []);
  }
  for (const target of ["codex/gpt-6.2-sol", "codex/gpt-6.2-astra"]) {
    const rerouted = await resolve(undefined, { "X-Route-Model": target });
    const response = await harness.handleChat(rerouted.request);
    assert.equal(response.status, 200, (await response.text()).slice(0, 250));
  }
  const key = await harness.seedApiKey();
  await harness.apiKeysDb.updateApiKeyPermissions(key.id, { forcedModel: "codex/gpt-6.2-astra" });
  const pinned = await resolve(undefined, { authorization: `Bearer ${key.key}` });
  const pinnedResponse = await harness.handleChat(pinned.request);
  assert.equal(pinnedResponse.status, 200, (await pinnedResponse.text()).slice(0, 250));
  assert.deepEqual(models, ["gpt-6.2-sol", "gpt-6.2-astra", "gpt-6.2-astra"]);
});

for (const mode of ["execute", "flatten", "pinned", "transient"]) {
  test(`the child combo's explicit window survives ${mode} routing`, async (t) => {
    await harness.resetStorage();
    await harness.seedConnection("codex");
    const name = "parent-" + mode;
    const child = "child-" + mode;
    await harness.combosDb.createCombo({
      name: child,
      strategy: "priority",
      models: ["codex/gpt-6.2-astra"],
      context_length: 4000,
    });
    await harness.combosDb.createCombo({
      name,
      strategy: "priority",
      models: [{ kind: "combo-ref", comboName: child }],
      context_cache_protection: mode === "pinned",
      config: {
        nestedComboMode: mode === "execute" ? "execute" : "flatten",
        maxRetries: 0,
        retryDelayMs: 0,
      },
    });
    const models = recordDispatches();
    if (mode === "transient") {
      const { registerFeatureFlagOverrideFn } =
        await import("../../src/shared/utils/featureFlagOverrideBridge.ts");
      const { getFeatureFlagOverride } = await import("../../src/lib/db/featureFlags.ts");
      t.after(() => registerFeatureFlagOverrideFn(getFeatureFlagOverride));
      let first = true;
      registerFeatureFlagOverrideFn((key) => {
        if (first && key === "NATIVE_CODEX_TRANSPARENT_CONTEXT_ENABLED") {
          first = false;
          throw new Error("flag offline");
        }
        return getFeatureFlagOverride(key);
      });
    }
    if (mode === "pinned") {
      const first = await sendTurn(name, 20);
      await first.text();
      assert.equal(first.status, 200);
      assert.deepEqual(models.splice(0), ["gpt-6.2-astra"]);
    }
    const response = await sendTurn(name, 32_000);
    const text = await response.text();
    assert.equal(response.status, 400, text.slice(0, 300));
    assert.match(text, /context_length_exceeded/);
    assert.deepEqual(models, []);
  });
}

for (const [sameModel, transient] of [
  [true, false],
  [false, false],
  [true, true],
  [false, true],
]) {
  test(`a limited child does not rule out a ${sameModel ? "same-model" : "different-model"} sibling (transient flag failure: ${transient})`, async (t) => {
    await harness.resetStorage();
    await harness.seedConnection("codex");
    const name = "context-fallback-" + sameModel;
    const child = "limited-" + sameModel;
    await harness.combosDb.createCombo({
      name: child,
      strategy: "priority",
      context_length: 4000,
      models: [sameModel ? "codex/gpt-6.2-astra" : "codex/gpt-6.2-sol"],
    });
    await harness.combosDb.createCombo({
      name,
      strategy: "priority",
      models: [{ kind: "combo-ref", comboName: child }, "codex/gpt-6.2-astra"],
      config: { nestedComboMode: "flatten", maxRetries: 0, retryDelayMs: 0 },
    });
    if (transient) {
      const { registerFeatureFlagOverrideFn } =
        await import("../../src/shared/utils/featureFlagOverrideBridge.ts");
      const { getFeatureFlagOverride } = await import("../../src/lib/db/featureFlags.ts");
      t.after(() => registerFeatureFlagOverrideFn(getFeatureFlagOverride));
      let first = true;
      registerFeatureFlagOverrideFn((key) => {
        if (first && key === "NATIVE_CODEX_TRANSPARENT_CONTEXT_ENABLED") {
          first = false;
          throw new Error("flag offline");
        }
        return getFeatureFlagOverride(key);
      });
    }
    const models = recordDispatches();
    const response = await sendTurn(name, sameModel ? 32_000 : 1_120_000);
    const text = await response.text();
    assert.equal(response.status, 200, text.slice(0, 300));
    assert.deepEqual(models, ["gpt-6.2-astra"]);
  });
}

for (const mode of ["pinned", "hedged", "chaos"]) {
  test(`a ${mode} unrestricted primary keeps its own window when a child shares its model`, async () => {
    await harness.resetStorage();
    await harness.seedConnection("codex");
    const name = "shared-primary-" + mode;
    const child = "shared-child-" + mode;
    const model = "codex/gpt-6.2-astra";
    await harness.combosDb.createCombo({
      name: child,
      strategy: "priority",
      context_length: 4000,
      models: [model],
    });
    await harness.combosDb.createCombo({
      name,
      strategy: "priority",
      models: [model, { kind: "combo-ref", comboName: child }],
      context_cache_protection: mode === "pinned",
      config: {
        nestedComboMode: "flatten",
        maxRetries: 0,
        retryDelayMs: 0,
        chaos: { enabled: mode === "chaos" },
        hedging: mode === "hedged",
        zeroLatencyOptimizationsEnabled: true,
        hedgeDelayMs: 0,
      },
    });
    const models = recordDispatches();
    if (mode === "pinned") {
      const first = await sendTurn(name, 20);
      await first.text();
      assert.equal(first.status, 200);
      assert.deepEqual(models.splice(0), ["gpt-6.2-astra"]);
    } else if (mode === "hedged") {
      const dispatch = globalThis.fetch;
      globalThis.fetch = async (url, init) => {
        await new Promise((resolve) => setTimeout(resolve, 150));
        return dispatch(url, init);
      };
    }
    const response = await sendTurn(name, 32_000);
    const text = await response.text();
    assert.equal(response.status, 200, text.slice(0, 300));
    assert.deepEqual(models, ["gpt-6.2-astra"]);
  });
}

test("a virtual auto redirect preserves its stored parent's window", async () => {
  await harness.resetStorage();
  await harness.seedConnection("codex");
  const name = "context-fusion-redirect";
  await harness.combosDb.createCombo({
    name,
    strategy: "fusion",
    models: ["auto/coding"],
    context_length: 4000,
    config: { maxRetries: 0, retryDelayMs: 0 },
  });
  const models = recordDispatches();
  const response = await sendTurn(name, 32_000);
  const text = await response.text();
  assert.deepEqual(models, []);
  assert.equal(response.status, 400, text.slice(0, 300));
  assert.match(text, /context_length_exceeded/);
});

test("auto scoring retains the selected child's window when a direct sibling is excluded", async () => {
  await harness.resetStorage();
  const direct = await harness.seedConnection("codex");
  const childAccount = await harness.seedConnection("codex", { name: "child-account" });
  const model = "codex/gpt-6.2-astra";
  const name = "auto-scored-parent";
  const child = "auto-scored-child";
  await harness.combosDb.createCombo({
    name: child,
    strategy: "priority",
    models: [model],
    context_length: 4000,
  });
  await harness.combosDb.createCombo({
    name,
    strategy: "auto",
    models: [
      { kind: "model", model, connectionId: direct.id },
      { kind: "combo-ref", comboName: child },
    ],
    config: { nestedComboMode: "flatten", maxRetries: 0, retryDelayMs: 0 },
    autoConfig: {
      accountPreferences: {
        [String(direct.id)]: "excluded",
        [String(childAccount.id)]: "preferred",
      },
    },
  });
  const models = recordDispatches();
  const response = await sendTurn(name, 32_000);
  assert.equal(response.status, 400, (await response.text()).slice(0, 300));
  assert.deepEqual(models, []);
});

test("dropping a chaos panel member preserves the admitted sibling's path", async () => {
  const { handleComboChat } = await import("../../open-sse/services/combo.ts");
  const { currentCodexComboNames } =
    await import("../../open-sse/services/combo/nativeCodexContext.ts");
  const model = "codex/gpt-6.2-astra";
  const child = {
    name: "panel-child",
    models: [model],
    strategy: "priority",
    context_length: 4000,
  };
  const combo = {
    name: "panel-parent",
    strategy: "priority",
    models: [model, { kind: "combo-ref", comboName: child.name }],
    config: { nestedComboMode: "flatten", chaos: { enabled: true } },
  };
  const paths: string[][] = [];
  let next = 0;
  const response = await handleComboChat({
    body: { input: "hello", stream: false },
    combo,
    allCombos: [combo, child],
    clientManagedResponsesContext: true,
    perTargetAdmission: async () => ++next === 2,
    handleSingleModel: async () => {
      paths.push([...currentCodexComboNames()]);
      return harness.buildOpenAIResponse();
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
  });
  await response.text();
  assert.deepEqual(paths, [[combo.name, child.name]]);
});

test("an upstream overflow stops same-model fallback even through another child window", async () => {
  await harness.resetStorage();
  await harness.seedConnection("codex");
  const model = "codex/gpt-6.2-astra";
  const child = "upstream-overflow-child";
  const name = "upstream-overflow-parent";
  await harness.combosDb.createCombo({
    name: child,
    strategy: "priority",
    models: [model],
    context_length: 100_000,
  });
  await harness.combosDb.createCombo({
    name,
    strategy: "priority",
    models: [model, { kind: "combo-ref", comboName: child }],
    config: { nestedComboMode: "flatten", maxRetries: 0, retryDelayMs: 0 },
  });
  let attempts = 0;
  globalThis.fetch = async (url) => {
    if (String(url).includes("/__omniroute_event")) return new Response(null, { status: 204 });
    attempts++;
    return Response.json(
      {
        error: {
          message: "upstream context limit reached",
          code: "context_length_exceeded",
          type: "invalid_request_error",
        },
      },
      { status: 400 }
    );
  };
  const response = await sendTurn(name, 100);
  assert.equal(response.status, 400, await response.text());
  assert.equal(attempts, 1);
});

test("a shadow context policy failure cannot replace a successful foreground answer", async () => {
  const { handleComboChat } = await import("../../open-sse/services/combo.ts");
  const { contextPolicyUnavailable } =
    await import("../../open-sse/handlers/chatCore/nativeCodexContext.ts");
  const shadowEntered = Promise.withResolvers<void>();
  const localFailure = contextPolicyUnavailable().response;
  const combo = {
    name: "shadow-context-policy",
    strategy: "priority",
    models: ["openai/gpt-4o-mini"],
    config: { shadowRouting: { enabled: true, sampleRate: 1, targets: ["codex/gpt-6.2-astra"] } },
  };
  const response = await handleComboChat({
    body: { input: "hello", stream: false },
    combo,
    clientManagedResponsesContext: true,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, _model, target) => {
      if (target && "trafficType" in target && target.trafficType === "shadow") {
        shadowEntered.resolve();
        return localFailure;
      }
      await shadowEntered.promise;
      await new Promise((resolve) => setImmediate(resolve));
      return harness.buildOpenAIResponse();
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
  });
  assert.equal(response.status, 200, await response.text());
});

test("a context policy failure remains local if Codex tokens rotate during admission", async (t) => {
  await harness.resetStorage();
  const connection = await harness.seedConnection("codex");
  const { registerFeatureFlagOverrideFn } =
    await import("../../src/shared/utils/featureFlagOverrideBridge.ts");
  const { getFeatureFlagOverride } = await import("../../src/lib/db/featureFlags.ts");
  const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
  const db = harness.core.getDbInstance();
  t.after(() => registerFeatureFlagOverrideFn(getFeatureFlagOverride));
  let failed = false;
  registerFeatureFlagOverrideFn((key) => {
    if (
      !failed &&
      key === "NATIVE_CODEX_TRANSPARENT_CONTEXT_ENABLED" &&
      /handleChatCoreInner/.test(new Error().stack ?? "")
    ) {
      failed = true;
      db.prepare("UPDATE provider_connections SET access_token = ? WHERE id = ?").run(
        "rotated-test-token",
        connection.id
      );
      invalidateDbCache("connections");
      throw new Error("policy unavailable");
    }
    return getFeatureFlagOverride(key);
  });
  const models = recordDispatches();
  const response = await sendTurn("codex/gpt-6.2-astra", 100);
  const body = await response.text();
  assert.ok(failed);
  assert.equal(response.status, 503, body);
  assert.match(body, /Unable to load context limits/);
  assert.deepEqual(models, []);
});

test("mid-stream recovery cannot dispatch a Responses continuation over an explicit limit", async (t) => {
  await harness.resetStorage();
  await harness.seedConnection("codex");
  process.env.CONTEXT_LENGTH_CODEX = "4000";
  process.env.STREAM_RECOVERY_ENABLED = "true";
  process.env.STREAM_RECOVERY_MIDSTREAM_ENABLED = "true";
  t.after(() => {
    delete process.env.CONTEXT_LENGTH_CODEX;
    delete process.env.STREAM_RECOVERY_ENABLED;
    delete process.env.STREAM_RECOVERY_MIDSTREAM_ENABLED;
  });
  const partial = "partial answer ".repeat(5000);
  let attempts = 0;
  globalThis.fetch = async (url) => {
    if (String(url).includes("/__omniroute_event")) return new Response(null, { status: 204 });
    attempts++;
    const event = {
      type: "response.output_text.delta",
      delta: partial,
      output_index: 0,
      content_index: 0,
    };
    const data = "event: " + event.type + "\ndata: " + JSON.stringify(event) + "\n\n";
    return new Response(data, { headers: { "content-type": "text/event-stream" } });
  };
  const response = await sendTurn("codex/gpt-6.2-astra", 100, undefined, true);
  assert.equal(response.status, 200);
  const body = await response.text().catch(() => "");
  assert.match(body, /partial answer/);
  assert.equal(attempts, 1);
});

test("a successfully resolved combo policy remains consistent throughout the turn", async (t) => {
  const { registerFeatureFlagOverrideFn } =
    await import("../../src/shared/utils/featureFlagOverrideBridge.ts");
  const { getFeatureFlagOverride } = await import("../../src/lib/db/featureFlags.ts");
  const { handleComboChat } = await import("../../open-sse/services/combo.ts");
  const { resolveNativeCodexContextPolicy } =
    await import("../../open-sse/handlers/chatCore/nativeCodexContext.ts");
  t.after(() => registerFeatureFlagOverrideFn(getFeatureFlagOverride));
  let enabled = false;
  registerFeatureFlagOverrideFn((key) =>
    key === "NATIVE_CODEX_TRANSPARENT_CONTEXT_ENABLED"
      ? String(enabled)
      : getFeatureFlagOverride(key)
  );
  const combo = {
    name: "context-mode-snapshot",
    strategy: "priority",
    models: ["codex/gpt-6.2-astra"],
  };
  const observed: boolean[] = [];
  for (const initialFlag of [false, true]) {
    enabled = initialFlag;
    const response = await handleComboChat({
      combo,
      body: { input: "hello", stream: false },
      clientManagedResponsesContext: true,
      handleSingleModel: async () => {
        enabled = !initialFlag;
        observed.push(resolveNativeCodexContextPolicy(true, true, () => enabled).transparent);
        return harness.buildOpenAIResponse();
      },
      log: { debug() {}, info() {}, warn() {}, error() {} },
    });
    assert.equal(response.status, 200, await response.text());
  }
  assert.deepEqual(observed, [false, true]);
});

test("an unavailable reactive flag preserves the legacy gate when transparency is off", async (t) => {
  await harness.resetStorage();
  await harness.seedConnection("codex");
  process.env.NATIVE_CODEX_TRANSPARENT_CONTEXT_ENABLED = "false";
  const { registerFeatureFlagOverrideFn } =
    await import("../../src/shared/utils/featureFlagOverrideBridge.ts");
  const { getFeatureFlagOverride } = await import("../../src/lib/db/featureFlags.ts");
  t.after(() => {
    registerFeatureFlagOverrideFn(getFeatureFlagOverride);
    process.env.NATIVE_CODEX_TRANSPARENT_CONTEXT_ENABLED = "true";
  });
  registerFeatureFlagOverrideFn((key) => {
    if (key === "NATIVE_CODEX_REACTIVE_COMPACTION_ENABLED")
      throw new Error("reactive flag unavailable");
    return getFeatureFlagOverride(key);
  });
  const models = recordDispatches();
  const response = await sendTurn("codex/gpt-6.2-astra", 100);
  assert.equal(response.status, 200, await response.text());
  assert.deepEqual(models, ["gpt-6.2-astra"]);
});

test("admission reads a child limit added after flattened target resolution", async () => {
  await harness.resetStorage();
  await harness.seedConnection("codex");
  const { handleComboChat } = await import("../../open-sse/services/combo.ts");
  const model = "codex/gpt-6.2-astra";
  const child = {
    name: "newly-limited-child",
    models: [model],
    strategy: "priority",
  };
  const storedChild = await harness.combosDb.createCombo(child);
  const combo = {
    name: "newly-limited-parent",
    models: [{ kind: "combo-ref", comboName: child.name }],
    strategy: "priority",
    config: { nestedComboMode: "flatten", maxRetries: 0, retryDelayMs: 0 },
  };
  await harness.combosDb.createCombo(combo);
  const models = recordDispatches();
  let updated = false;
  const response = await handleComboChat({
    combo,
    allCombos: [combo, child],
    body: { input: "x".repeat(32_000), stream: false },
    clientManagedResponsesContext: true,
    perTargetAdmission: async () => {
      await harness.combosDb.updateCombo(String(storedChild.id), { context_length: 4000 });
      updated = true;
      return true;
    },
    handleSingleModel: (_body, modelStr) => sendTurn(modelStr, 32_000),
    log: { debug() {}, info() {}, warn() {}, error() {} },
  });
  const text = await response.text();
  assert.equal(updated, true);
  assert.equal(response.status, 400, text.slice(0, 300));
  assert.match(text, /context_length_exceeded/);
  assert.deepEqual(models, []);
});

test("a local policy failure on a readiness reopen reaches the client", async (t) => {
  await harness.resetStorage();
  await harness.seedConnection("codex");
  await harness.seedConnection("codex", { name: "sibling" });
  process.env.STREAM_READINESS_STALL_RETRY = "true";
  const rules = await import("../../open-sse/services/payloadRules.ts");
  rules.setPayloadRulesConfig({
    override: [{ models: [{ name: "gpt-6.2-astra" }], params: { model: "gpt-6.2-sol" } }],
  });
  const db = harness.core.getDbInstance();
  let attempts = 0;
  let offline = false;
  t.after(() => {
    delete process.env.STREAM_READINESS_STALL_RETRY;
    rules.resetPayloadRulesConfigForTests();
    if (offline) db.exec("ALTER TABLE offline_context RENAME TO model_context_overrides");
  });
  globalThis.fetch = async (url, init) => {
    if (String(url).includes("/__omniroute_event")) return new Response(null, { status: 204 });
    attempts++;
    if (!offline) {
      assert.equal(JSON.parse(String(init?.body)).model, "gpt-6.2-sol");
      db.exec("ALTER TABLE model_context_overrides RENAME TO offline_context");
      offline = true;
    }
    return new Response("", { headers: { "content-type": "text/event-stream" } });
  };
  const response = await sendTurn("codex/gpt-6.2-astra", 100, undefined, true);
  const text = await response.text();
  assert.equal(response.status, 503, text.slice(0, 300));
  assert.match(text, /Unable to load context limits/);
  assert.equal(attempts, 1);
});

for (const timing of ["before-return", "after-return"]) {
  test(`a canceled hedge's late policy failure cannot cancel the winning stream (${timing})`, async () => {
    const { runComboWithNoReplayLatch } =
      await import("../../open-sse/services/combo/noReplayLatch.ts");
    const { contextPolicyUnavailable } =
      await import("../../open-sse/handlers/chatCore/nativeCodexContext.ts");
    const loser = Promise.withResolvers<Response>();
    const loserController = new AbortController();
    const winnerController = new AbortController();
    const observed: AbortSignal[] = [];
    let losingResponse: Promise<Response> | undefined;
    const body = { input: "hello", stream: true };
    const winner = "openai/gpt-4o-mini";
    const losingModel = "codex/gpt-6.2-astra";
    const failure = contextPolicyUnavailable().response;
    const finishLoser = async () => {
      loser.resolve(failure);
      assert.equal((await losingResponse)?.status, 499);
    };
    const response = await runComboWithNoReplayLatch(
      {
        body,
        combo: { name: "late-hedge", models: [losingModel, winner] },
        handleSingleModel: async (_body, model, target) => {
          if (model === losingModel) return loser.promise;
          if (target?.modelAbortSignal) observed.push(target.modelAbortSignal);
          return harness.buildOpenAIResponse();
        },
        log: { debug() {}, info() {}, warn() {}, error() {} },
      },
      async (options) => {
        losingResponse = options.handleSingleModel(body, losingModel, {
          modelAbortSignal: loserController.signal,
        });
        const result = await options.handleSingleModel(body, winner, {
          modelAbortSignal: winnerController.signal,
        });
        loserController.abort();
        if (timing === "before-return") await finishLoser();
        return result;
      }
    );
    if (timing === "after-return") await finishLoser();
    assert.equal(response.status, 200, await response.text());
    assert.equal(observed.length, 1);
    assert.equal(observed[0].aborted, false);
  });
}

test("a dropped fusion panel's late context failure cannot replace the survivor", async () => {
  const { runComboWithNoReplayLatch } =
    await import("../../open-sse/services/combo/noReplayLatch.ts");
  const { handleFusionChat } = await import("../../open-sse/services/fusion.ts");
  const { contextPolicyUnavailable } =
    await import("../../open-sse/handlers/chatCore/nativeCodexContext.ts");
  const late = Promise.withResolvers<Response>();
  const survivor = "openai/gpt-4o-mini";
  const straggler = "codex/gpt-6.2-astra";
  const models = [survivor, straggler];
  const body = { input: "hello", stream: true };
  const log = { debug() {}, info() {}, warn() {}, error() {} };
  let survivorCalls = 0;
  const response = await runComboWithNoReplayLatch(
    {
      body,
      combo: { name: "late-fusion-panel", models },
      log,
      handleSingleModel: async (_body, model) => {
        if (model === straggler) return late.promise;
        if (++survivorCalls === 2) {
          late.resolve(contextPolicyUnavailable().response);
          await new Promise((resolve) => setImmediate(resolve));
        }
        return harness.buildOpenAIResponse();
      },
    },
    (options) =>
      handleFusionChat({
        body,
        models,
        handleSingleModel: options.handleSingleModel,
        log,
        tuning: { minPanel: 1, stragglerGraceMs: 0, panelHardTimeoutMs: 1000 },
      })
  );
  assert.equal(response.status, 200, await response.text());
  assert.equal(survivorCalls, 2);
});

test("smart pipeline cannot discard a flattened Codex child's context path", async () => {
  await harness.resetStorage();
  await harness.seedConnection("codex");
  const name = "context-policy-smart-pipeline";
  const child = "context-policy-smart-child";
  await harness.combosDb.createCombo({
    name: child,
    strategy: "priority",
    context_length: 4000,
    models: ["codex/gpt-6.2-astra"],
  });
  await harness.combosDb.createCombo({
    name,
    strategy: "auto",
    models: [{ kind: "combo-ref", comboName: child }],
    config: {
      nestedComboMode: "flatten",
      pipeline_enabled: true,
      skip_pipeline_for_tokens_under: 0,
      maxRetries: 0,
      retryDelayMs: 0,
    },
  });
  const models = recordDispatches();
  const response = await sendTurn(name, 32_000);
  const text = await response.text();
  assert.equal(response.status, 400, text.slice(0, 300));
  assert.match(text, /context_length_exceeded/);
  assert.deepEqual(models, []);
});

test("local context overflow does not record a failed Codex connection attempt", async (t) => {
  await harness.resetStorage();
  const primary = await harness.seedConnection("codex");
  const secondary = await harness.seedConnection("codex", { name: "secondary" });
  process.env.CONTEXT_LENGTH_CODEX = "4000";
  t.after(() => {
    delete process.env.CONTEXT_LENGTH_CODEX;
  });
  const models = recordDispatches();
  const response = await sendTurn("codex/gpt-6.2-astra", 32_000);
  const text = await response.text();
  assert.equal(response.status, 400, text.slice(0, 300));
  assert.match(text, /context_length_exceeded/);
  assert.deepEqual(models, []);
  for (const connection of [primary, secondary]) {
    const row = await getProviderConnectionById(String(connection.id));
    assert.equal(row?.rateLimitedUntil ?? null, null);
    assert.equal(row?.testStatus, "active");
    assert.equal(getConnectionLatencyStats(String(connection.id)).samples, 0);
  }
});
