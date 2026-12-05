/**
 * AdalExecutor — routes completions through the local AdaL CLI (`adal`) binary
 * via a one-shot headless query (no control-socket / ACP protocol).
 *
 * Flow:
 *   1. Flatten the OpenAI-shaped `messages[]` into a single prompt string.
 *   2. Write the prompt to a temp file and spawn
 *        `adal --prompt-file <tmp> -m <model> -o json`
 *      The prompt goes through a temp file (not argv) so multi-line / very
 *      long prompts are safe from argv-length and shell-escaping limits.
 *   3. Parse the JSON answer, wrap it as an OpenAI chat.completion
  *      (stream=false) or live-relay `-o stream-json` NDJSON events as SSE
  *      deltas (stream=true).
  *
  * Authentication:
  *   None. AdaL delegates auth to the user's local AdaL subscription —
  *   OmniRoute never sees or stores credentials for this provider.
  *   The connection is registered `noAuth: true`; `refreshCredentials()` is
  *   a no-op.
  *
  * Model authority:
  *   The `adal -m <model>` flag takes a *registry key* the CLI itself
  *   validates. OmniRoute guards argument-injection with a charset whitelist
  *   (letters/digits + ".", "_", "/", "-", no leading "-") — real registry
  *   keys always pass, and shell metacharacters are rejected before spawn
  *   (win32 `shell: true` is kept for `.cmd` shim compatibility, so the
  *   unquoted command line must stay hijack-proof). Any other value is passed
  *   through to the CLI, which rejects unknown keys — so the shipped seed
  *   list in `config/providers/registry//adal/index.ts` can never go stale.
 *
 * Binary discovery:
 *   1. ADAL_BIN env var (absolute path override)
 *   2. ~/.adal/bin/adal
 *   3. ~/.local/share/adal/bin/adal
 *   4. PATH lookup ("adal")
 */

import { spawn, type StdioOptions } from "node:child_process";
import { StringDecoder } from "node:string_decoder";
import path from "node:path";
import os from "node:os";
import fs from "node:fs";
import { BaseExecutor, type ExecuteInput, type ProviderCredentials } from "./base.ts";
import { buildErrorBody, errorResponse, sanitizeErrorMessage } from "../utils/error.ts";
import { adalProvider } from "../config/providers/registry/adal/index.ts";

const ADAL_URL = "adal://cli/sdk";

// AdaL registry-key charset: model keys observed in the catalog (e.g.
// "openai-gpt-6-luna", "zai-glm-5.3-flash", "minimax-MiniMax-M2.7") use only
// letters/digits and ".", "_", "/", "-". Anything outside this set is either
// not a real key or an injection attempt (space / shell metacharacter).
// Enforced in resolveAdalModel() so a value can never reach the win32 shell
// with metacharacters in it.
const ADAL_MODEL_KEY_RE = /^[A-Za-z0-9._/-]+$/;

// ─── Binary discovery ────────────────────────────────────────────────────────

export function resolveAdalBin(): string {
  const envBin = (process.env.ADAL_BIN || process.env.CLI_ADAL_BIN || "").trim();
  if (envBin) return envBin;

  const home = os.homedir();
  for (const candidate of [
    path.join(home, ".adal", "bin", "adal"),
    path.join(home, ".local", "share", "adal", "bin", "adal"),
  ]) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return "adal";
}

// Spawn options shared by both spawn sites. `shell: true` on win32 only (see
// buildAuggieSpawnOptions for the CVE-2024-27980 rationale — `.cmd` shims may
// need a shell). argv is a fixed literal array plus the `--prompt-file` path
// (a temp dir we own) and the `model` value, which resolveAdalModel() restricts
// to the registry-key charset (letters/digits/. _ / -). Because that value can
// never carry a space or shell metacharacter, the unquoted win32 command line
// cannot be hijacked.
function buildAdalSpawnOptions<S extends StdioOptions>(stdio: S): {
  env: NodeJS.ProcessEnv;
  stdio: S;
  shell: boolean;
  windowsHide: true;
} {
  return {
    env: process.env,
    stdio,
    shell: process.platform === "win32",
    windowsHide: true,
  };
}

