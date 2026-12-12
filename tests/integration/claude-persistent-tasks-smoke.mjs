import {
  mkdtempSync,
  rmSync,
  realpathSync,
  mkdirSync,
  existsSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { DatabaseSync } from "node:sqlite";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { resolve, dirname } from "node:path";
import { createHash } from "node:crypto";
// Explicit invocation only. A real local Claude Code CLI talks to a loopback fixture.
const [CLAUDE, installed] = process.argv.slice(2);
if (!CLAUDE || !installed)
  throw new Error("Pass the Claude Code binary and installed plugin directory");
const R = realpathSync(tmpdir());
const home = mkdtempSync(join(R, "fixture user "));
const project = join(home, "Demo فارسی");
const dir = join(home, "Route");
const config = join(home, "config dir");
const plugin = realpathSync(resolve(installed));
for (const d of [dir, project, config]) mkdirSync(d);
const settings = join(config, "settings.json");
writeFileSync(
  settings,
  JSON.stringify({ effortLevel: "medium", env: { DEMO_VALUE: "keep" }, hooks: {} })
);
const hash = () => createHash("sha256").update(readFileSync(settings)).digest("hex");
const before = hash();
try {
  const db = new DatabaseSync(join(dir, "storage.sqlite"));
  db.exec(
    "CREATE TABLE launch_sessions(id TEXT PRIMARY KEY,tool_id TEXT,parent_key_id TEXT,expires_at TEXT,revoked_at TEXT); INSERT INTO launch_sessions VALUES ('fixture-launch','claude','fixture-owner','2050-01-01T00:00:00Z',NULL); CREATE TABLE agent_sessions(id TEXT,client_session_id TEXT,client TEXT,api_key_id TEXT); CREATE TABLE usage_history(id INTEGER PRIMARY KEY,agent_session_id TEXT,api_key_id TEXT,timestamp TEXT,tokens_input INTEGER,tokens_output INTEGER,usage_provenance TEXT);"
  );
  db.close();
  const path = join(dir, "claude-tasks/status.json");
  const status = () => (existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : null);
  let turns = 0,
    followups = 0;
  const server = createServer(async (req, res) => {
    let chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    if (!req.url.startsWith("/v1/messages") || req.url.includes("count_tokens")) {
      res.writeHead(200, { "content-type": "application/json" });
      res.end('{"input_tokens":10}');
      return;
    }
    const body = JSON.parse(Buffer.concat(chunks));
    if (
      body.messages.at(-1)?.role === "user" &&
      JSON.stringify(body.messages.at(-1)).includes("Open permitted items")
    )
      followups++;
    const n = ++turns,
      write = n % 2 === 1 && n <= 9;
    const id = "msg_" + n;
    const content = write
      ? {
          type: "tool_use",
          id: "tool_" + n,
          name: "Write",
          input: {
            file_path: join(project, "out" + Math.ceil(n / 2) + ".txt"),
            content: "hello " + n,
          },
        }
      : {
          type: "text",
          text: n === 2 ? "I completed one item. Four remain." : "Everything is complete.",
        };
    const stop_reason = write ? "tool_use" : "end_turn";
    const msg = {
      id,
      type: "message",
      role: "assistant",
      model: body.model,
      content: [],
      stop_reason: null,
      stop_sequence: null,
      usage: { input_tokens: 14, output_tokens: 1 },
    };
    if (!body.stream) {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ ...msg, content: [content], stop_reason }));
      return;
    }
    res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache" });
    function send(type, data) {
      res.write("event: " + type + "\ndata: " + JSON.stringify({ type, ...data }) + "\n\n");
    }
    send("message_start", { message: msg });
    send("content_block_start", {
      index: 0,
      content_block: write ? { ...content, input: {} } : { type: "text", text: "" },
    });
    send("content_block_delta", {
      index: 0,
      delta: write
        ? { type: "input_json_delta", partial_json: JSON.stringify(content.input) }
        : { type: "text_delta", text: content.text },
    });
    send("content_block_stop", { index: 0 });
    send("message_delta", {
      delta: { stop_reason, stop_sequence: null },
      usage: { output_tokens: 9 },
    });
    send("message_stop", {});
    res.end();
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const prompt =
    "/omniroute:persist " +
    Array.from(
      { length: 5 },
      (_, i) => i + 1 + ". Create output " + (i + 1) + " | wrote=out" + (i + 1) + ".txt"
    ).join("\n");
  const cp = spawn(
    CLAUDE,
    [
      "--plugin-dir",
      plugin,
      "-p",
      "--output-format",
      "json",
      "--max-turns",
      "14",
      "--model",
      "claude-sonnet-4-6",
      "--allowedTools",
      "Write",
      "--",
      prompt,
    ],
    {
      cwd: project,
      env: {
        HOME: home,
        CLAUDE_CONFIG_DIR: config,
        PATH: dirname(process.execPath),
        TMPDIR: process.env.TMPDIR,
        OMNIROUTE_CLAUDE_TASKS_DIR: dir,
        OMNIROUTER_SESSION_ID: "fixture-launch",
        CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1",
        DISABLE_AUTOUPDATER: "1",
        ANTHROPIC_BASE_URL: "http://127.0.0.1:" + server.address().port,
        ANTHROPIC_AUTH_TOKEN: "offline-test-only",
      },
    }
  );
  let out = "";
  cp.stdout.on("data", (d) => (out += d));
  cp.stderr.resume();
  const timer = setTimeout(() => cp.kill("SIGTERM"), 70000);
  const code = await new Promise((r, reject) => {
    cp.once("error", reject);
    cp.once("close", r);
  }).finally(() => {
    clearTimeout(timer);
    server.close();
  });
  assert.equal(code, 0);
  assert.equal(JSON.parse(out).is_error, false);

  assert.equal(turns, 10);
  assert.equal(followups, 4);
  assert.equal(status()?.verified, 5);
  assert.equal(status()?.state, "verified");
  assert.equal(status()?.followUps, 4);
  assert.equal(hash(), before);
  for (let i = 1; i <= 5; i++)
    assert.equal(readFileSync(join(project, "out" + i + ".txt"), "utf8"), "hello " + (2 * i - 1));
  console.log(
    new Date().toISOString(),
    "INFO Verified five separate outputs after four continuations through loopback"
  );
} finally {
  rmSync(home, { recursive: true, force: true });
}
