import { execFile, spawn } from "child_process";
import fs from "fs";
import fsPromises from "fs/promises";
import os from "os";
import path from "path";
import { promisify } from "util";
import { getSettings, updateSettings } from "@/lib/db/settings";
import { resolveDataDir } from "@/lib/dataPaths";
import { getRuntimePorts } from "@/lib/runtime/ports";
import { getCachedPassword, setCachedPassword } from "@/mitm/manager";
import { execFileWithPassword } from "@/mitm/systemCommands";
import { getConsistentMachineId } from "@/shared/utils/machineId";
import { writeFileAtomic } from "./cli-helper/ompConfigText";
import {
  readFunnelPortUse,
  servesAnything,
  TailscaleFunnelError,
  type FunnelPortUse,
} from "./tailscale/funnelEntry";
import { inOrder } from "./tailscale/inOrder";
import {
  describeStartedDaemon,
  isProcessAlive,
  isRecordedDaemon,
  readProcess,
  waitForProcessEnd,
  type DaemonRecord,
} from "./tailscale/ownership";

const execFileAsync = promisify(execFile);

const WINDOWS_TAILSCALE_BIN = "C:\\Program Files\\Tailscale\\tailscale.exe";
const WINDOWS_TAILSCALED_BIN = "C:\\Program Files\\Tailscale\\tailscaled.exe";

// Runtime platform getter. A bundler (Turbopack in `next build`) constant-folds
// `process.platform` to the BUILD machine's value on a non-Windows runner and prunes
// the other branches as dead code (#10293). `os.platform()` is a runtime call a
// bundler cannot fold, so Windows/macOS/Linux branches survive on any build machine.
function getCurrentPlatform(): NodeJS.Platform {
  return os.platform();
}

const EXTENDED_PATH = `/usr/local/bin:/opt/homebrew/bin:/usr/bin:/bin:${process.env.PATH || ""}`;
const LOGIN_TIMEOUT_MS = 15000;
const FUNNEL_TIMEOUT_MS = 30000;

// System-level tailscaled socket (used by apt/brew installed tailscale)
const SYSTEM_SOCKET_LINUX = "/var/run/tailscale/tailscaled.sock";
const SYSTEM_SOCKET_MAC = "/var/run/tailscaled.sock";

/** Cached active socket path — avoids repeated probing during a single request */
let _cachedActiveSocket: string | null = null;
let _cachedActiveSocketTimestamp = 0;
const SOCKET_CACHE_TTL_MS = 10_000;

type JsonRecord = Record<string, unknown>;

export type TailscaleTunnelInstallSource = "managed" | "path" | "env" | "windows-default";
export type TailscaleTunnelPhase =
  "unsupported" | "not_installed" | "needs_login" | "stopped" | "running" | "error";

/** What happened to the tailscaled process when the Funnel closed. */
export type TailscaleDaemonStop =
  "stopped" | "not_ours" | "needs_password" | "unverified" | "kept_in_use";

/**
 * How port 443 was left: `open_elsewhere` when another entry keeps it public, `closed_port` when
 * closing turned Funnel off for the other entries of the port too.
 */
export type TailscaleFunnelStop = "closed" | "closed_port" | "open_elsewhere";

type PersistedTailscaleState = DaemonRecord & {
  binaryPath?: string | null;
  installSource?: TailscaleTunnelInstallSource | null;
  /** Local ports the "/" entry may point to: every one tried since the last confirmed change. */
  funnelPorts?: number[];
  /** The "/" entry existed without Funnel before OmniRoute opened it, so it stays afterwards. */
  funnelEntryWasPrivate?: boolean;
  /** An Enable failed and its private "/" entry could not be removed. The next Stop removes it. */
  funnelEntryToRemove?: boolean;
  tunnelUrl?: string | null;
  lastError?: string | null;
  installedAt?: string | null;
  updatedAt?: string | null;
};

type BinaryResolution = {
  binaryPath: string | null;
  installSource: TailscaleTunnelInstallSource | null;
  managedInstall: boolean;
};

type TailscaleLoginResult = { alreadyLoggedIn: true } | { authUrl: string };

type TailscaleFunnelResult =
  { tunnelUrl: string } | { funnelNotEnabled: true; enableUrl: string | null };

export type TailscaleCheckStatus = {
  supported: boolean;
  installed: boolean;
  managedInstall: boolean;
  installSource: TailscaleTunnelInstallSource | null;
  binaryPath: string | null;
  loggedIn: boolean;
  daemonRunning: boolean;
  running: boolean;
  tunnelUrl: string | null;
  apiUrl: string | null;
  platform: NodeJS.Platform;
  brewAvailable: boolean;
  lastError: string | null;
  pid: number | null;
  /**
   * Present (and `false`) only when the host-side probes were skipped for a remote
   * caller: no PATH lookup, no `tailscale status/funnel --json`, no `which brew`.
   * Install/login/funnel fields then come from persisted state, not a live check.
   * A probed status omits the field so the local response shape is unchanged.
   */
  probed?: false;
};

/**
 * Whether the caller may spawn the host-side probes. Route handlers pass the trusted
 * peer-locality verdict (loopback/LAN only); status routes stay remote-reachable for
 * the dashboard, so the spawn is gated here at its call site (GHSA-35fw-cv32-2373
 * class, GHSA-jmq6-8j86-8xqj pattern). Defaults to true for in-process callers.
 */
export type TailscaleStatusOptions = {
  allowLocalProbe?: boolean;
};

export type TailscaleTunnelStatus = TailscaleCheckStatus & {
  enabled: boolean;
  phase: TailscaleTunnelPhase;
};

export type TailscaleEnableResult =
  | {
      success: true;
      tunnelUrl: string;
      apiUrl: string | null;
      status: TailscaleTunnelStatus;
    }
  | {
      success: false;
      needsLogin: true;
      authUrl: string;
      status: TailscaleTunnelStatus;
    }
  | {
      success: false;
      funnelNotEnabled: true;
      enableUrl: string | null;
      status: TailscaleTunnelStatus;
    };

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

function toNonEmptyString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function shellEscape(value: string) {
  return `'${value.replace(/'/g, `'\"'\"'`)}'`;
}

function isSupportedPlatform(platform = os.platform()) {
  return platform === "darwin" || platform === "linux" || platform === "win32";
}

function getTailscaleDir() {
  return path.join(resolveDataDir(), "tailscale");
}

