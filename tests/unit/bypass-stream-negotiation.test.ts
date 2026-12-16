import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-bypass-stream-"));
process.env.DATA_DIR = dataDir;
process.env.REQUIRE_API_KEY = "false";

const { ensureDbInitialized, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { stopSemanticCachePruneJob } = await import("../../src/lib/jobs/semanticCachePruneJob.ts");
const { flushProxyLogsSync } = await import("../../src/lib/proxyLogger.ts");
const { POST } = await import("../../src/app/api/v1/chat/completions/handler.ts");

test.before(async () => {
  await ensureDbInitialized();
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "bypass-test",
    apiKey: "sk-bypass-test",
    isActive: true,
    testStatus: "active",
  });
});

test.after(() => {
  stopSemanticCachePruneJob();
  flushProxyLogsSync();
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

const cases = [
  { accept: "*/*", body: {}, expected: "application/json" },
  { accept: "application/json, text/event-stream", body: {}, expected: "application/json" },
  { accept: "text/event-stream", body: {}, expected: "text/event-stream" },
  { accept: "text/event-stream", body: { stream: false }, expected: "application/json" },
  { accept: "application/json", body: { stream: true }, expected: "text/event-stream" },
];

for (const { accept, body, expected } of cases) {
  test(`warmup bypass returns ${expected} for Accept ${accept} and body ${JSON.stringify(body)}`, async (t) => {
    const upstream = t.mock.method(globalThis, "fetch", () => {
      throw new Error("Warmup bypass reached upstream");
    });
    const response = await POST(
      new Request("http://localhost/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "claude-cli/2.1.89",
          Accept: accept,
        },
        body: JSON.stringify({
          model: "openai/gpt-4.1",
          messages: [{ role: "user", content: "Warmup" }],
          ...body,
        }),
      })
    );

    assert.equal(response.status, 200);
    const payload = await response.text();
    assert.equal(response.headers.get("content-type")?.split(";")[0], expected);
    assert.match(payload, /clear terminal/i);
    if (expected === "application/json") {
      assert.equal(JSON.parse(payload).object, "chat.completion");
    } else {
      assert.match(payload, /data: .*chat\.completion\.chunk/);
      assert.match(payload, /data: \[DONE\]/);
    }
    assert.equal(upstream.mock.callCount(), 0);
  });
}
