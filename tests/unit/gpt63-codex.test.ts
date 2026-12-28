import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";
import { CALL_LOG_SETTLE_TIMEOUT_MS } from "../helpers/callLogSettle.ts";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "gpt63-"));
process.env.DATA_DIR = dataDir;
process.env.CODEX_CLIENT_VERSION = "0.177.3";
await import("../_helpers/offlineCatalogDiscovery.ts");

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection, getProviderConnectionById, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { getSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const discovery = await import("../../src/app/api/providers/[id]/models/discovery/codex.ts");
const { persistDiscoveredModels } = await import("../../src/lib/providerModels/modelDiscovery.ts");
const { mergeProviderModelListing } =
  await import("../../src/lib/providers/mergeProviderModelListing.ts");
const { getUnifiedModelsResponse } = await import("../../src/app/api/v1/models/catalog.ts");
const { getProviderModels } = await import("../../open-sse/config/providerModels.ts");
const { getModelInfo } = await import("../../src/sse/services/model.ts");
const { loadAdvertisedModelsForConnections } =
  await import("../../src/sse/services/connectionModelInventory.ts");

const id = "gpt-6.3-astra";
const fallback = getProviderModels("cx");
const fixed = ["low", "medium", "high", "xhigh", "max"];
const levels = [...fixed, "ultra", "persistent"];
// openai/codex rust-v0.177.3 with only fields exercised by this suite.
const row = {
  slug: id,
  supported_in_api: true,
  visibility: "list",
  minimal_client_version: "0.177.0",
  context_window: 272_000,
  max_context_window: 872_000,
  default_reasoning_level: "low",
  supported_reasoning_levels: levels.map((effort) => ({ effort })),
  supports_reasoning_effort_updates: true,
  service_tiers: [{ id: "priority", name: "Fast" }],
  additional_speed_tiers: ["fast"],
  experimental_supported_tools: ["clock"],
  tool_mode: "code_mode_only",
  available_in_plans: ["plus", "pro"],
};
const legacy = { slug: "gpt-6.2-sol" };
const normalize = (...models: unknown[]) => discovery.normalizeCodexModelsResponse({ models });
const { toProviderConnection } = await import("../../src/lib/db/providers/lazyConnectionView.ts");
const snapshots = new Map<string, ReturnType<typeof toProviderConnection>>();
const account = async (name: string) => {
  const connection = toProviderConnection(
    await createProviderConnection({
      provider: "codex",
      authType: "oauth",
      name,
      accessToken: "fixture",
      isActive: true,
      providerSpecificData: { planType: "plus" },
    })
  );
  snapshots.set(connection.id, connection);
  return connection;
};
const first = await account("first");
async function sync(connectionId: string, ...models: unknown[]) {
  await persistDiscoveredModels("codex", connectionId, normalize(...models));
  const snapshot = snapshots.get(connectionId);
  if (snapshot)
    Object.assign(snapshot, toProviderConnection(await getProviderConnectionById(connectionId)));
  return getSyncedAvailableModelsForConnection("codex", connectionId);
}

test.after(async () => {
  const { waitForCallLogSaves, closeCallLogSaves } =
    await import("../../src/lib/usage/callLogs.ts");
  assert.equal(await waitForCallLogSaves(CALL_LOG_SETTLE_TIMEOUT_MS), true);
  await closeCallLogSaves(CALL_LOG_SETTLE_TIMEOUT_MS);
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
});

test("static and offline catalogs cannot grant account access or override a live denial", () => {
  const catalog = discovery.buildCodexLocalFallbackCatalog(fallback, true);
  assert.equal(
    catalog.models.some((m) => m.id === id),
    false
  );
  assert.equal(catalog.candidateModels?.find((m) => m.id === id)?.discoveryStatus, "candidate");
  const unverified = discovery.reconcileCodexDiscoveryCatalog(
    [{ ...normalize(row)[0], discoverySource: undefined }],
    fallback
  );
  assert.equal(unverified.activeModels.length, 0);
  const github = discovery.normalizeCodexGithubCatalogResponse([row]);
  const offline = discovery.reconcileCodexDiscoveryCatalog(github, fallback, "all", "0.177.3");
  assert.equal(offline.activeModels.length, 0);
  assert.equal(offline.candidateModels[0]?.compatibilityReason, "account-unverified");
  for (const [supported, version, expected] of [
    [false, "0.177.3", "api-not-supported"],
    [true, "0.176.9", "requires-newer-client"],
  ] as const) {
    const remote = normalize({ ...row, supported_in_api: supported }, legacy);
    const { activeModels, candidateModels } = discovery.reconcileCodexDiscoveryCatalog(
      remote,
      fallback,
      "safe",
      version
    );
    assert.deepEqual(
      activeModels.map((m) => m.id),
      [legacy.slug]
    );
    assert.equal(candidateModels[0]?.compatibilityReason, expected);
  }
});

test("live discovery survives sync with independent limits, client modes, tools and speed", async () => {
  const { activeModels } = discovery.reconcileCodexDiscoveryCatalog(
    normalize(row),
    fallback,
    "safe",
    "0.177.0"
  );
  await persistDiscoveredModels("codex", first.id, activeModels);
  const [saved] = await getSyncedAvailableModelsForConnection("codex", first.id);
  assert.equal(saved.contextWindow, 272_000);
  assert.equal(saved.maxContextWindow, 872_000);
  assert.equal(saved.inputTokenLimit, 872_000);
  assert.equal(saved.discoverySource, "live");
  assert.equal(saved.visibility, "list");
  assert.equal(saved.minimalClientVersion, "0.177.0");
  assert.equal(saved.supportedInApi, true);
  assert.equal(saved.defaultThinkingEffort, "low");
  assert.equal(saved.supportsReasoningEffortUpdates, true);
  assert.deepEqual(saved.supportedThinkingEfforts, levels);
  assert.deepEqual(saved.serviceTiers, row.service_tiers);
  assert.deepEqual(saved.additionalSpeedTiers, ["fast"]);
  assert.deepEqual(saved.experimentalSupportedTools, ["clock"]);
  assert.equal(saved.toolMode, "code_mode_only");
});

async function publicIds(): Promise<string[]> {
  const response = await getUnifiedModelsResponse(new Request("http://localhost/api/v1/models"));
  return (await response.json()).data.map((m: { id: string }) => m.id);
}

test("a fallback picker cannot reintroduce a hidden Astra row as a synced extra", () => {
  for (const syncedCatalogAuthoritative of [false, true]) {
    for (const policy of [{ visibility: "hide" }, { supportedInApi: false }]) {
      const listing = mergeProviderModelListing({
        providerId: "codex",
        registryModels: [{ id }],
        syncedModels: [
          { id, discoverySource: "live", supportedThinkingEfforts: ["max"], ...policy },
          { id: "gpt-6.2-sol", discoverySource: "live" },
        ],
        customModels: [],
        syncedCatalogAuthoritative,
      });
      assert.ok(listing.some((model) => model.id === "gpt-6.2-sol"));
      assert.ok(!listing.some((model) => model.id === id || model.id === id + "-max"));
    }
  }
});

test("both pickers expose only supported fixed effort aliases and preserve the default", async () => {
  const syncedModels = await sync(first.id, row);
  const listing = mergeProviderModelListing({
    providerId: "codex",
    registryModels: fallback,
    syncedModels: syncedModels.map((model) => ({ ...model })),
    customModels: [],
  });
  const ids = await publicIds();
  for (const suffix of ["", ...levels.map((level) => "-" + level)]) {
    const expected = !["-ultra", "-persistent"].includes(suffix);
    assert.equal(
      listing.some((m) => m.id === id + suffix),
      expected,
      suffix
    );
    assert.equal(ids.includes("cx/" + id + suffix), expected, suffix);
  }
  assert.deepEqual((await getModelInfo("cx/" + id)).supportedThinkingEfforts, fixed);
  await sync(first.id, { ...row, visibility: "hide" });
  assert.ok(!(await publicIds()).includes("cx/" + id));
  assert.equal((await getModelInfo("cx/" + id)).model, id);
});

function captureCodexRequests(t: TestContext) {
  const captured: Array<{
    model: string;
    service_tier?: string;
    reasoning?: { effort: string; context?: string };
  }> = [];
  t.mock.method(globalThis, "fetch", async (url: unknown, init: RequestInit) => {
    assert.equal(String(url), "https://chatgpt.com/backend-api/codex/responses");
    captured.push(JSON.parse(String(init?.body)));
    const response = {
      id: "resp_fixture",
      object: "response",
      status: "completed",
      model: id,
      output: [
        { type: "message", role: "assistant", content: [{ type: "output_text", text: "5" }] },
      ],
      usage: { input_tokens: 5, output_tokens: 1, total_tokens: 6 },
    };
    return new Response(
      `data: ${JSON.stringify({ type: "response.output_text.delta", delta: "5", output_index: 0, content_index: 0 })}\n\ndata: ${JSON.stringify({ type: "response.completed", response })}\n\n`,
      { headers: { "Content-Type": "text/event-stream" } }
    );
  });
  return captured;
}

test("Claude, Chat and Responses preserve Astra's ID, omission, literal suffixes and max at dispatch", async (t) => {
  await sync(first.id, row);
  const messages = await import("../../src/app/api/v1/messages/route.ts");
  const chat = await import("../../src/app/api/v1/chat/completions/route.ts");
  const responses = await import("../../src/app/api/v1/responses/route.ts");
  const captured = captureCodexRequests(t);
  const prompt = [{ role: "user", content: "2+3" }];
  const routes = [
    [
      "messages",
      messages.POST,
      { messages: prompt, max_tokens: 64 },
      { output_config: { effort: "max" } },
    ],
    ["chat/completions", chat.POST, { messages: prompt }, { reasoning_effort: "max" }],
    ["responses", responses.POST, { input: "2+3" }, { reasoning: { effort: "max" } }],
  ] as const;
  for (const [endpoint, post, base, explicit] of routes) {
    for (const [suffix, fields, expected] of [
      ["", {}, undefined],
      ["-max", {}, "max"],
      ["", explicit, "max"],
    ] as const) {
      const before = captured.length;
      const result = await post(
        new Request("http://localhost/api/v1/" + endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ model: "cx/" + id + suffix, stream: true, ...base, ...fields }),
        })
      );
      const data = await result.text();
      assert.equal(result.status, 200, endpoint + suffix + data);
      assert.equal(captured.length, before + 1);
      assert.equal(captured[before].model, id);
      assert.equal(captured[before].reasoning?.effort, expected, endpoint + suffix);
    }
  }
  const fast = await responses.POST(
    new Request("http://localhost/api/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "cx/" + id,
        input: "speed",
        service_tier: "fast",
        stream: true,
      }),
    })
  );
  assert.equal(fast.status, 200, "fast " + (await fast.text()));
  assert.equal(captured.at(-1)?.service_tier, "priority");
  await sync(first.id, row, { slug: id + "-high" });
  assert.deepEqual((await getModelInfo("cx/" + id + "-high")).supportedThinkingEfforts, []);
  const response = await responses.POST(
    new Request("http://localhost/api/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "cx/" + id + "-high", input: "test", stream: true }),
    })
  );
  assert.equal(response.status, 200, "literal ID " + (await response.text()));
  assert.equal(captured.at(-1)?.model, id + "-high");
});