function getManagedBinaryPath(platform = os.platform()) {
  return path.join(getTailscaleDir(), "bin", platform === "win32" ? "tailscale.exe" : "tailscale");
}

function getStateFilePath() {
  return path.join(getTailscaleDir(), "state.json");
}

function getPidFilePath() {
  return path.join(getTailscaleDir(), ".tailscaled.pid");
}

function getLogFilePath() {
  return path.join(getTailscaleDir(), "tailscaled.log");
}

export function getTailscaleSocketPath() {
  return path.join(getTailscaleDir(), "tailscaled.sock");
}

async function ensureTailscaleDir() {
  await fsPromises.mkdir(path.join(getTailscaleDir(), "bin"), { recursive: true });
}

async function readStateFile(): Promise<PersistedTailscaleState> {
  try {
    const raw = await fsPromises.readFile(getStateFilePath(), "utf8");
    return JSON.parse(raw) as PersistedTailscaleState;
  } catch {
    return {};
  }
}

/** Changes some fields of the record and keeps the others. */
function updateStateFile(patch: Partial<PersistedTailscaleState>) {
  return inOrder("state", () => patchStateFile(patch));
}

async function patchStateFile(patch: Partial<PersistedTailscaleState>) {
  let current: PersistedTailscaleState = {};
  try {
    current = JSON.parse(await fsPromises.readFile(getStateFilePath(), "utf8"));
  } catch (error) {
    // Start again only from a missing or broken file. One that cannot be read now may still hold
    // the ports and the process that OmniRoute has to recognize later.
    const isMissing = (error as NodeJS.ErrnoException).code === "ENOENT";
    if (!isMissing && !(error instanceof SyntaxError)) throw error;
  }
  const next = { ...current, ...patch, updatedAt: new Date().toISOString() };
  await writeFileAtomic(getStateFilePath(), JSON.stringify(next, null, 2) + "\n");
}

async function readPidFile() {
  try {
    const raw = await fsPromises.readFile(getPidFilePath(), "utf8");
    const pid = Number.parseInt(raw.trim(), 10);
    return Number.isFinite(pid) ? pid : null;
  } catch {
    return null;
  }
}

async function clearPidFile() {
  try {
    await fsPromises.unlink(getPidFilePath());
  } catch {
    // Ignore stale or missing pid files.
  }
}

function getTailscaleApiUrl(tunnelUrl: string | null) {
  return tunnelUrl ? `${tunnelUrl.replace(/\/$/, "")}/v1` : null;
}

async function resolvePathCommand(command: string) {
  const lookupCommand = os.platform() === "win32" ? "where" : "which";
  try {
    const { stdout } = await execFileAsync(lookupCommand, [command], {
      timeout: 3000,
      windowsHide: true,
      env: {
        ...process.env,
        PATH: EXTENDED_PATH,
      },
    });
    const first = stdout
      .split(/\r?\n/)
      .map((line) => line.trim())
      .find(Boolean);
    return first || null;
  } catch {
    return null;
  }
}

async function resolveBinary({
  allowPathLookup = true,
}: { allowPathLookup?: boolean } = {}): Promise<BinaryResolution> {
  const envPath = toNonEmptyString(process.env.TAILSCALE_BIN);
  if (envPath && fs.existsSync(envPath)) {
    return { binaryPath: envPath, installSource: "env", managedInstall: false };
  }

  const managedPath = getManagedBinaryPath();
  if (fs.existsSync(managedPath)) {
    return { binaryPath: managedPath, installSource: "managed", managedInstall: true };
  }

  // The PATH lookup spawns `which`/`where`; the other candidates are plain fs checks.
  const pathBinary = allowPathLookup ? await resolvePathCommand("tailscale") : null;
  if (pathBinary) {
    return { binaryPath: pathBinary, installSource: "path", managedInstall: false };
  }

  if (getCurrentPlatform() === "win32" && fs.existsSync(WINDOWS_TAILSCALE_BIN)) {
    return {
      binaryPath: WINDOWS_TAILSCALE_BIN,
      installSource: "windows-default",
      managedInstall: false,
    };
  }

  return { binaryPath: null, installSource: null, managedInstall: false };
}

async function resolveDaemonBinary(tailscaleBinaryPath: string | null) {
  const envPath = toNonEmptyString(process.env.TAILSCALED_BIN);
  if (envPath && fs.existsSync(envPath)) return envPath;

  const daemonFilename = os.platform() === "win32" ? "tailscaled.exe" : "tailscaled";
  const siblingDir = tailscaleBinaryPath ? path.dirname(tailscaleBinaryPath) : null;
  // path.format avoids the path.join/resolve pattern flagged by CWE-22 linters;
  // siblingDir is path.dirname of a trusted system binary from resolveBinary(), not user input.
  const sibling = siblingDir ? path.format({ dir: siblingDir, base: daemonFilename }) : null;
  if (sibling && fs.existsSync(sibling)) return sibling;

  const pathBinary = await resolvePathCommand("tailscaled");
  if (pathBinary) return pathBinary;

  if (getCurrentPlatform() === "win32" && fs.existsSync(WINDOWS_TAILSCALED_BIN))
    return WINDOWS_TAILSCALED_BIN;

  return null;
}

function buildExecEnv() {
  return {
    ...process.env,
    PATH: EXTENDED_PATH,
  };
}

/**
 * Probe which tailscaled socket is actually live.
 * Priority: the daemon OmniRoute started → system daemon socket → OmniRoute custom socket.
 * When the system daemon is running (e.g. via systemd), we MUST use its socket
 * because only one tailscaled can hold the TUN device.
 */
async function getActiveSocketPath(): Promise<string> {
  const now = Date.now();
  if (_cachedActiveSocket && now - _cachedActiveSocketTimestamp < SOCKET_CACHE_TTL_MS) {
    return _cachedActiveSocket;
  }

  // The tailscaled that OmniRoute started answers only on its own socket.
  if ((await inspectRecordedDaemon()).state === "ours") {
    _cachedActiveSocket = getTailscaleSocketPath();
    _cachedActiveSocketTimestamp = now;
    return _cachedActiveSocket;
  }

  // Then the system sockets
  const platform = getCurrentPlatform();
  const systemSocket =
    platform === "linux" ? SYSTEM_SOCKET_LINUX : platform === "darwin" ? SYSTEM_SOCKET_MAC : null;
  if (systemSocket && fs.existsSync(systemSocket)) {
    _cachedActiveSocket = systemSocket;
    _cachedActiveSocketTimestamp = now;
    return systemSocket;
  }

  // Fallback to OmniRoute custom socket
  const customSocket = getTailscaleSocketPath();
  _cachedActiveSocket = customSocket;
  _cachedActiveSocketTimestamp = now;
  return customSocket;
}

