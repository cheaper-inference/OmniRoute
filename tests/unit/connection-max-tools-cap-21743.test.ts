import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omni-21743-"));
process.env.DATA_DIR = DIR;

const { prepareUpstreamBody } = await import("../../open-sse/handlers/chatCore/upstreamBody.ts");
const { setDetectedToolLimit, clearDetectedLimits } =
  await import("../../open-sse/services/toolLimitDetector.ts");
const core = await import("../../src/lib/db/core.ts");

test.before(async () => {
  await core.ensureDbInitialized();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test.afterEach(() => {
  clearDetectedLimits();
});

const mkFn = (name: string) => ({
  type: "function",
  function: { name, description: name, parameters: { type: "object" } },
});

const makeTools = (count: number) =>
  Array.from({ length: count }, (_, i) => mkFn(`tool_${String(i).padStart(3, "0")}`));

async function run(
  tools: unknown[],
  provider: string,
  targetFormat = "openai",
  providerSpecificData?: Record<string, unknown> | null,
  warns?: string[]
) {
  return (await prepareUpstreamBody({
    translatedBody: { model: "m", messages: [], tools },
    modelToCall: "m",
    provider,
    targetFormat,
    credentials: providerSpecificData ? { providerSpecificData } : null,
    log: {
      debug: () => {},
      info: () => {},
      error: () => {},
      warn: (tag: string, msg: string) => warns?.push(`${tag} ${msg}`),
    },
  })) as {
    tools: Array<{ type: string; function: { name: string } }>;
  };
}

test("#21743: connection with maxTools: 256 sends all 171 tools without TOOL_LIMIT warning", async () => {
  const tools = makeTools(171);
  const warns: string[] = [];
  const out = await run(tools, "openai-compatible-chat-omlx", "openai", { maxTools: 256 }, warns);

  assert.equal(out.tools.length, 171);
  assert.equal(warns.filter((w) => w.includes("TOOL_LIMIT")).length, 0);
  assert.deepEqual(
    out.tools.map((t) => t.function.name),
    tools.map((t) => t.function.name)
  );
});

test("#21743: connection with maxTools: 64 caps at 64 even though global default is 128", async () => {
  const tools = makeTools(171);
  const warns: string[] = [];
  const out = await run(tools, "openai-compatible-chat-node", "openai", { maxTools: 64 }, warns);

  assert.equal(out.tools.length, 64);
  const toolLimitWarns = warns.filter((w) => w.includes("TOOL_LIMIT"));
  assert.equal(toolLimitWarns.length, 1);
  assert.match(toolLimitWarns[0], /Truncated 171 tools to 64/);
  assert.deepEqual(
    out.tools.map((t) => t.function.name),
    tools.slice(0, 64).map((t) => t.function.name)
  );
});

test("#21743: limit detected from upstream 400 still caps a connection whose declared maxTools is higher", async () => {
  const provider = "openai-compatible-chat-vllm";
  setDetectedToolLimit(provider, 100);

  const tools = makeTools(171);
  const warns: string[] = [];
  const out = await run(tools, provider, "openai", { maxTools: 256 }, warns);

  assert.equal(out.tools.length, 100);
  const toolLimitWarns = warns.filter((w) => w.includes("TOOL_LIMIT"));
  assert.equal(toolLimitWarns.length, 1);
  assert.match(toolLimitWarns[0], /Truncated 171 tools to 100/);
});

test("#21743: without maxTools or invalid values, behavior is byte-identical to default cap and exemptions", async () => {
  const tools = makeTools(171);

  // 1. OpenAI target without maxTools falls through to default 128
  const warnsDefault: string[] = [];
  const outDefault = await run(tools, "openai-compatible-chat-plain", "openai", null, warnsDefault);
  assert.equal(outDefault.tools.length, 128);
  assert.equal(warnsDefault.filter((w) => w.includes("TOOL_LIMIT")).length, 1);

  // 2. Invalid maxTools (negative, string non-number, zero) falls through to default 128
  for (const invalid of [-5, 0, "not-a-number", null, undefined]) {
    const outInvalid = await run(tools, "openai-compatible-chat-plain", "openai", {
      maxTools: invalid,
    });
    assert.equal(outInvalid.tools.length, 128);
  }

  // 3. String numeric maxTools is accepted
  const outString = await run(tools, "openai-compatible-chat-plain", "openai", { maxTools: "150" });
  assert.equal(outString.tools.length, 150);

  // 4. Claude format exemption still preserves all tools when maxTools is not set
  const outClaude = await run(tools, "anthropic-compatible-chat", "claude", null);
  assert.equal(outClaude.tools.length, 171);

  // 5. Hardcoded provider limit (grok-cli: 200) still applies when maxTools is not set
  const grokTools = makeTools(250);
  const outGrok = await run(grokTools, "grok-cli", "openai", null);
  assert.equal(outGrok.tools.length, 200);
});
