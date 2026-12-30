import assert from "node:assert/strict";
import test from "node:test";
import { nativeResponsesReply } from "../helpers/nativeResponsesReply.ts";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("copilot-context-overflow");
const { POST: postResponses } = await import("../../src/app/api/v1/responses/route.ts");

const copilotModel = "gh/gpt-6-astra";
const comboName = "copilot-context-fallback";
const overflowMessage = "Your input exceeds the context window of this model.";
const invalidBodyMessage = "The input field is required.";

test.beforeEach(async () => {
  await harness.resetStorage();
  await harness.seedConnection("github", {
    providerSpecificData: { copilotToken: "tid=test" },
  });
});
test.after(async () => await harness.cleanup());

function responsesRequest({ stream = true, model = copilotModel } = {}) {
  return harness.buildRequest({
    url: "http://localhost/v1/responses",
    body: { model, input: "Hi", stream },
  });
}

function rejectCopilotRequest(message = overflowMessage) {
  return Response.json({ error: { code: "invalid_request_body", message } }, { status: 400 });
}

function mockCopilotFailure(message = overflowMessage) {
  globalThis.fetch = async (url) => {
    assert.equal(new URL(String(url)).hostname, "api.githubcopilot.com");
    return rejectCopilotRequest(message);
  };
}

async function assertContextFailureEvent(response: Response, message = overflowMessage) {
  const wire = await response.text();
  assert.equal(response.status, 200, wire);
  assert.match(response.headers.get("content-type") ?? "", /^text\/event-stream\b/);
  assert.equal([...wire.matchAll(/^event: response\.failed$/gm)].length, 1);
  const events = [...wire.matchAll(/^data: (.+)$/gm)].map((match) => JSON.parse(match[1]));
  const terminal = events.at(-1);
  assert.equal(terminal.type, "response.failed");
  assert.equal(terminal.response.status, "failed");
  assert.equal(terminal.response.error.code, "context_length_exceeded");
  assert.equal(terminal.response.error.type, "invalid_request_error");
  assert.ok(terminal.response.error.message.includes(message));
  return events;
}

test("Copilot context overflow stays HTTP 400 for nonstreaming Responses", async () => {
  mockCopilotFailure();
  const response = await postResponses(responsesRequest({ stream: false }));
  assert.equal(response.status, 400);
  assert.equal((await response.json()).error.code, "context_length_exceeded");
});

test("Copilot context overflow stays HTTP 400 for streaming Chat Completions", async () => {
  mockCopilotFailure();
  const response = await harness.handleChat(
    harness.buildRequest({
      body: { model: copilotModel, messages: [{ role: "user", content: "Hi" }], stream: true },
    })
  );
  assert.equal(response.status, 400);
  assert.equal((await response.json()).error.code, "context_length_exceeded");
});

test("streaming Responses frames Copilot context overflow as a terminal event", async () => {
  mockCopilotFailure();
  await assertContextFailureEvent(await postResponses(responsesRequest()));
});

test("an unstructured provider token-limit rejection is actionable on Responses", async () => {
  await harness.seedConnection("openai");
  const message =
    "The input token count exceeds the maximum number of tokens allowed (131072); input token count: 131215.";
  globalThis.fetch = async () => Response.json({ error: { message } }, { status: 400 });

  const response = await postResponses(
    responsesRequest({ stream: false, model: "openai/gpt-4.1" })
  );
  assert.equal(response.status, 400);
  const { error } = await response.json();
  assert.equal(error.code, "context_length_exceeded");
  assert.equal(error.type, "invalid_request_error");
  await assertContextFailureEvent(
    await postResponses(responsesRequest({ model: "openai/gpt-4.1" })),
    message
  );
});

test("a different Copilot invalid_request_body stays an HTTP 400", async () => {
  mockCopilotFailure(invalidBodyMessage);
  const response = await postResponses(responsesRequest({ stream: false }));
  assert.equal(response.status, 400);
  const { error } = await response.json();
  assert.equal(error.code, "invalid_request_body");
  assert.ok(error.message.includes(invalidBodyMessage));
});

test("streaming Responses still ends with response.failed after the early keepalive", async () => {
  const upstream = Promise.withResolvers<Response>();
  globalThis.fetch = () => upstream.promise;
  const response = await postResponses(responsesRequest());
  upstream.resolve(rejectCopilotRequest());
  const [startup, ...events] = await assertContextFailureEvent(response);
  const terminal = events.at(-1);
  assert.equal(startup.type, "response.in_progress");
  assert.equal(terminal.response.id, startup.response.id);
  assert.ok(terminal.sequence_number > startup.sequence_number);
});

async function seedCombo() {
  await harness.combosDb.createCombo({
    name: comboName,
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0, hedging: false },
    models: [copilotModel, "openai/gpt-4.1"],
  });
}

test("the Copilot overflow survives a fallback target with no credentials", async () => {
  await seedCombo();
  mockCopilotFailure();
  await assertContextFailureEvent(await postResponses(responsesRequest({ model: comboName })));
});

test("a successful fallback wins over the Copilot context error", async () => {
  await harness.seedConnection("openai");
  await seedCombo();
  const dispatched: string[] = [];
  globalThis.fetch = async (url) => {
    const host = new URL(String(url)).hostname;
    dispatched.push(host);
    if (host === "api.githubcopilot.com") return rejectCopilotRequest();
    assert.equal(new URL(String(url)).pathname, "/v1/responses");
    return nativeResponsesReply("gpt-4.1", "Fallback answered.", true);
  };

  const response = await postResponses(responsesRequest({ model: comboName }));
  const wire = await response.text();
  assert.equal(response.status, 200);
  assert.deepEqual(dispatched, ["api.githubcopilot.com", "api.openai.com"]);
  assert.match(wire, /Fallback answered\./);
  assert.match(wire, /response\.completed/);
  assert.doesNotMatch(wire, /response\.failed/);
});
