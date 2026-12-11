/**
 * Antigravity CLI (ACP) image generation — OpenAI `/v1/images/generations`
 * backed by the signed-in `agy` CLI.
 *
 * The ACP connection holds no token, and `agy models` does not list image
 * models, so `--model` cannot take one. The CLI still generates images from a
 * normal turn and writes the file, so this handler runs one locked `-p` turn
 * per image and reads what it wrote.
 *
 * Spawning needs a local process: the same loopback/LAN gate as the Cursor
 * Agent image path applies (Hard Rules #15 + #17).
 */

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  accountEnv,
  agyHomeOf,
  agySpawnSpec,
  findAgyBinary,
} from "../../../services/agyCliPlatform.ts";
import { adoptOAuthTokenHome } from "../../../executors/agyCliExecutor.ts";
import { sanitizeErrorMessage } from "../../../utils/error.ts";
import { saveImageErrorResult, saveImageSuccessResult } from "../../imageGeneration.ts";

export const AGY_CLI_IMAGE_FORMAT = "agy-cli-image";

const DEFAULT_TIMEOUT_MS = 210_000;
const MAX_TIMEOUT_MS = 300_000;
const DEFAULT_MAX_CONCURRENT = 2;
const MAX_N = 4;
/** The account's default text model; the CLI rejects the image ids themselves. */
const TURN_MODEL = "gemini-4-hydrogen";

const SPAWN_ALLOWED_LOCALITIES = new Set(["loopback", "lan"]);

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const JPEG_MAGIC = Buffer.from([0xff, 0xd8, 0xff]);

/** Locked instruction — callers can only trigger image generation. */
export function buildAgyImagePrompt(userPrompt: string, outPath: string, size?: unknown): string {
  const sizeHint =
    typeof size === "string" && size.trim() ? ` Target size/aspect: ${size.trim()}.` : "";
  return [
    "Generate ONE image with your built-in image generation.",
    "Do NOT author SVG, do NOT install packages, do NOT write code.",
    `Image: ${userPrompt}.${sizeHint}`,
    `Save the image as exactly this absolute path: ${outPath}.`,
    "Reply with only the word DONE once the file exists there.",
  ].join(" ");
}

export function isAgyRasterImageBuffer(buf: Buffer): boolean {
  return (
    (buf.length >= 8 && buf.subarray(0, 8).equals(PNG_MAGIC)) ||
    (buf.length >= 3 && buf.subarray(0, 3).equals(JPEG_MAGIC))
  );
}

async function findAgyImageOutput(
  workspace: string,
  preferredPath: string
): Promise<string | null> {
  if (existsSync(preferredPath)) return preferredPath;
  try {
    const entries = await readdir(workspace);
    const match = entries.find((name) => /\.(png|jpe?g|webp)$/i.test(name));
    return match ? join(workspace, match) : null;
  } catch {
    return null;
  }
}

function normalizePositiveInt(value: unknown, fallback: number, max?: number): number {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  const i = Math.floor(n);
  return typeof max === "number" ? Math.min(i, max) : i;
}

function resolveTimeoutMs(rawTimeout: unknown): number {
  return normalizePositiveInt(
    rawTimeout,
    normalizePositiveInt(process.env.AGY_IMG_TIMEOUT_MS, DEFAULT_TIMEOUT_MS),
    MAX_TIMEOUT_MS
  );
}

// ─── process-wide concurrency gate ──────────────────────────────────────────
type Waiter = () => void;
let activeGenerations = 0;
const waitQueue: Waiter[] = [];

export function __resetAgyCliImageConcurrencyForTests(): void {
  activeGenerations = 0;
  waitQueue.length = 0;
}

function maxConcurrent(): number {
  return normalizePositiveInt(process.env.AGY_IMG_MAX_CONCURRENT, DEFAULT_MAX_CONCURRENT);
}

async function acquireSlot(): Promise<void> {
  if (activeGenerations < maxConcurrent()) {
    activeGenerations += 1;
    return;
  }
  await new Promise<void>((resolve) => {
    waitQueue.push(() => {
      activeGenerations += 1;
      resolve();
    });
  });
}

function releaseSlot(): void {
  activeGenerations = Math.max(0, activeGenerations - 1);
  const next = waitQueue.shift();
  if (next) next();
}

type RunOptions = {
  binary: string;
  home: string;
  workspace: string;
  prompt: string;
  timeoutMs: number;
};