const liteHeader = "x-openai-internal-codex-responses-lite";
const liteReasoning = { effort: "disabled", context: "all_turns" };

test("Codex CLI Persistent reaches Astra as disabled on the Responses Lite wire", async (t) => {
  await sync(first.id, row);
  const { POST } = await import("../../src/app/api/v1/responses/route.ts");
  const captured = captureCodexRequests(t);
  for (const originator of ["codex-tui", "codex_exec"]) {
    const result = await POST(
      new Request("http://localhost/api/v1/responses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          originator,
          [liteHeader]: "true",
          version: "0.180.0",
        },
        body: JSON.stringify({
          model: id,
          stream: true,
          input: [{ role: "user", content: "2+3" }],
          reasoning: liteReasoning,
        }),
      })
    );
    const stream = await result.text();
    assert.equal(result.status, 200, stream);
    assert.match(stream, /response\.completed/);
    assert.doesNotMatch(stream, /response\.failed/);
    assert.equal(captured.length, 1);
    const wire = captured.shift();
    assert.equal(wire?.model, id);
    assert.equal(wire.reasoning?.effort, "disabled");
    assert.equal(wire.reasoning.context, "all_turns");
  }
});

function cliLiteRequest() {
  const clientHeaders = { originator: "codex-tui", [liteHeader]: "true", version: "0.180.0" };
  const astraCatalog = {
    id,
    status: "available",
    fast: false,
    efforts: levels,
    minimalClientVersion: "0.177.0",
  };
  const credentials = {
    accessToken: "fixture",
    requestEndpointPath: "/v1/responses",
    astraCatalog,
    providerSpecificData: { _omnirouteCodexThinking: { requestedThinkingEffort: "disabled" } },
  };
  const body = { model: id, input: [], stream: true, reasoning: liteReasoning };
  return { model: id, body, stream: true, clientHeaders, credentials };
}

