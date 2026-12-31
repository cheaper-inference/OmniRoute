import assert from "node:assert/strict";
import test from "node:test";

import { Buffer } from "node:buffer";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dataDir = mkdtempSync(join(tmpdir(), "zai-web-failures-"));
process.env.DATA_DIR = dataDir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});
const { ZaiWebExecutor } = await import("../../open-sse/executors/zai-web.ts");
const { __resetBrowserBackedChatOverrideForTesting, __setBrowserBackedChatOverrideForTesting } =
  await import("../../open-sse/services/browserBackedChat.ts");
const TEST_TOKEN = `e30.${Buffer.from(JSON.stringify({ id: "user-123" })).toString("base64url")}.sig`;
for (const [reason, expected] of [
  [new Error("Offline"), "Offline"],
  [{ message: "Invalid detail" }, "browser transport unavailable"],
] as const) {
  test(`Z.ai reports a failed browser request as ${expected}`, async (t) => {
    t.after(() => __resetBrowserBackedChatOverrideForTesting());
    __setBrowserBackedChatOverrideForTesting(async () => Promise.reject(reason));
    const { response } = await new ZaiWebExecutor().execute({
      model: "glm-5.3",
      body: { messages: [{ role: "user", content: "hi" }] },
      credentials: { apiKey: TEST_TOKEN },
      stream: false,
      signal: null,
    });
    assert.equal(response.status, 502);
    const body: unknown = await response.json();
    assert.ok(body && typeof body === "object" && "error" in body);
    const { error } = body;
    assert.ok(error && typeof error === "object" && "message" in error);
    assert.equal(error.message, `Z.ai browser transport failed: ${expected}`);
  });
}
