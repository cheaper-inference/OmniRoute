import test from "node:test";
import assert from "node:assert/strict";

import { KieExecutor } from "../../open-sse/executors/kie.ts";

type StatusCall = { url: string; authorization: string | null };

function taskFinished(): Response {
  return new Response(JSON.stringify({ code: 200, data: { state: "success", resultJson: "{}" } }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

/** Runs `pollTask` with `fetch` replaced, and returns every status request it made. */
async function pollAndRecord(statusUrl: string, taskId: string): Promise<StatusCall[]> {
  const original = globalThis.fetch;
  const calls: StatusCall[] = [];
  globalThis.fetch = (async (input: unknown, init?: RequestInit) => {
    const headers = new Headers(init?.headers);
    calls.push({ url: String(input), authorization: headers.get("authorization") });
    return taskFinished();
  }) as typeof globalThis.fetch;
  try {
    await new KieExecutor().pollTask({
      statusUrl,
      taskId,
      token: "unit-test-token",
      timeoutMs: 1500,
      pollIntervalMs: 5,
    });
  } finally {
    globalThis.fetch = original;
  }
  return calls;
}

// The status URLs the KIE media handlers pass to pollTask.
const STATUS_URLS = [
  "https://api.kie.ai/api/v1/jobs/recordInfo",
  "https://api.kie.ai/api/v1/generate/record-info",
  new KieExecutor().getTaskStatusUrl("https://api.kie.ai"),
];

// Task ids shaped like URL syntax: userinfo, scheme-relative, absolute, extra parameter and
// fragment, header line break, path traversal, host with port.
const URL_SHAPED_TASK_IDS = [
  "x@other.example/",
  "//other.example/x",
  "http://other.example/?a=",
  "a&host=other.example#frag",
  "\r\nHost: other.example",
  "../../../etc/passwd",
  "other.example:443",
];

test("KIE pollTask keeps the status request on the status URL host for any task id", async () => {
  for (const statusUrl of STATUS_URLS) {
    const expected = new URL(statusUrl);
    for (const taskId of URL_SHAPED_TASK_IDS) {
      const calls = await pollAndRecord(statusUrl, taskId);
      assert.ok(calls.length >= 1, `pollTask requested the status of ${JSON.stringify(taskId)}`);
      for (const call of calls) {
        const requested = new URL(call.url);
        assert.equal(requested.protocol, expected.protocol);
        assert.equal(requested.host, expected.host);
        assert.equal(requested.pathname, expected.pathname);
        assert.equal(requested.hash, "");
        assert.deepEqual([...requested.searchParams.keys()], ["taskId"]);
        assert.equal(requested.searchParams.get("taskId"), taskId);
        assert.equal(call.authorization, "Bearer unit-test-token");
      }
    }
  }
});

test("KIE pollTask takes the status host from its statusUrl argument", async () => {
  const calls = await pollAndRecord("https://status.example/api/v1/jobs/recordInfo", "task-1");
  assert.equal(calls.length, 1);
  assert.equal(new URL(calls[0].url).host, "status.example");
});
