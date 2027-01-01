/** An agent's output arrives in pieces that can end in the middle of a character. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { MistralVibeExecutor } from "../../open-sse/executors/mistral-vibe.ts";
import { AcpManager } from "../../src/lib/acp/manager.ts";
import { setCustomAgents } from "../../src/lib/acp/registry.ts";

const ANSWER = "Olá, 世界 👋";

/** Writes text one byte at a time, so that every multi-byte character is split. */
const WRITE_SLOWLY = `
async function writeSlowly(stream, text) {
  for (const byte of Buffer.from(text)) {
    await new Promise((resolve) => stream.write(Buffer.from([byte]), resolve));
    await new Promise((resolve) => setTimeout(resolve, 2));
  }
}
`;

test("Mistral Vibe ACP keeps characters whole", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-acp-split-"));
  const agent = path.join(dir, "agent.mjs");
  fs.writeFileSync(
    agent,
    `import readline from "node:readline";
${WRITE_SLOWLY}
const send = (msg) => process.stdout.write(JSON.stringify(msg) + "\\n");
const results = {
  initialize: { protocolVersion: 1 },
  "session/new": { sessionId: "s" },
  "session/set_config_option": {},
};
readline.createInterface({ input: process.stdin }).on("line", async (line) => {
  const { id, method } = JSON.parse(line);
  if (method !== "session/prompt") return send({ jsonrpc: "2.0", id, result: results[method] });
  const content = { type: "text", text: ${JSON.stringify(ANSWER)} };
  const update = { sessionUpdate: "agent_message_chunk", content };
  const params = { sessionId: "s", update };
  await writeSlowly(process.stdout, JSON.stringify({ jsonrpc: "2.0", method: "session/update", params }) + "\\n");
  send({ jsonrpc: "2.0", id, result: { stopReason: "end_turn" } });
  // Windows cannot remove the working directory of a running process
  setTimeout(() => process.exit(0), 100);
});`
  );
  try {
    const executor = new MistralVibeExecutor({
      acpOptions: {
        binary: process.execPath,
        args: [agent],
        vibeHomeParent: dir,
        timeoutMs: 20_000,
      },
    });
    const result = await executor.execute({
      model: "mistral-vibe/devstral-2",
      body: { messages: [{ role: "user", content: "hello" }] },
      stream: false,
      credentials: { apiKey: "vk-split", providerSpecificData: { transportMode: "acp" } },
    });
    const response = result instanceof Response ? result : result.response;
    const json = (await response.json()) as { choices: { message: { content: string } }[] };
    assert.equal(json.choices[0].message.content, ANSWER);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
  }
});

test("AcpManager keeps characters whole in stdout and stderr", async () => {
  const script = `${WRITE_SLOWLY}
    const text = ${JSON.stringify(ANSWER)};
    writeSlowly(process.stdout, text).then(() => writeSlowly(process.stderr, text));`;
  setCustomAgents([
    {
      id: "split-probe",
      name: "Split probe",
      binary: process.execPath,
      versionCommand: "--version",
      providerAlias: "fixture",
      protocol: "stdio",
      spawnArgs: ["-e", script],
    },
  ]);
  const manager = new AcpManager();
  try {
    const session = manager.spawn("split-probe");
    await new Promise((resolve) => session.process.once("close", resolve));
    assert.equal(session.stdoutBuffer, ANSWER);
    assert.equal(session.stderrBuffer, ANSWER);
  } finally {
    manager.killAll();
    setCustomAgents([]);
  }
});
