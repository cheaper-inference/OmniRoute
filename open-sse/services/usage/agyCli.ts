/**
 * usage/agyCli.ts — the agy quota, read from the CLI instead of from Google.
 *
 * On the ACP transport OmniRoute holds no token for the account: the CLI owns
 * the sign-in. So the quota has to come from the CLI too. `agy usage
 * --output-format json` (agy >= 1.5.22) prints the account's own buckets —
 * weekly and 5-hour, per model family — and that is the only sourced number
 * this transport may show.
 *
 * Two details are load-bearing and were learned the hard way by the magpie
 * bridge this is ported from:
 *
 *   - The version gate. `usage` did not exist before 1.5.22; older CLIs need
 *     `-p /usage`, which is a printed turn rather than a subcommand.
 *   - `disabled` buckets. A spent weekly window disables the 5-hour bucket, and
 *     agy reports `remaining_fraction: 1` for it. That is "does not apply", not
 *     "100% free" — showing it as free is how an operator runs into a 429.
 *
 * Nothing here caches a reading: a stale quota is a wrong quota. Only the
 * binary's version is cached, and only against the file it was read from.
 */
import fs from "node:fs";
import { spawn, type ChildProcess } from "node:child_process";

import { sanitizeErrorMessage } from "../../utils/error.ts";

import {
  AGY_SIGN_IN_REQUIRED,
  agyHomeOf,
  agySpawnSpec,
  childEnv,
  ensureAgyBinary,
  getOfficialAgyInstallCommand,
  inAccount,
  requiresAgySignIn,
} from "../agyCliPlatform.ts";
import { agyProxyFingerprint, connectionProxyEnv, type AgyProxyDecision } from "../agyCliProxy.ts";
import { hasUsableAgyAccountHome } from "../agyTransport.ts";
import {
  parseAntigravityQuotaSummary,
  type AntigravityQuotaSummary,
} from "./antigravityWeeklyQuota.ts";

type JsonRecord = Record<string, unknown>;

/** `agy usage` in a subcommand form exists from this version on. */
export const USAGE_SUBCOMMAND_AGY_VERSION = "1.5.22";
/** Below this the CLI cannot run this transport at all (magpie's floor). */
export const MIN_AGY_VERSION = "1.5.19";

const DEFAULT_TIMEOUT_MS = 45_000;
const MAX_OUTPUT_BYTES = 1_000_000;
const VERSION_CACHE_MS = 6 * 60 * 60 * 1000;

/** A quota reading as the provider-limits cache expects it. */
export type AgyCliUsage = {
  plan: string;
  /** Present only when the CLI itself reported a tier, never from a cached fallback. */
  reportedPlan?: string;
  quotaGroups: AntigravityQuotaSummary["groups"];
  quotas: AntigravityQuotaSummary["quotas"];
  quotaSource: "agyUsage";
  message?: string;
  proxyUnavailable?: true;
  signInRequired?: true;
};

export type AgyUsageRun = {
  binary: string;
  args: string[];
  timeoutMs: number;
  env?: NodeJS.ProcessEnv;
};

export type AgyUsageRunner = (run: AgyUsageRun) => Promise<string>;

export type ReadAgyUsageOptions = {
  forceRefresh?: boolean;
  proxyDecision?: AgyProxyDecision;
  home?: string | null;
  binary?: string | null;
  timeoutMs?: number;
  env?: NodeJS.ProcessEnv;
  /** Test seam: replaces the real spawn. */
  run?: AgyUsageRunner;
  now?: () => number;
};

// ── The version gate ────────────────────────────────────────────────────────

type VersionEntry = { version: string | null; readAt: number; stamp: string };

const versionCache = new Map<string, VersionEntry>();

/** A binary's identity: a rebuilt or replaced agy must not reuse the old verdict. */
function binaryStamp(binary: string): string {
  try {
    const stat = fs.statSync(binary);
    return `${fs.realpathSync(binary)}:${stat.size}:${stat.mtimeMs}`;
  } catch {
    return `${binary}:missing`;
  }
}

export function compareVersions(left: string, right: string): number {
  const parse = (value: string): number[] =>
    value
      .split(/[.-]/)
      .map((part) => Number.parseInt(part, 10))
      .filter((part) => Number.isFinite(part));
  const a = parse(left);
  const b = parse(right);
  for (let index = 0; index < Math.max(a.length, b.length); index += 1) {
    const diff = (a[index] ?? 0) - (b[index] ?? 0);
    if (diff !== 0) return diff < 0 ? -1 : 1;
  }
  return 0;
}

