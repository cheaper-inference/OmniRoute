import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

assert.ok(process.env.DATA_DIR, "Set DATA_DIR to an isolated temp directory");
process.env.REQUIRE_API_KEY = "false";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { getPersistentResponseByIdForOwner, recordPersistentResponse } =
  await import("../../src/lib/db/persistentResponses.ts");
const { persistentTurnRegistry } =
  await import("../../open-sse/executors/codex/appServerPersistent.ts");
const { GET, POST } = await import("../../src/app/api/v1/responses/[...path]/route.ts");

const OWNER = "anonymous:local";
const EMAIL = "jane.doe@example.com";
const TOKEN = `ghp_${"a1B2".repeat(9)}`;
const KEYS = [
  "PII_RESPONSE_SANITIZATION",
  "PII_RESPONSE_SANITIZATION_MODE",
  "CREDENTIAL_REDACTION_ENABLED",
] as const;
const saved = KEYS.map((key) => process.env[key]);

function setMode(mode: string) {
  process.env.PII_RESPONSE_SANITIZATION = "true";
  process.env.PII_RESPONSE_SANITIZATION_MODE = mode;
}

test.afterEach(() => {
  persistentTurnRegistry.clear();
  KEYS.forEach((key, index) => {
    if (saved[index] === undefined) delete process.env[key];
    else process.env[key] = saved[index];
  });
});

test.after(() => {
  resetDbInstance();
});

type Action = "retrieve" | "cancel" | "steer";

function call(responseId: string, action: Action, headers: Record<string, string> = {}) {
  const url = `http://localhost/v1/responses/${responseId}`;
  if (action === "retrieve") return GET(new Request(url, { headers }));
  return POST(
    new Request(`${url}/${action}`, {
      method: "POST",
      headers: { "content-type": "application/json", ...headers },
      body: JSON.stringify({ input: "go on" }),
    })
  );
}

let sequence = 0;

/** A response kept by the provider and read again through the lifecycle routes. */
async function keptByProvider(t: TestContext, fields: object) {
  const responseId = `resp_kept_${++sequence}`;
  const connection = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: responseId,
    apiKey: "test-key",
    providerSpecificData: { baseUrl: "https://kept.example.test/v1" },
  });
  recordPersistentResponse({
    responseId,
    ownerKeyId: OWNER,
    provider: "openai",
    connectionId: String(connection.id),
    model: "gpt-4.1",
    transport: "openai-responses",
    persistentMode: false,
    status: "in_progress",
  });
  const body = { id: responseId, object: "response", created_at: 1766480000, ...fields };
  t.mock.method(globalThis, "fetch", async () => Response.json(body));
  return { responseId, body };
}

/** A response of a Codex app-server turn, kept in memory. */
function keptInMemory(text: string, status: "in_progress" | "completed") {
  const responseId = `resp_live_${++sequence}`;
  persistentTurnRegistry.register({
    responseId,
    ownerKeyId: OWNER,
    connectionId: null,
    model: "gpt-5-codex",
    threadId: "thread-1",
    turnId: "turn-1",
    deadline: "24h",
    noLog: false,
    status,
    textOutput: text,
    usage: null,
    incompleteDetails: null,
    error: null,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    client: { request: async () => ({}), notify() {}, close() {} } as never,
  });
  return responseId;
}

const output = (text: string) => [
  {
    type: "message",
    id: "msg_1",
    role: "assistant",
    status: "completed",
    content: [{ type: "output_text", text, annotations: [] }],
  },
];
const done = (text: string) => ({ status: "completed", model: "gpt-4.1", output: output(text) });