test("Astra rejects disabled outside an eligible CLI Lite turn before fetch", async (t) => {
  const { CodexExecutor } = await import("../../open-sse/executors/codex.ts");
  const executor = new CodexExecutor();
  const captured = captureCodexRequests(t);
  const request = cliLiteRequest();
  const { body, clientHeaders, credentials } = request;
  const { astraCatalog } = credentials;
  for (const change of [
    { clientHeaders: { ...clientHeaders, originator: "other" } },
    { clientHeaders: { originator: "codex-tui" } },
    { clientHeaders: { ...clientHeaders, [liteHeader]: "false" } },
    { clientHeaders: { ...clientHeaders, version: "0.176.0" } },
    { credentials: { ...credentials, astraCatalog: { ...astraCatalog, efforts: fixed } } },
    { credentials: { ...credentials, providerSpecificData: {} } },
    { credentials: { ...credentials, requestEndpointPath: "/v1/responses/compact" } },
    { stream: false },
    { body: { ...body, stream: false } },
    { body: { ...body, input: "plain text" } },
    { body: { ...body, reasoning: { effort: "disabled" } } },
    { body: { ...body, reasoning_effort: "low" } },
    { body: { ...body, background: true } },
    { body: { ...body, service_tier: "priority" } },
    { body: { ...body, persistent_mode: true } },
    { body: { ...body, reasoning: { ...liteReasoning, effort: "persistent" } } },
    { body: { ...body, reasoning: { ...liteReasoning, experimental: {} } } },
    {
      body: {
        ...body,
        reasoning: { ...liteReasoning, experimental: { persistent: { deadline: "24h" } } },
      },
    },
  ]) {
    const result = await executor.execute({ ...request, ...change });
    assert.ok("response" in result);
    assert.equal(result.response.status, 400, JSON.stringify(change));
  }
  assert.equal(captured.length, 0);
});

