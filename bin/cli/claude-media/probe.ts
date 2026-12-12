// Verify the installed Claude executable against a disposable loopback gateway.
// Neither the target profile nor its credentials or files enter this process.
import { execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { createServer, type IncomingMessage } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { z } from "zod";
import { localLimits, log } from "./protocol.ts";

const run = promisify(execFile);
const identity = z.object({ sessionId: z.uuid(), promptId: z.uuid(), question: z.string() });
const main = z.object({
  model: z.string(),
  messages: z.array(z.object({ role: z.string(), content: z.unknown() })),
});

async function body(request: IncomingMessage) {
  const chunks = [];
  let length = 0;
  for await (const data of request) {
    length += data.length;
    if (length > 1024 * 1024) throw new Error("oversized_probe");
    chunks.push(data);
  }
  return Buffer.concat(chunks);
}

export async function verifyClient(
  skill: string,
  registration: (url: string, model: string) => unknown
) {
  const dir = await realpath(await mkdtemp(join(tmpdir(), "omni-claude-")));
  const profile = join(dir, "profile");
  const token = randomUUID();
  const selectionId = randomUUID();
  const model = "cx/gpt-6.2-astra";
  const question = "Which sound?\nWhen?";
  const args = '"test -- audio.mp3" -- ' + question;
  const frame = Buffer.alloc(417);
  frame.writeUInt32BE(0xfffb9000);
  const fixture = Buffer.concat([frame, frame]);
  let turn: z.infer<typeof identity> | undefined;
  let staged = false,
    sealed = false,
    correlated = false;
  const server = createServer(async (req, res) => {
    try {
      if (req.headers.authorization !== "Bearer " + token) throw new Error("invalid_probe");
      const bytes = await body(req);
      if (req.url === "/v1/native-media") {
        if (req.method === "PUT") {
          staged =
            Boolean(turn) &&
            req.headers["x-omni-selection-id"] === selectionId &&
            req.headers["x-omni-file-index"] === "0" &&
            bytes.equals(fixture);
        } else {
          const input = JSON.parse(bytes.toString("utf8"));
          if (input.action === "prepare") turn = identity.parse(input);
          if (input.action === "commit") sealed = staged && input.selectionId === selectionId;
        }
        const operations = {
          inlineAudio: "verified",
          audioFile: "unverified",
          videoUpload: "unverified",
          hostedVideo: "unverified",
          mixed: "unverified",
        };
        res.writeHead(200, { "content-type": "application/json" });
        res.end(
          JSON.stringify({
            operations,
            limits: localLimits,
            selectionId,
            expiresAt: Date.now() + 30000,
          })
        );
        return;
      }
      if (req.url?.split("?")[0] === "/v1/messages" && turn && sealed) {
        const message = main.parse(JSON.parse(bytes.toString("utf8")));
        const text = message.messages
          .flatMap((m) => z.array(z.object({ text: z.string() })).safeParse(m.content).data ?? [])
          .map((b) => b.text);
        if (
          turn.question === question &&
          message.model === model &&
          req.headers["x-claude-code-request-class"] === "main" &&
          req.headers["x-claude-code-session-id"] === turn.sessionId &&
          req.headers["x-claude-code-prompt-id"] === turn.promptId &&
          text.some((s) => s.includes("<command-name>/omni-media</command-name>")) &&
          text.some((s) => s.includes("[[omni-media:v1]]\n" + args)) &&
          text.some((s) => s.includes("[[omni-media:v1 count=1 selection=" + selectionId + "]]"))
        )
          correlated = true;
      }
    } catch {
      log("WARNING", "probe_rejected");
    }
    // No inference. Stop the print-mode client at the request boundary.
    res.writeHead(400, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        type: "error",
        error: { type: "invalid_request_error", message: "End of local test" },
      })
    );
  });
  try {
    await new Promise<void>((resolve, reject) => {
      server.once("error", reject);
      server.listen(0, "127.0.0.1", resolve);
    });
    const address = server.address();
    if (!address || typeof address === "string") return false;
    const url = "http://127.0.0.1:" + address.port;
    const settings = {
      env: { CLAUDE_CODE_GATEWAY_HINT_HEADERS: "1" },
      hooks: { UserPromptExpansion: [registration(url, model)] },
    };
    const skills = join(profile, "skills", "omni-media");
    await mkdir(skills, { recursive: true, mode: 0o700 });
    await writeFile(join(skills, "SKILL.md"), skill, "utf8");
    await writeFile(join(profile, "settings.json"), JSON.stringify(settings), "utf8");
    await writeFile(join(dir, "test -- audio.mp3"), fixture);
    const env = {
      PATH: process.env.PATH,
      SystemRoot: process.env.SystemRoot,
      LANG: "C.UTF-8",
      HOME: dir,
      USERPROFILE: dir,
      TEMP: dir,
      TMP: dir,
      TMPDIR: dir,
      APPDATA: dir,
      LOCALAPPDATA: dir,
      CLAUDE_CONFIG_DIR: profile,
      ANTHROPIC_BASE_URL: url,
      ANTHROPIC_AUTH_TOKEN: token,
      ANTHROPIC_MODEL: model,
      CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1",
      DISABLE_AUTOUPDATER: "1",
      DISABLE_ERROR_REPORTING: "1",
      DISABLE_TELEMETRY: "1",
    };
    const options = { cwd: dir, env, windowsHide: true, maxBuffer: 65536 };
    const cli = process.platform === "win32" ? "claude.exe" : "claude";
    const { stdout } = await run(cli, ["--version"], { ...options, timeout: 5000 });
    const version = /^(\d+)\.(\d+)\.(\d+)/.exec(stdout);
    if (
      !version ||
      Number(version[1]) < 2 ||
      (Number(version[1]) === 2 &&
        (Number(version[2]) < 1 || (Number(version[2]) === 1 && Number(version[3]) < 295)))
    )
      return false;
    log("DEBUG", "client_probe");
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
        "/omni-media " + args,
      ],
      { ...options, timeout: 20000, killSignal: "SIGKILL" }
    );
    child.child.stdin?.end();
    await child.catch(() => {});
    return correlated;
  } finally {
    server.closeAllConnections();
    server.close();
    await rm(dir, { recursive: true, force: true, maxRetries: 3 });
  }
}
