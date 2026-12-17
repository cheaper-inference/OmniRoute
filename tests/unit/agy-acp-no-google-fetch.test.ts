/**
 * The behavioural counterpart to agy-acp-isolation-inventory.test.ts.
 *
 * The inventory proves every ACP surface *calls* the guard. This file proves the
 * property the guard exists for: with the ACP transport, no surface reaches the
 * network at all. `fetch` is replaced by a spy that throws, so an accidental
 * Google call fails the test instead of quietly succeeding, and every call it
 * receives is recorded.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

/** One fake agy that answers --version, usage, models and acp. */
const FAKE_AGY = `import readline from "node:readline";
const args = process.argv.slice(2);
const write = (message) => process.stdout.write(JSON.stringify(message) + "\\n");
const reply = (id, result) => write({ jsonrpc: "2.0", id, result });
const chunk = (sessionId, text) => write({
  jsonrpc: "2.0",
  method: "session/update",
  params: { sessionId, update: { sessionUpdate: "agent_message_chunk", content: { type: "text", text } } },
});

if (args.includes("--version")) {
  process.stdout.write("agy 1.5.24\\n");
  process.exit(0);
}

if (args[0] === "usage") {
  process.stdout.write(JSON.stringify({
    status: "SUCCESS",
    response: "Gemini Models\\tWeekly Limit Remaining\\t100%\\n",
    command: {
      name: "usage",
      data: {
        groups: [
          {
            name: "Gemini Models",
            buckets: [
              { id: "gemini-weekly", name: "Weekly Limit Remaining", window: "weekly", remaining_fraction: 0.5, reset_time: "2026-12-10T22:26:10Z" },
              { id: "gemini-5h", name: "Five Hour Limit Remaining", window: "5h", remaining_fraction: 1, reset_time: "2026-12-04T20:31:22Z" },
            ],
          },
        ],
      },
    },
  }));
  process.exit(0);
}

if (args[0] === "models") {
  process.stderr.write("Fetching available models...\\n");
  process.stdout.write("gemini-3-pro\\tGemini 3 Pro\\ngemini-3-flash\\tGemini 3 Flash\\n");
  process.exit(0);
}

if (args[0] !== "acp") process.exit(1);

const sessionId = "session-fetch";
const rl = readline.createInterface({ input: process.stdin });
rl.on("line", (line) => {
  let message;
  try { message = JSON.parse(line); } catch { return; }
  if (message.method === "initialize") {
    reply(message.id, {
      protocolVersion: 1,
      agentCapabilities: { sessionCapabilities: { resume: {} } },
      agentInfo: { name: "fake-agy", version: "1.5.24" },
    });
    return;
  }
  if (message.method === "session/new" || message.method === "session/resume") {
    reply(message.id, { sessionId, models: { currentModelId: "gemini-3-pro" }, configOptions: [] });
    return;
  }
  if (message.method === "session/prompt") {
    chunk(sessionId, "the file says hi");
    reply(message.id, { stopReason: "end_turn" });
    return;
  }
  if (!message.method) return;
  reply(message.id, {});
});
`;

function installFakeAgy(): { path: string; cleanup: () => void } {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-no-fetch-"));
  const file = path.join(dir, "agy.mjs");
  fs.writeFileSync(file, FAKE_AGY);
  const launcher = path.join(dir, process.platform === "win32" ? "agy.cmd" : "agy");
  if (process.platform === "win32") {
    fs.writeFileSync(launcher, `@echo off\r\n"${process.execPath}" "${file}" %*\r\n`);
  } else {
    fs.writeFileSync(launcher, `#!/bin/sh\nexec "${process.execPath}" "${file}" "$@"\n`, {
      mode: 0o700,
    });
  }
  return { path: launcher, cleanup: () => fs.rmSync(dir, { recursive: true, force: true }) };
}

const urlOf = (input: unknown): string => {
  if (typeof input === "string") return input;
  if (input && typeof input === "object" && "url" in input) return String(input.url);
  return String(input);
};

/** Replace the network with a spy that records every URL and refuses to answer. */
async function withFetchSpy(body: (calls: string[]) => Promise<void>): Promise<void> {
  const calls: string[] = [];
  const original = globalThis.fetch;
  globalThis.fetch = (async (input: unknown) => {
    calls.push(urlOf(input));
    throw new Error("blocked: an ACP surface reached the network");
  }) as typeof fetch;
  try {
    await body(calls);
  } finally {
    globalThis.fetch = original;
  }
}

const saved = {
  LOCALAPPDATA: process.env.LOCALAPPDATA,
  USERPROFILE: process.env.USERPROFILE,
  HOME: process.env.HOME,
};

/** The variables this file touches, restored to what they were before it ran. */
const RESTORED = {
  AGY_PATH: undefined,
  AGY_CLI_TRANSPORT: undefined,
  AGY_BRIDGE_START_TIMEOUT_MS: undefined,
  ...saved,
} as Record<string, string | undefined>;

