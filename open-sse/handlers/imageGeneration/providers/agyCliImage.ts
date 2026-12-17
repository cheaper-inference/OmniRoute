/**
 * Image generation for a local OmniRoute administrator. The installed agy CLI
 * runs under the operator's own account. The public image dispatcher never
 * imports this module.
 */
import { spawn } from "node:child_process";
import { constants } from "node:fs";
import { mkdtemp, open, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  AGY_SIGN_IN_REQUIRED,
  agyHomeOf,
  agySpawnSpec,
  childEnv,
  ensureAgyBinary,
  getOfficialAgyInstallCommand,
  inAccount,
  requiresAgySignIn,
} from "../../../services/agyCliPlatform.ts";
import { connectionProxyEnv } from "../../../services/agyCliProxy.ts";
import { AgyTurnError } from "../../../services/agyCliProtocol.ts";
import { abortable } from "../../../utils/abortable.ts";
import { sanitizeErrorMessage } from "../../../utils/error.ts";
import { saveImageErrorResult, saveImageSuccessResult } from "../../imageResult.ts";

const LOCAL_PATH = "/api/providers/agy-acp/images";
const MAX_IMAGE_BYTES = 16 * 1024 * 1024;
const DEFAULT_TIMEOUT_MS = 210_000;
const MAX_TIMEOUT_MS = 300_000;
const DEFAULT_MAX_CONCURRENT = 2;
const MAX_N = 4;
/** The account's default text model; the CLI rejects the image ids themselves. */
const TURN_MODEL = "gemini-4-hydrogen";

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const JPEG_MAGIC = Buffer.from([0xff, 0xd8, 0xff]);

/** Give the CLI an explicit destination in its private working directory. */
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

function hasRasterSignature(buf: Buffer): boolean {
  return (
    (buf.length >= 8 && buf.subarray(0, 8).equals(PNG_MAGIC)) ||
    (buf.length >= 3 && buf.subarray(0, 3).equals(JPEG_MAGIC))
  );
}

export async function isAgyRasterImageBuffer(buf: Buffer): Promise<boolean> {
  if (!hasRasterSignature(buf) || buf.length > MAX_IMAGE_BYTES) return false;
  try {
    const { default: sharp } = await import("sharp");
    // Metadata alone can succeed for a truncated file. Decode all pixels before
    // returning the original bytes, bounded even for a highly compressed image.
    await sharp(buf, { limitInputPixels: 16_777_216, failOn: "warning" }).stats();
    return true;
  } catch {
    return false;
  }
}

async function readImageOutput(workspace: string): Promise<Buffer> {
  const entries = await readdir(workspace, { withFileTypes: true });
  const names = entries.filter((entry) => entry.isFile()).map((entry) => entry.name);
  const name = names.includes("out.png") ? "out.png" : names.find((n) => /\.(png|jpe?g)$/i.test(n));
  if (!name) throw new Error("Missing raster");
  const file = await open(join(workspace, name), constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
  try {
    const stat = await file.stat();
    if (!stat.isFile() || stat.nlink !== 1 || stat.size > MAX_IMAGE_BYTES) {
      throw new Error("Invalid output");
    }
    const bytes = Buffer.alloc(stat.size);
    const { bytesRead } = await file.read(bytes);
    if (bytesRead !== stat.size || !(await isAgyRasterImageBuffer(bytes)))
      throw new Error("Invalid raster");
    return bytes;
  } finally {
    await file.close();
  }
}

function normalizePositiveInt(value: unknown, fallback: number, max?: number): number {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 1) return fallback;
  const i = Math.floor(n);
  return typeof max === "number" ? Math.min(i, max) : i;
}

function resolveTimeoutMs(rawTimeout: unknown): number {
  return normalizePositiveInt(
    rawTimeout,
    normalizePositiveInt(process.env.AGY_IMG_TIMEOUT_MS, DEFAULT_TIMEOUT_MS, MAX_TIMEOUT_MS),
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
  return normalizePositiveInt(process.env.AGY_IMG_MAX_CONCURRENT, DEFAULT_MAX_CONCURRENT, 8);
}

async function acquireSlot(signal?: AbortSignal | null): Promise<void> {
  signal?.throwIfAborted();
  if (activeGenerations < maxConcurrent()) {
    activeGenerations += 1;
    return;
  }
  if (waitQueue.length >= 16) throw new Error("Image queue full");
  await new Promise<void>((resolve, reject) => {
    const admit = () => {
      signal?.removeEventListener("abort", cancel);
      activeGenerations += 1;
      resolve();
    };
    const cancel = () => {
      const index = waitQueue.indexOf(admit);
      if (index >= 0) waitQueue.splice(index, 1);
      reject(signal?.reason);
    };
    waitQueue.push(admit);
    signal?.addEventListener("abort", cancel, { once: true });
  });
}

function releaseSlot(): void {
  activeGenerations = Math.max(0, activeGenerations - 1);
  const next = waitQueue.shift();
  if (next) next();
}

function cliEnvironment(): Record<string, string> {
  const env: Record<string, string> = { AGY_CLI_DISABLE_AUTO_UPDATE: "true" };
  for (const key of [
    "PATH",
    "HOME",
    "LANG",
    "USERPROFILE",
    "APPDATA",
    "LOCALAPPDATA",
    "SystemRoot",
    "TEMP",
    "TMP",
    "TMPDIR",
    "XDG_CONFIG_HOME",
    "XDG_DATA_HOME",
    "XDG_STATE_HOME",
  ]) {
    if (process.env[key]) env[key] = process.env[key];
  }
  return env;
}

type RunOptions = {
  binary: string;
  home: string | null;
  extraEnv: Record<string, string>;
  workspace: string;
  prompt: string;
  timeoutMs: number;
  signal?: AbortSignal | null;
};

function runAgyImageTurn(opts: RunOptions): Promise<void> {
  const args = [
    "-p",
    opts.prompt,
    "--model",
    TURN_MODEL,
    "--print-timeout",
    `${Math.ceil(opts.timeoutMs / 1000)}s`,
  ];
  const spec = agySpawnSpec(opts.binary, args);
  const env = inAccount(opts.home, () => childEnv(cliEnvironment(), opts.extraEnv));
  return new Promise((resolve, reject) => {
    opts.signal?.throwIfAborted();
    const child = spawn(spec.file, spec.args, {
      ...spec.options,
      signal: opts.signal ?? undefined,
      killSignal: "SIGKILL",
      cwd: opts.workspace,
      env,
      stdio: "ignore",
      windowsHide: true,
      shell: false,
    });
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, opts.timeoutMs);
    let failed: Error | undefined;
    child.once("error", (error) => {
      failed = error;
    });
    child.once("close", (code) => {
      clearTimeout(timer);
      if (failed) reject(failed);
      else if (timedOut) reject(new Error("Image timeout"));
      else if (code === 0) resolve();
      else reject(new Error("Image generation failed"));
    });
  });
}

