import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "hydrogen-cli-dispatch-"));
process.env.DATA_DIR = dir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";
const { AntigravityExecutor } = await import("../../open-sse/executors/antigravity.ts");
const { seedAntigravityIdeVersionCache, seedAntigravityCliVersionCache } =
  await import("../../open-sse/services/antigravityVersion.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const originalFetch = globalThis.fetch;

test.after(() => {
  globalThis.fetch = originalFetch;
  resetDbInstance();
  fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const cases = [
  ...["low", "medium", "high", "xhigh"].map((tier) => ({
    model: `antigravity/gemini-4-hydrogen-${tier}`,
    wire: `gemini-4-hydrogen-${tier}`,
    profile: "cli",
  })),
  { model: "gemini-4-hydrogen", wire: "gemini-4-hydrogen-high", profile: "cli" },
  { model: "agy/gemini-4-hydrogen-medium", wire: "gemini-4-hydrogen-medium", profile: "cli" },
  { model: "antigravity/gemini-3.8-flash-high", wire: "gemini-3.8-flash-high", profile: "ide" },
  { model: "antigravity/claude-sonnet-4-6", wire: "claude-sonnet-4-6", profile: "ide" },
];
for (const { model, wire, profile } of cases) {
  test(`${model} uses ${profile} transport without changing persisted credentials`, async () => {
    seedAntigravityIdeVersionCache("2.8.0");
    seedAntigravityCliVersionCache("1.5.20");
    const metadata = Object.freeze({
      clientProfile: "ide",
      projectId: "fixture-project",
      keep: true,
    });
    const credentials = Object.freeze({
      accessToken: "fixture-access-token",
      refreshToken: "fixture-refresh-token",
      projectId: "fixture-project",
      providerSpecificData: metadata,
    });
    let sends = 0;
    globalThis.fetch = async (url, init) => {
      assert.equal(
        String(url),
        "https://daily-cloudcode-pa.googleapis.com/v1internal:streamGenerateContent?alt=sse"
      );
      sends++;
      const headers = new Headers(init?.headers);
      const body = JSON.parse(String(init?.body));
      assert.equal(body.model, wire);
      assert.equal(body.project, "fixture-project");
      assert.equal(headers.get("Authorization"), "Bearer fixture-access-token");
      // Model the documented IDE-vs-CLI compatibility difference; never call Google.
      const expectedUserAgent =
        profile === "cli" ? "antigravity/cli/1.5.20 " : "antigravity/ide/2.8.0 ";
      if (!headers.get("User-Agent")?.startsWith(expectedUserAgent)) {
        return Response.json(
          { error: { message: "Requested entity was not found." } },
          { status: 404 }
        );
      }
      assert.equal(
        headers.get("x-goog-user-project"),
        profile === "cli" ? null : "fixture-project"
      );
      return new Response(
        'data: {"response":{"candidates":[{"content":{"parts":[{"text":"fixture ok"}]},"finishReason":"STOP"}]}}\n\n',
        {
          headers: { "Content-Type": "text/event-stream" },
        }
      );
    };
    try {
      const result = await new AntigravityExecutor().execute({
        model,
        body: { request: { contents: [{ role: "user", parts: [{ text: "offline fixture" }] }] } },
        stream: true,
        credentials,
        log: { debug() {}, warn() {}, info() {} },
      });
      assert.equal(result.response.status, 200);
      assert.match(await result.response.text(), /fixture ok/);
      assert.equal(sends, 1, "No exploratory retry, account rotation or discovery");
      assert.equal(credentials.providerSpecificData, metadata);
      assert.equal(metadata.clientProfile, "ide");
      assert.equal(credentials.refreshToken, "fixture-refresh-token");
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
}
