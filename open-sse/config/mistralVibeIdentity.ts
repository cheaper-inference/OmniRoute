/**
 * Per-request identity helpers for the Mistral "Vibe" CLI fingerprint.
 *
 * Vibe is a mistral-client-python based coding CLI: it announces itself through
 * a `User-Agent` (built in `@/shared/constants/mistralVibeClient`, shared with
 * the dashboard identity preset) and a top-level `metadata` body block on every
 * chat-completions request. This module builds that block from the runtime
 * environment (Python-style platform mapping, os-release version, terminal
 * emulator detection) and provides the idempotent injection callback the
 * `mistral` entry in `cliFingerprints.ts` wires into `applyFingerprint()`.
 *
 * Pinned to a captured Vibe release. Bump in lockstep when a newer release is
 * captured.
 */

import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { arch as nodeArch, platform as nodePlatform, release as nodeRelease } from "node:os";

import { getMistralVibeClientVersion } from "@/shared/constants/mistralVibeClient";
import { isFusionPanelCall } from "../utils/fusionPanelContext.ts";
import type { CliFingerprintBodyInjectionContext } from "./cliFingerprints.ts";

// ---------- Platform mapping (Vibe's Python-style names) ------------------

/** Node platform → Vibe `os`: win32→windows, darwin→darwin, linux→linux. */
export function mapVibeOs(platform: string): string {
  switch (platform) {
    case "win32":
      return "windows";
    case "darwin":
      return "darwin";
    case "linux":
      return "linux";
    default:
      return platform;
  }
}

/**
 * Node arch → Vibe `arch` (Python platform.machine()-style):
 * x64→x86_64, ia32→i686, arm→armv7l, arm64→arm64 (Linux reports aarch64).
 */
export function mapVibeArch(platform: string, arch: string): string {
  switch (arch) {
    case "x64":
      return "x86_64";
    case "ia32":
      return "i686";
    case "arm":
      return "armv7l";
    case "arm64":
      return platform === "linux" ? "aarch64" : "arm64";
    default:
      return arch;
  }
}

// ---------- os_version ----------------------------------------------------

/** Cached `VERSION_ID` of /etc/os-release: undefined = not read yet, null = absent. */
let cachedLinuxOsReleaseVersionId: string | null | undefined;

function readLinuxOsReleaseVersionId(): string | null {
  if (cachedLinuxOsReleaseVersionId !== undefined) return cachedLinuxOsReleaseVersionId;
  let versionId: string | null = null;
  try {
    const osRelease = readFileSync("/etc/os-release", "utf8");
    const match = osRelease.match(/^VERSION_ID=(?:"([^"]*)"|'([^']*)'|([^\s#]+))/m);
    versionId = match ? (match[1] ?? match[2] ?? match[3] ?? null) : null;
    if (versionId === "") versionId = null;
  } catch {
    versionId = null;
  }
  cachedLinuxOsReleaseVersionId = versionId;
  return versionId;
}

function kernelRelease(): string | null {
  const release = nodeRelease();
  return release ? release : null;
}

/**
 * Vibe `os_version`: on Linux the /etc/os-release `VERSION_ID`, else the kernel
 * release (the fallback on every platform). Null when unknown — the metadata
 * builder then omits the field (Vibe serializes with exclude_none).
 */
export function getVibeOsVersion(platform: string): string | null {
  if (platform === "linux") {
    return readLinuxOsReleaseVersionId() ?? kernelRelease();
  }
  return kernelRelease();
}

/** Test seam: drop the cached os-release read so the next call re-reads it. */
export function resetMistralVibeOsVersionCache(): void {
  cachedLinuxOsReleaseVersionId = undefined;
}

// ---------- terminal_emulator --------------------------------------------

/** TERM_PROGRAM (lowercased) → Vibe's terminal name. */
const TERMINAL_EMULATOR_BY_TERM_PROGRAM: Readonly<Record<string, string>> = {
  vscode: "vscode",
  cursor: "cursor",
  wezterm: "wezterm",
  ghostty: "ghostty",
  kitty: "kitty",
  alacritty: "alacritty",
};

