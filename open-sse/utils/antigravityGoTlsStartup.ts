import { spawn, type ChildProcessByStdio } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { createInterface } from "node:readline";
import type { Readable, Writable } from "node:stream";
import { z } from "zod";

import {
  ANTIGRAVITY_GO_TLS_FLAG,
  publishAntigravityGoBridgeEndpoint,
} from "./antigravityGoTlsClient.ts";
import { isRegisteredFeatureFlagEnabled } from "./registeredFeatureFlag.ts";

type SidecarProcess = ChildProcessByStdio<Writable, Readable, null>;
const readySchema = z.object({ port: z.number().int().min(1).max(65535) });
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

function spawnSidecar(binaryPath: string): SidecarProcess {
  return spawn(binaryPath, [], { stdio: ["pipe", "pipe", "ignore"], windowsHide: true });
}

async function openSidecar(binaryPath: string, launch: typeof spawnSidecar): Promise<void> {
  const token = randomBytes(24).toString("hex");
  const child = launch(binaryPath);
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
  appRoot: string,
  launch = spawnSidecar
): Promise<void> {
  if (!isRegisteredFeatureFlagEnabled(ANTIGRAVITY_GO_TLS_FLAG)) return;
  const binaryPath = antigravityGoTlsPackagePath(appRoot);
  if (!existsSync(binaryPath)) return;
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
