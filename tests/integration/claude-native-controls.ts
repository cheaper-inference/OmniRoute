// Explicit invocation with a local Claude Code binary. Both clients use loopback only.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, realpathSync } from "node:fs";
import { createServer, type ServerResponse } from "node:http";
import { dirname, join } from "node:path";
import { test, type TestContext } from "node:test";
import { z } from "zod";
import { fixture } from "../unit/cli/_helpers/claudeTaskFixture.ts";

const [cli, plugin] = process.argv.slice(2);
const log = (level: "INFO" | "WARNING" | "ERROR" | "DEBUG", message: string) =>
  console.log(new Date().toISOString(), level, message);
if (!cli || !plugin) {
  log("ERROR", "Pass the Claude Code executable and installed checklist plugin directory.");
  process.exit(1);
}
const requestSchema = z.object({
  model: z.string(),
  stream: z.boolean().optional(),
  messages: z.array(z.unknown()),
  tools: z.array(z.object({ name: z.string().optional() })).optional(),
  tool_choice: z.object({ name: z.string().optional() }).optional(),
});
type Request = z.infer<typeof requestSchema>;
type Content =
  | { type: "text"; text: string }
  | { type: "tool_use"; id: string; name: string; input: Record<string, string> };

function reply(res: ServerResponse, body: Request, n: number, content: Content) {
  const tool = content.type === "tool_use";
  const stop_reason = tool ? "tool_use" : "end_turn";
  const message = {
    type: "message",
    role: "assistant",
    model: body.model,
    id: "msg_" + n,
    stop_reason: null,
    stop_sequence: null,
    usage: { input_tokens: 10, output_tokens: 1 },
    content: [],
  };
  if (!body.stream) {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ...message, stop_reason, content: [content] }));
    return;
  }
  res.writeHead(200, { "content-type": "text/event-stream" });
  const frame = (type: string, fields: object) =>
    res.write("event: " + type + "\ndata: " + JSON.stringify({ type, ...fields }) + "\n\n");
  frame("message_start", { message });
  frame("content_block_start", {
    index: 0,
    content_block: tool ? { ...content, input: {} } : { type: "text", text: "" },
  });
  frame("content_block_delta", {
    index: 0,
    delta: tool
      ? { type: "input_json_delta", partial_json: JSON.stringify(content.input) }
      : { type: "text_delta", text: content.text },
  });
  frame("content_block_stop", { index: 0 });
  frame("message_delta", {
    delta: { stop_reason, stop_sequence: null },
    usage: { output_tokens: 4 },
  });
  frame("message_stop", {});
  res.end();
}

