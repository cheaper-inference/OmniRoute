/**
 * Explicit installed-client smoke. Run with the real Claude executable on PATH.
 * The only gateway is an isolated loopback listener. No fixture enters inference.
 */
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { mkdtemp, mkdir, readFile, realpath, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import {
  buildProfileSettings,
  runSetupClaudeCommand,
} from "../../../bin/cli/commands/setup-claude.mjs";
import { verifyInstalledClient } from "../../../bin/cli/claude-media/probe.ts";
import { localLimits, log } from "../../../bin/cli/claude-media/protocol.ts";
import { readMediaTurn } from "../../../src/lib/nativeMedia/intent.ts";
import { mp3Fixture, mp4Fixture } from "../../helpers/claude-media-fixtures.ts";

const run = promisify(execFile);
const root = await realpath(await mkdtemp(join(tmpdir(), "media smoke-")));
const model = "cx/gpt-6.2-astra";
const token = randomUUID();
const profile = join(root, "profiles", "astra");
const path = join(profile, "settings.json");
const question = "Which sound?\nWhen?";
const selectionId = randomUUID();
const receipts: string[] = [];
const uploads: Buffer[] = [];
let requests = 0;
let session = "",
  prompt = "",
  count = 0,
  valid = 0,
  invalid = 0,
  plain = 0;
const server = createServer(async (req, res) => {
  requests++;
  try {
    assert.equal(req.headers.authorization, "Bearer " + token);
    const chunks = [];
    for await (const data of req) chunks.push(data);
    const bytes = Buffer.concat(chunks);
    if (req.url === "/v1/native-media") {
      assert.equal(req.headers["x-omniroute-connection"], "selected-B");
      if (req.method === "PUT") {
        receipts.push("upload");
        assert.equal(req.headers["x-omni-file-index"], String(uploads.length));
        assert.equal(req.headers["x-omni-selection-id"], selectionId);
        uploads.push(bytes);
      } else {
        const input = JSON.parse(bytes.toString("utf8"));
        receipts.push(input.action);
        if (input.action === "prepare") {
          session = input.sessionId;
          prompt = input.promptId;
          count = input.files.length;
          assert.equal(input.question, question);
        }
      }
      const operations = {
        inlineAudio: "verified",
        audioFile: "unverified",
        videoUpload: "verified",
        hostedVideo: "verified",
        mixed: "verified",
      };
      res.writeHead(200, { "content-type": "application/json" });
      res.end(
        JSON.stringify({
          operations,
          limits: localLimits,
          selectionId,
          decision: { version: 1, token: "x".repeat(43), validUntil: Date.now() + 30000 },
          expiresAt: Date.now() + 60000,
        })
      );
      return;
    }
    if (req.url?.split("?")[0] === "/v1/messages") {
      assert.equal(req.headers["x-omniroute-connection"], "selected-B");
      const body = JSON.parse(bytes.toString("utf8"));
      if (body.messages[0]?.content === "Describe @movie.mp4") plain++;
      else {
        assert.equal(req.headers["x-claude-code-session-id"], session);
        assert.equal(req.headers["x-claude-code-prompt-id"], prompt);
        assert.equal(req.headers["x-claude-code-request-class"], "main");
        assert.equal(receipts.at(-1), "commit");
        const cleaned = readMediaTurn(body);
        assert.deepEqual(cleaned?.intent, {
          selectionId,
          question,
          count,
          index: 0,
          continuation: false,
        });
        assert.deepEqual(cleaned?.body.messages, [{ role: "user", content: question }]);
        valid++;
      }
    }
  } catch {
    invalid++;
  }
  res.writeHead(400, { "content-type": "application/json" });
  res.end(
    JSON.stringify({
      type: "error",
      error: { type: "invalid_request_error", message: "Controlled stop" },
    })
  );
});

try {
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const address = server.address();
  assert.ok(address && typeof address === "object");
  const url = "http://127.0.0.1:" + address.port;
  await mkdir(profile, { recursive: true });
  const original = buildProfileSettings(model, url, {});
  await writeFile(path, original, "utf8");
  const options = { claudeHome: root, profile: "astra", allowContainerWrite: true };
  assert.equal(
    await runSetupClaudeCommand({ ...options, media: "enable" }, verifyInstalledClient),
    0
  );
  assert.equal(await runSetupClaudeCommand({ ...options, media: "status" }), 0);
  const installed = await readFile(path, "utf8");
  const cli = process.platform === "win32" ? "claude.exe" : "claude";
  const env = {
    PATH: process.env.PATH,
    SystemRoot: process.env.SystemRoot,
    HOME: root,
    TEMP: root,
    TMP: root,
    TMPDIR: root,
    USERPROFILE: root,
    APPDATA: root,
    LOCALAPPDATA: root,
    LANG: "C.UTF-8",
    CLAUDE_CONFIG_DIR: profile,
    ANTHROPIC_BASE_URL: url,
    ANTHROPIC_MODEL: model,
    ANTHROPIC_CUSTOM_HEADERS: "x-omniroute-connection: selected-B",
    ANTHROPIC_AUTH_TOKEN: token,
    CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1",
    DISABLE_AUTOUPDATER: "1",
    DISABLE_TELEMETRY: "1",
    DISABLE_ERROR_REPORTING: "1",
  };
  async function submit(command: string) {
    requests = valid = invalid = plain = count = 0;
    uploads.length = receipts.length = 0;
    const child = run(
      cli,
      [
        "-p",
        "--setting-sources",
        "user",
        "--strict-mcp-config",
        "--tools",
        "",
        "--no-session-persistence",
        command,
      ],
      { env, cwd: root, timeout: 15000, maxBuffer: 65536, killSignal: "SIGKILL" }
    );
    child.child.stdin?.end();
    return child.then(
      ({ stdout }) => stdout,
      (error: unknown) => {
        assert.ok(
          error instanceof Error && "code" in error && error.code === 1 && "stdout" in error
        );
        return String(error.stdout);
      }
    );
  }
  await writeFile(join(root, "音 源.mp3"), mp3Fixture());
  for (const mode of ["audio", "video", "mixed"]) {
    const video = mp4Fixture(mode === "mixed" ? 2 : 1);
    await writeFile(join(root, "movie.mp4"), video);
    const files =
      mode === "mixed" ? [video, mp3Fixture()] : mode === "video" ? [video] : [mp3Fixture()];
    const input =
      mode === "mixed" ? 'movie.mp4 "音 源.mp3"' : mode === "video" ? "movie.mp4" : '"音 源.mp3"';
    await submit("/omni-media " + input + " -- " + question);
    assert.equal(invalid, 0);
    assert.ok(valid >= 1);
    assert.deepEqual(uploads, files);
    for (const [i, file] of files.entries()) {
      const sha = (data: Buffer) => createHash("sha256").update(data).digest("hex");
      assert.equal(sha(uploads[i]), sha(file));
    }
    log("INFO", mode, uploads.length);
  }
  await submit("Describe @movie.mp4");
  assert.ok(plain > 0);
  assert.equal(receipts.length, 0);
  for (const failure of ["missing", "crash", "timeout", "hints"]) {
    const settings = JSON.parse(installed);
    // The normal profile checks /v1/models on startup, before any prompt.
    // Isolate the failed submission so every request, including token counting, fails the test.
    delete settings.env.CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY;
    const hook = settings.hooks.UserPromptExpansion[0].hooks[0];
    if (failure === "missing") hook.args = [join(root, "missing.mjs")];
    if (failure === "crash") hook.args = ["-e", "process.exitCode=1"];
    if (failure === "timeout") {
      hook.args = ["-e", "setInterval(()=>{}, 5000)"];
      hook.timeout = 1;
    }
    if (failure === "hints") settings.env.CLAUDE_CODE_GATEWAY_HINT_HEADERS = "0";
    await writeFile(path, JSON.stringify(settings), "utf8");
    const result = await submit("/omni-media movie.mp4 -- " + question);
    assert.equal(requests, 0);
    assert.equal(invalid + valid + plain + receipts.length, 0);
    assert.match(result, /block|failed|timeout|native_media_client_incompatible|timed out/i);
    log("INFO", "blocked_" + failure);
  }
  await writeFile(path, installed, "utf8");
  assert.equal(await runSetupClaudeCommand({ ...options, media: "remove" }), 0);
  assert.deepEqual(JSON.parse(await readFile(path, "utf8")), JSON.parse(original));
} finally {
  server.closeAllConnections();
  server.close();
  await rm(root, { recursive: true, force: true, maxRetries: 3 });
}