/** Run one `agy -p` turn in the workspace and wait for it to finish. */
function runAgyImageTurn(opts: RunOptions): Promise<string> {
  const args = [
    "-p",
    opts.prompt,
    "--model",
    TURN_MODEL,
    "--print-timeout",
    `${Math.ceil(opts.timeoutMs / 1000)}s`,
  ];
  const env = { ...process.env, ...accountEnv(opts.home), AGY_CLI_DISABLE_AUTO_UPDATE: "true" };
  const spec = agySpawnSpec(opts.binary, args, process.platform, env);

  return new Promise((resolve, reject) => {
    const child = spawn(spec.file, spec.args, {
      cwd: opts.workspace,
      env,
      stdio: ["ignore", "pipe", "pipe"],
      windowsHide: true,
      ...spec.options,
    });

    let stdout = "";
    let stderr = "";
    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      reject(new Error(`agy image generation timed out after ${opts.timeoutMs}ms`));
    }, opts.timeoutMs);

    child.stdout?.setEncoding("utf8");
    child.stderr?.setEncoding("utf8");
    child.stdout?.on("data", (chunk: string) => {
      stdout = `${stdout}${chunk}`.slice(-20_000);
    });
    child.stderr?.on("data", (chunk: string) => {
      stderr = `${stderr}${chunk}`.slice(-2000);
    });
    child.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      if (code === 0) resolve(stdout);
      else
        reject(
          new Error(`agy exited ${code}: ${(stderr || stdout).trim().slice(0, 400) || "no output"}`)
        );
    });
  });
}

async function generateOneImage(params: {
  userPrompt: string;
  size: unknown;
  binary: string;
  home: string;
  timeoutMs: number;
}): Promise<Buffer> {
  const workspace = await mkdtemp(join(tmpdir(), "omni-agy-img-"));
  const outPath = join(workspace, "out.png");
  try {
    await runAgyImageTurn({
      binary: params.binary,
      home: params.home,
      workspace,
      prompt: buildAgyImagePrompt(params.userPrompt, outPath, params.size),
      timeoutMs: params.timeoutMs,
    });
    const found = await findAgyImageOutput(workspace, outPath);
    if (!found) throw new Error("agy produced no image file");
    const buf = await readFile(found);
    if (!isAgyRasterImageBuffer(buf)) throw new Error("agy output is not a PNG/JPEG raster");
    return buf;
  } finally {
    await rm(workspace, { recursive: true, force: true }).catch(() => {});
  }
}

type AgyImageCredentials = {
  connectionId?: string;
  accessToken?: string | null;
  refreshToken?: string | null;
  expiresAt?: string | null;
  providerSpecificData?: Record<string, unknown> | null;
};

export async function handleAgyCliImageGeneration({
  model,
  provider,
  body,
  credentials,
  log,
  peerLocality,
}: {
  model: string;
  provider: string;
  body: { prompt?: unknown; size?: unknown; n?: unknown; timeout_ms?: unknown };
  credentials: AgyImageCredentials | null;
  log?: { info?: (...args: unknown[]) => void; error?: (...args: unknown[]) => void };
  peerLocality?: string | null;
}) {
  const startTime = Date.now();

  if (!peerLocality || !SPAWN_ALLOWED_LOCALITIES.has(peerLocality)) {
    return saveImageErrorResult({
      provider,
      model,
      status: 403,
      startTime,
      error:
        "AGY CLI image generation spawns a local process and is only available from localhost or the private LAN OmniRoute runs on.",
    });
  }

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  if (!prompt) {
    return saveImageErrorResult({
      provider,
      model,
      status: 400,
      startTime,
      error: "Prompt is required for AGY image generation",
    });
  }

  let home = agyHomeOf(credentials ?? undefined);
  if (!home && credentials) home = await adoptOAuthTokenHome(credentials);
  if (!home) {
    return saveImageErrorResult({
      provider,
      model,
      status: 401,
      startTime,
      error:
        "This ACP connection has no account home — sign the account in again from the dashboard.",
    });
  }
  const binary = findAgyBinary(process.env, home);
  if (!binary) {
    return saveImageErrorResult({
      provider,
      model,
      status: 501,
      startTime,
      error: "agy CLI not found for this account home. Reinstall the Antigravity CLI.",
    });
  }

  const timeoutMs = resolveTimeoutMs(body.timeout_ms);
  const count = normalizePositiveInt(body.n, 1, MAX_N);
  if (log?.info) log.info("IMAGE", `${provider}/${model} (agy-cli-image) | n=${count}`);

  const images: Array<{ b64_json: string; revised_prompt: string }> = [];
  try {
    for (let i = 0; i < count; i++) {
      await acquireSlot();
      try {
        const buf = await generateOneImage({
          userPrompt: prompt,
          size: body.size,
          binary,
          home,
          timeoutMs,
        });
        images.push({ b64_json: buf.toString("base64"), revised_prompt: prompt });
      } finally {
        releaseSlot();
      }
    }
    return saveImageSuccessResult({ provider, model, startTime, images });
  } catch (err) {
    const errorText = sanitizeErrorMessage(err instanceof Error ? err.message : String(err));
    if (log?.error) log.error("IMAGE", `${provider} agy-cli-image error: ${errorText}`);
    return saveImageErrorResult({
      provider,
      model,
      status:
        err &&
        typeof err === "object" &&
        "code" in err &&
        (err as { code?: string }).code === "ENOENT"
          ? 501
          : 502,
      startTime,
      error: errorText,
    });
  }
}