async function generateOneImage(
  userPrompt: string,
  size: unknown,
  options: Omit<RunOptions, "workspace" | "prompt">
): Promise<Buffer> {
  options.signal?.throwIfAborted();
  const workspace = await mkdtemp(join(tmpdir(), "omni-agy-img-"));
  try {
    await runAgyImageTurn({
      ...options,
      workspace,
      prompt: buildAgyImagePrompt(userPrompt, join(workspace, "out.png"), size),
    });
    options.signal?.throwIfAborted();
    return await readImageOutput(workspace);
  } finally {
    await rm(workspace, { recursive: true, force: true, maxRetries: 3 });
  }
}

type AgyImageRequest = {
  model: string;
  provider: string;
  body: { prompt?: unknown; size?: unknown; n?: unknown; timeout_ms?: unknown };
  peerLocality?: string | null;
  credentials?: { connectionId?: string; providerSpecificData?: unknown } | null;
  signal?: AbortSignal | null;
};

function prepareImageInput({
  body,
  peerLocality,
  credentials,
  signal,
}: Omit<AgyImageRequest, "model" | "provider">):
  { prompt: string; home: string | null } | [number, string] {
  if (peerLocality !== "loopback")
    return [403, "Local image generation requires a loopback connection."];
  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  if (!prompt) return [400, "A prompt is required."];
  if (signal?.aborted) return [499, "Image generation cancelled."];
  const home = agyHomeOf(credentials);
  if (credentials && (!home || requiresAgySignIn(credentials))) return [409, AGY_SIGN_IN_REQUIRED];
  return { prompt, home };
}

function imageFailure(error: unknown, signal?: AbortSignal | null): [number, string] {
  if (signal?.aborted) return [499, "Image generation cancelled."];
  if (error instanceof AgyTurnError) return [error.status, "The assigned proxy is unavailable."];
  if (error instanceof Error && "code" in error && error.code === "ENOENT")
    return [
      501,
      `Install the official Antigravity CLI on the OmniRoute host: ${getOfficialAgyInstallCommand()}`,
    ];
  if (error instanceof Error && error.message === "Image timeout")
    return [504, "Image generation timed out."];
  if (error instanceof Error && error.message === "Image queue full")
    return [429, "The local image queue is full."];
  return [502, "The local Antigravity CLI did not produce a usable image."];
}

export async function handleAgyCliImageGeneration(
  { model, provider, body, peerLocality, credentials, signal }: AgyImageRequest,
  deps = { ensureAgyBinary }
) {
  const context = { provider, model, startTime: Date.now(), path: LOCAL_PATH };
  const fail = (status: number, error: string) =>
    saveImageErrorResult({ ...context, status, error });
  const input = prepareImageInput({ body, peerLocality, credentials, signal });
  if (Array.isArray(input)) return fail(...input);
  const { prompt, home } = input;
  const timeoutMs = resolveTimeoutMs(body.timeout_ms);
  const count = normalizePositiveInt(body.n, 1, MAX_N);
  const images: Array<{ b64_json: string; revised_prompt: string }> = [];
  try {
    const extraEnv = await connectionProxyEnv(credentials?.connectionId, undefined, "account");
    signal?.throwIfAborted();
    let binary: string | null;
    try {
      // The host installer is shared. Cancellation only stops this request's wait.
      const lookup = deps.ensureAgyBinary();
      binary = await (signal ? abortable(lookup, signal) : lookup);
    } catch (error) {
      signal?.throwIfAborted();
      const message = "Antigravity CLI installation failed.";
      return saveImageErrorResult({
        ...context,
        status: 502,
        error: sanitizeErrorMessage(error) || message,
        metadataError: message,
      });
    }
    signal?.throwIfAborted();
    if (!binary)
      return fail(
        501,
        `The Antigravity CLI is not installed on this host. Run: ${getOfficialAgyInstallCommand()}`
      );
    for (let i = 0; i < count; i++) {
      await acquireSlot(signal);
      try {
        const buf = await generateOneImage(prompt, body.size, {
          binary,
          home,
          extraEnv,
          signal,
          timeoutMs,
        });
        signal?.throwIfAborted();
        images.push({ b64_json: buf.toString("base64"), revised_prompt: prompt });
      } finally {
        releaseSlot();
      }
    }
    return saveImageSuccessResult({ ...context, images });
  } catch (error) {
    return fail(...imageFailure(error, signal));
  }
}
