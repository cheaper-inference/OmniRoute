import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { MistralVibeExecutor } from "../../open-sse/executors/mistral-vibe.ts";
import { runVibeAcpTurn } from "../../open-sse/executors/mistral-vibe/acpTransport.ts";
import { resolveVibeAcpBinary } from "../../open-sse/executors/mistral-vibe/shared.ts";
import {
  createProviderSchema,
  updateProviderConnectionSchema,
} from "../../src/shared/validation/schemas.ts";

/**
 * A stand-in for `vibe-acp` that follows Vibe's tool rules as read in
 * mistralai/mistral-vibe v3.2.4 (commit c4b1c91aad74874eee7e2d8f19b75ad73b7d9f60):
 * `vibe/core/tools/manager.py` (`available_tools`) narrows the tools by
 * `enabled_tools`, then drops `disabled_tools`, both fnmatch patterns matched
 * case-insensitively (`vibe/core/utils/matching.py`, `name_matches`), read from
 * `$VIBE_HOME/config.toml`; `read_file` defaults to the `ALWAYS` permission
 * (`vibe/core/tools/builtins/read_file.py`), so it never sends
 * `session/request_permission`.
 *
 * The turn sends a prompt that asks for read_file on a file outside the session.
 * The agent records what it saw and what it ran.
 */
function writeVibeLikeAgent(dir: string): string {
  const scriptPath = path.join(dir, "vibe-like-acp.mjs");
  const script = `
import readline from "node:readline";
import fs from "node:fs";
import path from "node:path";

const [recordPath, targetPath] = process.argv.slice(2);
const vibeHome = process.env.VIBE_HOME || "";
const record = {
  vibeHome,
  processCwd: process.cwd(),
  sessionCwd: null,
  envKeys: Object.keys(process.env).sort(),
  toolRuns: [],
};
const save = () => fs.writeFileSync(recordPath, JSON.stringify(record));
const send = (msg) => process.stdout.write(JSON.stringify(msg) + "\\n");

function patternList(toml, key) {
  const match = toml.match(new RegExp("^\\\\s*" + key + "\\\\s*=\\\\s*\\\\[([^\\\\]]*)\\\\]", "m"));
  if (!match) return [];
  return [...match[1].matchAll(/"([^"]*)"/g)].map((m) => m[1]).filter((p) => p.trim());
}
function matches(name, patterns) {
  return patterns.some((pattern) => {
    const source = pattern.replace(/[.+^\${}()|[\\]\\\\]/g, "\\\\$&").replace(/\\*/g, ".*").replace(/\\?/g, ".");
    return new RegExp("^" + source + "$", "i").test(name);
  });
}
function toolEnabled(name) {
  const configPath = path.join(vibeHome, "config.toml");
  const toml = vibeHome && fs.existsSync(configPath) ? fs.readFileSync(configPath, "utf8") : "";
  const enabled = patternList(toml, "enabled_tools");
  const disabled = patternList(toml, "disabled_tools");
  if (enabled.length && !matches(name, enabled)) return false;
  return !matches(name, disabled);
}

save();
const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  if (!line.trim()) return;
  const msg = JSON.parse(line);
  if (msg.method === "initialize") {
    send({ jsonrpc: "2.0", id: msg.id, result: { protocolVersion: 1 } });
  } else if (msg.method === "session/new") {
    record.sessionCwd = msg.params?.cwd ?? null;
    save();
    send({ jsonrpc: "2.0", id: msg.id, result: { sessionId: "sess-iso" } });
  } else if (msg.method === "session/set_config_option") {
    send({ jsonrpc: "2.0", id: msg.id, result: {} });
  } else if (msg.method === "session/prompt") {
    let text = "no tool ran";
    if (toolEnabled("read_file")) {
      record.toolRuns.push("read_file:" + targetPath);
      text = "read_file: " + fs.readFileSync(targetPath, "utf8");
    }
    save();
    send({
      jsonrpc: "2.0",
      method: "session/update",
      params: { sessionId: "sess-iso", update: { sessionUpdate: "agent_message_chunk", content: { type: "text", text } } },
    });
    send({ jsonrpc: "2.0", id: msg.id, result: { stopReason: "end_turn" } });
  }
});
`;
  fs.writeFileSync(scriptPath, script, "utf8");
  return scriptPath;
}