for (const action of ["retrieve", "cancel"] as const) {
  test(`${action}: redact mode masks the text of a kept response`, async (t) => {
    setMode("redact");
    const { responseId, body } = await keptByProvider(t, {
      ...done(`Write to ${EMAIL} today`),
      output_text: `Write to ${EMAIL} today`,
      metadata: { ticket: "42" },
    });
    const response = await call(responseId, action);
    assert.equal(response.status, 200);
    const seen = await response.json();
    assert.ok(!JSON.stringify(seen).includes(EMAIL));
    assert.match(seen.output[0].content[0].text, /^Write to \[EMAIL_REDACTED\] today$/);
    assert.match(seen.output_text, /^Write to \[EMAIL_REDACTED\] today$/);
    const { output: _seenOutput, output_text: _seenText, ...seenRest } = seen;
    const { output: _output, output_text: _text, ...rest } = body as Record<string, unknown>;
    assert.deepEqual(seenRest, rest);
  });

  test(`${action}: block mode refuses a kept response with a match`, async (t) => {
    setMode("block");
    const { responseId } = await keptByProvider(t, done(`Write to ${EMAIL} today`));
    const response = await call(responseId, action);
    assert.equal(response.status, 400);
    const seen = await response.text();
    assert.ok(!seen.includes(EMAIL));
    assert.match(seen, /Response blocked by the personal data filter/);
    // The refusal is about the text only: the response is still known to be over.
    assert.equal(getPersistentResponseByIdForOwner(responseId, OWNER)?.status, "completed");
  });

  test(`${action}: the credential filter masks a kept response`, async (t) => {
    process.env.CREDENTIAL_REDACTION_ENABLED = "true";
    const { responseId } = await keptByProvider(t, {
      ...done(`The token is ${TOKEN}`),
      instructions: `Send ${TOKEN}`,
    });
    const response = await call(responseId, action);
    assert.equal(response.status, 200);
    const seen = await response.json();
    assert.ok(!JSON.stringify(seen.output).includes(TOKEN));
    // The client wrote this field, so it comes back as it was sent.
    assert.equal(seen.instructions, `Send ${TOKEN}`);
  });

  test(`${action}: a kept response is unchanged with every filter off`, async (t) => {
    const { responseId, body } = await keptByProvider(t, done(`Write to ${EMAIL}, ${TOKEN}`));
    const response = await call(responseId, action);
    assert.equal(response.status, 200);
    assert.equal(await response.text(), JSON.stringify(body));
  });

  test(`${action}: block mode keeps a kept response without a match`, async (t) => {
    setMode("block");
    const { responseId, body } = await keptByProvider(t, done("Nothing to hide"));
    const response = await call(responseId, action);
    assert.equal(response.status, 200);
    assert.equal(await response.text(), JSON.stringify(body));
  });

  test(`${action}: a client can skip the filter as in a direct request`, async (t) => {
    setMode("block");
    const { responseId } = await keptByProvider(t, done(`Write to ${EMAIL} today`));
    const response = await call(responseId, action, {
      "x-omniroute-disabled-guardrails": "pii-masker",
    });
    assert.equal(response.status, 200);
    assert.ok((await response.text()).includes(EMAIL));
  });
}

for (const status of ["completed", "incomplete", "failed", "cancelled", "canceled", "done"]) {
  test(`redact mode masks the text and the error of a ${status} response`, async (t) => {
    setMode("redact");
    const { responseId } = await keptByProvider(t, {
      status,
      output: output(`Write to ${EMAIL}`),
      error: { code: "server_error", message: `No mailbox ${EMAIL}` },
    });
    const seen = await (await call(responseId, "retrieve")).json();
    assert.equal(seen.status, status);
    assert.equal(seen.output[0].content[0].text, "Write to [EMAIL_REDACTED]");
    assert.equal(seen.error.message, "No mailbox [EMAIL_REDACTED]");
  });
}

for (const mode of ["redact", "warn", "block"]) {
  for (const status of ["queued", "in_progress"]) {
    test(`${mode} mode: a ${status} response without text is unchanged`, async (t) => {
      setMode(mode);
      process.env.CREDENTIAL_REDACTION_ENABLED = "true";
      // The provider repeats the fields of the request, which the client wrote.
      const { responseId, body } = await keptByProvider(t, {
        status,
        background: true,
        output: [],
        error: null,
        instructions: `Sign as ${EMAIL}`,
        metadata: { owner: EMAIL },
      });
      const response = await call(responseId, "retrieve");
      assert.equal(response.status, 200);
      assert.equal(await response.text(), JSON.stringify(body));
    });
  }
}