/** Synchronous check: is the system daemon socket available? */
function isSystemDaemonAvailable(): boolean {
  const platform = getCurrentPlatform();
  const systemSocket =
    platform === "linux" ? SYSTEM_SOCKET_LINUX : platform === "darwin" ? SYSTEM_SOCKET_MAC : null;
  return Boolean(systemSocket && fs.existsSync(systemSocket));
}

/** Invalidate socket cache so the next call re-probes */
function invalidateSocketCache() {
  _cachedActiveSocket = null;
  _cachedActiveSocketTimestamp = 0;
}

/**
 * Build the `tailscale up` argument list. When an auth key is provided (e.g. from
 * the `TAILSCALE_AUTHKEY` env var) it is passed via `--auth-key=` so a
 * pre-authenticated / headless daemon logs in non-interactively instead of waiting
 * for (and timing out on) an interactive auth URL. (#1263) The key is an argv
 * element passed to `spawn(binary, args)` with no shell, so it is not shell-interpolated.
 */
export function tailscaleUpArgs(hostname?: string, authKey?: string): string[] {
  return [
    "up",
    "--accept-routes",
    ...(hostname ? [`--hostname=${hostname}`] : []),
    ...(authKey ? [`--auth-key=${authKey}`] : []),
  ];
}

async function buildTailscaleArgs(...args: string[]) {
  if (getCurrentPlatform() === "win32") return args;
  const socket = await getActiveSocketPath();
  return ["--socket", socket, ...args];
}

/** Synchronous variant for places that cannot await */
function buildTailscaleArgsSync(...args: string[]) {
  if (getCurrentPlatform() === "win32") return args;
  // Use cached socket or default to system socket if available
  const platform = getCurrentPlatform();
  const socket =
    _cachedActiveSocket ||
    (isSystemDaemonAvailable()
      ? platform === "linux"
        ? SYSTEM_SOCKET_LINUX
        : SYSTEM_SOCKET_MAC
      : getTailscaleSocketPath());
  return ["--socket", socket!, ...args];
}

async function readJsonCommand(binaryPath: string, args: string[], timeout = 5000) {
  try {
    const { stdout } = await execFileAsync(binaryPath, args, {
      timeout,
      windowsHide: true,
      env: buildExecEnv(),
    });
    return JSON.parse(stdout) as JsonRecord;
  } catch {
    return null;
  }
}

async function getLiveStatusPayload(binaryPath: string | null) {
  if (!binaryPath) return null;
  return readJsonCommand(binaryPath, await buildTailscaleArgs("status", "--json"));
}

async function getLiveFunnelPayload(binaryPath: string | null) {
  if (!binaryPath) return null;
  const funnelResult = await readJsonCommand(
    binaryPath,
    await buildTailscaleArgs("funnel", "status", "--json")
  );
  if (funnelResult) return funnelResult;
  // Fallback: older/some versions expose the same config via "serve status"
  return readJsonCommand(binaryPath, await buildTailscaleArgs("serve", "status", "--json"));
}

function isBackendRunning(payload: unknown) {
  return toNonEmptyString(asRecord(payload).BackendState) === "Running";
}

/** What uses port 443, or null when Tailscale does not answer. An unused port is not null. */
async function getFunnelPortUse(
  binaryPath: string | null,
  extraPorts: number[] = []
): Promise<FunnelPortUse | null> {
  const [config, state] = await Promise.all([getLiveFunnelPayload(binaryPath), readStateFile()]);
  if (!config) return null;
  const ownPorts = [getRuntimePorts().apiPort, ...(state.funnelPorts ?? []), ...extraPorts];
  return readFunnelPortUse(config, ownPorts);
}

export function getTailscaleUrlFromStatusPayload(payload: unknown) {
  const self = asRecord(asRecord(payload).Self);
  const dnsName = toNonEmptyString(self.DNSName);
  if (!dnsName) return null;
  const normalized = dnsName.replace(/\.$/, "");
  return normalized ? `https://${normalized}` : null;
}

export function extractTailscaleAuthUrl(text: string) {
  const match = text.match(/https:\/\/login\.tailscale\.com\/a\/[a-zA-Z0-9-]+/);
  return match ? match[0] : null;
}

