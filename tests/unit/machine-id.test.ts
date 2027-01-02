import test, { type TestContext, type SuiteContext } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import childProcess, { type ExecSyncOptions, type ExecFileSyncOptions } from "node:child_process";
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import { pathToFileURL } from "node:url";

const modulePath = path.join(process.cwd(), "src/shared/utils/machineId.ts");

const originalPlatformDescriptor = Object.getOwnPropertyDescriptor(process, "platform");
const originalSystemRoot = process.env.SystemRoot;
const originalWindir = process.env.windir;
const originalWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
const originalReadFileSync = fs.readFileSync;

function setPlatform(value: NodeJS.Platform) {
  Object.defineProperty(process, "platform", {
    configurable: true,
    value,
  });
}

async function loadMachineIdModule(
  label: string
): Promise<typeof import("../../src/shared/utils/machineId.ts")> {
  return import(`${pathToFileURL(modulePath).href}?case=${label}-${Date.now()}`);
}

test.afterEach((context: TestContext | SuiteContext) => {
  if ("mock" in context) context.mock.restoreAll();

  if (originalPlatformDescriptor) {
    Object.defineProperty(process, "platform", originalPlatformDescriptor);
  }

  if (originalSystemRoot === undefined) {
    delete process.env.SystemRoot;
  } else {
    process.env.SystemRoot = originalSystemRoot;
  }

  if (originalWindir === undefined) {
    delete process.env.windir;
  } else {
    process.env.windir = originalWindir;
  }

  if (originalWindow) Object.defineProperty(globalThis, "window", originalWindow);
  else Reflect.deleteProperty(globalThis, "window");
  syncBuiltinESMExports();
});

test("machineId: reads the Windows MachineGuid via REG.exe when available", async ({
  mock,
}: TestContext) => {
  setPlatform("win32");
  process.env.SystemRoot = "C:\\Windows";

  mock.method(
    fs,
    "existsSync",
    (filePath: fs.PathLike) => filePath === "C:\\Windows\\System32\\REG.exe"
  );
  mock.method(
    childProcess,
    "execFileSync",
    (command: string, args: readonly string[], options: ExecFileSyncOptions) => {
      assert.equal(command, "C:\\Windows\\System32\\REG.exe");
      assert.deepEqual(args, [
        "QUERY",
        "HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Cryptography",
        "/v",
        "MachineGuid",
      ]);
      assert.equal(options.encoding, "utf8");
      return "MachineGuid    REG_SZ    ABCDEF12-3456-7890";
    }
  );
  mock.method(childProcess, "execSync", () => {
    throw new Error("hostname fallback should not run");
  });
  syncBuiltinESMExports();

  const machineId = await loadMachineIdModule("windows-guid");
  assert.equal(await machineId.getRawMachineId(), "abcdef12-3456-7890");
});

test("machineId: falls back to Linux machine-id files before hostname", async ({
  mock,
}: TestContext) => {
  setPlatform("linux");

  mock.method(fs, "existsSync", () => false);
  mock.method(fs, "readFileSync", (...[filePath, encoding]: Parameters<typeof fs.readFileSync>) => {
    if (filePath !== "/etc/machine-id") {
      return originalReadFileSync(filePath, encoding);
    }
    assert.equal(filePath, "/etc/machine-id");
    assert.equal(encoding, "utf8");
    return "LINUX-MACHINE-ID\n";
  });
  mock.method(childProcess, "execSync", () => {
    throw new Error("hostname fallback should not run");
  });
  syncBuiltinESMExports();

  const machineId = await loadMachineIdModule("linux-file");
  assert.equal(await machineId.getRawMachineId(), "linux-machine-id");
});

test("machineId: reads the macOS IOPlatformUUID when ioreg is available", async ({
  mock,
}: TestContext) => {
  setPlatform("darwin");

  mock.method(fs, "existsSync", () => false);
  mock.method(childProcess, "execSync", (command: string, options: ExecSyncOptions) => {
    assert.equal(command, "ioreg -rd1 -c IOPlatformExpertDevice");
    assert.equal(options.encoding, "utf8");
    return '"IOPlatformUUID" = "ABCDEF12-3456-7890-ABCD-EF1234567890"\n';
  });
  syncBuiltinESMExports();

  const machineId = await loadMachineIdModule("macos-ioreg");
  assert.equal(await machineId.getRawMachineId(), "abcdef12-3456-7890-abcd-ef1234567890");
});

test("machineId: hashes consistently by salt and reports browser/server mode", async ({
  mock,
}: TestContext) => {
  setPlatform("linux");

  mock.method(fs, "existsSync", () => false);
  mock.method(childProcess, "execSync", (command: string, options: ExecSyncOptions) => {
    assert.equal(command, "hostname");
    assert.equal(options.encoding, "utf8");
    return "worker-host\n";
  });
  syncBuiltinESMExports();

  const machineId = await loadMachineIdModule("hostname-fallback");
  const first = await machineId.getConsistentMachineId("salt-a");
  const second = await machineId.getConsistentMachineId("salt-a");
  const third = await machineId.getConsistentMachineId("salt-b");

  assert.equal(
    await machineId.getConsistentMachineId(null),
    await machineId.getConsistentMachineId()
  );
  assert.equal(first.length, 16);
  assert.equal(first, second);
  assert.notEqual(first, third);
  assert.equal(machineId.isBrowser(), false);

  Object.defineProperty(globalThis, "window", { value: {}, configurable: true });
  assert.equal(machineId.isBrowser(), true);
});

test("machineId: falls back to the last available identifier when shell strategies fail", async ({
  mock,
}: TestContext) => {
  setPlatform("freebsd");

  mock.method(fs, "existsSync", () => false);
  mock.method(childProcess, "execFileSync", () => {
    throw new Error("REG.exe unavailable");
  });
  mock.method(childProcess, "execSync", () => {
    throw new Error("hostname unavailable");
  });
  syncBuiltinESMExports();

  const machineId = await loadMachineIdModule("unknown-fallback");
  const rawMachineId = await machineId.getRawMachineId();

  assert.equal(typeof rawMachineId, "string");
  assert.ok(rawMachineId.length > 0);
});
