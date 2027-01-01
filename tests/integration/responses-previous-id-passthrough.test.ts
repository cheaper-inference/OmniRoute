import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

// A previous_response_id the local store cannot resolve goes upstream to a connection that keeps
// Responses state (openaiStoreEnabled). previous_response_not_found only when none is selectable.

const h = await createChatPipelineHarness("responses-previous-id-passthrough");
const { buildRequest, handleChat, resetStorage, seedApiKey, seedConnection } = h;
const flagsDb = await import("../../src/lib/db/featureFlags.ts");
const { narrowTargetConnections } =
  await import("../../src/sse/handlers/chat/previousResponsePassthrough.ts");
const FLAG = "RESPONSES_PREVIOUS_ID_PASSTHROUGH_ENABLED";

type Call = { auth: string; body: { previous_response_id?: string; input?: unknown[] } };
let calls: Call[] = [];

function responsesSSE(id: string) {
  const output = [
    {
      id: `msg_${id}`,
      type: "message",
      role: "assistant",
      status: "completed",
      content: [{ type: "output_text", text: "Madrid.", annotations: [] }],
    },
  ];
  const event = {
    type: "response.completed",
    response: { id, object: "response", status: "completed", output },
  };
  return new Response(`data: ${JSON.stringify(event)}\n\ndata: [DONE]\n\n`, {
    status: 200,
    headers: { "Content-Type": "text/event-stream" },
  });
}

test.beforeEach(async () => {
  await resetStorage();
  flagsDb.setFeatureFlagOverride(FLAG, "true");
  calls = [];
  globalThis.fetch = (async (_url: unknown, init: RequestInit = {}) => {
    const headers = new Headers(init.headers);
    calls.push({
      auth: headers.get("authorization") ?? "",
      body: init.body ? JSON.parse(String(init.body)) : null,
    });
    return responsesSSE(`resp_up_${calls.length}`);
  }) as typeof fetch;
});
test.after(() => h.cleanup());

const userTurn = (text: string) => ({
  type: "message",
  role: "user",
  content: [{ type: "input_text", text }],
});

async function post(
  authKey: string | null,
  extra: Record<string, unknown>,
  model = "codex/gpt-5.5"
) {
  const response = await handleChat(
    buildRequest({
      url: "http://localhost/v1/responses",
      authKey,
      body: { model, stream: false, input: [userTurn("and Spain?")], ...extra },
    })
  );
  return { status: response.status, text: await response.text() };
}

test("an unresolved id goes to the opted-in connection, and only that one is used", async () => {
  await seedConnection("codex", { name: "stateless", apiKey: "stateless-secret" });
  await seedConnection("codex", {
    name: "stateful",
    apiKey: "stateful-secret",
    providerSpecificData: { openaiStoreEnabled: true },
  });
  const key = await seedApiKey();
  const result = await post(key.key, { previous_response_id: "resp_upstream_only" });
  assert.equal(result.status, 200, result.text);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].body.previous_response_id, "resp_upstream_only");
  assert.equal(calls[0].auth, "Bearer stateful-secret");
  assert.equal(JSON.stringify(calls[0].body.input).includes("and Spain?"), true);
  assert.equal(JSON.stringify(calls[0].body.input).includes("capital of France?"), false);
});

for (const input of ["and Spain?", [userTurn("and Spain?")]]) {
  test(`an upstream-only ${typeof input === "string" ? "string" : "array"} turn stays upstream on the next request`, async (t) => {
    const store = "RESPONSES_CONTINUATION_STORE_ENABLED";
    flagsDb.setFeatureFlagOverride(store, "true");
    t.after(() => flagsDb.removeFeatureFlagOverride(store));
    await seedConnection("codex", {
      name: "stateful",
      providerSpecificData: { openaiStoreEnabled: true },
    });
    const key = await seedApiKey();
    const first = await post(key.key, { previous_response_id: "resp_remote", input });
    assert.equal(first.status, 200, first.text);
    assert.equal(calls[0].body.previous_response_id, "resp_remote");
    const next = await post(key.key, { previous_response_id: "resp_up_1", input: "and Italy?" });
    assert.equal(next.status, 200, next.text);
    assert.equal(calls[1].body.previous_response_id, "resp_up_1");
    assert.doesNotMatch(JSON.stringify(calls[1].body.input), /Spain|Madrid/);
  });
}

test("a string first turn and two string follow-ups stay in local history exactly once", async (t) => {
  const store = "RESPONSES_CONTINUATION_STORE_ENABLED";
  flagsDb.setFeatureFlagOverride(store, "true");
  t.after(() => flagsDb.removeFeatureFlagOverride(store));
  await seedConnection("codex", { name: "stateless" });
  const key = await seedApiKey();
  const questions = ["capital of Spain?", "and Italy?", "and France?"];
  const history: string[] = [];
  let previousId: string | undefined;
  for (const [i, input] of questions.entries()) {
    const result = await post(key.key, { input, previous_response_id: previousId });
    assert.equal(result.status, 200, result.text);
    previousId = JSON.parse(result.text).id;
    assert.ok(previousId);
    assert.equal(calls.length, i + 1);
    assert.equal(calls[i].body.previous_response_id, undefined);
    const sent = JSON.stringify(calls[i].body.input);
    history.push(input);
    assert.deepEqual(sent.match(/capital of Spain\?|and Italy\?|and France\?|Madrid\./g), history);
    history.push("Madrid.");
  }
});

test("off by default: an unresolved id fails as before, even with an opted-in connection", async () => {
  flagsDb.removeFeatureFlagOverride(FLAG);
  await seedConnection("codex", {
    name: "stateful",
    providerSpecificData: { openaiStoreEnabled: true },
  });
  const key = await seedApiKey();
  const result = await post(key.key, { previous_response_id: "resp_upstream_only" });
  assert.equal(result.status, 400);
  assert.match(result.text, /previous_response_not_found/);
  assert.equal(calls.length, 0);
});

