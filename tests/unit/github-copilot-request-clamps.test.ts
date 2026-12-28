/**
 * GitHub Copilot rejects two OpenAI request values that a client may send through the gateway:
 * the image `detail: "original"` hint and the top-level `service_tier` field. The Copilot
 * executors (github, ghe-copilot) clamp the first to "auto" and drop the second before sending.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { GithubExecutor } from "../../open-sse/executors/github.ts";
import { GheCopilotExecutor } from "../../open-sse/executors/ghe-copilot.ts";

const PNG = "data:image/png;base64,iVBORw0KGgo=";
const realFetch = globalThis.fetch;
test.afterEach(() => {
  globalThis.fetch = realFetch;
});

const responsesBody = (detail?: string) => ({
  model: "gpt-5.6-sol",
  input: [
    {
      role: "user",
      content: [
        { type: "input_text", text: "what is in the picture?" },
        { type: "input_image", image_url: PNG, ...(detail ? { detail } : {}) },
      ],
    },
  ],
});

test("a Responses input_image with detail original is sent as auto", () => {
  const out = new GithubExecutor().transformRequest(
    "gpt-5.6-sol",
    responsesBody("original"),
    true,
    {}
  );
  assert.equal(out.input[0].content[1].detail, "auto");
  assert.equal(out.input[0].content[1].image_url, PNG);
  assert.equal(out.input[0].content[0].text, "what is in the picture?");
});

test("an image inside a function_call_output array is clamped too", () => {
  const body = {
    model: "gpt-5.6-sol",
    input: [
      {
        type: "function_call_output",
        call_id: "call_1",
        output: [{ type: "input_image", image_url: PNG, detail: "original" }],
      },
    ],
  };
  const out = new GithubExecutor().transformRequest("gpt-5.6-sol", body, true, {});
  assert.equal(out.input[0].output[0].detail, "auto");
  assert.equal(out.input[0].call_id, "call_1");
});

test("a chat image_url with detail original is sent as auto", () => {
  const body = {
    model: "gpt-4o",
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: "describe" },
          { type: "image_url", image_url: { url: PNG, detail: "original" } },
        ],
      },
    ],
  };
  const out = new GithubExecutor().transformRequest("gpt-4o", body, true, {});
  assert.equal(out.messages[0].content[1].image_url.detail, "auto");
  assert.equal(out.messages[0].content[1].image_url.url, PNG);
});

test("detail values Copilot accepts are not changed", () => {
  const executor = new GithubExecutor();
  for (const detail of ["auto", "low", "high", undefined]) {
    const out = executor.transformRequest("gpt-5.6-sol", responsesBody(detail), true, {});
    assert.equal(out.input[0].content[1].detail, detail);
  }
});

test("the caller's body is not edited", () => {
  const body = responsesBody("original");
  new GithubExecutor().transformRequest("gpt-5.6-sol", body, true, {});
  assert.equal(body.input[0].content[1].detail, "original");
});

test("service_tier is dropped from a Responses body and a chat body", () => {
  const executor = new GithubExecutor();
  const responses = executor.transformRequest(
    "gpt-5.6-sol",
    { ...responsesBody(), service_tier: "priority" },
    true,
    {}
  );
  assert.equal("service_tier" in responses, false);
  const chat = executor.transformRequest(
    "gpt-4o",
    { model: "gpt-4o", messages: [{ role: "user", content: "hi" }], service_tier: "flex" },
    true,
    {}
  );
  assert.equal("service_tier" in chat, false);
  assert.equal(chat.messages[0].content, "hi");
});

test("the GHE Copilot executor applies both clamps", () => {
  const out = new GheCopilotExecutor().transformRequest(
    "ghe-copilot/gpt-5.6-sol",
    { ...responsesBody("original"), service_tier: "priority" },
    true,
    {}
  ) as { input: Array<{ content: Array<{ detail?: string }> }>; service_tier?: string };
  assert.equal(out.input[0].content[1].detail, "auto");
  assert.equal("service_tier" in out, false);
});

test("a Claude-native body keeps service_tier (Anthropic's own field)", () => {
  const out = new GithubExecutor().transformRequest(
    "claude-sonnet-4",
    { model: "claude-sonnet-4", messages: [{ role: "user", content: "hi" }], service_tier: "auto" },
    true,
    {}
  );
  assert.equal(out.service_tier, "auto");
});

test("end to end: the upstream request carries neither value", async () => {
  const sent: Array<{
    input: Array<{ content: Array<{ detail?: string }> }>;
    service_tier?: string;
  }> = [];
  globalThis.fetch = (async (_url: RequestInfo | URL, init?: RequestInit) => {
    if (init?.body) sent.push(JSON.parse(String(init.body)));
    return new Response("{}", { status: 200 });
  }) as typeof fetch;
  const body = { ...responsesBody("original"), service_tier: "priority" };
  const result = await new GithubExecutor().execute({
    model: "gpt-5.6-sol",
    body,
    stream: false,
    credentials: { accessToken: "tok", providerSpecificData: { copilotToken: "cop-test" } },
  } as never);
  assert.equal((result as { response: Response }).response.status, 200);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].input[0].content[1].detail, "auto");
  assert.equal("service_tier" in sent[0], false);
});