test("a forced fixed effort still wins over the CLI Persistent selection", async (t) => {
  const { CodexExecutor } = await import("../../open-sse/executors/codex.ts");
  const { withReasoningRuleContext } = await import("../../open-sse/utils/reasoningRuleContext.ts");
  const request = cliLiteRequest();
  const captured = captureCodexRequests(t);
  const credentials = withReasoningRuleContext(request.credentials, {
    id: "fixture",
    effortMode: "force",
    targetEffort: "max",
  });
  const result = await new CodexExecutor().execute({ ...request, credentials });
  assert.ok("response" in result);
  await result.response.text();
  assert.equal(result.response.status, 200);
  assert.equal(captured.length, 1);
  assert.equal(captured[0].reasoning?.effort, "max");
});

test("newly entitled and revoked accounts change eligibility without a restart", async () => {
  const second = await account("second");
  const eligible = async () => {
    const inventory = await loadAdvertisedModelsForConnections([first, second], id);
    return [first, second].map((c) => inventory.get(c.id)?.has(id) ?? false);
  };
  await sync(first.id, row);
  await sync(second.id, legacy);
  assert.deepEqual(await eligible(), [true, false]);
  await sync(second.id, row);
  await sync(first.id, legacy);
  assert.deepEqual(await eligible(), [false, true]);
  await sync(second.id, { ...row, supported_in_api: false }, legacy);
  assert.deepEqual(await eligible(), [false, false]);
  assert.equal((await getModelInfo("cx/" + legacy.slug)).model, legacy.slug);
});

test("incompatible modes return a client error before accessing the network", async (t) => {
  const { CodexExecutor } = await import("../../open-sse/executors/codex.ts");
  const executor = new CodexExecutor();
  const mock = t.mock.method(globalThis, "fetch", async () => Response.json({}));
  for (const [model, body] of [
    [id, { reasoning_effort: "ultra" }],
    [id, { reasoning: { effort: "persistent" } }],
    [id + "-ultra", {}],
    [id + "(persistent)", {}],
    [id + "(ultrafast)", {}],
    [id, { service_tier: "Ultrafast" }],
    [id, { serviceTier: "ultrafast" }],
    [id, { service_tier: "fast" }],
  ] as const) {
    const result = await executor.execute({
      model,
      body: { model, input: "fixture", ...body },
      stream: true,
      credentials: {
        accessToken: "fixture",
        astraCatalog: { id, status: "available", efforts: fixed, fast: false },
      },
    });
    assert.ok("response" in result);
    assert.equal(result.response.status, 400, JSON.stringify(body));
  }
  assert.equal(mock.mock.callCount(), 0);
});

test("Astra needs a live account and checks the advertised version and effective service tier", async () => {
  const { validateAstraRequest } = await import("../../open-sse/executors/codex/astraPolicy.ts");
  const catalog = {
    id,
    status: "available",
    efforts: fixed,
    fast: false,
    minimalClientVersion: "0.177.0",
  };
  const request = {
    model: id,
    body: { model: id },
    stream: true,
    credentials: { astraCatalog: catalog },
  };
  assert.match(validateAstraRequest({ ...request, credentials: {} }, false, null) ?? "", /catalog/);
  for (const version of [
    "banana",
    "0.177",
    "0.176.9",
    "0.176.9-alpha.2",
    "0.177.0-",
    "0.180.0-.",
    "0.180.0-alpha..5",
  ]) {
    assert.ok(
      validateAstraRequest({ ...request, clientHeaders: { Version: version } }, false, null),
      version
    );
  }
  for (const version of ["0.177.0", "0.177.3", "0.177.0-alpha.1", "0.180.0-alpha.5.1"]) {
    assert.equal(
      validateAstraRequest({ ...request, clientHeaders: { Version: version } }, false, null),
      null
    );
  }
  for (const service_tier of ["", "  "]) {
    assert.match(
      validateAstraRequest(
        { ...request, body: { model: id, service_tier } },
        false,
        null,
        undefined,
        "priority"
      ) ?? "",
      /Fast/
    );
  }
});

test("inventory excludes unsynced accounts and rechecks withdrawal after preflight", async () => {
  const { selectedAstraCatalog, refreshAstraCatalog, astraAvailability } =
    await import("../../src/sse/services/astraInventory.ts");
  const unsynced = await account("no discovery");
  const inventory = await loadAdvertisedModelsForConnections([unsynced], id);
  assert.equal(inventory.get(unsynced.id)?.size, 0);
  const [saved] = await sync(first.id, row);
  assert.equal(
    astraAvailability({ ...saved, discoverySource: undefined }, first),
    "account-unverified"
  );
  const credentials = await selectedAstraCatalog(first, id);
  assert.equal(credentials.astraCatalog?.status, "available");
  await refreshAstraCatalog(credentials, first.id);
  assert.equal(credentials.astraCatalog?.status, "available");
  await sync(first.id, legacy);
  await refreshAstraCatalog(credentials, first.id);
  assert.equal(credentials.astraCatalog?.status, "missing-model");
});

