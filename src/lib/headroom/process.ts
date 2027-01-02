/**
 * Local headroom-proxy lifecycle management.
 *
 * Ported from upstream 9router @ b55cf36d (Cursor / decolua).
 *
 * Spawns the local `headroom proxy --port <port>` as a detached process,
 * tracks its PID in `<DATA_DIR>/headroom/proxy.pid`, and exposes start/stop/
 * status helpers. Only invoked behind the LOCAL_ONLY route-guard tier
 * (Hard Rules #15 + #17): a tunneled JWT cannot reach the start/stop routes.
 */

import fs from "node:fs";
import path from "node:path";
import { execFile, spawn, type ChildProcess } from "node:child_process";
import { promisify } from "node:util";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";
import { DATA_DIR } from "@/lib/db/core";
import { resolvePortPid } from "@/lib/services/portProbe";
import { DEFAULT_HEADROOM_PORT, findHeadroomBinary, probeProxyRunning } from "./detect";
import { readProxyIdentity, type ExecFileAsync } from "./proxyIdentity";

const execFileAsync: ExecFileAsync = promisify(execFile);

const HEADROOM_DIR = path.join(DATA_DIR ?? ".", "headroom");
const PID_FILE = path.join(HEADROOM_DIR, "proxy.pid");
const LOG_FILE = path.join(HEADROOM_DIR, "proxy.log");
const STARTUP_TIMEOUT_MS = 8000;
const STOP_GRACE_MS = 2000;
const EXIT_POLL_MS = 50;
const LISTENER_LOOKUP_TIMEOUT_MS = 5000;

type ManagedProxy = { pid: number; port: number } & ({ child: ChildProcess } | { command: string });
let spawnedProxy: Extract<ManagedProxy, { child: ChildProcess }> | null = null;
let lifecycleQueue = Promise.resolve();

export type StartResult =
  | { pid: number; alreadyRunning: boolean }
  | { running: true; external: true; alreadyRunning: true };

/** A healthy proxy at the configured URL that this process does not manage (base #42822c4b). */
const EXTERNAL_PROXY: StartResult = { running: true, external: true, alreadyRunning: true };

export interface StopResult {
  stopped: boolean;
  pid?: number;
  reason?: string;
}

export class HeadroomError extends Error {
  code: string;
  constructor(message: string, code: string) {
    super(message);
    this.code = code;
  }
}

function ensureDir(): void {
  if (!fs.existsSync(HEADROOM_DIR)) fs.mkdirSync(HEADROOM_DIR, { recursive: true });
}

function readPid(): number | null {
  try {
    if (!fs.existsSync(PID_FILE)) return null;
    const raw = fs.readFileSync(PID_FILE, "utf8").trim();
    const pid = Number(raw);
    return Number.isSafeInteger(pid) && pid > 1 ? pid : null;
  } catch {
    return null;
  }
}

function writePid(pid: number): void {
  ensureDir();
  fs.writeFileSync(PID_FILE, String(pid));
}

function clearPid(pid: number): void {
  try {
    if (readPid() === pid) fs.unlinkSync(PID_FILE);
  } catch {
    // ignore
  }
}

function hasProcessErrorCode(error: unknown, code: "EPERM" | "ESRCH"): boolean {
  return typeof error === "object" && error !== null && "code" in error && error.code === code;
}