test("no opted-in connection: 400 previous_response_not_found and nothing goes upstream", async () => {
  await seedConnection("codex", { name: "stateless" });
  const key = await seedApiKey();
  const result = await post(key.key, { previous_response_id: "resp_upstream_only" });
  assert.equal(result.status, 400);
  assert.match(result.text, /previous_response_not_found/);
  assert.equal(calls.length, 0);
});

test("an opted-in connection outside the key's allowlist does not count", async () => {
  const stateless = await seedConnection("codex", { name: "stateless" });
  await seedConnection("codex", {
    name: "stateful",
    providerSpecificData: { openaiStoreEnabled: true },
  });
  const key = await seedApiKey({ allowedConnections: [String((stateless as { id: string }).id)] });
  const result = await post(key.key, { previous_response_id: "resp_upstream_only" });
  assert.equal(result.status, 400);
  assert.match(result.text, /previous_response_not_found/);
  assert.equal(calls.length, 0);
});

test("a target with no opted-in connection fails with previous_response_not_found, never a stripped request", async () => {
  await seedConnection("codex", {
    name: "stateful",
    providerSpecificData: { openaiStoreEnabled: true },
  });
  await seedConnection("anthropic", { name: "claude" });
  const key = await seedApiKey();
  const result = await post(
    key.key,
    { previous_response_id: "resp_upstream_only" },
    "anthropic/claude-3-5-sonnet-20241022"
  );
  assert.equal(result.status, 400);
  assert.match(result.text, /previous_response_not_found/);
  assert.equal(calls.length, 0);
});

test("a target the key may not use any connection of never gets one back from the store list", async () => {
  // Key accounts and quota pools that do not intersect leave the target an empty allowlist: there
  // only null is unrestricted (see resolveScopedConnectionRestrictions).
  const stateful = await seedConnection("codex", {
    name: "stateful",
    providerSpecificData: { openaiStoreEnabled: true },
  });
  const ctx = {
    request: { url: "http://localhost/v1/responses" },
    model: "codex/gpt-5.5",
    body: { _omniroutePreviousResponsePassthrough: true },
    apiKeyInfo: null,
    correlationId: undefined,
  };

  const none = await narrowTargetConnections(ctx, "codex", []);
  assert.ok("rejection" in none, JSON.stringify(none));
  assert.equal(none.rejection.status, 400);
  assert.match(await none.rejection.text(), /previous_response_not_found/);

  const unrestricted = await narrowTargetConnections(ctx, "codex", null);
  assert.deepEqual(unrestricted, { allowed: [String((stateful as { id: string }).id)] });
});

test("a client cannot send the pass-through marker without a previous_response_id", async () => {
  await seedConnection("codex", { name: "stateless" });
  await seedConnection("codex", {
    name: "stateful",
    apiKey: "stateful-secret",
    providerSpecificData: { openaiStoreEnabled: true },
  });
  const key = await seedApiKey();
  const result = await post(key.key, { _omniroutePreviousResponsePassthrough: true });
  assert.equal(result.status, 200, result.text);
  assert.equal(calls.length, 1);
  assert.equal("_omniroutePreviousResponsePassthrough" in calls[0].body, false);
});

test("an id the local store resolved is rebuilt as before and sent without previous_response_id", async () => {
  flagsDb.setFeatureFlagOverride("RESPONSES_CONTINUATION_STORE_ENABLED", "true");
  await seedConnection("codex", {
    name: "stateful",
    providerSpecificData: { openaiStoreEnabled: true },
  });
  const key = await seedApiKey();
  const first = await post(key.key, { input: [userTurn("capital of France?")] });
  assert.equal(first.status, 200, first.text);
  const second = await post(key.key, { previous_response_id: "resp_up_1" });
  assert.equal(second.status, 200, second.text);
  assert.equal(calls[1].body.previous_response_id, undefined);
  const sent = JSON.stringify(calls[1].body.input);
  assert.ok(sent.includes("capital of France?") && sent.includes("and Spain?"), sent);
  flagsDb.removeFeatureFlagOverride("RESPONSES_CONTINUATION_STORE_ENABLED");
});

test("a combo sends an unresolved id to the opted-in connection, not to the account it checked first", async () => {
  await seedConnection("codex", { name: "stateless", apiKey: "stateless-secret", priority: 1 });
  await seedConnection("codex", {
    name: "stateful",
    apiKey: "stateful-secret",
    priority: 2,
    providerSpecificData: { openaiStoreEnabled: true },
  });
  await h.combosDb.createCombo({
    name: "stateful-combo",
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0 },
    models: ["codex/gpt-5.5"],
  });
  const key = await seedApiKey();
  const result = await post(
    key.key,
    { previous_response_id: "resp_upstream_only" },
    "stateful-combo"
  );
  assert.equal(result.status, 200, result.text);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].auth, "Bearer stateful-secret");
  assert.equal(calls[0].body.previous_response_id, "resp_upstream_only");
});

test("strip mode never sends the id, so an unresolved one still fails", async () => {
  await h.settingsDb.updateSettings({ responsesPreviousResponseIdMode: "strip" });
  await seedConnection("codex", {
    name: "stateful",
    providerSpecificData: { openaiStoreEnabled: true },
  });
  const key = await seedApiKey();
  const result = await post(key.key, { previous_response_id: "resp_upstream_only" });
  assert.equal(result.status, 400, result.text);
  assert.match(result.text, /previous_response_not_found/);
  assert.equal(calls.length, 0);
});
