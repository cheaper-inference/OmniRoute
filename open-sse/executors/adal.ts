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
 *      (stream=false) or a single-delta SSE body (stream=true).
 *
 * Authentication:
 *   None. AdaL delegates auth to the user's local AdaL subscription —
 *   OmniRoute never sees or stores credentials for this provider.
 *   The connection is registered `noAuth: true`; `refreshCredentials()` is
 *   a no-op.
 *
 * Model authority:
 *   The `adal -m <model>` flag takes a *registry key* the CLI itself
 *   validates. Unlike Auggie (which keeps a static allowlist), OmniRoute only
 *   guards against argument-injection here (a `model` beginning with "-" would
 *   be parsed by adal as an option). Any non-flag value is passed through to
 *   the CLI, which rejects unknown keys — so the shipped seed list in
 *   `config/providers/registry/adal/index.ts` can never go stale.
 *
 * Binary discovery:
 *   1. ADAL_BIN env var (absolute path override)
 *   2. ~/.adal/bin/adal
 *   3. ~/.local/share/adal/bin/adal
 *   4. PATH lookup ("adal")
 */

import { spawn, type StdioOptions } from "node:child_process";
import path from "node:path";
import os from "node:os";
import fs from "node:fs";
import { BaseExecutor, type ExecuteInput, type ProviderCredentials } from "./base.ts";
import { buildErrorBody, errorResponse, sanitizeErrorMessage } from "../utils/error.ts";
import { adalProvider } from "../config/providers/registry/adal/index.ts";

const ADAL_URL = "adal://cli/sdk";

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
// buildAuggieSpawnOptions for the CVE-2024-27980 rationale); argv is always a
// fixed literal array plus allowlist-guarded values, so shell interpretation
// does not reopen argument-injection.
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
// The model is forwarded into the adal argv. Reject anything starting with "-"
// (a `adal -q` value beginning with a dash would be parsed as an option).
// Unknown non-flag values are intentionally passed through: the adal CLI is the
// authority on which registry keys are valid.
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
    const response = await this.runAdal(adalBin, safeModel, promptText, wantsStream, signal, log);
    return {
      response,
      url: ADAL_URL,
      headers: {},
      transformedBody: { model: safeModel, promptLength: promptText.length },
    };
  }

  private async runAdal(
    adalBin: string,
    model: string,
    promptText: string,
    wantsStream: boolean,
    signal: AbortSignal | null | undefined,
    log: ExecuteInput["log"]
  ): Promise<Response> {
    // Write the prompt to a temp file so argv length / shell escaping are never
    // a concern. Cleaned up in the finally block below.
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "adal-omniroute-"));
    const promptFile = path.join(tmpDir, "prompt.md");
    fs.writeFileSync(promptFile, promptText, "utf8");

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
        stdout += chunk.toString("utf8");
      });
      child.stderr?.on("data", (chunk: Buffer) => {
        stderrTail = (stderrTail + chunk.toString("utf8")).slice(-2000);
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
        if (code !== 0) {
          settle(
            errorResponse(
              502,
              isAdalCliNotFoundText(stderrTail)
                ? adalCliNotFoundMessage(adalBin)
                : sanitizeErrorMessage(
                    `AdaL CLI exited with code ${code}${stderrTail ? `: ${stderrTail}` : ""}`
                  )
            )
          );
          return;
        }
        settle(
          wantsStream
            ? buildAdalSseResponse(model, extractAdalAnswer(stdout))
            : buildAdalResponse(model, promptText, extractAdalAnswer(stdout))
        );
      });
    });
  }
}

function buildAdalResponse(model: string, promptText: string, content: string): Response {
  const trimmed = content.trim();
  if (!trimmed) {
    return errorResponse(502, "AdaL CLI returned no answer (empty stdout).");
  }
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
      prompt_tokens: Math.ceil(promptText.length / 4),
      completion_tokens: Math.ceil(trimmed.length / 4),
      total_tokens: Math.ceil((promptText.length + trimmed.length) / 4),
      estimated: true,
    },
  };
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

/**
 * Wrap a fully-known AdaL answer as a minimal OpenAI-compatible SSE stream.
 *
 * The headless `adal -o json` path returns the whole answer up front, so for a
 * `stream: true` request we emit a single content delta plus a stop chunk rather
 * than token-by-token (true incremental stream-json relay is a follow-up that
 * needs AdaL's exact streaming event schema). This keeps `stream: true` clients
 * working today without fabricating per-token timing.
 */
function buildAdalSseResponse(model: string, content: string): Response {
  const trimmed = content.trim();
  const responseId = `chatcmpl-adal-${Date.now()}`;
  const created = Math.floor(Date.now() / 1000);
  const mdl = model || "adal";
  const chunk = (payload: Record<string, unknown>): string =>
    `data: ${JSON.stringify({ id: responseId, object: "chat.completion.chunk", created, model: mdl, ...payload })}\n\n`;

  const parts: string[] = [];
  if (!trimmed) {
    parts.push(`data: ${JSON.stringify(buildErrorBody(502, "AdaL CLI returned no answer (empty stdout)."))}\n\n`);
  } else {
    parts.push(chunk({ choices: [{ index: 0, delta: { role: "assistant", content: "" }, finish_reason: null }] }));
    parts.push(chunk({ choices: [{ index: 0, delta: { content: trimmed }, finish_reason: null }] }));
    parts.push(chunk({ choices: [{ index: 0, delta: {}, finish_reason: "stop" }] }));
  }
  parts.push("\n");

  return new Response(parts.join(""), {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