export function extractTailscaleEnableUrl(text: string) {
  const match = text.match(/https:\/\/login\.tailscale\.com\/[^\s"']+/);
  return match ? match[0] : null;
}

export function extractTailscaleFunnelUrl(text: string) {
  const match = text.match(/https:\/\/[a-z0-9-]+\.[a-z0-9.-]+\.ts\.net\b[^\s"']*/i);
  if (!match) return null;
  return match[0].replace(/\/$/, "");
}

async function getDefaultHostname() {
  try {
    const machineId = await getConsistentMachineId();
    const normalized = `omniroute-${machineId.slice(0, 8)}`.replace(/[^a-zA-Z0-9-]/g, "-");
    return normalized.toLowerCase();
  } catch {
    const hostname = os
      .hostname()
      .replace(/[^a-zA-Z0-9-]/g, "-")
      .toLowerCase();
    return hostname || "omniroute";
  }
}

function getLastError(state: PersistedTailscaleState) {
  return typeof state.lastError === "string" && state.lastError.trim() ? state.lastError : null;
}

async function hasBrew() {
  if (getCurrentPlatform() !== "darwin") return false;
  try {
    await execFileAsync("which", ["brew"], {
      timeout: 3000,
      windowsHide: true,
      env: buildExecEnv(),
    });
    return true;
  } catch {
    return false;
  }
}

async function getLiveTunnelUrl(binaryPath: string | null) {
  const payload = await getLiveStatusPayload(binaryPath);
  return getTailscaleUrlFromStatusPayload(payload);
}

/**
 * Status without any child process (remote callers): binary from the fs-only
 * candidates, tunnel URL / pid / last error from the persisted state. Login and
 * funnel state are not checked, so they report false here.
 */
async function getUnprobedTailscaleCheckStatus(): Promise<TailscaleCheckStatus> {
  const resolution = await resolveBinary({ allowPathLookup: false });
  const state = await readStateFile();
  const tunnelUrl = toNonEmptyString(state.tunnelUrl);
  const pid = await readPidFile();

  return {
    supported: isSupportedPlatform(),
    installed: Boolean(resolution.binaryPath),
    managedInstall: resolution.managedInstall,
    installSource: resolution.installSource,
    binaryPath: resolution.binaryPath,
    loggedIn: false,
    daemonRunning: isProcessAlive(pid || null),
    running: false,
    tunnelUrl,
    apiUrl: getTailscaleApiUrl(tunnelUrl),
    platform: os.platform(),
    brewAvailable: false,
    lastError: getLastError(state),
    pid,
    probed: false,
  };
}

export async function getTailscaleCheckStatus({
  allowLocalProbe = true,
}: TailscaleStatusOptions = {}): Promise<TailscaleCheckStatus> {
  if (!allowLocalProbe) return getUnprobedTailscaleCheckStatus();
  return (await probeTailscale()).check;
}

async function probeTailscale() {
  const resolution = await resolveBinary();
  const [state, statusPayload, portUse, brewAvailable] = await Promise.all([
    readStateFile(),
    getLiveStatusPayload(resolution.binaryPath),
    getFunnelPortUse(resolution.binaryPath),
    hasBrew(),
  ]);

  const liveTunnelUrl = getTailscaleUrlFromStatusPayload(statusPayload);
  const storedTunnelUrl = toNonEmptyString(state.tunnelUrl);
  const tunnelUrl = liveTunnelUrl || storedTunnelUrl;
  const loggedIn = isBackendRunning(statusPayload);
  const daemonRunning = Boolean(statusPayload) || isProcessAlive((await readPidFile()) || null);

  const check: TailscaleCheckStatus = {
    supported: isSupportedPlatform(),
    installed: Boolean(resolution.binaryPath),
    managedInstall: resolution.managedInstall,
    installSource: resolution.installSource,
    binaryPath: resolution.binaryPath,
    loggedIn,
    daemonRunning,
    running: portUse?.ownIsPublic === true,
    tunnelUrl,
    apiUrl: getTailscaleApiUrl(tunnelUrl),
    platform: os.platform(),
    brewAvailable,
    lastError: getLastError(state),
    pid: await readPidFile(),
  };
  return { check, funnelWasRead: portUse !== null };
}

export async function getTailscaleTunnelStatus({
  allowLocalProbe = true,
}: TailscaleStatusOptions = {}): Promise<TailscaleTunnelStatus> {
  const [{ check, funnelWasRead }, settings] = await Promise.all([
    allowLocalProbe
      ? probeTailscale()
      : getUnprobedTailscaleCheckStatus().then((check) => ({ check, funnelWasRead: false })),
    getSettings(),
  ]);
  const storedSettingUrl =
    typeof settings.tailscaleUrl === "string" && settings.tailscaleUrl.trim()
      ? settings.tailscaleUrl
      : null;
  const tunnelUrl = check.tunnelUrl || storedSettingUrl;

  if (!allowLocalProbe) {
    // Nothing was checked live, so the funnel state is the operator's persisted intent
    // (enableTailscaleTunnel sets tailscaleEnabled + the URL; disable clears them) —
    // the same source the probed path already falls back to. The phase never claims
    // not_installed / needs_login, which would require a probe to know.
    const running = settings.tailscaleEnabled === true && Boolean(tunnelUrl);
    let phase: TailscaleTunnelPhase = "stopped";
    if (!check.supported) phase = "unsupported";
    else if (running) phase = "running";
    else if (check.lastError) phase = "error";

    return {
      ...check,
      loggedIn: running,
      running,
      enabled: running,
      tunnelUrl,
      apiUrl: getTailscaleApiUrl(tunnelUrl),
      phase,
    };
  }

  // Only when the live entries cannot be read (e.g. older CLI or socket permission) does
  // settings.tailscaleEnabled, set by enableTailscaleTunnel, decide.
  const funnelActive = funnelWasRead ? check.running : settings.tailscaleEnabled === true;
  const running = check.loggedIn && funnelActive && Boolean(tunnelUrl);
  const enabled = settings.tailscaleEnabled === true && running;

  let phase: TailscaleTunnelPhase = "stopped";
  if (!check.supported) phase = "unsupported";
  else if (!check.installed) phase = "not_installed";
  else if (running) phase = "running";
  else if (check.daemonRunning && !check.loggedIn) phase = "needs_login";
  else if (check.lastError) phase = "error";

  return {
    ...check,
    running,
    enabled,
    tunnelUrl,
    apiUrl: getTailscaleApiUrl(tunnelUrl),
    phase,
  };
}

async function runSudoShell(command: string, password: string) {
  const normalizedPassword = password.trim();
  if (!normalizedPassword) {
    throw new Error("Sudo password required");
  }
  await execFileWithPassword("sudo", ["-S", "sh", "-c", command], normalizedPassword);
}

export async function startTailscaleDaemon({
  sudoPassword,
}: {
  sudoPassword?: string;
} = {}) {
  const resolution = await resolveBinary();
  if (!resolution.binaryPath) {
    throw new Error("Tailscale is not installed");
  }

  // Invalidate socket cache so we re-probe the system socket
  invalidateSocketCache();

  // Check if the system daemon is already running (e.g. via systemd)
  // This is the most common case on servers where tailscale was installed via apt/brew
  if (isSystemDaemonAvailable()) {
    const systemStatus = await getLiveStatusPayload(resolution.binaryPath);
    if (systemStatus) {
      // System daemon is live — no need to start our own
      return { started: false, systemDaemon: true };
    }
  }

  // Check if our custom daemon is already running
  const existingStatus = await getLiveStatusPayload(resolution.binaryPath);
  if (existingStatus) {
    return { started: false };
  }

  if (getCurrentPlatform() === "win32") {
    try {
      await execFileAsync("net", ["start", "Tailscale"], {
        timeout: 10000,
        windowsHide: true,
        env: buildExecEnv(),
      });
    } catch {
      // Ignore service start errors and verify below.
    }

    await sleep(2500);
    if (!(await getLiveStatusPayload(resolution.binaryPath))) {
      throw new Error("Failed to start Tailscale service");
    }

    return { started: true };
  }

  const daemonBinary = await resolveDaemonBinary(resolution.binaryPath);
  if (!daemonBinary) {
    throw new Error("tailscaled binary not found");
  }

  const password = toNonEmptyString(sudoPassword) || getCachedPassword() || "";
  if (!password) {
    throw new Error("Sudo password required to start tailscaled");
  }

  setCachedPassword(password);
  await ensureTailscaleDir();

  // Nothing may come before `nohup` on this line: after `a && b &`, some shells give the PID of
  // the shell that waits for b in `$!`.
  const command = `nohup ${shellEscape(daemonBinary)} --socket=${shellEscape(getTailscaleSocketPath())} --statedir=${shellEscape(getTailscaleDir())} >> ${shellEscape(getLogFilePath())} 2>&1 & echo $! > ${shellEscape(getPidFilePath())}`;

  await runSudoShell(command, password);
  await sleep(3000);

  await updateStateFile(
    await describeStartedDaemon(await readPidFile(), daemonBinary, readMacProcessLine)
  );

  // Re-probe socket after starting
  invalidateSocketCache();

  if (!(await getLiveStatusPayload(resolution.binaryPath))) {
    throw new Error("tailscaled did not become ready");
  }

  await updateStateFile({
    binaryPath: resolution.binaryPath,
    installSource: resolution.installSource,
    lastError: null,
  });

  return { started: true };
}

export async function startTailscaleLogin({
  hostname,
}: {
  hostname?: string;
} = {}): Promise<TailscaleLoginResult> {
  const resolution = await resolveBinary();
  if (!resolution.binaryPath) {
    throw new Error("Tailscale is not installed");
  }

  const currentStatus = await getLiveStatusPayload(resolution.binaryPath);
  if (isBackendRunning(currentStatus)) {
    return { alreadyLoggedIn: true };
  }

  const resolvedHostname = toNonEmptyString(hostname) || (await getDefaultHostname());
  const authKey = toNonEmptyString(process.env.TAILSCALE_AUTHKEY);
  const spawnArgs = await buildTailscaleArgs(...tailscaleUpArgs(resolvedHostname, authKey));

  return new Promise((resolve, reject) => {
    const child = spawn(resolution.binaryPath as string, spawnArgs, {
      detached: true,
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
      env: buildExecEnv(),
    });

    let settled = false;
    let output = "";

    const settle = (callback: () => void) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeoutId);
      callback();
    };

    const handleData = (chunk: Buffer | string) => {
      output += chunk.toString();
      const authUrl = extractTailscaleAuthUrl(output);
      if (authUrl) {
        settle(() => resolve({ authUrl }));
      }
    };

    const timeoutId = setTimeout(() => {
      const authUrl = extractTailscaleAuthUrl(output);
      if (authUrl) {
        settle(() => resolve({ authUrl }));
        return;
      }
      settle(() => reject(new Error("Tailscale login timed out")));
    }, LOGIN_TIMEOUT_MS);

    child.stdout.on("data", handleData);
    child.stderr.on("data", handleData);
    child.on("error", (error) => settle(() => reject(error)));
    child.on("close", async (code) => {
      if (settled) return;

      const authUrl = extractTailscaleAuthUrl(output);
      if (authUrl) {
        settle(() => resolve({ authUrl }));
        return;
      }

      const latestStatus = await getLiveStatusPayload(resolution.binaryPath);
      if (code === 0 || isBackendRunning(latestStatus)) {
        settle(() => resolve({ alreadyLoggedIn: true }));
        return;
      }

      settle(() => reject(new Error(`tailscale up exited with code ${code ?? "unknown"}`)));
    });

    child.unref();
  });
}

/** Runs a CLI command that changes an entry. Reading the port again tells whether it worked. */
async function changeFunnelEntry(binaryPath: string, ...args: string[]): Promise<void> {
  try {
    await execFileAsync(binaryPath, await buildTailscaleArgs(...args), {
      timeout: 5000,
      windowsHide: true,
      env: buildExecEnv(),
    });
  } catch (error) {
    console.warn("[tailscale] could not change the entry on port 443:", error);
  }
}

/** Turns Funnel off for port 443 and keeps its entries, OmniRoute's "/" included. */
function makeFunnelPortPrivate(binaryPath: string, port: number) {
  const target = `http://127.0.0.1:${port}`;
  return changeFunnelEntry(binaryPath, "serve", "--bg", "--https=443", "--set-path=/", target);
}

/** Removes OmniRoute's private entry. False when reading the port again does not confirm it. */
async function removeFunnelEntry(binaryPath: string, port: number): Promise<boolean> {
  await changeFunnelEntry(binaryPath, "serve", "--https=443", "--set-path=/", "off");
  const after = await getFunnelPortUse(binaryPath, [port]);
  return after !== null && after.ownPort === null;
}

/** Closes a Funnel that did not open as expected. Returns null when that is not confirmed. */
async function undoFunnel(binaryPath: string, port: number): Promise<FunnelPortUse | null> {
  await makeFunnelPortPrivate(binaryPath, port);
  const portUse = await getFunnelPortUse(binaryPath, [port]);
  const isPublic = portUse !== null && (portUse.ownIsPublic || portUse.othersArePublic);
  if (!isPublic && !(await readStateFile()).funnelEntryWasPrivate) {
    const isRemoved = await removeFunnelEntry(binaryPath, port);
    await updateStateFile({ funnelEntryToRemove: !isRemoved });
  }
  return isPublic ? null : portUse;
}

/** Reads the port after the command ran. Returns only when OmniRoute's entry alone is public. */
async function confirmFunnel(binaryPath: string, port: number, commandFailed: boolean) {
  const after = await getFunnelPortUse(binaryPath, [port]);
  if (after?.hasOthers && after.ownPort === null) throw new TailscaleFunnelError("port_in_use");

  const isOpen = after !== null && after.ownIsPublic && after.ownPort === port;
  if (!after || after.hasOthers || (isOpen && commandFailed)) {
    const left = await undoFunnel(binaryPath, port);
    if (!left) throw new TailscaleFunnelError("open_unconfirmed");
    throw new TailscaleFunnelError(left.hasOthers ? "port_taken" : "not_opened");
  }
  if (!isOpen && !commandFailed) throw new TailscaleFunnelError("not_opened");
}

export function startTailscaleFunnel(port = getRuntimePorts().apiPort) {
  return inOrder("funnel", () => openFunnel(port));
}

async function openFunnel(port: number): Promise<TailscaleFunnelResult> {
  const resolution = await resolveBinary();
  const { binaryPath } = resolution;
  if (!binaryPath) {
    throw new Error("Tailscale is not installed");
  }

  const before = await getFunnelPortUse(binaryPath, [port]);
  if (!before) throw new TailscaleFunnelError("port_unreadable");
  if (before.hasOthers) throw new TailscaleFunnelError("port_in_use");

  // Write the port down first: if OmniRoute ends halfway, it still knows which entry is its own.
  const state = await readStateFile();
  await updateStateFile({
    funnelPorts: [...new Set([...(state.funnelPorts ?? []), port])],
    funnelEntryWasPrivate: before.ownIsPublic
      ? state.funnelEntryWasPrivate === true
      : before.ownPort !== null && state.funnelEntryToRemove !== true,
  });

  let result: TailscaleFunnelResult;
  try {
    result = await runFunnelCommand(binaryPath, port);
  } catch (error) {
    await confirmFunnel(binaryPath, port, true);
    throw error;
  }
  if ("funnelNotEnabled" in result) return result;

  await confirmFunnel(binaryPath, port, false);
  await updateStateFile({ funnelPorts: [port], funnelEntryToRemove: false });
  return result;
}

async function runFunnelCommand(binaryPath: string, port: number): Promise<TailscaleFunnelResult> {
  const funnelArgs = await buildTailscaleArgs("funnel", "--bg", String(port));

  return new Promise((resolve, reject) => {
    const child = spawn(binaryPath, funnelArgs, {
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
      env: buildExecEnv(),
    });

    let settled = false;
    let output = "";

    const settle = (callback: () => void) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeoutId);
      callback();
    };

    const finalizeFromOutput = async () => {
      const url = extractTailscaleFunnelUrl(output) || (await getLiveTunnelUrl(binaryPath));
      if (url) {
        settle(() => resolve({ tunnelUrl: url }));
        return;
      }

      const enableUrl = extractTailscaleEnableUrl(output);
      if (/funnel is not enabled/i.test(output) || enableUrl) {
        settle(() => resolve({ funnelNotEnabled: true, enableUrl }));
        return;
      }

      settle(() => reject(new Error(output.trim() || "Failed to start Tailscale Funnel")));
    };

    const handleData = (chunk: Buffer | string) => {
      output += chunk.toString();

      const tunnelUrl = extractTailscaleFunnelUrl(output);
      if (tunnelUrl) {
        settle(() => resolve({ tunnelUrl }));
        return;
      }

      const enableUrl = extractTailscaleEnableUrl(output);
      if (/funnel is not enabled/i.test(output) && enableUrl) {
        settle(() => resolve({ funnelNotEnabled: true, enableUrl }));
        // It would wait for the approval and open the Funnel by itself. The caller asks again.
        child.kill();
      }
    };

    const timeoutId = setTimeout(() => {
      child.kill();
      void finalizeFromOutput();
    }, FUNNEL_TIMEOUT_MS);

    child.stdout.on("data", handleData);
    child.stderr.on("data", handleData);
    child.on("error", (error) => settle(() => reject(error)));
    child.on("close", () => {
      void finalizeFromOutput();
    });
  });
}