// ─── Model guard (argument-injection defense) ───────────────────────────────
// The model is forwarded into the adal argv. Two defenses:
//   1. Reject a leading "-" (a value starting with a dash is parsed by adal as
//      an option).
//   2. Whitelist the registry-key charset: AdaL model keys are
//      letters/digits plus ".", "_", "/" and "-". Anything else — a space or a
//      shell metacharacter (& | < > ^ ( ) ; % $) — is rejected. This is what
//      makes the win32 `shell: true` spawn safe: with a shell, Node joins argv
//      into a command line WITHOUT quoting, so a value like
//      "openai-gpt-6-luna & whoami" would otherwise run `whoami`. The
//      charset whitelist subsumes that: a real AdaL key never contains a
//      metacharacter, so a valid key always passes and any injection attempt
//      fails the charset test before it reaches cmd.exe.
export function resolveAdalModel(model: unknown):
  | { ok: true; model: string }
  | { ok: false; error: string } {
  const requested = typeof model === "string" ? model.trim() : "";
  if (!requested) {
    return { ok: true, model: adalProvider.models[0]?.id ?? "" };
  }
  if (requested.startsWith("-")) {
    return {
      ok: false,
      error: `Invalid AdaL model "${requested}": model must not start with "-".`,
    };
  }
  if (!ADAL_MODEL_KEY_RE.test(requested)) {
    return {
      ok: false,
      error: `Invalid AdaL model "${requested}": model key may only contain letters, digits, ".", "_", "/" or "-" (the CLI registry-key charset); no spaces or shell metacharacters.`,
    };
  }
  return { ok: true, model: requested };
}

/**
 * Explicit type-predicate narrowing for the model-resolution union. Inline
 * `if (!r.ok)` narrowing on a return-union is unreliable under this repo's
 * tsconfig (see the auggie executor's identical guard, `isAuggieModelFailure`),
 * so narrow via a predicate instead of a boolean test.
 */
export function isAdalModelFailure(
  resolution: ReturnType<typeof resolveAdalModel>
): resolution is Extract<ReturnType<typeof resolveAdalModel>, { ok: false }> {
  return !resolution.ok;
}

// ─── Multi-turn message → single prompt builder ───────────────────────────────

type OpenAIMsg = { role?: string; content?: unknown };

export function buildAdalPrompt(messages: OpenAIMsg[]): string {
  const lines: string[] = [];
  for (const m of messages) {
    const role = String(m.role || "user");
    let text = "";
    if (typeof m.content === "string") {
      text = m.content;
    } else if (Array.isArray(m.content)) {
      for (const p of m.content) {
        if (p && typeof p === "object" && (p as Record<string, unknown>).type === "text") {
          text += String((p as Record<string, unknown>).text || "");
        }
      }
    }
    if (!text.trim()) continue;

    if (role === "system") lines.push(`[System]\n${text}`);
    else if (role === "assistant") lines.push(`[Assistant]\n${text}`);
    else lines.push(`[User]\n${text}`);
  }
  return lines.join("\n\n") || "(empty)";
}

// ─── AdaL JSON answer extraction ─────────────────────────────────────────────
// `adal -o json` emits a JSON document whose exact shape has evolved across
// AdaL releases. Extract the assistant text from the known key paths, and fall
// back to the raw stdout when the payload isn't parseable JSON (some CLI builds
// print a bare answer on success). Never fabricate — if no key matches, the
// trimmed raw stdout is the answer.
export function extractAdalAnswer(stdout: string): string {
  const raw = stdout.trim();
  if (!raw) return "";
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return raw; // not JSON — the CLI printed the answer directly.
  }
  if (typeof parsed === "string") return parsed;
  if (!parsed || typeof parsed !== "object") return raw;

  const obj = parsed as Record<string, unknown>;
  const candidatePaths: Array<Record<string, unknown>> = [
    obj,
    (obj.message ?? obj.response ?? obj.answer) as Record<string, unknown> | undefined,
  ];
  for (const c of candidatePaths) {
    if (!c || typeof c !== "object") continue;
    for (const key of [
      "content",
      "text",
      "answer",
      "result",
      "output",
      "assistant",
      "message",
    ] as const) {
      const v = c[key];
      if (typeof v === "string" && v.trim()) return v;
      if (Array.isArray(v)) {
        const joined = (v as unknown[])
          .map((x) =>
            typeof x === "string"
              ? x
              : x && typeof x === "object" && "text" in (x as Record<string, unknown>)
                ? String((x as Record<string, unknown>).text ?? "")
                : ""
          )
          .filter(Boolean)
          .join("");
        if (joined.trim()) return joined;
      }
    }
  }
  // OpenAI-compatible shape: choices[0].message.content
  const choices = obj.choices;
  if (Array.isArray(choices) && choices.length > 0) {
    const msg = (choices[0] as Record<string, unknown>)?.message as
      | Record<string, unknown>
      | undefined;
    if (msg && typeof msg.content === "string" && msg.content.trim()) return msg.content;
  }
  return raw;
}

