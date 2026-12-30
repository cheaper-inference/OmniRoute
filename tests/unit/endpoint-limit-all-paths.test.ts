// The endpoint limit of an API key applies to every path that serves the same endpoint, not only
// to its `/v1/...` spelling.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-endpoint-limit-paths-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "endpoint-limit-paths-test-secret";

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { enforceApiKeyPolicy } = await import("../../src/shared/utils/apiKeyPolicy.ts");
const gemini = await import("../../src/app/api/v1beta/models/[...path]/route.ts");
const realFetch = globalThis.fetch;

test.after(() => {
  globalThis.fetch = realFetch;
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function keyFor(...allowedEndpoints: string[]) {
  const created = await apiKeysDb.createApiKey(`limit-${allowedEndpoints}`, "machine-test");
  await apiKeysDb.updateApiKeyPermissions(created.id, { allowedEndpoints });
  return created.key;
}

async function refusal(key: string, pathname: string) {
  const request = new Request(`http://localhost${pathname}`, {
    method: "POST",
    headers: { authorization: `Bearer ${key}` },
  });
  const { rejection } = await enforceApiKeyPolicy(request, "gpt-4o-mini");
  return rejection ? `${rejection.status} ${await rejection.text()}` : null;
}

const PATHS: Record<string, string[]> = {
  chat: [
    "/v1beta/models/openai/gpt-4o-mini:generateContent",
    "/api/v1beta/models/gpt-4o-mini:streamGenerateContent",
    "/v1/providers/openai/chat/completions",
    "/api/v1/providers/openai/chat/completions",
    "/v1/api/chat",
    "/v1/antigravity",
    "/v1/vscode/[redacted]/chat/completions",
    "/v1/vscode/[redacted]/v1/chat/completions",
    "/v1/vscode/[redacted]/responses",
    "/v1/vscode/raw/[redacted]/api/chat",
    "/v1/vscode/combos/[redacted]/chat/completions",
    "/V1/chat/completions",
    "/V1BETA/models/gpt-4o-mini:generateContent",
    "/CODEX/responses",
    "/Responses",
  ],
  embeddings: ["/v1/providers/openai/embeddings", "/v1/classify", "/v1/segment"],
  images: ["/v1/providers/openai/images/generations"],
  search: ["/v1/alpha/search"],
};

for (const [category, paths] of Object.entries(PATHS)) {
  test(`${category}: every path is refused without the category and allowed with it`, async () => {
    const without = await keyFor("music");
    const withIt = await keyFor(category);
    for (const pathname of paths) {
      assert.match(String(await refusal(without, pathname)), /^403 .*not allowed/, pathname);
      assert.equal(await refusal(withIt, pathname), null, pathname);
    }
  });
}

test("a key without an endpoint limit is not affected", async () => {
  const { key } = await apiKeysDb.createApiKey("no-limit", "machine-test");
  for (const pathname of Object.values(PATHS).flat()) {
    assert.equal(await refusal(key, pathname), null, pathname);
  }
});

test("the Gemini route sends nothing to the provider for a key without chat", async () => {
  await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "openai-test",
    apiKey: "sk-test-" + "0000",
    isActive: true,
  });
  let calls = 0;
  globalThis.fetch = (async () => {
    calls += 1;
    return Response.json({
      id: "chatcmpl-test",
      object: "chat.completion",
      model: "gpt-4o-mini",
      choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
    });
  }) as typeof fetch;
  const send = async (key: string) => {
    const model = "openai/gpt-4o-mini:generateContent";
    const response = await gemini.POST(
      new Request(`http://localhost/v1beta/models/${model}`, {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
        body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: "hello" }] }] }),
      }),
      { params: Promise.resolve({ path: model.split("/") }) }
    );
    await response.text();
    return response.status;
  };
  assert.equal(await send(await keyFor("search")), 403);
  assert.equal(calls, 0);
  assert.equal(await send(await keyFor("chat")), 200);
  assert.equal(calls, 1);
});
