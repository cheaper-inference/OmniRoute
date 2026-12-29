import { test, type TestContext } from "node:test";
import assert from "node:assert/strict";
import { ChildProcess } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { PassThrough } from "node:stream";
import { ANTIGRAVITY_GO_TLS_FLAG } from "../../open-sse/utils/antigravityGoTlsClient.ts";
import {
  antigravityGoTlsPackagePath,
  resolveAntigravityGoBinaryPath,
  startAntigravityGoTlsAtBoot,
  stopAntigravityGoBridgeForTest,
} from "../../open-sse/utils/antigravityGoTlsStartup.ts";

const FEATURE_FLAG_RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");

function enableGoTls(t: TestContext): void {
  const store = globalThis as Record<symbol, unknown>;
  const previous = store[FEATURE_FLAG_RESOLVER_KEY];
  store[FEATURE_FLAG_RESOLVER_KEY] = (key: string) => key === ANTIGRAVITY_GO_TLS_FLAG;
  t.after(() => {
    if (previous === undefined) delete store[FEATURE_FLAG_RESOLVER_KEY];
    else store[FEATURE_FLAG_RESOLVER_KEY] = previous;
  });
}

test("boot ignores binaries outside the app root, including symlink targets", async (t) => {
  const root = mkdtempSync(path.join(os.tmpdir(), "agy-go-bin-"));
  const appRoot = path.join(root, "app");
  const workDir = path.join(root, "work");
  const planted = antigravityGoTlsPackagePath(root);
  const packaged = antigravityGoTlsPackagePath(appRoot);
  mkdirSync(workDir);
  mkdirSync(path.dirname(planted), { recursive: true });
  mkdirSync(path.dirname(packaged), { recursive: true });
  writeFileSync(planted, "", { mode: 0o755 });

  const originalDir = process.cwd();
  const originalEntry = process.argv[1];
  const originalConfig = process.env.__NEXT_PRIVATE_STANDALONE_CONFIG;
  t.after(async () => {
    process.chdir(originalDir);
    process.argv[1] = originalEntry;
    if (originalConfig === undefined) delete process.env.__NEXT_PRIVATE_STANDALONE_CONFIG;
    else process.env.__NEXT_PRIVATE_STANDALONE_CONFIG = originalConfig;
    await stopAntigravityGoBridgeForTest();
    rmSync(root, { recursive: true, force: true });
  });
  process.chdir(workDir);
  const serverEntry = path.join(appRoot, "server.js");
  writeFileSync(serverEntry, "");
  process.argv[1] = serverEntry;
  process.env.__NEXT_PRIVATE_STANDALONE_CONFIG = "{}";

  let launches = 0;
  const launch = () => {
    launches++;
    throw new Error("unexpected sidecar launch");
  };

  // A fresh app path exercises the realpath check independently of a cached miss.
  const linkedAppRoot = path.join(root, "linked-app");
  const linked = antigravityGoTlsPackagePath(linkedAppRoot);
  mkdirSync(path.dirname(linked), { recursive: true });
  if (process.platform !== "win32") symlinkSync(planted, linked);
  else mkdirSync(linked);

  enableGoTls(t);
  await startAntigravityGoTlsAtBoot(undefined, launch);
  await startAntigravityGoTlsAtBoot(linkedAppRoot, launch);
  assert.equal(launches, 0);

  assert.equal(resolveAntigravityGoBinaryPath(), null);
  assert.equal(resolveAntigravityGoBinaryPath(linkedAppRoot), null);

  writeFileSync(packaged, "");
  assert.equal(resolveAntigravityGoBinaryPath(appRoot), null, "cache the missing binary");
});

test("launches the sidecar with only PATH and certificate settings", async (t) => {
  const root = mkdtempSync(path.join(os.tmpdir(), "agy-go-env-"));
  const binary = antigravityGoTlsPackagePath(root);
  mkdirSync(path.dirname(binary), { recursive: true });
  writeFileSync(binary, "");
  t.after(async () => {
    await stopAntigravityGoBridgeForTest();
    rmSync(root, { recursive: true, force: true });
  });
  enableGoTls(t);

  const allowed = {
    PATH: "/fixture/bin",
    SSL_CERT_FILE: "/fixture/ca.pem",
    SSL_CERT_DIR: "/fixture/ca",
  };
  const systemRoot = "C:\\FixtureWindows";
  const env = { ...allowed, SystemRoot: systemRoot, JWT_SECRET: "fixture-value" };
  for (const [key, value] of Object.entries(env)) {
    const previous = process.env[key];
    process.env[key] = value;
    t.after(() => {
      if (previous === undefined) delete process.env[key];
      else process.env[key] = previous;
    });
  }

  let childEnv: NodeJS.ProcessEnv | undefined;
  const stdin = new PassThrough();
  const stdout = new PassThrough();
  const child = Object.assign(new ChildProcess(), { stdin, stdout, stderr: null });
  stdin.once("data", () => stdout.end());
  child.kill = () => true;

  await startAntigravityGoTlsAtBoot(
    root,
    (_binary: string, _args?: string[], options?: { env?: NodeJS.ProcessEnv }) => {
      childEnv = options?.env;
      return child;
    }
  );

  assert.deepEqual(
    childEnv,
    process.platform === "win32" ? { ...allowed, SystemRoot: systemRoot } : allowed
  );
});