// ─── Missing-binary detection ────────────────────────────────────────────────
// `spawn` with shell:true on win32 / POSIX never raises a Node 'error' event for
// a missing binary — it exits non-zero with the OS "not found" text on stderr.
// Recognize that shape so we return an actionable message, not a generic 502.
const ADAL_CLI_NOT_FOUND_STDERR_PATTERNS = [
  /is not recognized as an internal or external command/i,
  /command not found/i,
  /:\s*not found\s*$/im,
  /No such file or directory/i,
];

function isAdalCliNotFoundText(stderrTail: string): boolean {
  return ADAL_CLI_NOT_FOUND_STDERR_PATTERNS.some((p) => p.test(stderrTail));
}

function isEnoentLike(message: string): boolean {
  return message.includes("ENOENT") || message.includes("not found");
}

function adalCliNotFoundMessage(bin: string): string {
  return sanitizeErrorMessage(
    `AdaL CLI not found: ${bin}. Install AdaL and sign in locally, or set ADAL_BIN to an absolute path.`
  );
}

// ─── AdalExecutor ────────────────────────────────────────────────────────────

export class AdalExecutor extends BaseExecutor {
  constructor() {
    super("adal", { id: "adal", baseUrl: "" });
  }

  buildUrl(): string {
    return ADAL_URL;
  }

  buildHeaders(): Record<string, string> {
    return {};
  }

  transformRequest(): unknown {
    return null;
  }

  /** No-op — AdaL has no OmniRoute-managed credentials to refresh. */
  async refreshCredentials(
    _credentials: ProviderCredentials
  ): Promise<Partial<ProviderCredentials> | null> {
    return null;
  }

  async execute({ model, body, stream, signal, log }: ExecuteInput): Promise<{
    response: Response;
    url: string;
    headers: Record<string, string>;
    transformedBody: unknown;
  }> {
    const b = (body ?? {}) as Record<string, unknown>;
    const messages: OpenAIMsg[] = Array.isArray(b.messages) ? (b.messages as OpenAIMsg[]) : [];
    const promptText = buildAdalPrompt(messages);
    const adalBin = resolveAdalBin();

    const modelResolution = resolveAdalModel(model);
    if (isAdalModelFailure(modelResolution)) {
      const response = errorResponse(400, modelResolution.error);
      return {
        response,
        url: ADAL_URL,
        headers: {},
        transformedBody: { error: true },
      };
    }
    const safeModel = modelResolution.model;

    log?.info?.(
      "ADAL",
      `adal --prompt-file → model=${safeModel || "(default)"}, bin=${adalBin}, stream=${stream !== false}`
    );

    const wantsStream = stream !== false;
    const response = wantsStream
      ? buildAdalStreamingResponse(adalBin, safeModel, promptText, signal, log)
      : await this.runAdalJson(adalBin, safeModel, promptText, signal, log);
    return {
      response,
      url: ADAL_URL,
      headers: {},
      transformedBody: { model: safeModel, promptLength: promptText.length },
    };
  }

