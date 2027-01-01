import {
  spawn,
  type ChildProcessByStdio,
  type SpawnOptionsWithStdioTuple,
} from "node:child_process";
import { randomBytes } from "node:crypto";
import { realpathSync, statSync } from "node:fs";
import { basename, dirname, isAbsolute, join, relative, sep } from "node:path";
import { createInterface } from "node:readline";
import type { Readable, Writable } from "node:stream";
import { z } from "zod";

import {
  ANTIGRAVITY_GO_TLS_FLAG,
  publishAntigravityGoBridgeEndpoint,
} from "./antigravityGoTlsClient.ts";
import { isRegisteredFeatureFlagEnabled } from "./registeredFeatureFlag.ts";

type SidecarProcess = ChildProcessByStdio<Writable, Readable, null>;
type LaunchSidecar = (
  binaryPath: string,
  args: string[],
  options: SpawnOptionsWithStdioTuple<"pipe", "pipe", "ignore">
) => SidecarProcess;
const SIDECAR_ENV_KEYS = ["PATH", "SSL_CERT_FILE", "SSL_CERT_DIR"];
const readySchema = z.object({ port: z.number().int().min(1).max(65535) });
const APP_ROOT_KEY = Symbol.for("omniroute.appRoot");
const resolvedBinaryPaths = new Map<string, string | null>();
let starting: Promise<void> | undefined;
let sidecar: SidecarProcess | undefined;

export function antigravityGoTlsPackagePath(appRoot: string): string {
  return join(
    appRoot,
    "open-sse",
    "native",
    "antigravity-go-tls",
    "build",
    process.platform === "win32" ? "antigravity-go-tls.exe" : "antigravity-go-tls"
  );
}

function getAppRoot(): string | undefined {
  const configuredRoot = (globalThis as { [APP_ROOT_KEY]?: string })[APP_ROOT_KEY];
  if (configuredRoot) return configuredRoot;

  // Standalone Next embeds its config and skips next.config.mjs at runtime.
  const entry = process.argv[1];
  if (!process.env.__NEXT_PRIVATE_STANDALONE_CONFIG || !entry || !isAbsolute(entry)) return;
  try {
    const server = realpathSync(entry);
    if (["server.js", "server-ws.mjs"].includes(basename(server))) return dirname(server);
  } catch {
    // Missing entry point: leave the optional sidecar disabled.
  }
}

function findPackagedBinary(appRoot: string): string | null {
  try {
    const root = realpathSync(appRoot);
    const binary = realpathSync(antigravityGoTlsPackagePath(root));
    const fromRoot = relative(root, binary);
    if (fromRoot === ".." || fromRoot.startsWith(`..${sep}`) || isAbsolute(fromRoot)) return null;
    return statSync(binary).isFile() ? binary : null;
  } catch {
    return null;
  }
}

export function resolveAntigravityGoBinaryPath(appRoot = getAppRoot()): string | null {
  if (!appRoot || !isAbsolute(appRoot)) return null;
  const cached = resolvedBinaryPaths.get(appRoot);
  if (cached !== undefined) return cached;
  const binary = findPackagedBinary(appRoot);
  resolvedBinaryPaths.set(appRoot, binary);
  return binary;
}

function readPort(line: string): number | undefined {
  try {
    return readySchema.parse(JSON.parse(line)).port;
  } catch {
    return undefined;
  }
}

function waitForReady(child: SidecarProcess, token: string): Promise<number | undefined> {
  return new Promise((resolve) => {
    const lines = createInterface({ input: child.stdout });
    const timer = setTimeout(() => finish(), 5_000);
    function finish(port?: number) {
      clearTimeout(timer);
      lines.removeAllListeners();
      lines.close();
      child.stdout.resume();
      resolve(port);
    }
    lines.once("line", (line) => finish(readPort(line)));
    lines.once("close", () => finish());
    child.once("exit", () => finish());
    child.on("error", () => finish());
    child.stdin.on("error", () => finish());
    child.stdin.write(token + "\n");
  });
}

function sidecarEnvironment(): NodeJS.ProcessEnv {
  const names =
    process.platform === "win32" ? [...SIDECAR_ENV_KEYS, "SystemRoot"] : SIDECAR_ENV_KEYS;
  const env: NodeJS.ProcessEnv = {};
  for (const name of names) {
    const value = process.env[name];
    if (value !== undefined) env[name] = value;
  }
  return env;
}

async function openSidecar(binaryPath: string, launch: LaunchSidecar): Promise<void> {
  const token = randomBytes(24).toString("hex");
  const child = launch(binaryPath, [], {
    env: sidecarEnvironment(),
    stdio: ["pipe", "pipe", "ignore"],
    windowsHide: true,
  });
  const port = await waitForReady(child, token);
  if (!port || child.exitCode !== null || child.signalCode !== null) {
    child.kill();
    return;
  }

  sidecar = child;
  const clearEndpoint = publishAntigravityGoBridgeEndpoint({ port, token });
  child.once("exit", clearEndpoint);
  child.unref();
  (child.stdin as { unref?: () => void }).unref?.();
  (child.stdout as { unref?: () => void }).unref?.();
}

/** Called during server boot. Request code can only read the published endpoint. */
export async function startAntigravityGoTlsAtBoot(
  appRoot?: string,
  launch: LaunchSidecar = spawn
): Promise<void> {
  if (!isRegisteredFeatureFlagEnabled(ANTIGRAVITY_GO_TLS_FLAG)) return;
  const binaryPath = resolveAntigravityGoBinaryPath(appRoot);
  if (!binaryPath) return;
  starting ??= openSidecar(binaryPath, launch).catch(() => {
    console.warn("[AntigravityGoTls] Sidecar startup failed");
  });
  await starting;
}

export async function stopAntigravityGoBridgeForTest(): Promise<void> {
  await starting;
  starting = undefined;
  const child = sidecar;
  sidecar = undefined;
  if (!child || child.exitCode !== null || child.signalCode !== null) return;
  child.ref();
  await new Promise<void>((resolve) => {
    child.once("exit", () => resolve());
    child.kill();
  });
}
