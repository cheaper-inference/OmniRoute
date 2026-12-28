/**
 * Mistral Vibe CLI — ACP transport.
 *
 * `vibe-acp` is Mistral's own Agent Client Protocol agent (JSON-RPC 2.0 over
 * stdio, `docs/acp-setup.md` in mistralai/mistral-vibe). Driving it is the
 * transport Mistral explicitly accepts for a Vibe plan key, so this is the
 * default for a `mistral-vibe` connection.
 *
 * Handshake (`vibe/acp/agent.py`):
 *   → initialize {protocolVersion: 1, clientCapabilities, clientInfo}
 *   → session/new {cwd, mcpServers: []}            ← {sessionId, configOptions}
 *   → session/set_config_option {sessionId, configId, value}
 *        configId "model"     the catalog alias / model id
 *        configId "thinking"  thinking level (low/medium/high…)
 *        configId "max_turns" integer as a string
 *   → session/prompt {sessionId, prompt: [{type:"text", text}]}
 *   ← session/update notifications
 *        agent_message_chunk  {content:{type:"text", text}}  → assistant text
 *        agent_thought_chunk  {content:{type:"text", text}}  → reasoning
 *        usage_update         {used, size, cost}             → usage
 *        tool_call / tool_call_update                        → ignored (proxy has no tools)
 *   ← session/prompt result {stopReason, usage}
 *
 * `session/request_permission` is a client-side request: this proxy never
 * grants anything, so every one is answered `cancelled` — Vibe then denies the
 * tool instead of blocking the turn until the request times out.
 *
 * Isolation rules:
 *
 *   1. `session/set_config_option("model")` WRITES the model to Vibe's
 *      `config.toml` (`resources.config.write_model`). The proxy runs the agent
 *      with a throwaway `VIBE_HOME`, so routing a request never edits the
 *      operator's real `~/.vibe/config.toml`. The key reaches the agent through
 *      `MISTRAL_API_KEY` in the same environment.
 *   2. The throwaway `VIBE_HOME` gets a `config.toml` with every Vibe tool
 *      disabled, and it is the session's working directory. The agent runs
 *      with no tools: the proxy only relays text.
 *   3. The agent gets an allowlisted environment (PATH, HOME, locale, the
 *      operator's proxy and CA settings, `VIBE_HOME`, `MISTRAL_API_KEY`),
 *      never a copy of the server's.
 *   4. The agent is killed on abort, on turn end, and after a hard timeout, so
 *      a stuck child can never outlive the request.
 */

import { spawn, type ChildProcess } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import type { ExecuteInput } from "../base.ts";
import { sanitizeErrorMessage } from "../../utils/error.ts";
import { MISTRAL_VIBE_ACP_PROTOCOL_VERSION } from "../../config/mistralVibe.ts";
import {
  buildVibePromptText,
  countVibeAcpDroppedInput,
  describeVibeAcpDroppedInput,
  resolveVibeAcpBinary,
  resolveVibeApiKey,
  type VibeAcpTurnOptions,
} from "./shared.ts";

/** Hard ceiling for one turn: Vibe's own default API timeout is 12 minutes. */
const DEFAULT_TURN_TIMEOUT_MS = 600_000;
/** Grace period between stdin close or SIGTERM and SIGKILL. */
const KILL_GRACE_MS = 2_000;

type JsonRecord = Record<string, unknown>;

type AcpMessage = {
  jsonrpc?: "2.0";
  id?: number | string | null;
  method?: string;
  params?: JsonRecord;
  result?: JsonRecord;
  error?: { code?: number; message?: string };
};

export interface VibeAcpTurnExtendedOptions extends VibeAcpTurnOptions {
  /** Override binary (tests). */
  binary?: string;
  /** Override spawn argv (tests). */
  args?: string[];
  /** Override temp root (tests). */
  vibeHomeParent?: string;
}

export interface VibeAcpStreamSink {
  /** Assistant text delta (already decoded). */
  text(delta: string): void;
  /** Reasoning delta, when Vibe streams its thinking. */
  reasoning(delta: string): void;
  /** Context/token report, when the agent sends one. */
  usage(usage: JsonRecord): void;
  /** Terminal error: the turn failed and no stop reason will arrive. */
  fail(message: string): void;
}

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

