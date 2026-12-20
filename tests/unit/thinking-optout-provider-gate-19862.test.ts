// #19862: a Chat Completions opt-out (reasoning_effort none/off) reaches Claude-format targets
// as thinking disabled only on providers whose contract is verified to accept that field.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const testDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-optout-gate-test-"));
process.env.DATA_DIR = testDataDir;

const coreDb = await import("../../src/lib/db/core.ts");
const { prepareUpstreamBody } = await import("../../open-sse/handlers/chatCore/upstreamBody.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const MODEL = "claude-sonnet-4-6";

before(async () => {
  await coreDb.ensureDbInitialized();
});

after(() => {
  coreDb.resetDbInstance();
  fs.rmSync(testDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function prepare(provider: string, source: Record<string, unknown>, viaClientRequest = false) {
  const rawBody = { model: MODEL, messages: [{ role: "user", content: "Hello" }], ...source };
  return prepareUpstreamBody({
    translatedBody: {
      max_tokens: 2000,
      messages: [{ role: "user", content: "Hello" }],
      thinking: { type: "disabled" },
    },
    modelToCall: MODEL,
    provider,
    targetFormat: FORMATS.CLAUDE,
    credentials: null,
    originModel: MODEL,
    ...(viaClientRequest
      ? { clientRawRequest: { body: rawBody, headers: new Headers() } }
      : { rawBody }),
  });
}

test("a verified provider keeps the reasoning_effort opt-out as thinking disabled", async () => {
  for (const provider of ["anthropic", "claude"]) {
    for (const effort of ["none", " OFF "]) {
      const prepared = await prepare(provider, { reasoning_effort: effort });
      assert.deepEqual(prepared.thinking, { type: "disabled" }, provider + " " + effort);
    }
  }
});

test("an unverified provider receives no thinking field for the reasoning_effort opt-out", async () => {
  for (const provider of [
    "cheaperinference",
    "agentrouter",
    "command-code",
    "anthropic-compatible-test",
  ]) {
    for (const [effort, viaClientRequest] of [
      ["none", false],
      [" OFF ", true],
    ] as const) {
      const prepared = await prepare(provider, { reasoning_effort: effort }, viaClientRequest);
      assert.equal(Object.hasOwn(prepared, "thinking"), false, provider + " " + effort);
    }
  }
});

test("a thinking object the client sent itself still reaches an unverified provider", async () => {
  for (const source of [
    { thinking: { type: "disabled" } },
    { thinking: { type: "disabled" }, reasoning_effort: "none" },
  ]) {
    const prepared = await prepare("cheaperinference", source);
    assert.deepEqual(prepared.thinking, { type: "disabled" }, JSON.stringify(source));
  }
});