function versionOfOutput(stdout: string): string | null {
  const match = stdout.match(/\b(\d+\.\d+\.\d+)\b/);
  return match ? match[1] : null;
}

// ── The runner ──────────────────────────────────────────────────────────────

/**
 * Run one agy command and collect its stdout.
 *
 * The cap is enforced while reading rather than after: a CLI that goes into a
 * loop must not fill a Buffer before the timeout fires.
 */
export const spawnAgyUsage: AgyUsageRunner = (run) =>
  new Promise<string>((resolve, reject) => {
    const spec = agySpawnSpec(run.binary, run.args, process.platform, process.env);
    const env = childEnv(run.env ?? process.env, {
      // A pool of readings must never update the binary under a live session.
      AGY_CLI_DISABLE_AUTO_UPDATE: "true",
    });
    let child: ChildProcess;
    try {
      child = spawn(spec.file, spec.args, {
        env: env as NodeJS.ProcessEnv,
        stdio: ["ignore", "pipe", "pipe"],
        windowsHide: true,
        ...spec.options,
      });
    } catch (error) {
      reject(error);
      return;
    }

    let stdout = "";
    let stderr = "";
    let settled = false;
    const finish = (error: Error | null, value?: string): void => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (error) reject(error);
      else resolve(value ?? "");
    };
    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      finish(new Error(`agy ${run.args[0] || "usage"} timed out after ${run.timeoutMs}ms`));
    }, run.timeoutMs);
    timer.unref?.();

    child.stdout?.setEncoding("utf8");
    child.stderr?.setEncoding("utf8");
    child.stdout?.on("data", (chunk: string) => {
      stdout += chunk;
      if (stdout.length > MAX_OUTPUT_BYTES) {
        child.kill("SIGKILL");
        finish(new Error("agy usage output exceeded the 1 MB cap"));
      }
    });
    child.stderr?.on("data", (chunk: string) => {
      // agy writes progress ("Fetching …") to stderr; keep only a short tail
      // for the failure message.
      stderr = `${stderr}${chunk}`.slice(-2000);
    });
    child.on("error", (error) => finish(error));
    child.on("close", (code) => {
      if (settled) return;
      if (code === 0) finish(null, stdout);
      else finish(new Error(`agy exited ${code}${stderr.trim() ? `: ${stderr.trim()}` : ""}`));
    });
  });

/** Run inside the account's home so the CLI reads that account's sign-in. */
function runInAccount<T>(home: string | null | undefined, fn: () => Promise<T>): Promise<T> {
  return inAccount(home, fn);
}

/**
 * The agy version, cached against the file identity.
 *
 * A version read is a process spawn, and the quota poll runs far more often
 * than agy is rebuilt, so this is the one thing worth caching.
 */
export async function agyVersion(
  binary: string,
  options: ReadAgyUsageOptions = {}
): Promise<string | null> {
  const now = options.now?.() ?? Date.now();
  const stamp = binaryStamp(binary);
  const cached = versionCache.get(binary);
  if (cached && cached.stamp === stamp && now - cached.readAt < VERSION_CACHE_MS) {
    return cached.version;
  }
  const runner = options.run ?? spawnAgyUsage;
  let version: string | null = null;
  try {
    const stdout = await runner({
      binary,
      args: ["--version"],
      timeoutMs: Math.min(10_000, options.timeoutMs ?? DEFAULT_TIMEOUT_MS),
      env: options.env,
    });
    version = versionOfOutput(stdout);
  } catch {
    version = null;
  }
  versionCache.set(binary, { version, readAt: now, stamp });
  return version;
}

/** Forget a cached version; a test seam and a reason to re-probe after an update. */
export function clearAgyVersionCache(): void {
  versionCache.clear();
}

// ── Reading the quota ───────────────────────────────────────────────────────

/** Build the argv `agy` is read with, given the version the CLI reports. */
export function agyUsageArgs(version: string | null, timeoutMs: number): string[] {
  if (version && compareVersions(version, USAGE_SUBCOMMAND_AGY_VERSION) >= 0) {
    return ["usage", "--output-format", "json"];
  }
  // Pre-1.5.22: no subcommand, so ask for the printed report. `--print-timeout`
  // keeps the prompt from waiting on a turn the CLI never ends.
  const seconds = Math.max(5, Math.round(timeoutMs / 1000));
  return ["-p", "/usage", "--output-format", "json", "--print-timeout", `${seconds}s`];
}

function recordOf(value: unknown): JsonRecord | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as JsonRecord)
    : null;
}