/** Closes OmniRoute's own entry. Throws unless reading the port again confirms it. */
export function stopTailscaleFunnel() {
  return inOrder("funnel", closeFunnel);
}

async function closeFunnel(): Promise<TailscaleFunnelStop> {
  invalidateSocketCache();
  const { binaryPath } = await resolveBinary();
  if (!binaryPath) {
    // Without the CLI nothing can be read, which only is an answer when no tailscaled runs.
    const mayBeRunning =
      isSystemDaemonAvailable() || (await inspectRecordedDaemon()).state !== "none";
    if (mayBeRunning) throw new TailscaleFunnelError("close_unconfirmed");
    return "closed";
  }

  const before = await getFunnelPortUse(binaryPath);
  if (!before) throw new TailscaleFunnelError("close_unconfirmed");

  const state = await readStateFile();
  const keepsEntry = state.funnelEntryWasPrivate === true;
  let after = before;
  let isLeft = false;
  if (before.ownIsPublic && before.ownPort !== null) {
    if (keepsEntry) await makeFunnelPortPrivate(binaryPath, before.ownPort);
    else await changeFunnelEntry(binaryPath, "funnel", "--https=443", "--set-path=/", "off");
    const read = await getFunnelPortUse(binaryPath);
    if (!read || read.ownIsPublic) throw new TailscaleFunnelError("close_unconfirmed");
    after = read;
  } else if (before.ownPort !== null && state.funnelEntryToRemove === true) {
    isLeft = !(await removeFunnelEntry(binaryPath, before.ownPort));
  }

  await updateStateFile({
    funnelPorts: isLeft ? state.funnelPorts : [],
    funnelEntryWasPrivate: false,
    funnelEntryToRemove: isLeft,
  });
  if (after.othersArePublic) return "open_elsewhere";
  return before.othersArePublic ? "closed_port" : "closed";
}