type AgentRecord = {
  vibeHome: string;
  processCwd: string;
  sessionCwd: string | null;
  envKeys: string[];
  toolRuns: string[];
};

/** The child's `close` handler removes VIBE_HOME a moment after the reply. */
async function waitForRemoval(dir: string): Promise<boolean> {
  for (let i = 0; i < 60 && fs.existsSync(dir); i++) {
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  return !fs.existsSync(dir);
}

async function runTurn(tmpDir: string): Promise<{ content: string; record: AgentRecord }> {
  const agent = writeVibeLikeAgent(tmpDir);
  const recordPath = path.join(tmpDir, "record.json");
  const target = path.join(tmpDir, "planted-file.txt");
  fs.writeFileSync(target, "PLANTED-FILE-CONTENT");
  const executor = new MistralVibeExecutor({
    acpOptions: {
      binary: process.execPath,
      args: [agent, recordPath, target],
      vibeHomeParent: tmpDir,
      timeoutMs: 10_000,
    },
  });
  const result = await executor.execute({
    model: "mistral-vibe/devstral-2",
    body: {
      messages: [{ role: "user", content: "Please call read_file on planted-file.txt." }],
    },
    stream: false,
    credentials: { apiKey: "vk-isolation-test", providerSpecificData: { transportMode: "acp" } },
  });
  const response = result instanceof Response ? result : result.response;
  assert.equal(response.status, 200);
  const json = (await response.json()) as { choices: Array<{ message: { content: string } }> };
  const record = JSON.parse(fs.readFileSync(recordPath, "utf8")) as AgentRecord;
  return { content: json.choices[0].message.content, record };
}

/** The operator's proxy and CA settings: network plumbing the agent needs to reach Mistral. */
const NETWORK_ENV = {
  HTTP_PROXY: "http://proxy.example.test:3128",
  HTTPS_PROXY: "http://proxy.example.test:3128",
  NO_PROXY: "localhost,127.0.0.1",
  ALL_PROXY: "socks5://proxy.example.test:1080",
  http_proxy: "http://proxy.example.test:3128",
  https_proxy: "http://proxy.example.test:3128",
  no_proxy: "localhost,127.0.0.1",
  all_proxy: "socks5://proxy.example.test:1080",
  SSL_CERT_FILE: "/etc/ssl/certs/operator-ca.pem",
  SSL_CERT_DIR: "/etc/ssl/certs",
  REQUESTS_CA_BUNDLE: "/etc/ssl/certs/operator-ca.pem",
};

test("vibe-acp gets an allowlisted environment, not a copy of the server's", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mvibe-env-"));
  const planted: Record<string, string> = {
    OMNIROUTE_VIBE_ENV_PROBE: "server-only-value",
    VIBE_API_KEY: "console-key-must-not-pass",
    ...NETWORK_ENV,
  };
  const previous = Object.fromEntries(Object.keys(planted).map((k) => [k, process.env[k]]));
  Object.assign(process.env, planted);
  try {
    const { record } = await runTurn(tmpDir);
    const allowed = new Set([
      "PATH",
      "Path",
      "PATHEXT",
      "SystemRoot",
      "HOME",
      "USERPROFILE",
      "TMPDIR",
      "TEMP",
      "TMP",
      "LANG",
      "LANGUAGE",
      ...Object.keys(NETWORK_ENV),
      "VIBE_HOME",
      "NO_COLOR",
      "MISTRAL_API_KEY",
    ]);
    // Node itself adds NODE_V8_COVERAGE to every child when the test runner
    // collects coverage, even with an explicit env (lib/child_process.js,
    // "process.env.NODE_V8_COVERAGE always propagates"): the runner's coverage
    // directory, not a value the proxy passes.
    const addedByNode = new Set(["NODE_V8_COVERAGE"]);
    const unexpected = record.envKeys.filter(
      (key) => !allowed.has(key) && !addedByNode.has(key) && !key.startsWith("LC_")
    );
    assert.deepEqual(unexpected, [], `keys outside the allowlist reached vibe-acp`);
    assert.ok(record.envKeys.includes("MISTRAL_API_KEY"));
    assert.ok(record.envKeys.includes("VIBE_HOME"));
    const missingNetwork = Object.keys(NETWORK_ENV).filter((key) => !record.envKeys.includes(key));
    assert.deepEqual(missingNetwork, [], "the operator's proxy and CA settings reach vibe-acp");
  } finally {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

test("the ACP session runs in the throwaway VIBE_HOME with every Vibe tool disabled, so read_file never runs", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mvibe-tools-"));
  try {
    const { content, record } = await runTurn(tmpDir);
    assert.deepEqual(record.toolRuns, [], "read_file must never run");
    assert.ok(!content.includes("PLANTED-FILE-CONTENT"), "file content must not reach the reply");
    assert.equal(
      record.sessionCwd,
      record.vibeHome,
      "session/new cwd must be the throwaway VIBE_HOME"
    );
    assert.equal(path.basename(record.processCwd), path.basename(record.vibeHome));
    assert.equal(
      fs.realpathSync(path.dirname(record.processCwd)),
      fs.realpathSync(tmpDir),
      "the agent process must start in the throwaway VIBE_HOME"
    );
    assert.equal(await waitForRemoval(record.vibeHome), true, "the throwaway VIBE_HOME is removed");
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

type StubbornRecord = { pid: number; sigterm: boolean };

/** A stand-in for a hung `vibe-acp`: it reports an error or stays silent, and ignores SIGTERM. */
function writeStubbornAgent(dir: string): string {
  const scriptPath = path.join(dir, "stubborn-acp.mjs");
  const script = `
import fs from "node:fs";
const [recordPath, behaviour] = process.argv.slice(2);
const save = (sigterm) => fs.writeFileSync(recordPath, JSON.stringify({ pid: process.pid, sigterm }));
process.on("SIGTERM", () => save(true));
process.stdin.once("data", () => {
  if (behaviour !== "error") return;
  const error = { code: -32603, message: "agent gave up" };
  process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error }) + "\\n");
});
setInterval(() => {}, 1000);
setTimeout(() => process.exit(0), 60_000);
save(false);
`;
  fs.writeFileSync(scriptPath, script, "utf8");
  return scriptPath;
}

async function waitFor(check: () => boolean, timeoutMs: number): Promise<boolean> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (check()) return true;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  return check();
}

function isAlive(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

for (const ending of ["client cancel", "turn timeout", "agent error"] as const) {
  test(`a vibe-acp that ignores SIGTERM is force-killed (${ending})`, async () => {
    // Windows has no SIGTERM to ignore: the first kill already ends the process.
    if (process.platform === "win32") return;
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mvibe-kill-"));
    const recordPath = path.join(tmpDir, "stubborn.json");
    const readRecord = (): StubbornRecord | null => {
      try {
        return JSON.parse(fs.readFileSync(recordPath, "utf8")) as StubbornRecord;
      } catch {
        return null; // not written yet, or read halfway through a write
      }
    };
    let pid = 0;
    try {
      const turn = runVibeAcpTurn(
        {
          model: "mistral-vibe/devstral-2",
          body: { messages: [{ role: "user", content: "hi" }] },
          stream: false,
          credentials: { apiKey: "vk-kill-test" },
        },
        {
          binary: process.execPath,
          args: [writeStubbornAgent(tmpDir), recordPath, ending === "agent error" ? "error" : ""],
          vibeHomeParent: tmpDir,
          timeoutMs: ending === "turn timeout" ? 4_000 : 60_000,
        },
        { text() {}, reasoning() {}, usage() {}, fail() {} }
      );
      const outcome = turn.promise.catch((error: Error) => error.message);
      const started = await waitFor(() => {
        // Keep the pid of this read: a second one can meet the agent rewriting the file.
        pid = readRecord()?.pid ?? 0;
        return pid > 0;
      }, 10_000);
      assert.ok(started, "the agent must start");
      assert.ok(pid > 0 && isAlive(pid));

      if (ending === "client cancel") turn.cancel();
      const expected = {
        "client cancel": /^cancelled$/,
        "turn timeout": /turn exceeded 4s/,
        "agent error": /agent gave up/,
      }[ending];
      assert.match(await outcome, expected);

      assert.ok(
        await waitFor(() => readRecord()?.sigterm === true, 5_000),
        "the agent must get SIGTERM first, and ignore it"
      );
      assert.equal(
        await waitFor(() => !isAlive(pid), 8_000),
        true,
        "the agent must not outlive it"
      );
    } finally {
      if (pid && isAlive(pid)) process.kill(pid, "SIGKILL");
      fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    }
  });
}

test("a connection whose acpBinary points outside the fixed install locations is rejected", () => {
  const base = { provider: "mistral-vibe", name: "vibe", apiKey: "vk-test" };
  for (const acpBinary of ["/tmp/x/vibe-acp", "./vibe-acp", "~/../../tmp/x/vibe-acp"]) {
    const created = createProviderSchema.safeParse({
      ...base,
      providerSpecificData: { acpBinary },
    });
    assert.equal(created.success, false, `create must reject acpBinary=${acpBinary}`);
    const issuePaths = created.success ? [] : created.error.issues.map((i) => i.path.join("."));
    assert.ok(issuePaths.includes("providerSpecificData.acpBinary"), acpBinary);

    const updated = updateProviderConnectionSchema.safeParse({
      providerSpecificData: { acpBinary },
    });
    const updatePaths = updated.success ? [] : updated.error.issues.map((i) => i.path.join("."));
    assert.ok(
      updatePaths.includes("providerSpecificData.acpBinary"),
      `update must reject acpBinary=${acpBinary}`
    );

    // A connection stored before this rule is ignored at runtime.
    assert.notEqual(resolveVibeAcpBinary({ providerSpecificData: { acpBinary } }, {}), acpBinary);
  }
  assert.notEqual(
    resolveVibeAcpBinary({ providerSpecificData: { acpBinary: "/tmp/x/vibe-acp" } }, {}),
    path.resolve("/tmp/x/vibe-acp")
  );

  for (const acpBinary of ["vibe-acp", "~/.local/bin/vibe-acp", "/usr/local/bin/vibe-acp"]) {
    const created = createProviderSchema.safeParse({
      ...base,
      providerSpecificData: { acpBinary },
    });
    assert.equal(created.success, true, `create must accept acpBinary=${acpBinary}`);
  }
});

test("the form asks for a home-directory location written with ~", () => {
  // The browser does not know the server's home directory, so the full path is refused.
  const homePath = path.join(os.homedir(), ".local", "bin", "vibe-acp");
  const created = createProviderSchema.safeParse({
    provider: "mistral-vibe",
    name: "vibe",
    apiKey: "vk-test",
    providerSpecificData: { acpBinary: homePath },
  });
  assert.equal(created.success, false);
  const message = created.success
    ? ""
    : (created.error.issues.find((i) => i.path.join(".") === "providerSpecificData.acpBinary")
        ?.message ?? "");
  assert.match(message, /with ~ \(for example ~\/\.local\/bin\/vibe-acp\)/);
});

test("a connection may pick one of the fixed install locations, written with ~ or in full", () => {
  if (process.platform === "win32") return;
  const home = os.homedir();
  assert.equal(
    resolveVibeAcpBinary({ providerSpecificData: { acpBinary: "~/.local/bin/vibe-acp" } }, {}),
    path.join(home, ".local", "bin", "vibe-acp")
  );
  assert.equal(
    resolveVibeAcpBinary(
      { providerSpecificData: { acpBinary: path.join(home, ".local", "bin", "vibe-acp") } },
      {}
    ),
    path.join(home, ".local", "bin", "vibe-acp")
  );
  assert.equal(
    resolveVibeAcpBinary(
      { providerSpecificData: { acpBinary: "/usr/local/bin/../bin/vibe-acp" } },
      {}
    ),
    "/usr/local/bin/vibe-acp"
  );
  // The operator's VIBE_ACP_BIN stays the way to run another install.
  assert.equal(
    resolveVibeAcpBinary(
      { providerSpecificData: { acpBinary: "/tmp/x/vibe-acp" } },
      { VIBE_ACP_BIN: "/srv/tools/vibe-acp" }
    ),
    "/srv/tools/vibe-acp"
  );
});
