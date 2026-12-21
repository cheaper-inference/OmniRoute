import { test } from "node:test";
import assert from "node:assert/strict";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import {
  buildAntigravityGoTlsNative,
  resolveAntigravityGoTlsPaths,
  stageAntigravityGoTlsBinary,
} from "../../scripts/build/build-antigravity-go-tls.mjs";
import {
  APP_STAGING_ALLOWED_EXACT_PATHS,
  PACK_ARTIFACT_ROOT_ALLOWED_EXACT_PATHS,
} from "../../scripts/build/pack-artifact-policy.ts";
import { NATIVE_ASSET_ENTRIES } from "../../scripts/build/assembleStandalone.mjs";

const ROOT = "/repo";
const { nativeDir, outputPath: linuxOut } = resolveAntigravityGoTlsPaths(ROOT, "linux");
const { outputPath: winOut } = resolveAntigravityGoTlsPaths(ROOT, "win32");
const GO_MOD = path.join(nativeDir, "go.mod");
const MAIN_GO = path.join(nativeDir, "main.go");
const fakeBuildFs = { mkdir: () => {}, remove: () => {} };

test("resolveAntigravityGoTlsPaths uses .exe only on win32", () => {
  assert.ok(winOut.endsWith(`${path.sep}build${path.sep}antigravity-go-tls.exe`));
  assert.ok(linuxOut.endsWith(`${path.sep}build${path.sep}antigravity-go-tls`));
});

test("skips gracefully when Go sources are absent", () => {
  let ran = false;
  const res = buildAntigravityGoTlsNative(ROOT, {
    ...fakeBuildFs,
    platform: "linux",
    goBinary: "/usr/bin/go",
    run: () => {
      ran = true;
    },
    exists: (p) => p !== GO_MOD,
  });
  assert.equal(res.built, false);
  assert.match(res.reason ?? "", /sources absent|go\.mod/i);
  assert.equal(ran, false);
});

test("skips gracefully when Go toolchain is unavailable", () => {
  let ran = false;
  const res = buildAntigravityGoTlsNative(ROOT, {
    ...fakeBuildFs,
    platform: "linux",
    goBinary: null,
    run: () => {
      ran = true;
    },
    exists: (p) => p === GO_MOD || p === MAIN_GO,
  });
  assert.equal(res.built, false);
  assert.match(res.reason ?? "", /go toolchain/i);
  assert.equal(ran, false);
});

