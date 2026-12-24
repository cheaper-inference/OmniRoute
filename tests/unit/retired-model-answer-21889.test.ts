/**
 * A model the upstream retired (404 "has been deprecated", or 410) is locked for 24 hours on the
 * account that asked for it, and the account itself stays healthy (#21889). Until the lock ended,
 * every later request for that model answered 401 "No active credentials for provider: X", as if
 * the API key were gone. It must say that the model is gone.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("retired-model-answer");
const { buildOpenAIResponse, buildRequest, combosDb, handleChat, seedConnection } = harness;
const auth = await import("../../src/sse/services/auth.ts");
const fallback = await import("../../open-sse/services/accountFallback.ts");

// Neutral on purpose: "retired" in the name would match the wording that marks a model as retired.
const RETIRED = "legacy-chat-model";
const ALIVE = "alive-chat-model";
const DAY_MS = 24 * 60 * 60 * 1000;
const originalFetch = globalThis.fetch;
const ENV_NAMES = ["OMNIROUTE_PROVIDER_ENV_KEYS", "GROQ_API_KEY"] as const;
const originalEnv = ENV_NAMES.map((name) => [name, process.env[name]] as const);

/** `model@last two characters of the key`, one entry per upstream call. */
let dispatched: string[] = [];
let retiredStatus = 404;
let retiredMessage = "";

const upstream: typeof fetch = async (input, init) => {
  const url = String(input instanceof Request ? input.url : input);
  assert.match(url, /\/chat\/completions$/, "only chat calls are expected");
  const { model } = JSON.parse(String(init?.body));
  const key = new Headers(init?.headers).get("authorization") ?? "";
  dispatched.push(`${model}@${key.slice(-2)}`);
  if (model !== RETIRED) return buildOpenAIResponse("alive", model);
  return Response.json(
    { error: { message: retiredMessage, type: "invalid_request_error", code: "model_not_found" } },
    { status: retiredStatus }
  );
};

async function ask(model: string) {
  // The harness restores the original fetch on every reset.
  globalThis.fetch = upstream;
  const content = `ping ${crypto.randomUUID()}`;
  const response = await handleChat(
    buildRequest({ body: { model, stream: false, messages: [{ role: "user", content }] } })
  );
  const body = (await response.json()) as { error?: { message: string; code?: string } };
  return { status: response.status, message: body.error?.message ?? "", code: body.error?.code };
}

function assertModelIsGone(answer: Awaited<ReturnType<typeof ask>>) {
  assert.equal(answer.status, 404, answer.message);
  assert.equal(answer.code, "model_not_found");
  assert.doesNotMatch(answer.message, /credentials/i);
}

test.beforeEach(async () => {
  await harness.resetStorage();
  harness.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  fallback.clearAllModelLockouts();
  dispatched = [];
  retiredStatus = 404;
  retiredMessage = `The model \`${RETIRED}\` has been deprecated`;
});

test.afterEach(() => {
  for (const [name, value] of originalEnv) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
});

test.after(async () => {
  globalThis.fetch = originalFetch;
  fallback.clearAllModelLockouts();
  await harness.cleanup();
});

for (const status of [404, 410]) {
  test(`after a ${status} for a retired model, later requests say the model is gone`, async () => {
    retiredStatus = status;
    await seedConnection("openai", { apiKey: "sk-openai-A1" });

    const first = await ask(`openai/${RETIRED}`);
    assert.equal(first.status, status);
    assert.match(first.message, /has been deprecated/, "the first caller gets the upstream reason");

    assertModelIsGone(await ask(`openai/${RETIRED}`));
    assert.deepEqual(dispatched, [`${RETIRED}@A1`], "a locked model is not sent upstream again");

    assert.equal((await ask(`openai/${ALIVE}`)).status, 200, "the account still serves the rest");
  });
}

test("two accounts that both lost the model keep the upstream reason, then say it is gone", async () => {
  await seedConnection("openai", { name: "A", apiKey: "sk-openai-A1" });
  await seedConnection("openai", { name: "B", apiKey: "sk-openai-B2" });

  const first = await ask(`openai/${RETIRED}`);
  assert.equal(first.status, 404);
  assert.match(first.message, /has been deprecated/);
  assert.deepEqual([...dispatched].sort(), [`${RETIRED}@A1`, `${RETIRED}@B2`]);

  assertModelIsGone(await ask(`openai/${RETIRED}`));
  assert.equal(dispatched.length, 2);
});

