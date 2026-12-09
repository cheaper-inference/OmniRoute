import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-key-engines-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "test-key-engines-secret";
process.env.REQUIRE_API_KEY = "true";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.OMNIROUTE_PLUGINS_DIR = path.join(dataDir, "plugins");

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { flushProxyLogsSync } = await import("../../src/lib/proxyLogger.ts");
const keys = await import("../../src/lib/db/apiKeys.ts");
const keyRoute = await import("../../src/app/api/keys/[id]/route.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { createCombo, updateCombo } = await import("../../src/lib/db/combos.ts");
const { createCompressionCombo, assignRoutingCombo } =
  await import("../../src/lib/db/compressionCombos.ts");
const { updateCompressionSettings } = await import("../../src/lib/db/compression.ts");
const { updateKeyPermissionsSchema } = await import("../../src/shared/validation/schemas/keys.ts");
const { applyResponsesWsCompression } =
  await import("../../src/app/api/internal/codex-responses-ws/compression.ts");
const { handleChat } = await import("../../src/sse/handlers/chat.ts");
const { initTranslators } = await import("../../open-sse/translator/index.ts");

test.after(async () => {
  await waitForCallLogSaves(2000);
  // WebSocket compression receipts are saved asynchronously.
  await new Promise((resolve) => setTimeout(resolve, 50));
  flushProxyLogsSync();
  keys.resetApiKeyState();
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

const comboName = "key-engine-retry";
const prose = "Please help with this request.   " + "Keep this spacing.   ".repeat(24);
const table = JSON.stringify(
  Array.from({ length: 16 }, (_, index) => ({
    recordIdentifier: index,
    descriptionForThisRecord: `Row ${index}`,
    ownerForThisRecord: "research",
  }))
);

function chatRequest(key: string, compressionHeader?: string) {
  return new Request("http://localhost/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...(compressionHeader && { "x-omniroute-compression": compressionHeader }),
    },
    body: JSON.stringify({
      model: comboName,
      stream: false,
      messages: [
        { role: "user", content: prose },
        { role: "assistant", content: table },
        { role: "user", content: "Compare the records." },
      ],
    }),
  });
}

type Dispatch = { model: string; messages: Array<{ content: string }> };

function mockUpstream(context: TestContext) {
  const attempts: Dispatch[] = [];
  context.mock.method(globalThis, "fetch", async (input, init) => {
    assert.ok(["api.openai.com", "api.groq.com"].includes(new URL(String(input)).hostname));
    const body: Dispatch = JSON.parse(String(init?.body));
    attempts.push(body);
    if (attempts.length === 1) {
      return Response.json(
        { error: { code: "model_not_found", message: "Unavailable" } },
        {
          status: 404,
        }
      );
    }
    return Response.json({
      choices: [{ message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 12, completion_tokens: 1, total_tokens: 13 },
    });
  });
  return attempts;
}

test("key permissions validate a unique engine selection or inheritance", () => {
  for (const selection of [null, [], ["headroom", "lite"]]) {
    const parsed = updateKeyPermissionsSchema.safeParse({ compressionEngines: selection });
    assert.equal(parsed.success, true, JSON.stringify(selection));
    assert.deepEqual(parsed.data?.compressionEngines, selection);
  }
  for (const selection of ["lite", ["unknown"], ["lite", "lite"], [true]]) {
    assert.equal(
      updateKeyPermissionsSchema.safeParse({ compressionEngines: selection }).success,
      false,
      JSON.stringify(selection)
    );
  }
});

test("key management can set, read and clear the selection", async () => {
  const admin = await keys.createApiKey("management", "machine", ["manage"]);
  const target = await keys.createApiKey("managed policy", "machine");
  const url = `http://localhost/api/keys/${target.id}`;
  const params = { params: Promise.resolve({ id: target.id }) };
  const headers = {
    Authorization: `Bearer ${admin.key}`,
    "Content-Type": "application/json",
  };
  assert.equal((await keys.getApiKeyMetadata(target.key))?.compressionEngines, null);

  for (const engines of [["rtk"], [], null]) {
    const response = await keyRoute.PATCH(
      new Request(url, {
        method: "PATCH",
        headers,
        body: JSON.stringify({ compressionEngines: engines }),
      }),
      params
    );
    assert.equal(response.status, 200);
    assert.deepEqual((await response.json()).compressionEngines, engines);
    const stored = await keyRoute.GET(new Request(url, { headers }), params);
    assert.equal(stored.status, 200);
    assert.deepEqual((await stored.json()).compressionEngines, engines);
    assert.deepEqual((await keys.getApiKeyMetadata(target.key))?.compressionEngines, engines);
  }
});

test("combo attempts apply each authenticated key's engines and inherit the global default", async (context) => {
  initTranslators();
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "upstream-key",
    isActive: true,
  });
  await createProviderConnection({
    provider: "groq",
    authType: "apikey",
    apiKey: "upstream-key",
    isActive: true,
  });
  const combo = await createCombo({
    name: comboName,
    strategy: "priority",
    models: ["openai/gpt-4.1", "groq/llama-3.3-70b-versatile"],
    config: {
      maxRetries: 0,
      fallbackDelayMs: 0,
      zeroLatencyOptimizationsEnabled: true,
      fallbackCompressionMode: "lite",
      fallbackCompressionThreshold: 1,
    },
  });
  await updateCompressionSettings({
    enabled: true,
    autoTriggerTokens: 0,
    engines: { lite: { enabled: true }, headroom: { enabled: true } },
  });
  const lite = await keys.createApiKey("lite only", "machine");
  const headroom = await keys.createApiKey("headroom only", "machine");
  const inherited = await keys.createApiKey("global engines", "machine");
  // Warm the key metadata cache before changing the policy.
  await keys.getApiKeyMetadata(lite.key);
  assert.equal(await keys.updateApiKeyPermissions(lite.id, { compressionEngines: ["lite"] }), true);
  assert.equal(
    await keys.updateApiKeyPermissions(headroom.id, { compressionEngines: ["headroom"] }),
    true
  );

  const attempts = mockUpstream(context);
  const first = await handleChat(chatRequest(headroom.key));
  assert.equal(first.status, 200, await first.text());
  assert.deepEqual(
    attempts.map(({ model }) => model),
    ["gpt-4.1", "llama-3.3-70b-versatile"]
  );
  for (const { messages } of attempts) {
    assert.equal(messages[0].content, prose, "A combo fallback must not add unselected Lite");
    assert.match(messages[1].content, /\[16\]\{recordIdentifier/);
  }

  const second = await handleChat(chatRequest(lite.key));
  assert.equal(second.status, 200, await second.text());
  assert.notEqual(attempts.at(-1)?.messages[0].content, prose, "Lite must collapse whitespace");
  assert.equal(
    attempts.at(-1)?.messages[1].content,
    table,
    "Lite-only key must never dispatch Headroom"
  );

  const third = await handleChat(chatRequest(inherited.key));
  assert.equal(third.status, 200, await third.text());
  assert.notEqual(attempts.at(-1)?.messages[0].content, prose);
  assert.match(attempts.at(-1)?.messages[1].content ?? "", /\[16\]\{recordIdentifier/);

  const off = await handleChat(chatRequest(lite.key, "off"));
  assert.equal(off.status, 200, await off.text());
  assert.equal(attempts.at(-1)?.messages[0].content, prose);
  assert.equal(attempts.at(-1)?.messages[1].content, table);

  const profile = createCompressionCombo({
    name: "Assigned Headroom",
    pipeline: [{ engine: "headroom" }],
  });
  assert.equal(assignRoutingCombo(profile.id, String(combo.id)), true);
  await updateCombo(String(combo.id), {
    config: { zeroLatencyOptimizationsEnabled: false, maxRetries: 0, fallbackDelayMs: 0 },
  });
  const overridden = await handleChat(chatRequest(lite.key));
  assert.equal(overridden.status, 200, await overridden.text());
  assert.notEqual(attempts.at(-1)?.messages[0].content, prose);
  assert.equal(attempts.at(-1)?.messages[1].content, table);

  const followsCombo = await handleChat(chatRequest(inherited.key));
  assert.equal(followsCombo.status, 200, await followsCombo.text());
  assert.equal(attempts.at(-1)?.messages[0].content, prose);
  assert.match(attempts.at(-1)?.messages[1].content ?? "", /\[16\]\{recordIdentifier/);
});

test("Responses WebSocket turns honor the selected prompt engines", async () => {
  await updateCompressionSettings({
    enabled: true,
    autoTriggerTokens: 0,
    engines: { headroom: { enabled: false }, lite: { enabled: true } },
  });
  const body = {
    input: [
      { type: "message", role: "user", content: table },
      { type: "message", role: "user", content: "Compare the records." },
    ],
  };
  const ctx = { provider: "codex", model: "gpt-5.5", requestId: "key-engine-ws" };
  const compressed = await applyResponsesWsCompression(body, {
    ...ctx,
    compressionEngines: ["headroom"],
  });
  assert.match(JSON.stringify(compressed), /\[16\]\{recordIdentifier/);
  assert.deepEqual(
    await applyResponsesWsCompression(body, { ...ctx, compressionEngines: [] }),
    body
  );
  assert.deepEqual(
    await applyResponsesWsCompression(body, {
      ...ctx,
      compressionEngines: ["headroom"],
      compressionHeader: "off",
    }),
    body
  );
});