export function isPidAlive(pid: number | null | undefined): boolean {
  if (typeof pid !== "number" || !Number.isSafeInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (error: unknown) {
    return hasProcessErrorCode(error, "EPERM");
  }
}

async function trackedProxy(): Promise<ManagedProxy | null> {
  if (spawnedProxy && !hasExited(spawnedProxy)) return spawnedProxy;
  const pid = readPid();
  return pid ? identifiedProxy(pid) : null;
}

async function identifiedProxy(pid: number, port?: number): Promise<ManagedProxy | null> {
  const identity = await readProxyIdentity(pid, execFileAsync);
  if (!identity || (port !== undefined && port !== identity.port)) return null;
  return { pid, ...identity };
}

async function proxyForPort(port?: number, discoverListener = true): Promise<ManagedProxy | null> {
  const tracked = await trackedProxy();
  if (port === undefined || tracked?.port === port) return tracked;
  if (!discoverListener) return null;
  const listenerPid = await resolvePortPid(port, LISTENER_LOOKUP_TIMEOUT_MS);
  return listenerPid ? identifiedProxy(listenerPid, port) : null;
}

export async function getManagedPid(
  port?: number,
  discoverListener = true
): Promise<number | null> {
  return (await proxyForPort(port, discoverListener))?.pid ?? null;
}

function withLifecycleLock<T>(operation: () => Promise<T>): Promise<T> {
  const result = lifecycleQueue.then(operation);
  lifecycleQueue = result.then(
    () => undefined,
    () => undefined
  );
  return result;
}

function safePort(port = DEFAULT_HEADROOM_PORT): number {
  return Number.isInteger(port) && port > 0 && port <= 65535 ? port : DEFAULT_HEADROOM_PORT;
}

/** The Headroom proxy already listening on `port`; throws when another process holds it. */
async function adoptListener(port: number): Promise<StartResult | null> {
  const listenerPid = await resolvePortPid(port, LISTENER_LOOKUP_TIMEOUT_MS);
  if (!listenerPid) return null;
  const existing = await identifiedProxy(listenerPid, port);
  if (existing) return { pid: existing.pid, alreadyRunning: true };
  if (isPidAlive(listenerPid)) {
    throw new HeadroomError(`Headroom port ${port} is already in use`, "PORT_IN_USE");
  }
  return null;
}

export function startHeadroomProxy(
  opts: { port?: number; url?: string } = {}
): Promise<StartResult> {
  return withLifecycleLock(async () => {
    const port = safePort(opts.port);
    const tracked = await trackedProxy();
    if (tracked?.port === port) return { pid: tracked.pid, alreadyRunning: true };
    if (tracked) {
      throw new HeadroomError(`Headroom is already managed on port ${tracked.port}`, "PORT_IN_USE");
    }

    // A healthy proxy at the configured URL is reused without a CLI lookup or a spawn.
    const healthUrl = opts.url ?? `http://localhost:${port}`;
    if (await probeProxyRunning(healthUrl)) return EXTERNAL_PROXY;

    const binary = findHeadroomBinary();
    if (!binary) throw new HeadroomError("Headroom CLI not installed", "NOT_INSTALLED");

    const existing = await adoptListener(port);
    if (existing) return existing;
    try {
      return await spawnProxy(binary, port);
    } catch (error: unknown) {
      // The spawned child may exit because another proxy won the port meanwhile.
      if (error instanceof HeadroomError && error.code === "EARLY_EXIT") {
        if (await probeProxyRunning(healthUrl)) return EXTERNAL_PROXY;
      }
      throw error;
    }
  });
}

function launchProxy(binary: string, port: number): ChildProcess {
  ensureDir();
  const outFd = fs.openSync(LOG_FILE, "a");
  try {
    return spawn(binary, ["proxy", "--port", String(port)], {
      stdio: ["ignore", outFd, outFd],
      detached: true,
      windowsHide: true,
      env: { ...process.env },
    });
  } finally {
    fs.closeSync(outFd);
  }
}

function waitForStartup(child: ChildProcess): Promise<void> {
  return new Promise((resolve, reject) => {
    const onExit = (code: number | null) => {
      clearTimeout(timer);
      reject(
        new HeadroomError(
          `headroom proxy exited early (code=${code}) — see proxy.log`,
          "EARLY_EXIT"
        )
      );
    };
    const timer = setTimeout(() => {
      child.off("exit", onExit);
      resolve();
    }, STARTUP_TIMEOUT_MS);
    child.once("exit", onExit);
  });
}

async function spawnProxy(binary: string, port: number): Promise<StartResult> {
  const child = launchProxy(binary, port);
  try {
    await once(child, "spawn");
  } catch {
    throw new HeadroomError("Failed to spawn headroom proxy", "SPAWN_FAILED");
  }
  const pid = child.pid;
  if (!pid) throw new HeadroomError("Failed to spawn headroom proxy", "SPAWN_FAILED");

  const proxy = { pid, port, child };
  spawnedProxy = proxy;
  child.once("exit", () => {
    if (spawnedProxy !== proxy) return;
    spawnedProxy = null;
    clearPid(pid);
  });
  child.unref();
  writePid(pid);
  await waitForStartup(child);
  return { pid, alreadyRunning: false };
}

function hasExited(proxy: ManagedProxy): boolean {
  if ("child" in proxy) return proxy.child.exitCode !== null || proxy.child.signalCode !== null;
  return !isPidAlive(proxy.pid);
}

async function waitForExit(proxy: ManagedProxy): Promise<boolean> {
  const deadline = Date.now() + STOP_GRACE_MS;
  while (!hasExited(proxy) && Date.now() < deadline) await delay(EXIT_POLL_MS);
  return hasExited(proxy);
}

async function signalProxy(proxy: ManagedProxy, signal: NodeJS.Signals): Promise<void> {
  if (hasExited(proxy)) return;
  if ("command" in proxy) {
    const current = await readProxyIdentity(proxy.pid, execFileAsync);
    if (hasExited(proxy)) return;
    if (current?.command !== proxy.command) {
      throw new HeadroomError("Headroom process identity changed during shutdown", "STOP_FAILED");
    }
  }
  try {
    process.kill(proxy.pid, signal);
  } catch (error: unknown) {
    if (!hasProcessErrorCode(error, "ESRCH")) {
      throw new HeadroomError("Failed to signal the Headroom proxy", "STOP_FAILED");
    }
  }
}

export function stopHeadroomProxy(opts: { port?: number } = {}): Promise<StopResult> {
  return withLifecycleLock(async () => {
    const proxy = await proxyForPort(opts.port);
    if (!proxy) return { stopped: false, reason: "not_running" };

    await signalProxy(proxy, "SIGTERM");
    if (!(await waitForExit(proxy))) {
      await signalProxy(proxy, "SIGKILL");
      if (!(await waitForExit(proxy))) {
        throw new HeadroomError("Headroom proxy did not exit after shutdown", "STOP_FAILED");
      }
    }
    clearPid(proxy.pid);
    return { stopped: true, pid: proxy.pid };
  });
}