/** ACP content blocks arrive as a block, an array of blocks, or a plain string. */
function extractContentText(content: unknown): string {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) return content.map(extractContentText).join("");
  if (content && typeof content === "object") {
    const text = (content as JsonRecord).text;
    if (typeof text === "string") return text;
  }
  return "";
}

/**
 * Vibe filters tools by `enabled_tools`, then `disabled_tools` (glob patterns,
 * `vibe/core/tools/manager.py`); `*` matches every built-in and MCP tool.
 */
const VIBE_TOOLS_DISABLED_CONFIG = 'disabled_tools = ["*"]\n';

function createIsolatedVibeHome(parentDir?: string): string {
  const root = path.join(parentDir || os.tmpdir(), "omniroute-vibe-");
  const vibeHome = mkdtempSync(root);
  try {
    writeFileSync(path.join(vibeHome, "config.toml"), VIBE_TOOLS_DISABLED_CONFIG, { mode: 0o600 });
  } catch (error) {
    removeIsolatedVibeHome(vibeHome);
    throw error;
  }
  return vibeHome;
}

function removeIsolatedVibeHome(dir: string): void {
  try {
    rmSync(dir, { recursive: true, force: true });
  } catch {
    /* best effort: a leftover temp dir must not fail the request */
  }
}

/**
 * Server env keys the agent may see: what it needs to start (PATH, HOME and
 * their Windows forms, the temp dir), the locale, and the operator's network
 * plumbing (proxy and CA bundle settings, so the agent reaches Mistral the way
 * the server does). Same allowlist idea as `buildAcpChildEnv`
 * (`src/lib/acp/launchConfig.ts`).
 */
const VIBE_ACP_ENV_KEYS = new Set([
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
  "HTTP_PROXY",
  "HTTPS_PROXY",
  "NO_PROXY",
  "ALL_PROXY",
  "http_proxy",
  "https_proxy",
  "no_proxy",
  "all_proxy",
  "SSL_CERT_FILE",
  "SSL_CERT_DIR",
  "REQUESTS_CA_BUNDLE",
]);

export function buildVibeAcpEnv(
  vibeHome: string,
  apiKey: string | null,
  source: NodeJS.ProcessEnv = process.env
): NodeJS.ProcessEnv {
  // The connection's key is the only identity this turn may use, and VIBE_HOME
  // keeps the agent's writes inside the throwaway directory.
  const env: NodeJS.ProcessEnv = {};
  for (const [key, value] of Object.entries(source)) {
    if (value !== undefined && (VIBE_ACP_ENV_KEYS.has(key) || key.startsWith("LC_"))) {
      env[key] = value;
    }
  }
  env.VIBE_HOME = vibeHome;
  env.NO_COLOR = "1";
  if (apiKey) env.MISTRAL_API_KEY = apiKey;
  return env;
}

type PendingAcpRequest = { resolve: (result: JsonRecord) => void; reject: (err: Error) => void };

function dispatchAcpSessionUpdate(update: JsonRecord, sink: VibeAcpStreamSink): void {
  const kind = update.sessionUpdate;
  if (kind === "agent_message_chunk") {
    const delta = extractContentText(update.content);
    if (delta) sink.text(delta);
    return;
  }
  if (kind === "agent_thought_chunk") {
    const delta = extractContentText(update.content);
    if (delta) sink.reasoning(delta);
    return;
  }
  if (kind === "usage_update") {
    sink.usage({ used: update.used, size: update.size, cost: update.cost });
  }
}

function handleAcpResponseMessage(
  message: AcpMessage,
  pendingRequests: Map<number, PendingAcpRequest>,
  fail: (message: string) => void
): void {
  if (message.id !== undefined && message.id !== null) {
    const numericId = typeof message.id === "number" ? message.id : Number(message.id);
    const pending = pendingRequests.get(numericId);
    if (pending) {
      pendingRequests.delete(numericId);
      if (message.error) {
        const detail = message.error.message || `code ${message.error.code ?? "unknown"}`;
        pending.reject(new Error(`Mistral Vibe ACP error: ${detail}`));
      } else {
        pending.resolve(asRecord(message.result));
      }
      return;
    }
  }
  if (message.error) {
    const detail = message.error.message || `code ${message.error.code ?? "unknown"}`;
    fail(`Mistral Vibe ACP error: ${detail}`);
  }
}