/**
 * The report envelope `agy usage --output-format json` prints.
 *
 * The top level is agy's turn envelope (`status`, `response`, `command.data`),
 * and some versions put the groups under `response` as prose only. Read the
 * structured path first and say so when it is missing — never guess.
 */
export function extractAgyUsageGroups(raw: string): {
  groups: unknown[];
  plan?: string;
} {
  const parsed: unknown = JSON.parse(raw);
  const root = recordOf(parsed) ?? {};
  const command = recordOf(root.command) ?? {};
  const data = recordOf(command.data) ?? {};
  const groups = Array.isArray(data.groups) ? data.groups : [];
  const meta = recordOf(root._meta);
  const tier = recordOf(meta?.antigravity)?.tier ?? meta?.tier ?? data.tier;
  const plan = [recordOf(tier)?.name, tier, meta?.plan, data.plan].find(
    (value): value is string =>
      typeof value === "string" && !!value.trim() && !/^unknown$/i.test(value.trim())
  );
  return { groups, plan };
}

/**
 * The CLI's snake_case groups as the summary parser reads them.
 *
 * `parseAntigravityQuotaSummary` keys a group off `displayName`/`groupId`, so
 * the adapter renames `name`/`id`/`remaining_fraction`/`reset_time` instead of
 * teaching the parser a second dialect.
 */
export function adaptAgyUsageGroups(groups: unknown[]): unknown[] {
  return groups.map((rawGroup) => {
    const group = recordOf(rawGroup) ?? {};
    const buckets = Array.isArray(group.buckets) ? group.buckets : [];
    return {
      models: group.models ?? group.model_ids ?? group.modelIds,
      displayName: typeof group.name === "string" ? group.name : undefined,
      groupId:
        typeof group.groupId === "string"
          ? group.groupId
          : typeof group.id === "string"
            ? group.id
            : undefined,
      buckets: buckets.map((rawBucket) => {
        const bucket = recordOf(rawBucket) ?? {};
        return {
          bucketId: bucket.id,
          models: bucket.models ?? bucket.model_ids ?? bucket.modelIds,
          modelId: bucket.model_id ?? bucket.modelId,
          displayName: bucket.name,
          window: bucket.window,
          remainingFraction: bucket.remaining_fraction,
          resetTime: bucket.reset_time,
          disabled: bucket.disabled,
        };
      }),
    };
  });
}

/**
 * Turn the CLI's groups into the provider-limits shape.
 *
 * `parseAntigravityQuotaSummary` already owns the bucket → window mapping
 * (`disabled` skipped, fraction validated, reset optional), so the CLI only adapts
 * its snake_case envelope and relabels the provenance.
 */
export function buildAgyCliUsage(raw: string, plan?: string): AgyCliUsage {
  const { groups, plan: envelopePlan } = extractAgyUsageGroups(raw);
  const currentPlan = envelopePlan?.trim() || plan;
  const summary = parseAntigravityQuotaSummary(
    { groups: adaptAgyUsageGroups(groups) },
    currentPlan
  );

  const mappedGroups = summary.groups.map((group) => ({
    ...group,
    windows: Object.fromEntries(
      Object.entries(group.windows).map(([name, window]) => [
        name,
        window ? { ...window, quotaSource: "agyUsage" as const } : window,
      ])
    ) as typeof group.windows,
  }));
  const quotas = Object.fromEntries(
    Object.entries(summary.quotas).map(([key, quota]) => [
      key,
      { ...quota, quotaSource: "agyUsage" as const },
    ])
  ) as AgyCliUsage["quotas"];

  return {
    plan: currentPlan || "Unknown",
    ...(envelopePlan && { reportedPlan: envelopePlan.trim() }),
    ...(!mappedGroups.length && { message: "agy: the CLI reported no usable quota windows." }),
    quotaGroups: mappedGroups,
    quotas,
    quotaSource: "agyUsage",
  };
}

/**
 * Read one account's quota through the CLI.
 *
 * The account's home comes from the connection (or the caller), so two
 * connections signed into different accounts read different buckets. agy's own
 * home — the first account — is `null` and needs no isolation.
 */
export async function readAgyUsage(
  binary: string,
  options: ReadAgyUsageOptions = {}
): Promise<AgyCliUsage> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const env = options.env ?? process.env;
  const runner = options.run ?? spawnAgyUsage;
  return runInAccount(options.home, async () => {
    const version = await agyVersion(binary, { ...options, env });
    const args = agyUsageArgs(version, timeoutMs);
    return buildAgyCliUsage(await runner({ binary, args, timeoutMs, env }));
  });
}

