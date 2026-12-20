import assert from "node:assert/strict";
import test from "node:test";

import { CodeBuddyCnExecutor } from "../../open-sse/executors/codebuddy-cn.ts";
import { CodeBuddyIntlExecutor } from "../../open-sse/executors/codebuddy-intl.ts";

type Credentials = Parameters<CodeBuddyCnExecutor["transformRequest"]>[3];

// The gateways reject non-stream requests, so the executor streams upstream even for a stream:false
// caller. The upstream stream only carries usage (and cached tokens) when include_usage is set.
function transform(
  exec: CodeBuddyCnExecutor | CodeBuddyIntlExecutor,
  body: Record<string, unknown>,
  stream: boolean
): Record<string, unknown> {
  const out = exec.transformRequest(
    "glm-5.2",
    { model: "glm-5.2", messages: [{ role: "user", content: "hi" }], ...body },
    stream,
    {} as unknown as Credentials
  );
  assert.ok(out && typeof out === "object" && !Array.isArray(out));
  return out as Record<string, unknown>;
}

const EXECUTORS = [
  { id: "codebuddy-cn", exec: new CodeBuddyCnExecutor() },
  { id: "codebuddy-intl", exec: new CodeBuddyIntlExecutor() },
];

test("a stream:false caller still gets include_usage on the forced upstream stream", () => {
  for (const { id, exec } of EXECUTORS) {
    const out = transform(exec, { stream: false }, false);
    assert.equal(out.stream, true, `${id}: upstream stream is forced`);
    assert.deepEqual(
      out.stream_options,
      { include_usage: true },
      `${id}: stream_options.include_usage must be set when the stream is forced`
    );
  }
});

test("a stream:true caller keeps include_usage", () => {
  for (const { id, exec } of EXECUTORS) {
    const out = transform(exec, { stream: true }, true);
    assert.equal(out.stream, true, id);
    assert.deepEqual(out.stream_options, { include_usage: true }, id);
  }
});

test("a streaming caller's other stream_options keys are kept and include_usage is forced on", () => {
  for (const { id, exec } of EXECUTORS) {
    const out = transform(
      exec,
      { stream: true, stream_options: { include_usage: false, extra_flag: "x" } },
      true
    );
    assert.deepEqual(out.stream_options, { include_usage: true, extra_flag: "x" }, id);
  }
});

test("the CodeBuddy CN executor honours the connection's disableStreamOptions", () => {
  const exec = new CodeBuddyCnExecutor();
  const credentials = {
    providerSpecificData: { disableStreamOptions: true },
  } as unknown as Credentials;
  for (const stream of [true, false]) {
    const out = exec.transformRequest(
      "glm-5.2",
      { model: "glm-5.2", messages: [{ role: "user", content: "hi" }], stream },
      stream,
      credentials
    ) as Record<string, unknown>;
    assert.equal(out.stream, true, `stream=${stream}: the upstream stream is still forced`);
    assert.equal(out.stream_options, undefined, `stream=${stream}: no stream_options`);
  }
});

test("the CodeBuddy Intl CLI body keeps include_usage even with disableStreamOptions", () => {
  const credentials = {
    providerSpecificData: { disableStreamOptions: true },
  } as unknown as Credentials;
  const out = new CodeBuddyIntlExecutor().transformRequest(
    "glm-5.2",
    { model: "glm-5.2", messages: [{ role: "user", content: "hi" }], stream: true },
    true,
    credentials
  ) as Record<string, unknown>;
  assert.deepEqual(out.stream_options, { include_usage: true });
});

test("the upstream request of a stream:false execute() carries stream and include_usage", async () => {
  const originalFetch = globalThis.fetch;
  const sent: Array<Record<string, unknown>> = [];
  globalThis.fetch = async (_url: string | URL | Request, init?: RequestInit) => {
    sent.push(JSON.parse(String(init?.body ?? "{}")) as Record<string, unknown>);
    return new Response("data: [DONE]\n\n", {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    });
  };
  try {
    await new CodeBuddyCnExecutor().execute({
      model: "glm-5.2",
      body: { model: "glm-5.2", messages: [{ role: "user", content: "hi" }], stream: false },
      stream: false,
      credentials: { accessToken: "test-token" },
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.equal(sent.length, 1);
  assert.equal(sent[0].stream, true);
  assert.deepEqual(sent[0].stream_options, { include_usage: true });
});