interface AcpMessageContext {
  sink: VibeAcpStreamSink;
  pendingRequests: Map<number, PendingAcpRequest>;
  respond: (id: number | string, result: unknown) => void;
  respondError: (id: number | string, code: number, message: string) => void;
  fail: (message: string) => void;
}

function dispatchAcpMessage(message: AcpMessage, ctx: AcpMessageContext): void {
  if (message.method && message.id !== undefined && message.id !== null) {
    if (message.method === "session/request_permission") {
      // The proxy cannot vouch for a tool the client never asked for.
      ctx.respond(message.id, { outcome: { outcome: "cancelled" } });
      return;
    }
    ctx.respondError(message.id, -32601, `Unsupported client method ${message.method}`);
    return;
  }
  if (message.method === "session/update") {
    dispatchAcpSessionUpdate(asRecord(message.params?.update), ctx.sink);
    return;
  }
  handleAcpResponseMessage(message, ctx.pendingRequests, ctx.fail);
}

interface AcpTurnController {
  promise: Promise<string>;
  pendingRequests: Map<number, PendingAcpRequest>;
  isSettled: () => boolean;
  setChild: (child: ChildProcess) => void;
  setSessionId: (id: string) => void;
  sendRequest: (method: string, params: unknown) => Promise<JsonRecord>;
  respond: (id: number | string, result: unknown) => void;
  respondError: (id: number | string, code: number, message: string) => void;
  finish: (stopReason: string) => void;
  fail: (message: string) => void;
  stop: (stopReason: string) => void;
  abort: () => void;
}

function createAcpFrameTransport() {
  let child: ChildProcess | null = null;
  let stdinClosed = false;

  const writeFrame = (payload: unknown): boolean => {
    if (!child || stdinClosed || child.stdin?.destroyed) return false;
    try {
      child.stdin?.write(JSON.stringify(payload) + "\n");
      return true;
    } catch {
      return false;
    }
  };
  const closeStdin = () => {
    if (stdinClosed) return;
    stdinClosed = true;
    try {
      child?.stdin?.end();
    } catch {
      /* ignore */
    }
  };
  const killChild = (force = false) => {
    // `child.killed` only says a signal was sent; an agent that ignores SIGTERM is still running.
    if (!child || child.exitCode !== null || child.signalCode !== null) return;
    try {
      child.kill(force ? "SIGKILL" : "SIGTERM");
    } catch {
      /* already gone */
    }
  };

  const forceKillAfterGrace = () => {
    setTimeout(() => killChild(true), KILL_GRACE_MS).unref?.();
  };

  return {
    setChild: (c: ChildProcess) => {
      child = c;
    },
    isWritable: () => Boolean(child && !stdinClosed && !child.stdin?.destroyed),
    writeFrame,
    closeStdin,
    forceKillAfterGrace,
    terminateChild: () => {
      killChild();
      forceKillAfterGrace();
    },
  };
}

function createAcpTurnController(sink: VibeAcpStreamSink): AcpTurnController {
  const io = createAcpFrameTransport();
  let settled = false;
  let idCounter = 1;
  let sessionId: string | null = null;
  const pendingRequests = new Map<number, PendingAcpRequest>();

  let resolveTurn: (value: string) => void = () => {};
  let rejectTurn: (error: Error) => void = () => {};
  const promise = new Promise<string>((resolve, reject) => {
    resolveTurn = resolve;
    rejectTurn = reject;
  });

  const settle = (fn: () => void) => {
    if (settled) return;
    settled = true;
    fn();
  };
  const rejectAllPending = (reason: Error) => {
    for (const { reject } of pendingRequests.values()) reject(reason);
    pendingRequests.clear();
  };
  const finish = (stopReason: string) => {
    rejectAllPending(new Error("ACP turn finished"));
    settle(() => resolveTurn(stopReason));
  };
  const fail = (message: string) => {
    const safe = sanitizeErrorMessage(message);
    rejectAllPending(new Error(safe));
    if (settled) return;
    settle(() => {
      sink.fail(safe);
      rejectTurn(new Error(safe));
    });
    io.terminateChild();
  };
  const stop = (stopReason: string) => {
    finish(stopReason);
    io.closeStdin();
    io.forceKillAfterGrace();
  };
  const abort = () => {
    if (settled) return;
    if (sessionId)
      io.writeFrame({ jsonrpc: "2.0", method: "session/cancel", params: { sessionId } });
    finish("cancelled");
    io.terminateChild();
  };
  const sendRequest = (method: string, params: unknown): Promise<JsonRecord> => {
    if (!io.isWritable()) return Promise.reject(new Error("Mistral Vibe ACP stdin is closed"));
    const id = idCounter++;
    return new Promise<JsonRecord>((resolve, reject) => {
      pendingRequests.set(id, { resolve, reject });
      if (!io.writeFrame({ jsonrpc: "2.0", id, method, params })) {
        pendingRequests.delete(id);
        reject(new Error("Failed to write Mistral Vibe ACP request"));
      }
    });
  };

  return {
    promise,
    pendingRequests,
    isSettled: () => settled,
    setChild: io.setChild,
    setSessionId: (id) => {
      sessionId = id;
    },
    sendRequest,
    respond: (id, result) => {
      io.writeFrame({ jsonrpc: "2.0", id, result });
    },
    respondError: (id, code, message) => {
      io.writeFrame({ jsonrpc: "2.0", id, error: { code, message } });
    },
    finish,
    fail,
    stop,
    abort,
  };
}