/**
 * Vibe `terminal_emulator`: TERM_PROGRAM mapping with the known Vibe names.
 * Windows Terminal does not set TERM_PROGRAM — its marker env is WT_SESSION.
 * Everything else reports "unknown".
 */
export function getVibeTerminalEmulator(
  env: Record<string, string | undefined> = process.env
): string {
  const termProgram =
    typeof env.TERM_PROGRAM === "string" ? env.TERM_PROGRAM.trim().toLowerCase() : "";
  const mapped = TERMINAL_EMULATOR_BY_TERM_PROGRAM[termProgram];
  if (mapped) return mapped;
  if (typeof env.WT_SESSION === "string" && env.WT_SESSION.trim()) {
    return "windows_terminal";
  }
  return "unknown";
}

// ---------- metadata block ------------------------------------------------

export interface MistralVibeMetadataOptions {
  /** Stable per-request id (Vibe `session_id`). */
  sessionId: string;
  /** Vibe `call_type`; defaults to "main_call". */
  callType?: string;
  /** Node platform value; defaults to process.platform (test seam). */
  platform?: string;
  /** Node arch value; defaults to process.arch (test seam). */
  arch?: string;
  /** Environment to read TERM_PROGRAM / WT_SESSION from; defaults to process.env. */
  env?: Record<string, string | undefined>;
}

/**
 * The Vibe `metadata` block, in the captured wire key order. `message_id` and
 * `parent_session_id` are optional in Vibe's format (exclude_none) and are
 * omitted.
 */
export function buildMistralVibeMetadata(
  options: MistralVibeMetadataOptions
): Record<string, unknown> {
  const version = getMistralVibeClientVersion();
  const platform = options.platform ?? nodePlatform();
  const arch = options.arch ?? nodeArch();
  const osVersion = getVibeOsVersion(platform);

  const metadata: Record<string, unknown> = {
    agent_entrypoint: "vibe",
    agent_version: version,
    client_name: "vibe",
    client_version: version,
    os: mapVibeOs(platform),
    arch: mapVibeArch(platform, arch),
  };
  if (osVersion !== null) {
    metadata.os_version = osVersion;
  }
  metadata.version = version;
  metadata.terminal_emulator = getVibeTerminalEmulator(options.env);
  metadata.session_id = options.sessionId;
  metadata.call_type = options.callType ?? "main_call";
  metadata.call_source = "vibe_code";
  metadata.host_kind = "local";
  return metadata;
}

// ---------- fingerprint injection ------------------------------------------

/**
 * injectBodyFields callback of the `mistral` CLI fingerprint: attaches the Vibe
 * `metadata` block to the outgoing body.
 *
 * Idempotent by contract (applyFingerprint re-runs on retries through
 * serializeRetryBody): when the body already carries an object `metadata` —
 * injected by a previous pass on the same live body, or sent by a client that
 * already speaks Vibe's format — it is kept untouched. A fresh request gets a
 * freshly generated `session_id` (UUID, stable for the life of that body object
 * and therefore across its retries).
 *
 * `call_type` is "secondary_call" while serving as a fusion panel member
 * (AsyncLocalStorage-marked in fusionPanelContext.ts); every other turn,
 * including the fusion judge synthesis, reports "main_call".
 */
export function injectMistralVibeBodyFields(
  ctx: CliFingerprintBodyInjectionContext
): Record<string, unknown> | void {
  const existing = ctx.body.metadata;
  if (
    existing !== null &&
    existing !== undefined &&
    typeof existing === "object" &&
    !Array.isArray(existing)
  ) {
    return;
  }
  return {
    metadata: buildMistralVibeMetadata({
      sessionId: randomUUID(),
      callType: isFusionPanelCall() ? "secondary_call" : "main_call",
    }),
  };
}