/** The binary for this account, or the actionable failure. */
export function missingAgyUsageMessage(home: string | null | undefined): string {
  const where = home ? ` for the account at ${home}` : "";
  return `agy: the CLI was not found${where}. Install it (${getOfficialAgyInstallCommand()}) and sign in, or move this connection back to HTTP.`;
}

// ── Backoff ─────────────────────────────────────────────────────────────────

/**
 * Why a failed reading must not be retried on the next poll.
 *
 * A broken CLI (missing, signed out, a version that refuses) stays broken for
 * minutes, and the dashboard polls far more often than that. Backoff keeps the
 * failure cheap without ever caching a successful reading — a stale quota is a
 * wrong quota, a remembered failure is not.
 */
type Backoff = { failures: number; nextAttemptAt: number; timeout: boolean };

const backoffs = new Map<string, Backoff>();

const FAILURE_BASE_MS = 10 * 60 * 1000;
const FAILURE_MAX_MS = 6 * 60 * 60 * 1000;
const TIMEOUT_BASE_MS = 60 * 1000;
const TIMEOUT_MAX_MS = 10 * 60 * 1000;

function backoffDelay(entry: Backoff): number {
  const { base, max } = entry.timeout
    ? { base: TIMEOUT_BASE_MS, max: TIMEOUT_MAX_MS }
    : { base: FAILURE_BASE_MS, max: FAILURE_MAX_MS };
  return Math.min(max, base * 2 ** Math.max(0, entry.failures - 1));
}

function isBackedOff(key: string, now: number): boolean {
  const entry = backoffs.get(key);
  return Boolean(entry && now < entry.nextAttemptAt);
}

function noteFailure(key: string, error: unknown, now: number): void {
  const previous = backoffs.get(key);
  const timeout = /timed out/i.test(error instanceof Error ? error.message : String(error));
  const entry: Backoff = {
    failures: (previous?.failures ?? 0) + 1,
    nextAttemptAt: 0,
    timeout,
  };
  entry.nextAttemptAt = now + backoffDelay(entry);
  backoffs.set(key, entry);
}

/** Clear every remembered failure; a test seam, and what a fixed CLI needs. */
export function clearAgyUsageBackoff(): void {
  backoffs.clear();
}

// ── The provider-facing reader ──────────────────────────────────────────────

const inflight = new Map<string, Promise<AgyCliUsage>>();

export type AgyCliConnection = {
  id?: string;
  connectionId?: string;
  provider?: string;
  providerSpecificData?: unknown;
};

/** The empty reading every failure path returns, with the plan the row knows. */
function cliUsageUnavailable(plan: string | undefined, message: string): AgyCliUsage {
  return {
    plan: plan || "Unknown",
    quotaGroups: [],
    quotas: {},
    quotaSource: "agyUsage",
    message,
  };
}

/** One `agy usage` read; a failure only delays retries on this account and route. */
async function readUsageOnce(
  binary: string,
  key: string,
  plan: string | undefined,
  options: ReadAgyUsageOptions,
  now: number
): Promise<AgyCliUsage> {
  try {
    const usage = await readAgyUsage(binary, options);
    if (usage.message) noteFailure(key, usage.message, now);
    else backoffs.delete(key);
    return { ...usage, plan: usage.plan === "Unknown" && plan ? plan : usage.plan };
  } catch (error) {
    noteFailure(key, error, now);
    // CLI stderr can include the full proxy URL, even alongside a real login error.
    const raw = error instanceof Error ? error.message : String(error);
    const message = raw.replace(/[a-z0-9+.-]{1,20}:\/\/\S+/gi, "");
    const code = recordOf(error)?.code;
    const detail = typeof code === "string" ? `${code} ${message}` : message;
    const proxyFailure =
      /\b(?:proxyconnect|proxy authentication|407|PROXY_UNREACHABLE|PROXY_FAMILY_UNAVAILABLE)\b/i.test(
        detail
      );
    const signedOut =
      /\b(?:not signed in|signed out|not logged in|login required|sign[- ]in required|please sign in|unauthenticated)\b/i.test(
        message
      );
    if (!proxyFailure && signedOut) {
      return {
        ...cliUsageUnavailable(plan, "agy: this account is not signed in."),
        signInRequired: true,
      };
    }
    const proxied = ["HTTPS_PROXY", "HTTP_PROXY", "ALL_PROXY"].some(
      (name) => options.env?.[name] || options.env?.[name.toLowerCase()]
    );
    const transportFailure =
      /\b(?:dial|connect|connection|network|timed out|timeout|deadline exceeded|unreachable|ECONNREFUSED|ECONNRESET|ETIMEDOUT|ENOTFOUND|EHOSTUNREACH|EAI_AGAIN|TLS|EOF)\b/i.test(
        detail
      );
    if (proxyFailure || /\bproxy\b/i.test(detail) || (proxied && transportFailure)) {
      const { ASSIGNED_PROXY_UNAVAILABLE } = await import("../../utils/assignedConnectionProxy.ts");
      return {
        ...cliUsageUnavailable(plan, ASSIGNED_PROXY_UNAVAILABLE.error),
        proxyUnavailable: true,
      };
    }
    return cliUsageUnavailable(plan, safeUsageError(error));
  }
}

