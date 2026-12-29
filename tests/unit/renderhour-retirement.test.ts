import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// RenderHour (`renderhour`, no alias) was removed at its operator's request. The id stays as a
// runtime tombstone, so a stale pin fails with 410 instead of falling through to the
// DefaultExecutor or to a combo that shares the model's name.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-renderhour-retirement-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { assertRuntimeProviderAvailable, isRuntimeRetiredProviderId } =
  await import("../../src/shared/constants/providerRetirement.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { getCombo, getModelInfo } = await import("../../src/sse/services/model.ts");

function isRetirementError(error: unknown) {
  const typed = error as Error & { status?: number };
  assert.equal(typed.status, 410);
  assert.match(typed.message, /retired/i);
  return true;
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("retired RenderHour ids fail closed with 410", async () => {
  for (const providerId of ["renderhour", " RENDERHOUR ", "\tRenderHour\n"]) {
    const label = JSON.stringify(providerId);
    assert.equal(isRuntimeRetiredProviderId(providerId), true, label);
    await assert.rejects(() => getExecutor(providerId), isRetirementError, label);
    assert.throws(() => assertRuntimeProviderAvailable(providerId), isRetirementError, label);
  }
  for (const providerId of ["renderhour-other", "render-hour"]) {
    assert.equal(isRuntimeRetiredProviderId(providerId), false, providerId);
  }
});

test("a stale renderhour pin never reaches a combo that shares the model's name", async () => {
  const comboName = "gpt-5.6-luna";
  await combosDb.createCombo({ name: comboName, strategy: "priority", models: ["glm/glm-5.2"] });
  try {
    for (const prefix of ["renderhour", "RenderHour"]) {
      const pin = `${prefix}/${comboName}`;
      assert.equal(await getCombo(pin), null, `${pin} must not resolve to the ${comboName} combo`);
      await assert.rejects(() => getModelInfo(pin), isRetirementError, pin);
    }
  } finally {
    await combosDb.deleteComboByName(comboName);
  }
});

// RenderHour served media only. A custom node could take its prefix, so these routes must refuse
// the pin before they look nodes up.
const MEDIA_ROUTES = [
  ["audio/speech", { model: "renderhour/eleven-v4", input: "hello" }],
  ["images/generations", { model: "renderhour/nano-banana-pro", prompt: "a lighthouse" }],
  ["videos/generations", { model: "renderhour/kling-3.0", prompt: "a lighthouse" }],
] as const;

test("media routes answer 410 even when a custom node carries the retired prefix", async () => {
  await providersDb.createProviderNode({
    id: "openai-compatible-chat-renderhour-node",
    type: "openai-compatible",
    name: "Local node with the old prefix",
    prefix: "renderhour",
    apiType: "chat",
    baseUrl: "http://127.0.0.1:9/v1",
  });
  const originalFetch = globalThis.fetch;
  const calls: string[] = [];
  globalThis.fetch = (async (input: string | URL | Request) => {
    calls.push(String(input instanceof Request ? input.url : input));
    return Response.json({});
  }) as typeof fetch;
  try {
    for (const [route, body] of MEDIA_ROUTES) {
      const { POST } = await import(`../../src/app/api/v1/${route}/route.ts`);
      const response: Response = await POST(
        new Request(`http://localhost/v1/${route}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        })
      );
      assert.equal(response.status, 410, route);
      const payload = (await response.json()) as { error?: { code?: string } };
      assert.equal(payload.error?.code, "PROVIDER_RETIRED", route);
    }
    assert.deepEqual(calls, [], "no upstream request");
  } finally {
    globalThis.fetch = originalFetch;
  }
});
