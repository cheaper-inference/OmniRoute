// The devin-cli executor reads NDJSON frames from the `devin acp` child's stdout. A multi-byte
// character whose UTF-8 bytes arrive in two stdout reads must reach the client whole.
//
// The fake CLI is node itself, as in devin-cli-client-disconnect.test.ts: CLI_DEVIN_BIN is
// process.execPath and an extensionless `acp` file in the working directory is the "CLI".
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const { DevinCliExecutor } = await import("../../open-sse/executors/devin-cli.ts");

const FAKE_ACP = `
const readline = require("node:readline");
const send = (o) => process.stdout.write(JSON.stringify(o) + "\\n");
readline.createInterface({ input: process.stdin }).on("line", (line) => {
  const m = JSON.parse(line);
  if (m.method === "initialize") send({ jsonrpc: "2.0", id: m.id, result: {} });
  else if (m.method === "session/new") send({ jsonrpc: "2.0", id: m.id, result: { sessionId: "s1" } });
  else if (m.method === "session/prompt") {
    const frame = Buffer.from(JSON.stringify({ jsonrpc: "2.0", method: "session/update", params: { update: {
      sessionUpdate: "agent_message_chunk", content: { type: "text", text: "héllo 世界" } } } }) + "\\n");
    // Cut inside the three UTF-8 bytes of the first CJK character.
    const cut = frame.indexOf(Buffer.from("世")) + 1;
    process.stdout.write(frame.subarray(0, cut));
    setTimeout(() => {
      process.stdout.write(frame.subarray(cut));
      send({ jsonrpc: "2.0", id: m.id, result: { stopReason: "end_turn" } });
    }, 20);
  }
});
`;

test("a character split across stdout reads reaches the client whole", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "devin-utf8-split-"));
  const prevCwd = process.cwd();
  const prevBin = process.env.CLI_DEVIN_BIN;
  fs.writeFileSync(path.join(dir, "acp"), FAKE_ACP);
  process.chdir(dir);
  process.env.CLI_DEVIN_BIN = process.execPath;
  try {
    const executor = new DevinCliExecutor();
    const { response } = await executor.execute({
      model: "devin-test",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: true,
      credentials: { apiKey: "test-key" },
      log: null,
    } as never);

    let content = "";
    for (const line of (await response.text()).split("\n")) {
      if (!line.startsWith("data: ")) continue;
      const payload = line.slice("data: ".length).trim();
      if (payload === "[DONE]") continue;
      content += JSON.parse(payload).choices?.[0]?.delta?.content ?? "";
    }
    assert.equal(content, "héllo 世界");
  } finally {
    process.chdir(prevCwd);
    if (prevBin === undefined) delete process.env.CLI_DEVIN_BIN;
    else process.env.CLI_DEVIN_BIN = prevBin;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