test("a prerelease Codex client keeps Astra accounts in the inventory", async () => {
  await sync(first.id, row);
  for (const [version, listed] of [
    ["0.180.0", true],
    ["0.180.0-alpha.5.1", true],
    ["0.176.9-alpha.5.1", false],
  ] as const) {
    const inventory = await loadAdvertisedModelsForConnections([first], id, [first], version);
    assert.equal(inventory.get(first.id)?.has(id) ?? false, listed, version);
  }
  await sync(first.id, legacy);
});

test("a prerelease Codex client reaches Astra and keeps its full version upstream", async (t) => {
  await sync(first.id, row);
  const { POST } = await import("../../src/app/api/v1/responses/route.ts");
  const sent: Array<string | null> = [];
  t.mock.method(globalThis, "fetch", async (_url: unknown, init: RequestInit) => {
    sent.push(new Headers(init?.headers).get("version"));
    const response = { id: "resp_fixture", object: "response", status: "completed", output: [] };
    return new Response(
      `data: ${JSON.stringify({ type: "response.output_text.delta", delta: "5", output_index: 0, content_index: 0 })}\n\ndata: ${JSON.stringify({ type: "response.completed", response })}\n\n`,
      { headers: { "Content-Type": "text/event-stream" } }
    );
  });
  const send = async (version: string) => {
    const response = await POST(
      new Request("http://localhost/api/v1/responses", {
        method: "POST",
        headers: { "Content-Type": "application/json", version },
        body: JSON.stringify({ model: "cx/" + id, input: "2+3", stream: true }),
      })
    );
    return { status: response.status, body: await response.text() };
  };
  const prerelease = await send("0.180.0-alpha.5.1");
  assert.equal(prerelease.status, 200, prerelease.body);
  assert.deepEqual(sent, ["0.180.0-alpha.5.1"]);
  // A refused version is named in the error. The account is fine, so it is not a credential error.
  for (const [version, reason] of [
    ["0.176.9-alpha.5.1", "requires Codex client 0.177.0 or newer"],
    ["0.180.0-alpha..1", "requires a valid Codex client version"],
  ]) {
    const refused = await send(version);
    assert.equal(refused.status, 400, refused.body);
    const { error } = JSON.parse(refused.body);
    assert.equal(error.code, "client_version_unsupported");
    assert.ok(error.message.includes(reason), error.message);
    assert.ok(error.message.includes(version), error.message);
    assert.doesNotMatch(error.message, /credentials/i);
  }
  assert.equal(sent.length, 1);
  // A cooling account must not hide the refusal: after the wait, the version is still refused.
  const cooling = await account("cooling");
  const cool = (row: Record<string, unknown>) =>
    sync(cooling.id, row).then(() =>
      updateProviderConnection(cooling.id, {
        rateLimitedUntil: new Date(Date.now() + 600_000).toISOString(),
      })
    );
  await cool(row);
  const mixed = await send("0.176.9-alpha.5.1");
  assert.equal(mixed.status, 400, mixed.body);
  assert.match(mixed.body, /requires Codex client 0\.177\.0 or newer/);
  // An account that accepts this version keeps its retry hint.
  await cool({ ...row, minimal_client_version: "0.176.0" });
  const wait = await send("0.176.9-alpha.5.1");
  assert.equal(wait.status, 503, wait.body);
  assert.ok(JSON.parse(wait.body).error.retry_after > 0, wait.body);
  assert.equal(sent.length, 1);
  await updateProviderConnection(cooling.id, { isActive: false });
  // Without an account that offers the model, a newer client would not help.
  await sync(first.id, legacy);
  const missing = await send("0.176.9-alpha.5.1");
  assert.equal(missing.status, 401, missing.body);
  assert.match(missing.body, /No active credentials/);
});

