import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// #23000 retired TinyCMS Web (`tinycms-web`, alias `tcw`): the upstream moved to a new
// request signing scheme the project cannot build and verify. Both ids stay as runtime
// tombstones. These cases guard what the tombstone is for: a stale pin fails with 410
// instead of falling through to the DefaultExecutor or to a combo that shares the
// model's name, and a combo that still lists a tinycms target moves on to its next one.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-tinycms-retirement-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { assertRuntimeProviderAvailable, isRuntimeRetiredProviderId } =
  await import("../../src/shared/constants/providerRetirement.ts");
const { getCombo, getModelInfo } = await import("../../src/sse/services/model.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/handler.ts");

const originalFetch = globalThis.fetch;

const RETIRED_IDS = ["tinycms-web", "tcw", " TCW ", "\tTinyCMS-Web\n", "\u00a0tcw\uFEFF"];

function isRetirementError(error: unknown) {
  const typed = error as Error & { status?: number };
  assert.equal(typed.status, 410);
  assert.match(typed.message, /retired/i);
  return true;
}

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("retired TinyCMS Web ids fail closed with 410", async () => {
  for (const providerId of RETIRED_IDS) {
    const label = JSON.stringify(providerId);
    assert.equal(isRuntimeRetiredProviderId(providerId), true, label);
    await assert.rejects(
      () => getExecutor(providerId),
      isRetirementError,
      `${label} must never receive the DefaultExecutor fallback`
    );
    assert.throws(() => assertRuntimeProviderAvailable(providerId), isRetirementError, label);
  }

  for (const providerId of ["tinycms-web-other", "tcw-other"]) {
    assert.equal(isRuntimeRetiredProviderId(providerId), false, providerId);
  }
});

test("a stale tcw pin never reaches a combo that shares the model's name", async () => {
  const comboName = "gpt-5.6-luna";
  await combosDb.createCombo({ name: comboName, strategy: "priority", models: ["glm/glm-5.2"] });
  try {
    // Control: an unknown client namespace still reaches the combo by its bare name.
    assert.equal((await getCombo(`my-client/${comboName}`))?.name, comboName);

    for (const prefix of ["tcw", "tinycms-web"]) {
      const pin = `${prefix}/${comboName}`;
      assert.equal(await getCombo(pin), null, `${pin} must not resolve to the ${comboName} combo`);
      await assert.rejects(() => getModelInfo(pin), isRetirementError, pin);
    }
  } finally {
    await combosDb.deleteComboByName(comboName);
  }
});

test("a priority combo skips a retired TinyCMS Web target and uses its next target", async () => {
  // A connection stored before the retirement (the migration keeps the row, disabled).
  await providersDb.createProviderConnection({
    provider: "tinycms-web",
    authType: "apikey",
    name: "Stored TinyCMS Web connection",
    apiKey: "R0000000-0000-0000-0000-000000000000",
    isActive: true,
    testStatus: "active",
  });
  await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "Healthy combo fallback",
    apiKey: "sk-tinycms-combo-fallback",
    isActive: true,
    testStatus: "active",
  });
  await combosDb.createCombo({
    name: "retired-tinycms-web-fallback",
    strategy: "priority",
    models: [
      { provider: "tinycms-web", model: "gpt-5.5" },
      { provider: "openai", model: "gpt-4o" },
    ],
  });

  const fetchCalls: string[] = [];
  globalThis.fetch = async (input: string | URL | Request) => {
    fetchCalls.push(String(input instanceof Request ? input.url : input));
    return Response.json({
      id: "chatcmpl-tinycms-combo-fallback",
      choices: [{ message: { role: "assistant", content: "healthy fallback" } }],
    });
  };

  try {
    const response = await chatRoute.POST(
      new Request("http://localhost/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-OmniRoute-No-Cache": "true" },
        body: JSON.stringify({
          model: "retired-tinycms-web-fallback",
          messages: [{ role: "user", content: "hello" }],
          stream: false,
        }),
      })
    );

    assert.equal(response.status, 200);
    assert.deepEqual(
      fetchCalls.filter((url) => /freegpt|tinycms/i.test(url)),
      [],
      "the retired target must not reach its old upstream"
    );
    assert.equal(fetchCalls.length, 1);
    const body = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    assert.equal(body.choices?.[0]?.message?.content, "healthy fallback");
  } finally {
    await combosDb.deleteComboByName("retired-tinycms-web-fallback");
  }
});