function attachAcpChildListeners(
  child: ChildProcess,
  binary: string,
  ctrl: AcpTurnController,
  sink: VibeAcpStreamSink,
  cleanup: () => void,
  log: ExecuteInput["log"]
): void {
  let lastStderr = "";
  let buffer = "";

  child.on("error", (error) => {
    const message =
      (error as NodeJS.ErrnoException).code === "ENOENT"
        ? `Mistral Vibe ACP binary not found (${binary}). Install it with \`pip install mistral-vibe\` or set VIBE_ACP_BIN on the server.`
        : `Mistral Vibe ACP process error: ${error.message}`;
    ctrl.fail(message);
    cleanup();
  });

  // a chunk can end inside a multi-byte character, the stream's decoder keeps the rest for later
  child.stdout?.setEncoding("utf8");
  child.stdout?.on("data", (chunk: string) => {
    buffer += chunk;
    let newline: number;
    while ((newline = buffer.indexOf("\n")) !== -1) {
      const line = buffer.slice(0, newline).trim();
      buffer = buffer.slice(newline + 1);
      if (!line) continue;
      try {
        dispatchAcpMessage(JSON.parse(line) as AcpMessage, {
          sink,
          pendingRequests: ctrl.pendingRequests,
          respond: ctrl.respond,
          respondError: ctrl.respondError,
          fail: ctrl.fail,
        });
      } catch {
        // Startup banners and stray log lines are not protocol frames.
      }
    }
  });

  child.stderr?.on("data", (chunk: Buffer) => {
    const text = chunk.toString("utf8");
    lastStderr = (lastStderr + text).slice(-500);
    log?.debug?.("MISTRAL_VIBE", `acp stderr: ${text.slice(0, 400)}`);
  });

  child.on("close", (code) => {
    cleanup();
    if (ctrl.isSettled()) return;
    if (code === 0) {
      ctrl.finish("end_turn");
      return;
    }
    const detail = lastStderr.trim() ? `: ${lastStderr.trim()}` : ".";
    ctrl.fail(`Mistral Vibe ACP exited with code ${code}${detail}`);
  });
}