test("a refused client version is reported only when a newer client would help", async () => {
  const { astraClientVersionRefusal } = await import("../../src/sse/services/astraInventory.ts");
  const refusalFor = (pool: Array<typeof first>, model: string, version?: string) =>
    astraClientVersionRefusal(pool, pool, model, version);
  const { handleNoCredentials } = await import("../../src/sse/handlers/chatHelpers.ts");
  const { isRequestScopedUpstreamFailure } =
    await import("../../open-sse/services/combo/comboPredicates.ts");
  const old = "0.176.9-alpha.5.1";
  await sync(first.id, { ...row, supported_reasoning_levels: [{ effort: "low" }] });
  const refusal = await refusalFor([first], id, old);
  assert.ok(refusal?.includes("0.177.0 or newer"), String(refusal));
  assert.equal(await refusalFor([first], id + "-low", old), refusal);
  assert.equal(await refusalFor([first], id + "-max", old), null);
  assert.equal(await refusalFor([first], id, "0.177.0-alpha.1"), null);
  assert.equal(await refusalFor([first], id), null);
  assert.equal(await refusalFor([first], legacy.slug, old), null);
  await sync(first.id, { ...row, available_in_plans: ["pro"] });
  assert.equal(await refusalFor([first], id, old), null);
  await sync(first.id, { ...row, supported_in_api: false });
  for (const version of [old, "0.180.0-alpha..1"])
    assert.equal(await refusalFor([first], id, version), null, version);

  // The pool lists the literal ID, so the base model of another account cannot serve it.
  const base = await account("base only");
  const literal = { ...row, slug: id + "-high", minimal_client_version: "0.180.0" };
  await sync(first.id, literal);
  await sync(base.id, row);
  assert.match(
    String(await refusalFor([first, base], id + "-high", "0.177.3")),
    /Codex client 0\.180\.0 or newer/
  );
  assert.equal(await refusalFor([base], id + "-high", "0.177.3"), null);
  await sync(base.id, legacy);
  await sync(first.id, legacy);

  // A combo moves on to its next target, and other clients keep the account.
  const selection = { modelUnavailable: true, clientVersionRefusal: refusal };
  const leg = handleNoCredentials(selection, null, "codex", id, null, null, [], true);
  assert.equal(leg.status, 404);
  const { error } = await leg.json();
  assert.equal(error.message, refusal);
  const { code, type } = error;
  assert.equal(isRequestScopedUpstreamFailure({ code, type, status: 404 }), true);
  // The code alone proves nothing: a provider can send it for an account that it refuses.
  assert.equal(isRequestScopedUpstreamFailure({ code, type: "server_error", status: 403 }), false);
});

test("discovery keeps a model active for a prerelease client that meets its minimum", () => {
  const other = { ...legacy, minimal_client_version: "0.177.0" };
  const reconcile = (version: string) =>
    discovery.reconcileCodexDiscoveryCatalog(normalize(row, other), fallback, "safe", version);
  const current = reconcile("0.180.0-alpha.5.1");
  assert.deepEqual(current.candidateModels, []);
  for (const slug of [id, legacy.slug])
    assert.ok(
      current.activeModels.some((model) => model.id === slug),
      slug
    );
  for (const [version, reason] of [
    ["0.176.9-alpha.5.1", "requires-newer-client"],
    ["0.180.0-alpha..1", "invalid-minimal-client-version"],
  ])
    assert.deepEqual(
      reconcile(version).candidateModels.map((model) => model.compatibilityReason),
      [reason, reason]
    );
});

test("an account offering max is eligible even when the first account lacks it", async () => {
  const second = await account("offers max");
  const firstLevels = [{ effort: "low" }, { effort: "high" }];
  await sync(first.id, { ...row, supported_reasoning_levels: firstLevels });
  await sync(second.id, row);
  const info = await getModelInfo("cx/" + id + "-max");
  assert.equal(info.resolvedThinkingEffort, "max");
  const inventory = await loadAdvertisedModelsForConnections([first, second], id + "-max");
  assert.equal(inventory.get(first.id)?.size, 0);
  assert.equal(inventory.get(second.id)?.has(id), true);
  await sync(second.id, legacy);
});

test("discovery keeps mixed warnings and distinguishes a filtered model from retirement", async () => {
  const { buildCodexClientCompatibilityWarning, codexRetirementSuggestions } =
    await import("../../src/app/api/providers/[id]/models/discovery/codexRoute.ts");
  const previous = { id: "gpt-5.6-sol" };
  const live = normalize(row, { slug: previous.id, minimal_client_version: "0.180.0" });
  const { candidateModels } = discovery.reconcileCodexDiscoveryCatalog(
    live,
    fallback,
    "safe",
    "0.165.0"
  );
  const warning = buildCodexClientCompatibilityWarning(candidateModels, "0.165.0") ?? "";
  for (const message of ["Astra", "0.177.0", previous.id, "0.180.0"])
    assert.ok(warning.includes(message), message);
  assert.deepEqual(codexRetirementSuggestions([previous], [], live), []);
});

test("catalog templates and client limits stay separate", async () => {
  const { buildCodexModelCatalog, readCatalogChatModels } =
    await import("../../src/lib/cliTools/codexModelCatalog.ts");
  const template = { slug: "gpt-5.5" };
  const model = "cx/" + id;
  assert.ok(
    !buildCodexModelCatalog({ models: [template] }, [model]).models.some((m) => m.slug === model)
  );
  const [matched] = buildCodexModelCatalog({ models: [template, row] }, [
    { id: model, context_length: 872_000 },
  ]).models;
  assert.equal(matched.context_window, 272_000);
  assert.equal(matched.max_context_window, 872_000);
  assert.deepEqual(
    matched.supported_reasoning_levels,
    fixed.map((effort) => ({ effort }))
  );
  assert.deepEqual(matched.service_tiers, []);
  const [selector] = buildCodexModelCatalog(
    { models: [row] },
    readCatalogChatModels({ data: [{ id: model + "-high", additional_speed_tiers: ["fast"] }] })
  ).models;
  assert.deepEqual(selector.service_tiers, row.service_tiers);
  const [small] = buildCodexModelCatalog(
    { models: [row] },
    [{ id: model, context_length: 100_000 }],
    { model, tokens: 500_000 }
  ).models;
  assert.equal(small.context_window, 100_000);
  assert.equal(small.max_context_window, 100_000);
});

