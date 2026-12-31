// Once the client cancels, an image combo must not start another target: the next provider
// could generate, and bill, an image nobody is waiting for. The video combo already stops.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-image-combo-cancel-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "image-combo-cancel-secret";
process.env.JWT_SECRET = process.env.JWT_SECRET || "image-combo-cancel-jwt";

const core = await import("../../src/lib/db/core.ts");
const { closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const generations = await import("../../src/app/api/v1/images/generations/route.ts");
const edits = await import("../../src/app/api/v1/images/edits/route.ts");
const { runImageComboTargets } = await import("../../open-sse/services/imageCombo.ts");

const originalFetch = globalThis.fetch;
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1]).toString("base64");

test.before(async () => {
  for (const provider of ["openai", "openrouter"]) {
    await createProviderConnection({
      provider,
      authType: "apikey",
      name: `${provider}-image-combo-cancel`,
      apiKey: `${provider}-fixture`,
      isActive: true,
      testStatus: "active",
    });
  }
  await createCombo({
    name: "cancelled-images",
    strategy: "priority",
    models: ["openai/gpt-image-2", "openrouter/google/gemini-3.1-flash-image-preview"],
  });
});

test.after(async () => {
  globalThis.fetch = originalFetch;
  await closeCallLogSaves(15_000);
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** Two targets on different providers; `first` answers for the first one. */
async function runTwoTargets(
  signal: AbortSignal | null,
  first: () => { success: false; status: number; error: string },
  onCredentials: (provider: string) => void = () => {}
) {
  const credentialed: string[] = [];
  const dispatched: string[] = [];
  const run = await runImageComboTargets([{ modelStr: "first" }, { modelStr: "second" }], {
    signal,
    resolveProvider: (target) => ({ provider: target.modelStr, model: "image" }),
    resolveCredentials: async (provider) => {
      credentialed.push(provider);
      onCredentials(provider);
      return { connectionId: provider };
    },
    dispatch: async ({ provider }) => {
      dispatched.push(provider);
      return provider === "first" ? first() : { success: true, data: { data: [] } };
    },
  });
  return { run, credentialed, dispatched };
}

const ABORTED = { status: 499, error: "Request aborted" };

for (const status of [499, 502]) {
  test(`a request cancelled during the first target never reaches the second (${status})`, async () => {
    const controller = new AbortController();
    const { run, credentialed, dispatched } = await runTwoTargets(controller.signal, () => {
      controller.abort();
      return { success: false, status, error: "stopped" };
    });
    assert.deepEqual(dispatched, ["first"]);
    assert.deepEqual(credentialed, ["first"], "no account is selected for the second target");
    assert.deepEqual(run, { outcome: "exhausted", fallbackCount: 1, lastError: ABORTED });
  });

  test(`the same failure without a cancellation still reaches the second target (${status})`, async () => {
    const { run, dispatched } = await runTwoTargets(new AbortController().signal, () => ({
      success: false,
      status,
      error: "refused",
    }));
    assert.deepEqual(dispatched, ["first", "second"]);
    assert.equal(run.outcome, "success");
  });
}

test("a request cancelled while an account is being selected is not sent", async () => {
  const controller = new AbortController();
  const { run, dispatched } = await runTwoTargets(
    controller.signal,
    () => ({ success: false, status: 500, error: "unused" }),
    () => controller.abort()
  );
  assert.deepEqual(dispatched, []);
  assert.deepEqual(run, { outcome: "exhausted", fallbackCount: 0, lastError: ABORTED });
});

test("a request already cancelled selects no account", async () => {
  const { run, credentialed } = await runTwoTargets(AbortSignal.abort(), () => ({
    success: false,
    status: 500,
    error: "unused",
  }));
  assert.deepEqual(credentialed, []);
  assert.deepEqual(run, { outcome: "exhausted", fallbackCount: 0, lastError: ABORTED });
});

for (const [name, route, input] of [
  ["generations", generations, {}],
  ["edits", edits, { images: [`data:image/png;base64,${PNG}`] }],
] as const) {
  for (const cancel of [true, false]) {
    test(`/v1/images/${name} ${cancel ? "stops the combo when cancelled" : "keeps its fallback"}`, async () => {
      const controller = new AbortController();
      const hosts: string[] = [];
      globalThis.fetch = async (url) => {
        const { hostname } = new URL(url instanceof Request ? url.url : String(url));
        hosts.push(hostname);
        if (hostname !== "api.openai.com") return Response.json({ data: [{ b64_json: PNG }] });
        if (cancel) controller.abort();
        return Response.json({ error: { message: "try again later" } }, { status: 503 });
      };
      const response = await route.POST(
        new Request(`http://localhost/api/v1/images/${name}`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ model: "cancelled-images", prompt: "a red hat", ...input }),
          signal: controller.signal,
        })
      );
      const body = await response.text();
      assert.equal(response.status, cancel ? 499 : 200, body);
      assert.deepEqual(hosts, cancel ? ["api.openai.com"] : ["api.openai.com", "openrouter.ai"]);
    });
  }
}