/** The start time and the command line of a process on macOS. Fixed arguments, no shell. */
async function readMacProcessLine(pid: number): Promise<string> {
  const { stdout } = await execFileAsync(
    "/bin/ps",
    ["-ww", "-o", "lstart=", "-o", "command=", "-p", String(pid)],
    { timeout: 3000, env: { ...process.env, LC_ALL: "C" } }
  );
  return stdout;
}

/** Looks at the tailscaled OmniRoute wrote down. `none`: there is no such process. */
async function inspectRecordedDaemon(): Promise<{
  pid: number | null;
  state: "none" | "ours" | "unverified";
}> {
  // On Windows Tailscale is one service for the whole machine, never OmniRoute's own.
  if (getCurrentPlatform() === "win32") return { pid: null, state: "none" };
  const [pid, record] = await Promise.all([readPidFile(), readStateFile()]);
  if (!isProcessAlive(pid) && !isProcessAlive(record.daemonPid)) return { pid, state: "none" };
  const options = [`--socket=${getTailscaleSocketPath()}`, `--statedir=${getTailscaleDir()}`];
  const isOurs =
    pid !== null &&
    pid === record.daemonPid &&
    isRecordedDaemon(await readProcess(pid, readMacProcessLine), record, options);
  return { pid, state: isOurs ? "ours" : "unverified" };
}

async function forgetRecordedDaemon() {
  await clearPidFile();
  try {
    await fsPromises.unlink(getTailscaleSocketPath());
  } catch {
    // Ignore missing sockets.
  }
  await updateStateFile({
    daemonPid: null,
    daemonBinary: null,
    daemonStartTime: null,
    daemonCommandLine: null,
  });
  invalidateSocketCache();
}