  private async runAdalJson(
    adalBin: string,
    model: string,
    promptText: string,
    signal: AbortSignal | null | undefined,
    log: ExecuteInput["log"]
  ): Promise<Response> {
    // CR: reject an already-aborted request before staging the prompt file or
    // spawning — Node's "abort" listener does not replay a signal that is
    // already aborted, so without this check cancelled work would still run.
    if (signal?.aborted) {
      return errorResponse(502, sanitizeErrorMessage("AdaL CLI request aborted"));
    }

    // Write the prompt to a temp file so argv length / shell escaping are never
    // a concern. Guard setup with the same cleanup so a failed write does not
    // leak a dir/file or make execute() reject.
    let tmpDir = "";
    let promptFile = "";
    try {
      tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "adal-omniroute-"));
      promptFile = path.join(tmpDir, "prompt.md");
      fs.writeFileSync(promptFile, promptText, "utf8");
    } catch (err) {
      try {
        if (tmpDir) fs.rmSync(tmpDir, { recursive: true, force: true });
      } catch {
        /* best-effort */
      }
      const message = err instanceof Error ? err.message : String(err);
      return errorResponse(502, sanitizeErrorMessage(`Failed to stage AdaL prompt: ${message}`));
    }

    const argv = ["--prompt-file", promptFile, "-m", model, "-o", "json"];

    return new Promise<Response>((resolve) => {
      let child: ReturnType<typeof spawn>;
      try {
        child = spawn(adalBin, argv, buildAdalSpawnOptions(["pipe", "pipe", "pipe"]));
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        fs.rmSync(tmpDir, { recursive: true, force: true });
        resolve(errorResponse(502, isEnoentLike(message) ? adalCliNotFoundMessage(adalBin) : sanitizeErrorMessage(message)));
        return;
      }

      // EPIPE from a fast-exiting CLI arrives async on stdin; swallow so it can't
      // crash the process (the error/close handlers below surface real failures).
      child.stdin.on("error", () => {});
      try {
        child.stdin.end();
      } catch {
        /* ignore — error/close handlers surface the failure */
      }

      // CR: decode incrementally so a multi-byte UTF-8 sequence split across two
      // chunks is not corrupted by independent per-chunk toString("utf8") calls.
      const outDec = new StringDecoder("utf8");
      const errDec = new StringDecoder("utf8");
      let stdout = "";
      let stderrTail = "";
      let settled = false;

      const cleanup = () => {
        try {
          fs.rmSync(tmpDir, { recursive: true, force: true });
        } catch {
          /* best-effort */
        }
      };
      const settle = (response: Response) => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(response);
      };

      if (signal) {
        signal.addEventListener("abort", () => {
          if (!child.killed) child.kill("SIGTERM");
          settle(errorResponse(502, sanitizeErrorMessage("AdaL CLI request aborted")));
        });
      }

      child.stdout?.on("data", (chunk: Buffer) => {
        stdout += outDec.write(chunk);
      });
      child.stderr?.on("data", (chunk: Buffer) => {
        stderrTail = (stderrTail + errDec.write(chunk)).slice(-2000);
        log?.debug?.("ADAL", `stderr: ${chunk.toString("utf8").slice(0, 200)}`);
      });

      child.on("error", (err: NodeJS.ErrnoException) => {
        const message = err?.message || String(err);
        settle(
          errorResponse(
            502,
            isEnoentLike(message) ? adalCliNotFoundMessage(adalBin) : sanitizeErrorMessage(message)
          )
        );
      });

      child.on("close", (code) => {
        // Flush any bytes the decoders still hold, then decide.
        stdout += outDec.end();
        stderrTail = (stderrTail + errDec.end()).slice(-2000);
        if (code !== 0) {
          // CR: a JSON `error` on stdout is the authoritative failure detail;
          // only fall back to not-found / stderr when there is none.
          const stdoutErr = extractAdalStdoutError(stdout);
          const detail = stdoutErr
            ? `AdaL CLI error: ${stdoutErr}`
            : isAdalCliNotFoundText(stderrTail)
              ? adalCliNotFoundMessage(adalBin)
              : `AdaL CLI exited with code ${code}${stderrTail ? `: ${stderrTail}` : ""}`;
          settle(errorResponse(502, sanitizeErrorMessage(detail)));
          return;
        }
        settle(buildAdalResponse(model, promptText, extractAdalAnswer(stdout)));
      });
    });
  }
}

// CR: on a non-zero exit, AdaL documents the failure as a JSON `error` field on
// stdout (auth / model / quota reasons) even when stderr is empty. Read it
// before falling back to stderr, so actionable detail survives.
export function extractAdalStdoutError(stdout: string): string {
  const raw = stdout.trim();
  if (!raw) return "";
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return "";
  }
  if (typeof parsed === "string") return parsed;
  if (parsed && typeof parsed === "object") {
    const obj = parsed as Record<string, unknown>;
    for (const key of ["error", "message", "reason"] as const) {
      const v = obj[key];
      if (typeof v === "string" && v.trim()) return v;
      if (v && typeof v === "object" && typeof (v as Record<string, unknown>).message === "string") {
        return String((v as Record<string, unknown>).message);
      }
    }
  }
  return "";
}