test("account catalogs distinguish plan, client, stale and rollout, with account-only retirement suggestions", async (t) => {
  const { GET } = await import("../../src/app/api/providers/[id]/models/route.ts");
  const { astraAvailability } = await import("../../src/sse/services/astraInventory.ts");
  const [saved] = await sync(first.id, row);
  assert.equal(
    astraAvailability(saved, { ...first, syncedModelsAt: "2020-01-01T00:00:00Z" }),
    "stale-discovery"
  );
  assert.equal(astraAvailability(saved, first, "0.176.9"), "requires-newer-client");
  assert.equal(
    astraAvailability(saved, { ...first, providerSpecificData: { planType: "free" } }),
    "plan-restricted"
  );
  const previous = [{ slug: "gpt-5.6-sol" }, { slug: "gpt-5.6-terra" }];
  await sync(first.id, ...previous);
  let live: unknown[] = [legacy, row];
  t.mock.method(globalThis, "fetch", async (url: unknown) =>
    Response.json({
      models: new URL(String(url)).hostname === "raw.githubusercontent.com" ? [row] : live,
    })
  );
  async function refresh() {
    const response = await GET(
      new Request(
        "http://localhost/api/providers/" + first.id + "/models?refresh=true&includeCandidates=true"
      ),
      { params: { id: first.id } }
    );
    assert.equal(response.status, 200);
    return response.json();
  }
  const fresh = await refresh();
  assert.deepEqual(fresh.discovery.retired, [
    { prior: "gpt-5.6-sol", replacement: "gpt-6.2-sol" },
    { prior: "gpt-5.6-terra" },
  ]);
  assert.ok(fresh.models.some((model: { id: string }) => model.id === id));
  live = [legacy, { ...row, supported_in_api: false }];
  const denied = await refresh();
  assert.equal(denied.discovery.astra.reason, "api-not-supported");
  assert.ok(!denied.models.some((model: { id: string }) => model.id === id));
  assert.ok(
    !(await getSyncedAvailableModelsForConnection("codex", first.id)).some(
      (model) => model.id === id
    )
  );
  live = [legacy];
  assert.equal((await refresh()).discovery.astra.reason, "rollout-unconfirmed");
  live = [legacy, row];
  await refresh();
  live = [legacy];
  assert.equal((await refresh()).discovery.astra.reason, "missing-model");
});

test("a failed version lookup preserves non-Astra storage while removing withdrawn Astra", async (t) => {
  const { GET } = await import("../../src/app/api/providers/[id]/models/route.ts");
  const { resetCodexClientVersionCacheForTests } =
    await import("../../open-sse/config/codexClient.ts");
  const { setSafeOutboundPinnedFetchTestOverride } =
    await import("../../src/shared/network/safeOutboundFetch.ts");
  const sol = { ...legacy, minimal_client_version: "0.177.0" };
  const old = { slug: "gpt-5.5" };
  await sync(first.id, row, sol, old);
  delete process.env.CODEX_CLIENT_VERSION;
  resetCodexClientVersionCacheForTests();
  discovery.clearCodexGithubCatalogCacheForTests();
  setSafeOutboundPinnedFetchTestOverride(() => async () => new Response(null, { status: 503 }));
  t.after(() => {
    setSafeOutboundPinnedFetchTestOverride(undefined);
    process.env.CODEX_CLIENT_VERSION = "0.177.3";
    resetCodexClientVersionCacheForTests();
    discovery.clearCodexGithubCatalogCacheForTests();
  });
  t.mock.method(globalThis, "fetch", async (input: unknown) =>
    Response.json({ models: new URL(String(input)).hostname === "chatgpt.com" ? [old] : [] })
  );
  const read = async (refresh = false) => {
    const url =
      "http://localhost/api/providers/" + first.id + "/models" + (refresh ? "?refresh=true" : "");
    const response = await GET(new Request(url), { params: { id: first.id } });
    assert.equal(response.status, 200);
    return response.json();
  };
  assert.equal((await read(true)).discovery.clientVersion.source, "fallback");
  await read();
  const stored = await getSyncedAvailableModelsForConnection("codex", first.id);
  assert.ok(stored.some((model) => model.id === sol.slug));
  assert.ok(!stored.some((model) => model.id === id));
  process.env.CODEX_CLIENT_VERSION = "0.177.3";
  assert.ok((await read()).models.some((model: { id: string }) => model.id === sol.slug));
});