test("empties the entire previous build directory when Go is unavailable", (t) => {
  const dir = mkdtempSync(path.join(tmpdir(), "antigravity-go-stale-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const { nativeDir, outputPath } = resolveAntigravityGoTlsPaths(dir, "linux");
  const buildDir = path.dirname(outputPath);
  mkdirSync(buildDir, { recursive: true });
  writeFileSync(path.join(nativeDir, "go.mod"), "");
  writeFileSync(path.join(nativeDir, "main.go"), "");
  writeFileSync(outputPath, "old Unix binary");
  writeFileSync(`${outputPath}.exe`, "old Windows binary");
  mkdirSync(path.join(buildDir, "old-bundle"));

  const result = buildAntigravityGoTlsNative(dir, {
    arch: "x64",
    goBinary: null,
    platform: "linux",
  });

  assert.equal(result.built, false);
  assert.match(result.reason ?? "", /go toolchain/i);
  assert.deepEqual(readdirSync(buildDir), []);
});

test("builds Go sidecar with fixed argv array and no shell interpolation", () => {
  const calls: Array<{ cmd: string; args: string[]; cwd: string }> = [];
  const mkdirCalls: string[] = [];
  let outputExists = true;
  const res = buildAntigravityGoTlsNative(ROOT, {
    platform: "linux",
    arch: "x64",
    goBinary: "/usr/local/go/bin/go",
    mkdir: (dir) => mkdirCalls.push(dir),
    remove: (dir) => {
      assert.equal(dir, path.dirname(linuxOut));
      outputExists = false;
    },
    run: (cmd, args, cwd, env) => {
      assert.equal(outputExists, false, "old sidecar must be gone before Go starts");
      assert.equal(env.GOTOOLCHAIN, "local");
      assert.equal(env.GOFLAGS, "-mod=readonly");
      assert.equal(env.GOPROXY, "off");
      assert.equal(env.GOWORK, "off");
      assert.equal(env.CGO_ENABLED, "0");
      assert.equal(env.GOOS, "linux");
      assert.equal(env.GOARCH, "amd64");
      calls.push({ cmd, args, cwd });
      outputExists = true;
    },
    exists: (p) => p === GO_MOD || p === MAIN_GO || (p === linuxOut && outputExists),
  });
  assert.equal(res.built, true);
  assert.equal(res.outputPath, linuxOut);
  assert.deepEqual(mkdirCalls, [path.dirname(linuxOut)]);
  assert.deepEqual(calls, [
    {
      cmd: "/usr/local/go/bin/go",
      args: ["build", "-trimpath", "-buildvcs=false", "-ldflags=-s -w", "-o", linuxOut, "."],
      cwd: nativeDir,
    },
  ]);
});

test("go build failure is non-fatal (built: false with reason)", () => {
  const res = buildAntigravityGoTlsNative(ROOT, {
    ...fakeBuildFs,
    platform: "win32",
    goBinary: "go",
    run: () => {
      throw new Error("exit status 2");
    },
    exists: (p) => p === GO_MOD || p === MAIN_GO,
  });
  assert.equal(res.built, false);
  assert.match(res.reason ?? "", /go build failed/i);
});

test("reports built: false when go build finishes without output binary", () => {
  const res = buildAntigravityGoTlsNative(ROOT, {
    ...fakeBuildFs,
    platform: "linux",
    goBinary: "go",
    run: () => {},
    exists: (p) => p === GO_MOD || p === MAIN_GO,
  });
  assert.equal(res.built, false);
  assert.match(res.reason ?? "", /produced no sidecar binary/i);
});

test("packaging allows the staged sidecar without copying it from the checkout", () => {
  assert.ok(
    APP_STAGING_ALLOWED_EXACT_PATHS.includes(
      "open-sse/native/antigravity-go-tls/build/antigravity-go-tls"
    )
  );
  assert.ok(
    APP_STAGING_ALLOWED_EXACT_PATHS.includes(
      "open-sse/native/antigravity-go-tls/build/antigravity-go-tls.exe"
    )
  );
  assert.ok(
    PACK_ARTIFACT_ROOT_ALLOWED_EXACT_PATHS.includes("scripts/build/build-antigravity-go-tls.mjs")
  );
  assert.ok(
    !NATIVE_ASSET_ENTRIES.some(
      (entry) =>
        entry.src.join("/") === "open-sse/native/antigravity-go-tls/build" &&
        entry.dest.join("/") === "open-sse/native/antigravity-go-tls/build"
    )
  );
  const pkg = JSON.parse(readFileSync(path.join(process.cwd(), "package.json"), "utf8")) as {
    files: string[];
    scripts: Record<string, string>;
  };
  assert.ok(pkg.files.includes("scripts/build/build-antigravity-go-tls.mjs"));
  assert.equal(
    pkg.scripts["build:native:antigravity-go-tls"],
    "node scripts/build/build-antigravity-go-tls.mjs"
  );
});

test("standalone staging removes stale outputs for both platforms and ignores incompatible binaries", (t) => {
  const dir = mkdtempSync(path.join(tmpdir(), "antigravity-go-stage-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const { outputPath: unixOutput } = resolveAntigravityGoTlsPaths(dir, "linux");
  const { outputPath: windowsOutput } = resolveAntigravityGoTlsPaths(dir, "win32");
  mkdirSync(path.dirname(unixOutput), { recursive: true });
  writeFileSync(unixOutput, "old unix artifact");
  writeFileSync(windowsOutput, "old windows artifact");
  const invalid = path.join(dir, "not-a-native-binary");
  writeFileSync(invalid, "not a native binary");

  stageAntigravityGoTlsBinary(dir, invalid);

  assert.equal(existsSync(unixOutput), false);
  assert.equal(existsSync(windowsOutput), false);
  assert.equal(existsSync(path.dirname(unixOutput)), false);
});

test("stages only the explicit build output for the host platform", (t) => {
  if (process.platform !== "linux" || !["x64", "arm64"].includes(process.arch)) {
    return t.skip("fixture encodes a native Linux ELF header");
  }
  const dir = mkdtempSync(path.join(tmpdir(), "antigravity-go-current-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const buildOutput = path.join(dir, "fresh-result");
  const elf = Buffer.alloc(20);
  elf.writeUInt32BE(0x7f454c46);
  elf[5] = 1;
  elf.writeUInt16LE(process.arch === "x64" ? 62 : 183, 18);
  writeFileSync(buildOutput, elf);

  const { outputPath } = resolveAntigravityGoTlsPaths(dir);
  stageAntigravityGoTlsBinary(dir, buildOutput);
  assert.deepEqual(readFileSync(outputPath), elf);

  stageAntigravityGoTlsBinary(dir, undefined);
  assert.equal(existsSync(outputPath), false);
});