/** Asks the process to end. Checks who it is again right before every signal. */
async function signalRecordedDaemon(
  pid: number,
  password: string
): Promise<"sent" | "needs_password" | "unverified"> {
  const isStillOurs = async () => {
    const current = await inspectRecordedDaemon();
    return current.state === "ours" && current.pid === pid;
  };

  if (!(await isStillOurs())) return "unverified";
  try {
    process.kill(pid, "SIGTERM");
    return "sent";
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EPERM") return "unverified";
  }

  if (!password) return "needs_password";
  if (!(await isStillOurs())) return "unverified";
  try {
    await execFileWithPassword("sudo", ["-S", "kill", "-TERM", String(pid)], password);
    return "sent";
  } catch {
    return "needs_password";
  }
}

/** Ends the tailscaled that OmniRoute started, unless something else is served through it. */
export async function stopTailscaleDaemon({
  sudoPassword,
}: {
  sudoPassword?: string;
} = {}): Promise<TailscaleDaemonStop> {
  const password = toNonEmptyString(sudoPassword) || getCachedPassword() || "";
  const { pid, state } = await inspectRecordedDaemon();
  if (state === "none" || pid === null) {
    if (pid !== null) await forgetRecordedDaemon();
    return state === "none" ? "not_ours" : "unverified";
  }
  if (state === "unverified") return "unverified";

  const config = await getLiveFunnelPayload((await resolveBinary()).binaryPath);
  if (!config) return "unverified";
  if (servesAnything(config)) return "kept_in_use";

  const signal = await signalRecordedDaemon(pid, password);
  if (signal !== "sent") return signal;
  if (!(await waitForProcessEnd(pid, readMacProcessLine))) return "unverified";

  await forgetRecordedDaemon();
  return "stopped";
}

/** Keeps the reason for the status. A failure to write it must not hide the first error. */
async function recordLastError(error: unknown, fallback: string) {
  const lastError = error instanceof Error ? error.message : fallback;
  await updateStateFile({ lastError }).catch(() => {});
}

export async function enableTailscaleTunnel({
  sudoPassword,
  hostname,
  port,
}: {
  sudoPassword?: string;
  hostname?: string;
  port?: number;
} = {}): Promise<TailscaleEnableResult> {
  const normalizedPassword = toNonEmptyString(sudoPassword) || getCachedPassword() || "";
  if (normalizedPassword) {
    setCachedPassword(normalizedPassword);
  }

  const targetPort = port || getRuntimePorts().apiPort;

  try {
    await startTailscaleDaemon({ sudoPassword: normalizedPassword });

    const resolution = await resolveBinary();
    const currentStatus = await getLiveStatusPayload(resolution.binaryPath);

    if (!isBackendRunning(currentStatus)) {
      const loginResult = await startTailscaleLogin({ hostname });
      if ("authUrl" in loginResult) {
        await updateStateFile({ lastError: null });
        return {
          success: false,
          needsLogin: true,
          authUrl: loginResult.authUrl,
          status: await getTailscaleTunnelStatus(),
        };
      }
    }

    const funnelResult = await startTailscaleFunnel(targetPort);
    if ("funnelNotEnabled" in funnelResult) {
      await updateStateFile({ lastError: null });
      return {
        success: false,
        funnelNotEnabled: true,
        enableUrl: funnelResult.enableUrl,
        status: await getTailscaleTunnelStatus(),
      };
    }

    const tunnelUrl =
      funnelResult.tunnelUrl || (await getLiveTunnelUrl((await resolveBinary()).binaryPath));
    if (!tunnelUrl) {
      throw new Error("Failed to determine the Tailscale Funnel URL");
    }

    await updateSettings({
      tailscaleEnabled: true,
      tailscaleUrl: tunnelUrl,
    });
    await updateStateFile({
      tunnelUrl,
      lastError: null,
    });

    return {
      success: true,
      tunnelUrl,
      apiUrl: getTailscaleApiUrl(tunnelUrl),
      status: await getTailscaleTunnelStatus(),
    };
  } catch (error) {
    await recordLastError(error, "Failed to enable Tailscale Funnel");
    throw error;
  }
}

export async function disableTailscaleTunnel({
  sudoPassword,
}: {
  sudoPassword?: string;
} = {}) {
  const normalizedPassword = toNonEmptyString(sudoPassword) || getCachedPassword() || "";
  if (normalizedPassword) {
    setCachedPassword(normalizedPassword);
  }

  try {
    const funnel = await stopTailscaleFunnel();
    await updateSettings({
      tailscaleEnabled: false,
      tailscaleUrl: "",
    });
    await updateStateFile({
      tunnelUrl: null,
      lastError: null,
    });
    const daemon = await stopTailscaleDaemon({ sudoPassword: normalizedPassword });
    return {
      success: true,
      funnel,
      daemon,
      status: await getTailscaleTunnelStatus(),
    };
  } catch (error) {
    await recordLastError(error, "Failed to disable Tailscale Funnel");
    throw error;
  }
}

function createStreamLogger(onProgress: ((message: string) => void) | undefined) {
  return (chunk: Buffer | string) => {
    const text = chunk.toString();
    const lines = text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    for (const line of lines) {
      onProgress?.(line);
    }
  };
}

/**
 * Creates a private (0700) per-install staging directory for downloaded
 * Tailscale installers. A fixed name in `os.tmpdir()` lets a local attacker
 * pre-create or replace the file between download and privileged installation.
 */
export async function createTailscaleInstallStagingDir(): Promise<string> {
  return fsPromises.mkdtemp(path.join(os.tmpdir(), "omniroute-tailscale-"));
}

async function removeStagingDir(stagingDir: string): Promise<void> {
  await fsPromises.rm(stagingDir, { recursive: true, force: true }).catch(() => {});
}