function restoreEnv(): void {
  for (const [key, value] of Object.entries(RESTORED)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}

/** Point discovery and the child env at the fake CLI and an empty home root. */
function useFakeAgy(fake: { path: string }, scratch: string): void {
  process.env.LOCALAPPDATA = scratch;
  process.env.USERPROFILE = scratch;
  process.env.HOME = scratch;
  process.env.AGY_PATH = fake.path;
  process.env.AGY_CLI_TRANSPORT = "acp";
  process.env.AGY_BRIDGE_START_TIMEOUT_MS = "10000";
}

test("the fetch spy is live: a direct call is recorded and refused", async () => {
  await withFetchSpy(async (calls) => {
    await assert.rejects(() => fetch("https://cloudcode-pa.googleapis.com/v1/anything"));
    assert.deepEqual(calls, ["https://cloudcode-pa.googleapis.com/v1/anything"]);
  });
});

test("an ACP turn answers from agy and never calls the network", async () => {
  const fake = installFakeAgy();
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "agy-no-fetch-work-"));
  try {
    useFakeAgy(fake, scratch);
    await withFetchSpy(async (calls) => {
      const { AntigravityExecutor } = await import("../../open-sse/executors/antigravity.ts");
      const acp = await import("../../open-sse/services/agyCliAcp.ts");
      try {
        const result = await new AntigravityExecutor().execute({
          model: "gemini-3-pro",
          body: {
            request: {
              contents: [{ role: "user", parts: [{ text: "what does a.txt say?" }] }],
              systemInstruction: { role: "system", parts: [{ text: "be brief" }] },
            },
          },
          stream: true,
          credentials: { accessToken: "unused", connectionId: "conn-no-fetch" } as never,
        });
        const response = "response" in result ? result.response : result;
        assert.equal(response.status, 200);
        const body = await response.text();
        assert.match(body, /the file says hi/);
      } finally {
        await acp.shutdownAgyPool();
      }
      assert.deepEqual(calls, [], "the ACP transport must not reach Google");
    });
  } finally {
    restoreEnv();
    fake.cleanup();
    fs.rmSync(scratch, { recursive: true, force: true });
  }
});

test("an ACP quota read comes from `agy usage` and never calls the network", async () => {
  const fake = installFakeAgy();
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "agy-no-fetch-usage-"));
  try {
    useFakeAgy(fake, scratch);
    await withFetchSpy(async (calls) => {
      const { getUsageForProvider } = await import("../../open-sse/services/usage.ts");
      const usage = await getUsageForProvider({
        provider: "agy",
        accessToken: "unused",
        providerSpecificData: { transport: "acp" },
        id: "conn-no-fetch-usage",
      });
      const record = usage as Record<string, unknown>;
      assert.equal(record.quotaSource, "agyUsage", "the CLI is the source");
      assert.ok(Object.keys(record.quotas as Record<string, unknown>).length > 0, "buckets parsed");
      assert.deepEqual(calls, []);
    });
  } finally {
    restoreEnv();
    fake.cleanup();
    fs.rmSync(scratch, { recursive: true, force: true });
  }
});

test("an ACP catalog read comes from `agy models` and never calls the network", async () => {
  const fake = installFakeAgy();
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "agy-no-fetch-models-"));
  try {
    useFakeAgy(fake, scratch);
    await withFetchSpy(async (calls) => {
      const { readAgyCliModels } = await import("../../open-sse/services/agyCliModels.ts");
      const reading = await readAgyCliModels({ connectionId: "conn-no-fetch-models" });
      assert.equal(reading.failure, undefined);
      assert.deepEqual(
        reading.models.map((model) => model.id),
        ["gemini-3-pro", "gemini-3-flash"]
      );
      assert.deepEqual(calls, []);
    });
  } finally {
    restoreEnv();
    fake.cleanup();
    fs.rmSync(scratch, { recursive: true, force: true });
  }
});

test("ACP health asks the CLI and never calls the network", async () => {
  const fake = installFakeAgy();
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "agy-no-fetch-health-"));
  try {
    useFakeAgy(fake, scratch);
    await withFetchSpy(async (calls) => {
      const { testAgyAcpConnection } =
        await import("../../src/app/api/providers/[id]/test/agyAcpHealth.ts");
      const health = await testAgyAcpConnection({
        id: "conn-no-fetch-health",
        provider: "agy",
        providerSpecificData: { transport: "acp" },
      });
      assert.ok(health);
      assert.equal(health.valid, true, "the CLI answered with this account's buckets");
      assert.deepEqual(calls, []);
    });
  } finally {
    restoreEnv();
    fake.cleanup();
    fs.rmSync(scratch, { recursive: true, force: true });
  }
});

/**
 * A CLI that exists and always fails: discovery cannot escape to another install
 * on the host, and every reading has nothing to report.
 */