async function runAcpProtocolSequence(
  options: VibeAcpTurnExtendedOptions,
  vibeHome: string,
  promptText: string,
  ctrl: AcpTurnController,
  sink: VibeAcpStreamSink
): Promise<void> {
  try {
    await ctrl.sendRequest("initialize", {
      protocolVersion: MISTRAL_VIBE_ACP_PROTOCOL_VERSION,
      clientCapabilities: {},
      clientInfo: { name: "omniroute", version: "1.0" },
    });

    const sessionResult = await ctrl.sendRequest("session/new", {
      cwd: vibeHome,
      mcpServers: [],
    });
    const openedId = sessionResult.sessionId;
    if (!openedId) throw new Error("Mistral Vibe ACP opened a session without an id.");
    const sessionId = String(openedId);
    ctrl.setSessionId(sessionId);

    if (options.model) {
      await ctrl.sendRequest("session/set_config_option", {
        sessionId,
        configId: "model",
        value: options.model,
      });
    }
    if (options.thinking) {
      await ctrl.sendRequest("session/set_config_option", {
        sessionId,
        configId: "thinking",
        value: options.thinking,
      });
    }
    if (typeof options.maxTurns === "number" && options.maxTurns > 0) {
      await ctrl.sendRequest("session/set_config_option", {
        sessionId,
        configId: "max_turns",
        value: String(Math.trunc(options.maxTurns)),
      });
    }

    const promptResult = await ctrl.sendRequest("session/prompt", {
      sessionId,
      prompt: [{ type: "text", text: promptText }],
    });
    const stopReason =
      typeof promptResult.stopReason === "string" ? promptResult.stopReason : "end_turn";
    const usage = asRecord(promptResult.usage);
    if (Object.keys(usage).length) sink.usage(usage);
    ctrl.stop(stopReason === "cancelled" ? "cancelled" : stopReason);
  } catch (error) {
    if (!ctrl.isSettled()) {
      ctrl.fail(error instanceof Error ? error.message : String(error));
    }
  }
}

/** The prompt is text alone. Say what stayed behind, as counts and nothing else. */
function logDroppedInput(log: ExecuteInput["log"], body: unknown): void {
  const dropped = describeVibeAcpDroppedInput(countVibeAcpDroppedInput(body));
  if (!dropped) return;
  log?.warn?.(
    "MISTRAL_VIBE",
    `acp relays text only; dropped from the request: ${dropped} (the http transport relays them)`
  );
}

/**
 * Run one prompt through `vibe-acp`, streaming the deltas into `sink`.
 * Resolves with the turn's stop reason (`end_turn`, `max_tokens`, `cancelled`…).
 */
export function runVibeAcpTurn(
  input: ExecuteInput,
  options: VibeAcpTurnExtendedOptions,
  sink: VibeAcpStreamSink
): { promise: Promise<string>; cancel: () => void } {
  const { model, body, credentials, signal, log } = input;
  const apiKey = resolveVibeApiKey(credentials);
  const promptText = buildVibePromptText(body);
  const ctrl = createAcpTurnController(sink);
  let vibeHome: string;
  try {
    vibeHome = createIsolatedVibeHome(options.vibeHomeParent);
  } catch (error) {
    ctrl.fail(
      `Mistral Vibe ACP could not prepare its session directory: ${
        error instanceof Error ? error.message : String(error)
      }`
    );
    return { promise: ctrl.promise, cancel: ctrl.abort };
  }

  const binary = options.binary || resolveVibeAcpBinary(credentials);
  const args = Array.isArray(options.args) ? options.args : [];
  log?.info?.("MISTRAL_VIBE", `acp turn start model=${model} bin=${binary} vibeHome=${vibeHome}`);
  logDroppedInput(log, body);

  const timeoutMs =
    typeof options.timeoutMs === "number" && options.timeoutMs > 0
      ? options.timeoutMs
      : DEFAULT_TURN_TIMEOUT_MS;
  const timeoutTimer = setTimeout(() => {
    if (ctrl.isSettled()) return;
    ctrl.fail(`Mistral Vibe ACP turn exceeded ${Math.round(timeoutMs / 1000)}s.`);
  }, timeoutMs);
  timeoutTimer.unref?.();

  const onAbort = () => ctrl.abort();
  if (signal) signal.addEventListener("abort", onAbort);

  let cleaned = false;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    clearTimeout(timeoutTimer);
    signal?.removeEventListener("abort", onAbort);
    removeIsolatedVibeHome(vibeHome);
  };

  try {
    const child = spawn(binary, args, {
      cwd: vibeHome,
      env: buildVibeAcpEnv(vibeHome, apiKey),
      stdio: ["pipe", "pipe", "pipe"],
      windowsHide: true,
      shell: false,
    });
    ctrl.setChild(child);
    attachAcpChildListeners(child, binary, ctrl, sink, cleanup, log);
  } catch (error) {
    cleanup();
    ctrl.fail(
      `Mistral Vibe ACP could not start (${binary}): ${
        error instanceof Error ? error.message : String(error)
      }`
    );
    return { promise: ctrl.promise, cancel: ctrl.abort };
  }

  void runAcpProtocolSequence(options, vibeHome, promptText, ctrl, sink);
  return { promise: ctrl.promise, cancel: ctrl.abort };
}