async function installTailscaleMac(password: string, onProgress?: (message: string) => void) {
  if (await hasBrew()) {
    await new Promise<void>((resolve, reject) => {
      const child = spawn("brew", ["install", "tailscale"], {
        windowsHide: true,
        stdio: ["ignore", "pipe", "pipe"],
        env: buildExecEnv(),
      });
      const log = createStreamLogger(onProgress);
      child.stdout.on("data", log);
      child.stderr.on("data", log);
      child.on("close", (code) => {
        if (code === 0) resolve();
        else reject(new Error(`brew install failed with code ${code}`));
      });
      child.on("error", reject);
    });
    return;
  }

  if (!password.trim()) {
    throw new Error("Sudo password required to install Tailscale");
  }

  const pkgUrl = "https://pkgs.tailscale.com/stable/tailscale-latest.pkg";
  const stagingDir = await createTailscaleInstallStagingDir();
  const pkgPath = path.join(stagingDir, "tailscale.pkg");

  try {
    await new Promise<void>((resolve, reject) => {
      const child = spawn("curl", ["-fL", "--progress-bar", pkgUrl, "-o", pkgPath], {
        windowsHide: true,
        stdio: ["ignore", "pipe", "pipe"],
        env: buildExecEnv(),
      });
      child.stderr.on("data", createStreamLogger(onProgress));
      child.on("close", (code) => {
        if (code === 0) resolve();
        else reject(new Error("Failed to download the Tailscale package"));
      });
      child.on("error", reject);
    });

    await new Promise<void>((resolve, reject) => {
      const child = spawn("sudo", ["-S", "installer", "-pkg", pkgPath, "-target", "/"], {
        windowsHide: true,
        stdio: ["pipe", "pipe", "pipe"],
        env: buildExecEnv(),
      });
      const log = createStreamLogger(onProgress);
      let stderr = "";
      child.stdin.write(`${password}\n`);
      child.stdin.end();
      child.stdout.on("data", log);
      child.stderr.on("data", (chunk) => {
        stderr += chunk.toString();
        log(chunk);
      });
      child.on("close", (code) => {
        if (code === 0) resolve();
        else reject(new Error(stderr.trim() || `installer exited with code ${code}`));
      });
      child.on("error", reject);
    });
  } finally {
    await removeStagingDir(stagingDir);
  }
}

async function installTailscaleLinux(password: string, onProgress?: (message: string) => void) {
  if (!password.trim()) {
    throw new Error("Sudo password required to install Tailscale");
  }

  await new Promise<void>((resolve, reject) => {
    const curlChild = spawn("curl", ["-fsSL", "https://tailscale.com/install.sh"], {
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
      env: buildExecEnv(),
    });

    let scriptContent = "";
    let downloadError = "";

    curlChild.stdout.on("data", (chunk) => {
      scriptContent += chunk.toString();
    });
    curlChild.stderr.on("data", (chunk) => {
      downloadError += chunk.toString();
      createStreamLogger(onProgress)(chunk);
    });

    curlChild.on("close", (code) => {
      if (code !== 0) {
        reject(new Error(downloadError.trim() || "Failed to download the Tailscale installer"));
        return;
      }

      const child = spawn("sudo", ["-S", "sh"], {
        windowsHide: true,
        stdio: ["pipe", "pipe", "pipe"],
        env: buildExecEnv(),
      });

      let stderr = "";
      const log = createStreamLogger(onProgress);
      child.stdin.write(`${password}\n`);
      child.stdin.write(scriptContent);
      child.stdin.end();
      child.stdout.on("data", log);
      child.stderr.on("data", (chunk) => {
        stderr += chunk.toString();
        log(chunk);
      });
      child.on("close", (installCode) => {
        if (installCode === 0) resolve();
        else reject(new Error(stderr.trim() || `install.sh exited with code ${installCode}`));
      });
      child.on("error", reject);
    });

    curlChild.on("error", reject);
  });
}

export function buildWindowsTailscaleInstallCommand(msiPath: string): string {
  const escapedMsiPath = msiPath.replace(/'/g, "''");
  return `Start-Process msiexec -ArgumentList '/i','${escapedMsiPath}','TS_NOLAUNCH=true','/quiet','/norestart' -Verb RunAs -Wait`;
}

async function installTailscaleWindows(onProgress?: (message: string) => void) {
  const msiUrl = "https://pkgs.tailscale.com/stable/tailscale-setup-latest-amd64.msi";
  const stagingDir = await createTailscaleInstallStagingDir();
  const msiPath = path.join(stagingDir, "tailscale-setup.msi");

  try {
    await new Promise<void>((resolve, reject) => {
      const child = spawn("curl.exe", ["-L", "-#", "-o", msiPath, msiUrl], {
        windowsHide: true,
        stdio: ["ignore", "pipe", "pipe"],
        env: buildExecEnv(),
      });
      child.stderr.on("data", createStreamLogger(onProgress));
      child.on("close", (code) => {
        if (code === 0) resolve();
        else reject(new Error("Failed to download the Tailscale installer"));
      });
      child.on("error", reject);
    });

    await new Promise<void>((resolve, reject) => {
      const child = spawn(
        "powershell",
        ["-NoProfile", "-NonInteractive", "-Command", buildWindowsTailscaleInstallCommand(msiPath)],
        {
          windowsHide: true,
          stdio: ["ignore", "pipe", "pipe"],
          env: buildExecEnv(),
        }
      );
      const log = createStreamLogger(onProgress);
      child.stdout.on("data", log);
      child.stderr.on("data", log);
      child.on("close", (code) => {
        if (code === 0) resolve();
        else reject(new Error(`msiexec exited with code ${code}`));
      });
      child.on("error", reject);
    });
  } finally {
    await removeStagingDir(stagingDir);
  }
}

export async function installTailscale({
  sudoPassword,
  onProgress,
}: {
  sudoPassword?: string;
  onProgress?: (message: string) => void;
} = {}) {
  if (!isSupportedPlatform()) {
    throw new Error(`Unsupported platform for Tailscale install: ${os.platform()}`);
  }

  const password = toNonEmptyString(sudoPassword) || getCachedPassword() || "";
  if (password) {
    setCachedPassword(password);
  }

  onProgress?.("Checking existing Tailscale installation...");
  const existingBinary = await resolveBinary();
  if (existingBinary.binaryPath) {
    onProgress?.("Tailscale is already installed.");
  } else if (getCurrentPlatform() === "win32") {
    onProgress?.("Downloading and installing Tailscale for Windows...");
    await installTailscaleWindows(onProgress);
  } else if (getCurrentPlatform() === "darwin") {
    onProgress?.("Installing Tailscale on macOS...");
    await installTailscaleMac(password, onProgress);
  } else if (getCurrentPlatform() === "linux") {
    onProgress?.("Installing Tailscale on Linux...");
    await installTailscaleLinux(password, onProgress);
  }

  try {
    onProgress?.("Ensuring the Tailscale daemon is available...");
    await startTailscaleDaemon({ sudoPassword: password });
  } catch (error) {
    onProgress?.(
      `Install completed, but the daemon still needs manual attention: ${
        error instanceof Error ? error.message : String(error)
      }`
    );
  }

  const status = await getTailscaleTunnelStatus();
  await updateStateFile({
    binaryPath: status.binaryPath,
    installSource: status.installSource,
    lastError: null,
    installedAt: new Date().toISOString(),
  });

  return status;
}