function buildAdalResponse(model: string, promptText: string, content: string): Response {
  const trimmed = content.trim();
  if (!trimmed) {
    return errorResponse(502, "AdaL CLI returned no answer (empty stdout).");
  }
  // Compute each estimate once; total is their sum so the numbers agree.
  const promptTokens = Math.ceil(promptText.length / 4);
  const completionTokens = Math.ceil(trimmed.length / 4);
  const body = {
    id: `chatcmpl-adal-${Date.now()}`,
    object: "chat.completion",
    created: Math.floor(Date.now() / 1000),
    model: model || "adal",
    choices: [
      {
        index: 0,
        message: { role: "assistant", content: trimmed },
        finish_reason: "stop",
      },
    ],
    usage: {
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens,
      total_tokens: promptTokens + completionTokens,
      estimated: true,
    },
  };
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

/**
 * Live-relay `adal -o stream-json` NDJSON events into OpenAI-compatible SSE.
 *
 * AdaL's headless streaming mode writes one JSON object per line
 * (https://docs.sylph.ai/integration/event-stream/): `answer` (final text in
 * `.content`), `error` (`.message`), `permission_denied` (`.reason`), and
 * `complete` (`.exit_code` — always the last event, authoritative outcome).
 * Tool activity (`tool_call`/`tool_result`) has no faithful OpenAI delta, so it
 * is intentionally not relayed; only answer text becomes `delta.content`
 * chunks. This is a real incremental stream, not the fabricated single-delta
 * wrapper it replaces.
 *
 * Reliability contract (mirrors runAdalJson):
 *  - an already-aborted signal returns a 502 without spawning;
 *  - the prompt is staged in a temp file, removed on every settle path;
 *  - incremental UTF-8 decoding via StringDecoder;
 *  - abort kills the child (SIGTERM) and ends the stream with an error event;
 *  - non-zero exit: the streamed `error`/`reason` message wins, then the
 *    JSON `error` on stdout, then the not-found/stderr detail;
 *  - exit 0 with no content → in-stream error event (the HTTP status is already
 *    200 by then; this mirrors the 502 the JSON path returns up front).
 */
function buildAdalStreamingResponse(
  adalBin: string,
  model: string,
  promptText: string,
  signal: AbortSignal | null | undefined,
  log: ExecuteInput["log"]
): Response {
  if (signal?.aborted) {
    return errorResponse(502, sanitizeErrorMessage("AdaL CLI request aborted"));
  }

  let tmpDir = "";
  let promptFile = "";
  try {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "adal-omniroute-"));
    promptFile = path.join(tmpDir, "prompt.md");
    fs.writeFileSync(promptFile, promptText, "utf8");
  } catch (err) {
    try {
      if (tmpDir) fs.rmSync(tmpDir, { recursive: true, force: true });
    } catch {
      /* best-effort */
    }
    const message = err instanceof Error ? err.message : String(err);
    return errorResponse(502, sanitizeErrorMessage(`Failed to stage AdaL prompt: ${message}`));
  }

  const argv = ["--prompt-file", promptFile, "-m", model, "-o", "stream-json"];
  const responseId = `chatcmpl-adal-${Date.now()}`;
  const created = Math.floor(Date.now() / 1000);
  const mdl = model || "adal";
  const encoder = new TextEncoder();

  // Hoisted so start() can assign it and cancel() can stop the CLI on
  // client disconnect.
  let child: ReturnType<typeof spawn> | undefined;

  const sseChunk = (payload: Record<string, unknown>): Uint8Array =>
    encoder.encode(
      `data: ${JSON.stringify({ id: responseId, object: "chat.completion.chunk", created, model: mdl, ...payload })}\n\n`
    );
  const sseErrorChunk = (message: string): Uint8Array =>
    encoder.encode(`data: ${JSON.stringify(buildErrorBody(502, sanitizeErrorMessage(message)))}\n\n`);

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      let settled = false;
      const cleanup = () => {
        try {
          fs.rmSync(tmpDir, { recursive: true, force: true });
        } catch {
          /* best-effort */
        }
      };
      const settle = () => {
        if (settled) return;
        settled = true;
        cleanup();
        try {
          controller.close();
        } catch {
          /* already closed by the consumer */
        }
      };

      try {
        child = spawn(adalBin, argv, buildAdalSpawnOptions(["pipe", "pipe", "pipe"]));
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        try {
          controller.enqueue(
            sseErrorChunk(isEnoentLike(message) ? adalCliNotFoundMessage(adalBin) : message)
          );
        } catch {
          /* stream closed */
        }
        settle();
        return;
      }

      // EPIPE from a fast-exiting CLI arrives async on stdin; swallow so it
      // can't crash the process (error/close handlers surface real failures).
      child.stdin.on("error", () => {});
      try {
        child.stdin.end();
      } catch {
        /* ignore — error/close handlers surface the failure */
      }

      if (signal) {
        signal.addEventListener(
          "abort",
          () => {
            if (child && !child.killed) child.kill("SIGTERM");
            try {
              controller.enqueue(sseErrorChunk("AdaL CLI request aborted"));
            } catch {
              /* stream closed */
            }
            settle();
          },
          { once: true }
        );
      }

      const dec = new StringDecoder("utf8");
      let buf = "";
      let emittedContent = false;
      let lastError = "";
      let completeExit: number | null = null;
      let stderrTail = "";

      const handleLine = (raw: string) => {
        const line = raw.trim();
        if (!line || line.startsWith(":")) return;
        let evt: Record<string, unknown>;
        try {
          evt = JSON.parse(line) as Record<string, unknown>;
        } catch {
          return; // non-JSON keepalive line — ignore
        }
        const type = typeof evt.type === "string" ? evt.type : "";
        if (type === "answer") {
          const content =
            typeof evt.content === "string"
              ? evt.content
              : typeof evt.answer === "string"
                ? evt.answer
                : typeof evt.text === "string"
                  ? evt.text
                  : "";
          if (content) {
            emittedContent = true;
            try {
              controller.enqueue(
                sseChunk({ choices: [{ index: 0, delta: { content }, finish_reason: null }] })
              );
            } catch {
              /* stream closed */
            }
          }
        } else if (type === "error") {
          if (typeof evt.message === "string") lastError = evt.message;
          else if (typeof evt.error === "string") lastError = evt.error;
        } else if (type === "permission_denied") {
          if (typeof evt.reason === "string") lastError = evt.reason;
        } else if (type === "complete" && typeof evt.exit_code === "number") {
          completeExit = evt.exit_code;
        }
      };

      child.stdout?.on("data", (chunk: Buffer) => {
        buf += dec.write(chunk);
        let nl = buf.indexOf("\n");
        while (nl >= 0) {
          handleLine(buf.slice(0, nl));
          buf = buf.slice(nl + 1);
          nl = buf.indexOf("\n");
        }
      });
      child.stderr?.on("data", (chunk: Buffer) => {
        stderrTail = (stderrTail + chunk.toString("utf8")).slice(-2000);
        log?.debug?.("ADAL", `stderr: ${chunk.toString("utf8").slice(0, 200)}`);
      });

      child.on("error", (err: NodeJS.ErrnoException) => {
        const message = err?.message || String(err);
        try {
          controller.enqueue(
            sseErrorChunk(isEnoentLike(message) ? adalCliNotFoundMessage(adalBin) : message)
          );
        } catch {
          /* stream closed */
        }
        settle();
      });

      child.on("close", (code) => {
        buf += dec.end();
        if (buf.trim()) handleLine(buf); // final line without a trailing newline

        // `complete`'s exit_code is authoritative; fall back to the process code.
        const exitCode = completeExit ?? code;
        if (exitCode !== 0) {
          const detail = lastError
            ? `AdaL CLI error: ${lastError}`
            : isAdalCliNotFoundText(stderrTail)
              ? adalCliNotFoundMessage(adalBin)
              : `AdaL CLI exited with code ${exitCode}${stderrTail ? `: ${stderrTail}` : ""}`;
          try {
            controller.enqueue(sseErrorChunk(detail));
          } catch {
            /* stream closed */
          }
          settle();
          return;
        }

        if (!emittedContent) {
          // CR: empty stream must not look like a 200 success — but the status
          // is already sent, so surface it as an in-stream error event.
          try {
            controller.enqueue(sseErrorChunk("AdaL CLI returned no answer (empty stream)."));
          } catch {
            /* stream closed */
          }
          settle();
          return;
        }

        try {
          controller.enqueue(
            sseChunk({ choices: [{ index: 0, delta: {}, finish_reason: "stop" }] })
          );
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        } catch {
          /* stream closed */
        }
        settle();
      });
    },
    cancel() {
      // Client went away: stop the CLI and drop the temp dir.
      if (child && !child.killed) child.kill("SIGTERM");
      try {
        fs.rmSync(tmpDir, { recursive: true, force: true });
      } catch {
        /* best-effort */
      }
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