function safeUsageError(error: unknown): string {
  const raw = error instanceof Error ? error.message : String(error);
  return raw.includes("://") ? "agy: the usage command failed." : sanitizeErrorMessage(error);
}

function usagePlan(settings: JsonRecord): string | undefined {
  const explicitTier = [settings.agyTier, settings.agyPlanType, settings.plan]
    .find(
      (value): value is string =>
        typeof value === "string" && !!value.trim() && !/^unknown$/i.test(value.trim())
    )
    ?.trim();
  // OAuth-signed rows carry the raw tier (`g1-pro-tier`); the chip should read a
  // plan name instead of Unknown even when the CLI envelope omits one.
  const rawPlan =
    explicitTier ||
    (typeof settings.tier === "string" && settings.tier
      ? settings.tier.replace(/-tier$/, "").replace(/-/g, " ")
      : undefined);
  // `g1-pro-tier` is the plan id; the badge reads better with the product name.
  return rawPlan?.replace(/^g1 /, "Google AI ");
}

/**
 * Read a connection's quota through the CLI.
 *
 * Concurrent polls of the same account share one process: the dashboard, the
 * cache refresh and the on-demand route can all ask within the same second,
 * and none of them get a fresher number by spawning again.
 */
export async function getAgyCliUsage(
  connection: AgyCliConnection,
  options: ReadAgyUsageOptions = {}
): Promise<AgyCliUsage> {
  const settings = (recordOf(connection.providerSpecificData) ?? {}) as JsonRecord;
  const usableHome = hasUsableAgyAccountHome(connection);
  if (
    connection.provider?.toLowerCase() === "agy-acp" &&
    (!usableHome || requiresAgySignIn(connection))
  ) {
    return { ...cliUsageUnavailable(undefined, AGY_SIGN_IN_REQUIRED), signInRequired: true };
  }
  const plan = usagePlan(settings);
  if (!usableHome) {
    return cliUsageUnavailable(plan, "agy: this connection has no valid account home.");
  }
  const parent = options.env ?? process.env;
  const home = agyHomeOf(connection, parent);
  const id = connection.id || connection.connectionId;
  let extraEnv: Record<string, string>;
  try {
    extraEnv = await connectionProxyEnv(id, options.proxyDecision, "account");
  } catch (error) {
    return { ...cliUsageUnavailable(plan, sanitizeErrorMessage(error)), proxyUnavailable: true };
  }
  try {
    const binary = options.binary ?? (await ensureAgyBinary(parent));
    if (!binary) return cliUsageUnavailable(plan, missingAgyUsageMessage(null));
    const key = JSON.stringify([binary, home, id, agyProxyFingerprint(extraEnv, parent)]);
    return await readCoalescedAgyUsage(binary, key, plan, {
      ...options,
      home,
      env: { ...parent, ...extraEnv },
    });
  } catch (error) {
    return cliUsageUnavailable(plan, sanitizeErrorMessage(error));
  }
}

async function readCoalescedAgyUsage(
  binary: string,
  key: string,
  plan: string | undefined,
  options: ReadAgyUsageOptions
): Promise<AgyCliUsage> {
  const now = options.now?.() ?? Date.now();
  if (options.forceRefresh) backoffs.delete(key);
  if (isBackedOff(key, now)) {
    return cliUsageUnavailable(
      plan,
      "agy: the last usage reading failed; retrying after the backoff window."
    );
  }

  const pending = options.run ? null : inflight.get(key);
  if (pending) return pending;

  const reading = readUsageOnce(binary, key, plan, options, now);

  if (!options.run) {
    inflight.set(key, reading);
    void reading.finally(() => inflight.delete(key));
  }
  return reading;
}
