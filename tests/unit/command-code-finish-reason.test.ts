import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-command-code-finish-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { getExecutor } = await import("../../open-sse/executors/index.ts");
const core = await import("../../src/lib/db/core.ts");

const originalFetch = globalThis.fetch;

// A Go-plan key: /provider/v1 answers 403, the executor falls back to /alpha/generate (NDJSON).
function cliFallbackFetch(cliLines: unknown[]) {
  globalThis.fetch = async (url) => {
    if (String(url).includes("/provider/v1/")) {
      return new Response(JSON.stringify({ error: { message: "upgrade_required" } }), {
        status: 403,
        headers: { "Content-Type": "application/json" },
      });
    }
    const ndjson = cliLines.map((line) => JSON.stringify(line)).join("\n") + "\n";
    return new Response(ndjson, {
      status: 200,
      headers: { "Content-Type": "application/x-ndjson" },
    });
  };
}

async function run(cliLines: unknown[], stream: boolean) {
  cliFallbackFetch(cliLines);
  const { response } = await (
    await getExecutor("command-code")
  ).execute({
    model: "deepseek/deepseek-v4-flash",
    stream,
    credentials: { apiKey: "cc_go_plan_key" },
    body: { messages: [{ role: "user", content: "Hi" }] },
  });
  return response.text();
}

const finishReasons = (sse: string) =>
  sse
    .split("\n")
    .filter((line) => line.startsWith("data: ") && !line.includes("[DONE]"))
    .map((line) => JSON.parse(line.slice(6)).choices?.[0]?.finish_reason)
    .filter(Boolean);

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const filtered = [
  { type: "text-delta", text: "partial" },
  { type: "finish", finishReason: "content-filter" },
];

test("content-filter finish is reported as content_filter (stream)", async () => {
  assert.deepEqual(finishReasons(await run(filtered, true)), ["content_filter"]);
});

test("content-filter finish is reported as content_filter (non-stream)", async () => {
  const json = JSON.parse(await run(filtered, false));
  assert.equal(json.choices[0].finish_reason, "content_filter");
});

const cut = [{ type: "text-delta", text: "partial" }];

test("NDJSON cut before a finish event errors the stream instead of ending as stop", async () => {
  await assert.rejects(run(cut, true), /before (a )?finish/i);
});

test("NDJSON cut before a finish event rejects the non-stream request instead of returning stop", async () => {
  await assert.rejects(run(cut, false), /before (a )?finish/i);
});

test("a complete stream with a finish event still ends with its own finish reason", async () => {
  const done = [
    { type: "text-delta", text: "ok" },
    { type: "finish", finishReason: "length" },
  ];
  assert.deepEqual(finishReasons(await run(done, true)), ["length"]);
  assert.equal(JSON.parse(await run(done, false)).choices[0].finish_reason, "length");
});
