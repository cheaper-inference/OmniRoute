import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
const dir = mkdtempSync(join(tmpdir(), "media-control-"));
process.env.DATA_DIR = dir;
process.env.API_KEY_SECRET = randomUUID();
const { POST, PUT } = await import("../../src/app/api/v1/native-media/route.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { stopSemanticCachePruneJob } = await import("../../src/lib/jobs/semanticCachePruneJob.ts");
test.after(() => {
  stopSemanticCachePruneJob();
  resetDbInstance();
  rmSync(dir, { recursive: true, force: true, maxRetries: 4 });
});
const url = "http://localhost/api/v1/native-media";
function post(input: unknown) {
  return POST(
    new Request(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    })
  );
}
const base = {
  sessionId: "local",
  promptId: "p1",
  question: "Which sound?",
  model: "cx/gpt-6.2-astra",
};
const file = { mime: "audio/mpeg", size: 256 };
const sha256 = "a".repeat(64);
test("strict action shapes and staging headers are checked before access or processing", async () => {
  for (const input of [
    { action: "prepare" },
    { action: "prepare", ...base, files: [file] },
    { action: "prepare", ...base, files: [{ ...file, sha256 }] },
    { action: "check", ...base, files: [{ ...file, sha256 }] },
    { action: "release", selectionId: randomUUID(), model: base.model },
  ]) {
    const reply = await post(input);
    assert.equal((await reply.json()).error.reason, "native_media_invalid");
  }
  const invalid = await PUT(new Request(url, { method: "PUT" }));
  assert.equal((await invalid.json()).error.reason, "native_media_invalid");
});
test("well-formed control operations and uploads still require an authorized key", async () => {
  for (const input of [
    { action: "check", ...base, files: [file] },
    {
      action: "prepare",
      ...base,
      decision: { version: 1, token: "x".repeat(43), validUntil: Date.now() + 1000 },
      files: [{ ...file, sha256 }],
    },
    { action: "commit", selectionId: randomUUID() },
    { action: "release", selectionId: randomUUID() },
  ]) {
    assert.equal((await post(input)).status, 401);
  }
  assert.equal(
    (
      await PUT(
        new Request(url, {
          method: "PUT",
          headers: { "x-omni-selection-id": randomUUID(), "x-omni-file-index": "0" },
        })
      )
    ).status,
    401
  );
});