function brokenAgy(): { path: string; cleanup: () => void } {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-broken-bin-"));
  const script = path.join(dir, "agy.mjs");
  fs.writeFileSync(script, "process.exit(1);\n");
  const launcher = path.join(dir, process.platform === "win32" ? "agy.cmd" : "agy");
  if (process.platform === "win32") {
    fs.writeFileSync(launcher, `@echo off\r\n"${process.execPath}" "${script}" %*\r\n`);
  } else {
    fs.writeFileSync(launcher, `#!/bin/sh\nexec "${process.execPath}" "${script}" "$@"\n`, {
      mode: 0o700,
    });
  }
  return { path: launcher, cleanup: () => fs.rmSync(dir, { recursive: true, force: true }) };
}

test("ACP health with a broken CLI reports the failure instead of falling back to HTTP", async () => {
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "agy-no-fetch-health-broken-"));
  const fake = brokenAgy();
  try {
    useFakeAgy(fake, scratch);
    await withFetchSpy(async (calls) => {
      const { testAgyAcpConnection } =
        await import("../../src/app/api/providers/[id]/test/agyAcpHealth.ts");
      const health = await testAgyAcpConnection({
        id: "conn-no-fetch-health-broken",
        provider: "agy",
        providerSpecificData: { transport: "acp" },
      });
      assert.ok(health);
      assert.equal(health.valid, false, "an unreadable account is never presented as healthy");
      assert.equal(health.skipped, true);
      assert.equal(health.diagnosis.type, "runtime_error");
      assert.ok(health.error, "the operator gets the reason");
      assert.deepEqual(calls, [], "the HTTP surface is not the fallback");
    });
  } finally {
    restoreEnv();
    fake.cleanup();
    fs.rmSync(scratch, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

// ── A failure is not a reason to reach the network ──────────────────────────
//
// The ACP promise is "the CLI is the only surface", not "the CLI is the surface
// while it works". Every failure path below used to be the tempting place to
// fall back to the Google API — which is exactly the traffic this transport
// exists to avoid. The spy fails the test on the first URL.

test("a chat the CLI cannot run fails closed instead of trying Google", async () => {
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "agy-no-fetch-turn-fail-"));
  const fake = brokenAgy();
  try {
    useFakeAgy(fake, scratch);
    await withFetchSpy(async (calls) => {
      const { AntigravityExecutor } = await import("../../open-sse/executors/antigravity.ts");
      const acp = await import("../../open-sse/services/agyCliAcp.ts");
      try {
        const result = await new AntigravityExecutor().execute({
          model: "gemini-3-pro",
          body: {
            request: {
              contents: [{ role: "user", parts: [{ text: "hello" }] }],
              systemInstruction: { role: "system", parts: [{ text: "be brief" }] },
            },
          },
          stream: true,
          credentials: {
            accessToken: "unused",
            connectionId: "conn-no-fetch-turn-fail",
            providerSpecificData: { transport: "acp" },
          } as never,
        });
        const response = "response" in result ? result.response : result;
        assert.notEqual(response.status, 200, "a broken CLI cannot answer");
      } finally {
        await acp.shutdownAgyPool();
      }
      assert.deepEqual(calls, [], "no Google surface on the failure path either");
    });
  } finally {
    restoreEnv();
    fake.cleanup();
    fs.rmSync(scratch, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

test("a quota read the CLI cannot answer reports the CLI, never the network", async () => {
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "agy-no-fetch-usage-fail-"));
  const fake = brokenAgy();
  try {
    useFakeAgy(fake, scratch);
    await withFetchSpy(async (calls) => {
      const { getUsageForProvider } = await import("../../open-sse/services/usage.ts");
      const usage = (await getUsageForProvider({
        provider: "agy",
        accessToken: "unused",
        providerSpecificData: { transport: "acp" },
        id: "conn-no-fetch-usage-fail",
      })) as Record<string, unknown>;
      assert.equal(usage.quotaSource, "agyUsage", "the reading still names the CLI");
      assert.equal(Object.keys(usage.quotas as Record<string, unknown>).length, 0);
      assert.deepEqual(calls, [], "an unreadable quota is empty, not a Google call");
    });
  } finally {
    restoreEnv();
    fake.cleanup();
    fs.rmSync(scratch, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

test("a catalog read the CLI cannot answer reports the failure, never the network", async () => {
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "agy-no-fetch-models-fail-"));
  const fake = brokenAgy();
  try {
    useFakeAgy(fake, scratch);
    await withFetchSpy(async (calls) => {
      const { readAgyCliModels } = await import("../../open-sse/services/agyCliModels.ts");
      const reading = await readAgyCliModels({ connectionId: "conn-no-fetch-models-fail" });
      assert.ok(reading.failure, "the operator gets the reason the catalog is empty");
      assert.deepEqual(reading.models, []);
      assert.deepEqual(calls, [], "the model list is never fetched from Google");
    });
  } finally {
    restoreEnv();
    fake.cleanup();
    fs.rmSync(scratch, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});