for (const [where, providerSpecificData] of [
  ["a cloud provider", {}],
  ["a local server", { baseUrl: "http://127.0.0.1:9/v1" }],
] as const) {
  test(`an ordinary 404 from ${where} keeps the wait answer`, async () => {
    await seedConnection("openai", { apiKey: "sk-openai-A1", providerSpecificData });
    retiredMessage = `model '${RETIRED}' not found`;

    const first = await ask(`openai/${RETIRED}`);
    assert.equal(first.status, 404);
    assert.match(first.message, /not found/);

    const next = await ask(`openai/${RETIRED}`);
    assert.equal(next.status, 429, next.message);
    assert.match(next.message, /cooling down/);
    assert.equal(dispatched.length, 1);
  });
}

for (const testStatus of ["expired", "credits_exhausted"]) {
  test(`a locked account next to one that is ${testStatus} says the model is gone`, async () => {
    const gone = await seedConnection("openai", { name: "A", apiKey: "sk-openai-A1" });
    await seedConnection("openai", { name: "B", apiKey: "sk-openai-B2", testStatus });
    fallback.lockModel("openai", gone.id, RETIRED, "not_found", DAY_MS);

    assertModelIsGone(await ask(`openai/${RETIRED}`));
    assert.deepEqual(dispatched, []);
  });

  test(`a lock on an account that excludes the model does not hide one that is ${testStatus}`, async () => {
    const excluded = await seedConnection("openai", {
      name: "A",
      apiKey: "sk-openai-A1",
      providerSpecificData: { excludedModels: [RETIRED] },
    });
    await seedConnection("openai", { name: "B", apiKey: "sk-openai-B2", testStatus });
    fallback.lockModel("openai", excluded.id, RETIRED, "not_found", DAY_MS);

    const answer = await ask(`openai/${RETIRED}`);

    assert.equal(answer.status, 401, answer.message);
    assert.match(answer.message, /No active credentials/);
    assert.deepEqual(dispatched, []);
  });
}

test("an account cooling down keeps the wait answer", async () => {
  const gone = await seedConnection("openai", { name: "A", apiKey: "sk-openai-A1" });
  const cooling = await seedConnection("openai", { name: "B", apiKey: "sk-openai-B2" });
  fallback.lockModel("openai", gone.id, RETIRED, "not_found", DAY_MS);
  fallback.lockModel("openai", cooling.id, RETIRED, "rate_limit", 10 * 60_000);

  const answer = await ask(`openai/${RETIRED}`);

  assert.equal(answer.status, 503, answer.message);
  assert.match(answer.message, /reset after 10m/);
  assert.deepEqual(dispatched, []);
});

test("a free account still serves a model the other account lost", async () => {
  const gone = await seedConnection("openai", { name: "A", apiKey: "sk-openai-A1" });
  await seedConnection("openai", { name: "B", apiKey: "sk-openai-B2" });
  fallback.lockModel("openai", gone.id, ALIVE, "not_found", DAY_MS);

  assert.equal((await ask(`openai/${ALIVE}`)).status, 200);
  assert.deepEqual(dispatched, [`${ALIVE}@B2`]);
});

test("a combo skips the retired step and answers from the next one", async () => {
  await seedConnection("openai", { apiKey: "sk-openai-A1" });
  await combosDb.createCombo({
    name: "retired-first",
    strategy: "priority",
    models: [`openai/${RETIRED}`, `openai/${ALIVE}`],
    config: { maxRetries: 0, retryDelayMs: 0 },
  });

  assert.equal((await ask("retired-first")).status, 200);
  assert.deepEqual(dispatched, [`${RETIRED}@A1`, `${ALIVE}@A1`]);

  dispatched = [];
  assert.equal((await ask("retired-first")).status, 200);
  assert.deepEqual(dispatched, [`${ALIVE}@A1`], "the locked step costs no upstream call");
});

test("a provider that needs no key says the model is gone", async () => {
  const first = await ask(`aihorde/${RETIRED}`);
  assert.equal(first.status, 404);
  assert.match(first.message, /has been deprecated/);

  assertModelIsGone(await ask(`aihorde/${RETIRED}`));
  assert.equal(dispatched.length, 1);
});

test("an API key read from the environment says the model is gone", async () => {
  process.env.OMNIROUTE_PROVIDER_ENV_KEYS = "true";
  process.env.GROQ_API_KEY = "gsk-env-C3";

  const first = await ask(`groq/${RETIRED}`);
  assert.equal(first.status, 404);
  assert.match(first.message, /has been deprecated/);

  assertModelIsGone(await ask(`groq/${RETIRED}`));
  assert.deepEqual(dispatched, [`${RETIRED}@C3`]);
});

test("a caller that does not handle an unavailable model still gets null", async () => {
  const gone = await seedConnection("openai", { apiKey: "sk-openai-A1" });
  fallback.lockModel("openai", gone.id, RETIRED, "not_found", DAY_MS);

  assert.equal(await auth.getProviderCredentials("openai", null, null, RETIRED), null);
});
