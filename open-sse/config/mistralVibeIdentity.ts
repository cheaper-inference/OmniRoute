/**
 * Per-request identity helpers for the Mistral "Vibe" CLI fingerprint.
 *
 * Vibe is a Rust coding CLI (captured wire `client_name: "vibe_rs"`) that
 * announces itself through a `User-Agent`
 * (`mistral-client-python/Mistral-Vibe/<version>`, built in
 * `./mistralVibeClient` and shared with the dashboard identity preset) and a
 * top-level `metadata` body block on every chat-completions request. This
 * module builds that block from the runtime environment (Vibe platform
 * names, os-release version, terminal emulator detection) and provides the
 * idempotent injection callback the `mistral` entry in `cliFingerprints.ts`
 * wires into `applyFingerprint()`.
 *
 * Ground truth: Vibe 3.2.2 request captured via mitmproxy (win32/x64, Team
 * plan). Only win32/x64 arch, Windows os_version and the Team plan label are
 * capture-verified; the remaining rows are best-effort.
 *
 * Pinned to a captured Vibe release. Bump in lockstep when a newer release is
 * captured.
 */

import { randomBytes, randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { arch as nodeArch, platform as nodePlatform, release as nodeRelease } from "node:os";

import { getMistralVibeClientVersion } from "./mistralVibeClient";
import { getMistralUserPlanLabel } from "../services/mistralSubscriptionFetcher.ts";
import { isFusionPanelCall } from "../utils/fusionPanelContext.ts";
import type { CliFingerprintBodyInjectionContext } from "./cliFingerprints.ts";

// ---------- Platform mapping (Vibe's names) --------------------------------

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
 * Node arch → Vibe `arch`.
 *
 * Capture-verified rows: x64 → "amd64" (win32/x64, Vibe 3.2.2). The remaining
 * rows are best-effort (Rust/Go-style names): Linux arm64 reports "aarch64",
 * other arm64 platforms report "arm64"; ia32/arm keep the established values.
 * Only win32/x64 is capture-verified.
 */
export function mapVibeArch(platform: string, arch: string): string {
  switch (arch) {
    case "x64":
      return "amd64";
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
  /** Vibe `message_id` (`rs-` + 16 hex); omitted when not provided. */
  messageId?: string;
  /**
   * Vibe `user_plan` — the connection's org plan label (e.g. "Team").
   * Omitted when not provided (Vibe omits it without plan data, exclude_none).
   */
  userPlan?: string;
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
 * The Vibe `metadata` block, in the captured wire key order (Vibe 3.2.2):
 * agent_entrypoint "cli", client_name "vibe_rs", message_id last,
 * user_plan between session_id and call_type. `parent_session_id` is optional
 * in Vibe's format (exclude_none) and is omitted; `message_id` and `user_plan`
 * are omitted when not provided.
 */
export function buildMistralVibeMetadata(
  options: MistralVibeMetadataOptions
): Record<string, unknown> {
  const version = getMistralVibeClientVersion();
  const platform = options.platform ?? nodePlatform();
  const arch = options.arch ?? nodeArch();
  const osVersion = getVibeOsVersion(platform);

  const metadata: Record<string, unknown> = {
    agent_entrypoint: "cli",
    agent_version: version,
    client_name: "vibe_rs",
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
  if (options.userPlan !== undefined) {
    metadata.user_plan = options.userPlan;
  }
  metadata.call_type = options.callType ?? "main_call";
  metadata.call_source = "vibe_code";
  metadata.host_kind = "local";
  if (options.messageId !== undefined) {
    metadata.message_id = options.messageId;
  }
  return metadata;
}

/**
 * `message_id` format: `rs-` + 16 lowercase hex chars
 * (capture: `rs-18efd9eaa6a5c47c`).
 */
export function generateMistralVibeMessageId(): string {
  return `rs-${randomBytes(8).toString("hex")}`;
}

// ---------- fingerprint injection ------------------------------------------

/**
 * injectBodyFields callback of the `mistral` CLI fingerprint: attaches the Vibe
 * `metadata` block and the `x-affinity` header to the outgoing request.
 *
 * Idempotent by contract (applyFingerprint re-runs on retries through
 * serializeRetryBody): when the body already carries an object `metadata` —
 * injected by a previous pass on the same live body, or sent by a client that
 * already speaks Vibe's format — it is kept untouched; only the `x-affinity`
 * header is (re)set to the existing metadata.session_id (capture: x-affinity
 * always mirrors metadata.session_id). A fresh request gets a freshly
 * generated `session_id` (UUID) and `message_id` (rs-<16 hex>); the executor's
 * per-target memoizer (ctx.memoize) reuses them across the intra-URL retry
 * loops (429/WAF) that rebuild the body, so the wire identity stays stable for
 * the whole target attempt.
 *
 * `call_type` is "secondary_call" while serving as a fusion panel member
 * (AsyncLocalStorage-marked in fusionPanelContext.ts); every other turn,
 * including the fusion judge synthesis, reports "main_call".
 *
 * `user_plan` (capture position: after session_id, before call_type) carries
 * the connection's org plan label when known — read synchronously from the
 * mistralSubscriptionFetcher cache via ctx.connectionId, omitted while the
 * first lookup is still in flight or the endpoint reports no plan data.
 *
 * Operator `customHeaders` still win over the fingerprint: they merge after
 * applyFingerprint (mergeUpstreamExtraHeaders, executors/base.ts).
 */
export function injectMistralVibeBodyFields(
  ctx: CliFingerprintBodyInjectionContext
): Record<string, unknown> | void {
  // A rejection recorded for `metadata` wins over the injection: either the
  // upstream 400'd on it and fieldDowngradeRecovery stripped it (re-injecting
  // would recreate the exact 400 the recovery just removed), or a configured
  // provider/model param filter blocklists it (the filter deleted it before
  // the fingerprint ran). No metadata, no x-affinity re-set.
  if (ctx.isFieldRejected?.("metadata")) return;
  const existing = ctx.body.metadata;
  if (
    existing !== null &&
    existing !== undefined &&
    typeof existing === "object" &&
    !Array.isArray(existing)
  ) {
    const sessionId = (existing as Record<string, unknown>).session_id;
    if (typeof sessionId === "string" && sessionId) {
      ctx.headers["x-affinity"] = sessionId;
    }
    return;
  }
  const mintSessionId = () => randomUUID();
  const mintMessageId = () => generateMistralVibeMessageId();
  // Per-target memoization (executor retry loops): the first injection for a
  // fallback-URL target mints the ids; a rebuilt body on an intra-URL retry
  // (429/WAF) reuses them so the wire identity stays stable. Direct
  // applyFingerprint callers without a memoizer keep the fresh-mint behavior.
  const sessionId = ctx.memoize
    ? ctx.memoize("mistralVibe.sessionId", mintSessionId)
    : mintSessionId();
  const messageId = ctx.memoize
    ? ctx.memoize("mistralVibe.messageId", mintMessageId)
    : mintMessageId();
  ctx.headers["x-affinity"] = sessionId;
  const userPlan = getMistralUserPlanLabel(ctx.connectionId);
  return {
    metadata: buildMistralVibeMetadata({
      sessionId,
      messageId,
      ...(userPlan !== null ? { userPlan } : {}),
      callType: isFusionPanelCall() ? "secondary_call" : "main_call",
    }),
  };
}
