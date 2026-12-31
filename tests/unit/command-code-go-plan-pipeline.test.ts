// How many requests leave for Command Code when it refuses the Go plan, through the whole chat
// pipeline: a direct chat, a combo and the key test that the scheduler also runs. The refusal
// is one request, and the connection then stays paused and out of combos.
import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("command-code-go-plan");
const { buildOpenAIResponse, buildRequest, combosDb, handleChat, seedConnection } = harness;
const providersDb = await import("../../src/lib/db/providers.ts");
const { setCredentialHealth } = await import("../../src/lib/credentialHealth/cache.ts");
const { testSingleConnection } = await import("../../src/app/api/providers/[id]/test/route.ts");

const MODEL = "command-code/deepseek/deepseek-v4-flash";
const PROVIDER_ENDPOINT = "/provider/v1/chat/completions";
const HOUR_MS = 60 * 60 * 1000;

// What each endpoint answers to a Go plan key.
const REFUSALS: Record<string, string> = {
  [PROVIDER_ENDPOINT]: "Your Go plan doesn't include API access. Upgrade to Provider or higher.",
  "/alpha/generate":
    "This method is not allowed. The $1 Go plan can only be used in the Command Code harness: the Command Code CLI, the desktop app and the VS Code extension.",
};

let sent: string[] = [];
let planHasApiAccess = false;

test.beforeEach(async () => {
  await harness.resetStorage();
  sent = [];
  planHasApiAccess = false;
  globalThis.fetch = async (input) => {
    const { hostname, pathname } = new URL(input instanceof Request ? input.url : String(input));
    if (hostname !== "api.commandcode.ai") return buildOpenAIResponse("served", "gpt-4o-mini");
    sent.push(pathname);
    if (planHasApiAccess) return buildOpenAIResponse("served", "deepseek-v4-flash");
    return Response.json(
      { error: { message: REFUSALS[pathname] ?? "not found", code: "upgrade_required" } },
      { status: REFUSALS[pathname] ? 403 : 404 }
    );
  };
});

test.after(async () => {
  await harness.cleanup();
});

function ask(model: string, content: string): Promise<Response> {
  return handleChat(
    buildRequest({ body: { model, stream: false, messages: [{ role: "user", content }] } })
  );
}

/** Requests sent to Command Code since the last call. */
function takeSent(): string[] {
  return sent.splice(0);
}

async function pauseLeftMs(id: string): Promise<number> {
  const row = (await providersDb.getProviderConnectionById(id)) as {
    rateLimitedUntil?: string | number | null;
  };
  // The chat path stores epoch ms, which the TEXT column returns as "1798603925050.0".
  return Number(row.rateLimitedUntil ?? 0) - Date.now();
}

test("a direct chat sends one request, and the key test keeps the pause it started", async () => {
  const account = await seedConnection("command-code", { name: "go", apiKey: "cc_go" });

  const first = await ask(MODEL, "first question");
  assert.equal(first.status, 403);
  assert.match(await first.text(), /Go plan/);
  assert.deepEqual(takeSent(), [PROVIDER_ENDPOINT]);
  assert.ok((await pauseLeftMs(account.id)) > 23 * HOUR_MS);

  await ask(MODEL, "second question");
  assert.deepEqual(takeSent(), [], "a paused connection is not tried");

  const keyTest = await testSingleConnection(account.id);
  assert.equal(keyTest.valid, false);
  assert.equal(keyTest.diagnosis?.type, "plan_not_accepted");
  assert.deepEqual(takeSent(), [PROVIDER_ENDPOINT]);
  assert.ok((await pauseLeftMs(account.id)) > 23 * HOUR_MS, "the key test keeps the pause");

  await ask(MODEL, "third question");
  assert.deepEqual(takeSent(), []);
});

test("a key test that passes after a plan change ends the pause", async () => {
  const account = await seedConnection("command-code", { name: "go", apiKey: "cc_go" });
  await ask(MODEL, "first question");
  assert.ok((await pauseLeftMs(account.id)) > 23 * HOUR_MS);

  planHasApiAccess = true;
  assert.equal((await testSingleConnection(account.id)).valid, true);
  takeSent();

  assert.equal((await ask(MODEL, "second question")).status, 200);
  assert.deepEqual(takeSent(), [PROVIDER_ENDPOINT]);
});

test("a combo sends one request and serves the next questions from its other target", async () => {
  await seedConnection("command-code", { name: "go", apiKey: "cc_go" });
  await seedConnection("openai", { name: "openai", apiKey: "sk-test" });
  await combosDb.createCombo({
    name: "go-first",
    strategy: "priority",
    config: { maxRetries: 0 },
    models: [MODEL, "openai/gpt-4o-mini"],
  });

  assert.equal((await ask("go-first", "first question")).status, 200);
  assert.deepEqual(takeSent(), [PROVIDER_ENDPOINT]);

  assert.equal((await ask("go-first", "second question")).status, 200);
  assert.deepEqual(takeSent(), []);
});

test("a combo skips a Go plan account that only failed the key test", async () => {
  const account = await seedConnection("command-code", { name: "go", apiKey: "cc_go" });
  await seedConnection("openai", { name: "openai", apiKey: "sk-test" });
  await combosDb.createCombo({
    name: "go-tested",
    strategy: "priority",
    config: { maxRetries: 0 },
    models: [{ model: MODEL, connectionId: account.id }, "openai/gpt-4o-mini"],
  });

  // The scheduler caches the diagnosis of the test it runs.
  const { error, diagnosis } = await testSingleConnection(account.id);
  setCredentialHealth(account.id, "command-code", "error", error, diagnosis?.type);
  takeSent();

  assert.equal((await ask("go-tested", "question")).status, 200);
  assert.deepEqual(takeSent(), []);
});