test("6.2 speed evidence comes only from the selected account", async () => {
  const tiers = [{ id: "ultrafast", name: "Ultrafast" }];
  for (const slug of ["gpt-6.2-sol", "gpt-6.2-astra"]) {
    const [saved] = await sync(first.id, {
      slug,
      service_tiers: tiers,
      additional_speed_tiers: ["ultrafast"],
    });
    assert.equal(saved.discoverySource, "live");
    assert.deepEqual(saved.serviceTiers, tiers);
    assert.deepEqual(saved.additionalSpeedTiers, ["ultrafast"]);
    const [offline] = discovery.normalizeCodexGithubCatalogResponse([
      { slug, service_tiers: tiers },
    ]);
    assert.equal(offline.serviceTiers, undefined);
  }
});

test("Astra requires a fresh account, matching plan and compatible connector even for a live row", async () => {
  const { astraAvailability, collectAstraInventory } =
    await import("../../src/sse/services/astraInventory.ts");
  const [offer] = await sync(first.id, { ...row, available_in_plans: ["pro"] });
  const current = {
    ...first,
    providerSpecificData: { planType: "pro" },
    syncedModelsAt: new Date().toISOString(),
  };
  for (const syncedModelsAt of [null, "", "not-a-date", "2019-01-01T00:00:00Z"]) {
    assert.equal(
      astraAvailability(offer, { ...current, syncedModelsAt }),
      "stale-discovery",
      String(syncedModelsAt)
    );
  }
  assert.equal(astraAvailability(offer, current), "available");
  assert.equal((await publicIds()).includes("cx/" + id), false);
  assert.equal(astraAvailability({ ...offer, visibility: "hide" }, current), "available");
  assert.equal(
    astraAvailability(offer, { ...current, providerSpecificData: { planType: "plus" } }),
    "plan-restricted"
  );
  assert.equal(
    astraAvailability(offer, { ...current, providerSpecificData: {} }),
    "plan-restricted"
  );
  assert.equal(astraAvailability(offer, current, "0.176.1"), "requires-newer-client");
  assert.equal(astraAvailability(offer, current, "0.176.1-alpha.2"), "requires-newer-client");
  assert.equal(astraAvailability(offer, current, "0.180.0-alpha.5.1"), "available");
  assert.equal(astraAvailability(offer, current, "banana"), "invalid-client-version");
  for (const connection of [
    { ...current, isActive: false },
    { ...current, testStatus: "expired" },
    { ...current, testStatus: "banned" },
  ]) {
    const inventory = new Map<string, Set<string>>();
    collectAstraInventory(
      id,
      [connection],
      { [first.id]: [offer] },
      new Set([first.id]),
      inventory
    );
    assert.equal(inventory.get(first.id)?.size, 0);
  }
});

test("Astra selection revalidates entitlement and capability revision after a wait", async () => {
  const { selectedAstraCatalog, refreshAstraCatalog } =
    await import("../../src/sse/services/astraInventory.ts");
  const client = await account("waiting");
  await sync(client.id, row);
  const selected = await selectedAstraCatalog(
    toProviderConnection(await getProviderConnectionById(client.id)),
    id
  );
  assert.equal(selected.astraCatalog?.status, "available");
  await sync(client.id, { ...row, supported_reasoning_levels: [{ effort: "low" }] });
  await refreshAstraCatalog(selected, client.id);
  assert.notEqual(selected.astraCatalog?.status, "available");
  const retry = await selectedAstraCatalog(
    toProviderConnection(await getProviderConnectionById(client.id)),
    id
  );
  assert.equal(retry.astraCatalog?.status, "available");
  await updateProviderConnection(client.id, { testStatus: "expired" });
  await refreshAstraCatalog(retry, client.id);
  assert.notEqual(retry.astraCatalog?.status, "available");
});

test("retirement offers only a current replacement for this account's prior 5.6 selection", async () => {
  const { codexRetirementSuggestions } =
    await import("../../src/app/api/providers/[id]/models/discovery/codexRoute.ts");
  const previous = [{ id: "gpt-5.6-sol" }];
  const replacement = { id: "gpt-6.2-sol" };
  assert.deepEqual(codexRetirementSuggestions(previous, [replacement], []), [
    { prior: previous[0].id },
  ]);
  assert.deepEqual(
    codexRetirementSuggestions([], [replacement], [replacement], {}, "cx/gpt-5.6-sol"),
    [{ prior: previous[0].id, replacement: replacement.id }]
  );
  assert.deepEqual(
    codexRetirementSuggestions(
      previous,
      [{ ...replacement, availableInPlans: ["pro"] }],
      [replacement],
      { planType: "plus" }
    ),
    [{ prior: previous[0].id }]
  );
  assert.deepEqual(codexRetirementSuggestions([], [replacement], [replacement]), []);
  assert.deepEqual(codexRetirementSuggestions(previous, [replacement], [replacement]), [
    { prior: previous[0].id, replacement: replacement.id },
  ]);
  assert.deepEqual(
    codexRetirementSuggestions(previous, [{ ...replacement, visibility: "hide" }], [replacement]),
    [{ prior: previous[0].id }]
  );
});