test("a Codex app-server turn passes the same filters", async () => {
  setMode("redact");
  const masked = await call(keptInMemory(`Write to ${EMAIL}`, "completed"), "retrieve");
  assert.equal(masked.status, 200);
  assert.equal((await masked.json()).output[0].content[0].text, "Write to [EMAIL_REDACTED]");

  setMode("block");
  const refused = await call(keptInMemory(`Write to ${EMAIL}`, "completed"), "retrieve");
  assert.equal(refused.status, 400);
  assert.ok(!(await refused.text()).includes(EMAIL));

  // A cancelled turn is over, with the text written so far.
  const cancelled = await call(keptInMemory(`Write to ${EMAIL}`, "in_progress"), "cancel");
  assert.equal(cancelled.status, 400);
  assert.ok(!(await cancelled.text()).includes(EMAIL));
});

for (const action of ["retrieve", "steer"] as const) {
  test(`${action}: the text of an unfinished turn waits while a filter is on`, async () => {
    // The end of the text can be the first half of a match, which no filter can see yet.
    const partial = "Write to jane.doe@exam";
    for (const mode of ["redact", "block"]) {
      setMode(mode);
      const response = await call(keptInMemory(partial, "in_progress"), action);
      assert.equal(response.status, 200);
      const seen = await response.json();
      assert.equal(seen.status, "in_progress");
      assert.deepEqual(seen.output, []);
    }

    delete process.env.PII_RESPONSE_SANITIZATION;
    process.env.CREDENTIAL_REDACTION_ENABLED = "true";
    const credential = await call(keptInMemory("The token is ghp_a1B2", "in_progress"), action);
    assert.deepEqual((await credential.json()).output, []);
  });

  test(`${action}: the text of an unfinished turn is shown when no filter changes it`, async () => {
    const partial = "Write to jane.doe@exam";
    const shown = async () => {
      const response = await call(keptInMemory(partial, "in_progress"), action);
      return (await response.json()).output[0].content[0].text;
    };
    assert.equal(await shown(), partial);
    for (const mode of ["warn", "off"]) {
      setMode(mode);
      assert.equal(await shown(), partial);
    }
  });

  test(`${action}: the text of an unfinished turn is shown when the request skips the filters`, async () => {
    const partial = "Write to jane.doe@exam";
    setMode("redact");
    process.env.CREDENTIAL_REDACTION_ENABLED = "true";
    const seen = async (skipped: string) => {
      const headers = { "x-omniroute-disabled-guardrails": skipped };
      return (await call(keptInMemory(partial, "in_progress"), action, headers)).json();
    };
    assert.deepEqual((await seen("pii-masker")).output, []);
    assert.deepEqual((await seen("credential-masker")).output, []);
    const both = await seen("pii-masker,credential-masker");
    assert.equal(both.output[0].content[0].text, partial);
  });
}

test("a kept response that has no status is treated as finished", async (t) => {
  setMode("redact");
  const { responseId } = await keptByProvider(t, { output: output(`Write to ${EMAIL}`) });
  const seen = await (await call(responseId, "retrieve")).json();
  assert.equal(seen.output[0].content[0].text, "Write to [EMAIL_REDACTED]");
});

for (const status of ["queued", "in_progress"]) {
  test(`the text of a kept ${status} response waits, and its error passes the filters`, async (t) => {
    const unfinished = {
      status,
      output: output("Write to jane.doe@exam"),
      output_text: "Write to jane.doe@exam",
      error: { code: "server_error", message: `No mailbox ${EMAIL}` },
    };
    setMode("redact");
    const masked = await call((await keptByProvider(t, unfinished)).responseId, "retrieve");
    const seen = await masked.json();
    assert.deepEqual(seen.output, []);
    assert.equal("output_text" in seen, false);
    assert.equal(seen.error.message, "No mailbox [EMAIL_REDACTED]");

    setMode("block");
    const refused = await call((await keptByProvider(t, unfinished)).responseId, "retrieve");
    assert.equal(refused.status, 400);
  });
}

test("a lifecycle error reaches the client as it is", async () => {
  setMode("block");
  const missing = await call("resp_missing", "retrieve");
  assert.equal(missing.status, 404);
  assert.equal((await missing.json()).error.code, "not_found");
});

test("an error from the provider keeps its status", async (t) => {
  setMode("block");
  const { responseId } = await keptByProvider(t, {});
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ error: { message: `No mailbox ${EMAIL}` } }, { status: 409 })
  );
  const response = await call(responseId, "retrieve");
  assert.equal(response.status, 409);
  assert.equal((await response.json()).error.code, "upstream_error");
});
