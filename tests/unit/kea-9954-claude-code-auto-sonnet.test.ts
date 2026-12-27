/**
 * KEA-9954: a Claude Code client (claude-cli user agent) asking for plain "auto" was routed by
 * cost alone and landed on an obscure cheap model. Plain "auto" from Claude Code now tries the
 * Claude Sonnet family first (Claude Code's default tier), with the rest of the pool behind it.
 * Other clients and explicit auto/<x> are unchanged.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kea-9954-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { resolveModelOrError } = await import("../../src/sse/handlers/chatHelpers.ts");

const CLAUDE_CODE = { "user-agent": "claude-cli/2.1.0 (external, cli)" };
const BODY = { messages: [{ role: "user", content: "fix the failing test" }] };

async function seed(provider: string, defaultModel: string) {
  return providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider}-kea-9954`,
    apiKey: `sk-${provider}-kea-9954`,
    isActive: true,
    testStatus: "active",
    defaultModel,
  });
}

type Resolved = { combo?: { models?: unknown[]; autoConfig?: { preferFamily?: string } } };

function pool(result: Resolved) {
  return (result.combo?.models ?? []).map((step) => {
    const s = step as { model?: string; modelStr?: string; providerId?: string };
    return String(s.model ?? s.modelStr ?? "");
  });
}

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("plain auto from Claude Code prefers Claude Sonnet and keeps the rest of the pool", async () => {
  await seed("openai", "gpt-4o-mini");
  await seed("anthropic", "claude-sonnet-4-5");

  const result = await resolveModelOrError("auto", BODY, "/v1/messages", CLAUDE_CODE);
  assert.equal(result.error, undefined);
  assert.equal((result as Resolved).combo?.autoConfig?.preferFamily, "claude-sonnet");
  const models = pool(result);
  assert.ok(
    models.some((model) => /sonnet/i.test(model)),
    "Sonnet must be in the pool"
  );
  assert.ok(
    models.some((model) => !/sonnet/i.test(model)),
    "the rest of the pool must stay"
  );
});

test("plain auto from another client keeps the whole pool", async () => {
  await seed("openai", "gpt-4o-mini");
  await seed("anthropic", "claude-sonnet-4-5");

  const result = await resolveModelOrError("auto", BODY, "/v1/chat/completions", {
    "user-agent": "curl/8.5.0",
  });
  assert.equal(result.error, undefined);
  assert.equal((result as Resolved).combo?.autoConfig?.preferFamily, undefined);
  assert.ok(
    pool(result).some((model) => !/sonnet/i.test(model)),
    "pool should not be narrowed"
  );
});

test("plain auto from Claude Code uses the plain pool when no Sonnet is connected", async () => {
  await seed("openai", "gpt-4o-mini");

  const result = await resolveModelOrError("auto", BODY, "/v1/messages", CLAUDE_CODE);
  assert.equal(result.error, undefined);
  assert.equal((result as Resolved).combo?.autoConfig?.preferFamily, undefined);
  assert.ok(pool(result).length > 0, "the pool must not be empty");
});