async function session(
  t: TestContext,
  checklist: boolean,
  respond: (n: number, body: Request, path: string) => Content
) {
  const f = fixture(t);
  const config = join(f.dir, "config");
  mkdirSync(config);
  f.db.exec(
    "INSERT INTO launch_sessions VALUES ('native-test','claude','one','2050-01-01T00:00:00Z',NULL)"
  );
  const file = join(f.project, "out.txt");
  let calls = 0;
  const server = createServer(async (req, res) => {
    if (!req.url?.startsWith("/v1/messages") || req.url.includes("count_tokens")) {
      res.writeHead(200, { "content-type": "application/json" });
      res.end('{"input_tokens":10}');
      return;
    }
    try {
      const chunks: Buffer[] = [];
      for await (const chunk of req) chunks.push(chunk);
      const body = requestSchema.parse(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      if (++calls > 8) throw new Error("excess_turns");
      reply(res, body, calls, respond(calls, body, file));
    } catch {
      log("ERROR", "Unexpected loopback request.");
      res.writeHead(400).end();
    }
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const prompt = checklist
    ? "/omniroute:persist Write the result | wrote=out.txt"
    : "/goal Return the word READY";
  const args = checklist
    ? ["--plugin-dir", realpathSync(plugin), "--allowedTools", "Agent", "Write"]
    : [];
  const child = spawn(
    realpathSync(cli),
    [
      ...args,
      "-p",
      "--output-format",
      "json",
      "--max-turns",
      "8",
      "--model",
      "claude-sonnet-4-6",
      "--",
      prompt,
    ],
    {
      cwd: f.project,
      stdio: ["ignore", "pipe", "ignore"],
      env: {
        HOME: f.dir,
        CLAUDE_CONFIG_DIR: config,
        PATH: dirname(process.execPath),
        SystemRoot: process.env.SystemRoot,
        TMPDIR: process.env.TMPDIR,
        CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1",
        DISABLE_AUTOUPDATER: "1",
        ANTHROPIC_BASE_URL: "http://127.0.0.1:" + address.port,
        ANTHROPIC_AUTH_TOKEN: "offline-test-only",
        ...(checklist
          ? { OMNIROUTE_CLAUDE_TASKS_DIR: f.dir, OMNIROUTER_SESSION_ID: "native-test" }
          : {}),
      },
    }
  );
  const timer = setTimeout(() => {
    log("WARNING", "Stopping a stalled local client.");
    child.kill("SIGKILL");
  }, 55000);
  let output = "";
  child.stdout.on("data", (chunk) => {
    output += chunk;
  });
  try {
    await new Promise<void>((resolve, reject) => {
      child.once("error", () => reject(new Error("Unable to start the local Claude Code client.")));
      child.once("close", (code) =>
        code === 0 ? resolve() : reject(new Error("Local client did not finish."))
      );
    });
    assert.equal(JSON.parse(output).is_error, false);
  } finally {
    clearTimeout(timer);
    server.closeAllConnections();
    server.close();
  }
  log("DEBUG", "Loopback completed " + calls + " requests.");
  return { file, calls, status: f.local() };
}

test(
  "native Agent hands control back to one checklist Stop hook",
  { timeout: 60000 },
  async (t) => {
    let handback = false;
    let continuations = 0;
    const result = await session(t, true, (n, body, file): Content => {
      if (n === 1)
        return {
          type: "tool_use",
          id: "reader",
          name: "Agent",
          input: {
            description: "Read a sample",
            prompt: "Return the word READ",
            subagent_type: "Explore",
          },
        };
      if (!body.tools?.some((t) => t.name === "Agent")) return { type: "text", text: "READ" };
      const tail = JSON.stringify(body.messages.at(-1));
      if (tail.includes("reader") && tail.includes("READ")) handback = true;
      if (tail.includes("Open permitted items")) {
        continuations++;
        return {
          type: "tool_use",
          id: "writer",
          name: "Write",
          input: { file_path: file, content: "confirmed" },
        };
      }
      return { type: "text", text: "Complete." };
    });
    assert.ok(handback);
    assert.equal(continuations, 1);
    assert.equal(result.calls, 6);
    assert.equal(result.status.state, "verified");
    assert.equal(result.status.children, 0);
    assert.equal(result.status.followUps, 1);
    assert.equal(readFileSync(result.file, "utf8"), "confirmed");
    log("INFO", "One native reader returned and the checklist verified the final write.");
  }
);

test("a separate /goal session evaluates without the checklist", { timeout: 60000 }, async (t) => {
  let judged = false;
  const result = await session(t, false, (n, body) => {
    if (n === 1) return { type: "text", text: "CHECKING" };
    if (n === 2)
      return {
        type: "text",
        text: JSON.stringify({ ok: false, reason: "Return the requested word." }),
      };
    if (n === 3) return { type: "text", text: "READY" };
    judged = JSON.stringify(body.messages).includes("READY");
    log(
      "DEBUG",
      "Observed a separate evaluation request with " + (body.tools?.length ?? 0) + " tools."
    );
    return {
      type: "text",
      text: JSON.stringify({ ok: true, verdict: "met", reason: "READY was returned." }),
    };
  });
  assert.ok(judged);
  assert.equal(result.calls, 4);
  assert.equal(result.status.state, "inactive");
  log("INFO", "Claude Code evaluated the goal in an independent session.");
});
