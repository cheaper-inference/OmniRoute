// tests/unit/build/check-lockfile.test.ts
// TDD tests for check-lockfile.mjs — lockfile policy gate (Task 7.7).
//
// Strategy: the lockfile-lint binary is an external CLI tool. Most tests check the
// exported policy helpers and inject the process boundary; the "real lockfile-lint"
// section runs the tool on small lockfiles, because only it shows what a flag refuses:
//   - getLockfileLintConfig() — returns the policy configuration object
//   - buildLockfileLintArgs()  — maps a config object to the argv array
//   - lintLockfiles()          — applies the policy to every tracked lockfile
//
// No test here reads the network.
import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
// @ts-expect-error — .mjs helper has no type declarations; runtime shape is known.
import {
  LOCKFILES,
  getLockfileLintConfig,
  buildLockfileLintArgs,
  findWrongAliasTargets,
  getWorkspaceDependencyCheckCommand,
  lintLockfiles,
  runWorkspaceDependencyCheck,
} from "../../../scripts/check/check-lockfile.mjs";

// ---------------------------------------------------------------------------
// getLockfileLintConfig
// ---------------------------------------------------------------------------

test("getLockfileLintConfig: returns an object with required keys", () => {
  const cfg = getLockfileLintConfig();
  assert.ok(typeof cfg === "object" && cfg !== null, "config should be an object");
  assert.ok("lockfilePath" in cfg, "should have lockfilePath");
  assert.ok("type" in cfg, "should have type");
  assert.ok("validateHttps" in cfg, "should have validateHttps");
  assert.ok("validateIntegrity" in cfg, "should have validateIntegrity");
  assert.ok("allowedHosts" in cfg, "should have allowedHosts");
});

test("getLockfileLintConfig: lockfilePath points to package-lock.json", () => {
  const cfg = getLockfileLintConfig();
  assert.ok(
    cfg.lockfilePath.endsWith("package-lock.json"),
    `lockfilePath should end with package-lock.json, got: ${cfg.lockfilePath}`
  );
});

test("getLockfileLintConfig: type is npm", () => {
  const cfg = getLockfileLintConfig();
  assert.equal(cfg.type, "npm");
});

test("getLockfileLintConfig: validateHttps is true (HTTPS enforcement)", () => {
  const cfg = getLockfileLintConfig();
  assert.equal(cfg.validateHttps, true, "HTTPS enforcement must be enabled");
});

test("getLockfileLintConfig: validateIntegrity is true (integrity enforcement)", () => {
  const cfg = getLockfileLintConfig();
  assert.equal(cfg.validateIntegrity, true, "integrity validation must be enabled");
});

test("getLockfileLintConfig: allowedHosts includes npm (official registry)", () => {
  const cfg = getLockfileLintConfig();
  assert.ok(Array.isArray(cfg.allowedHosts), "allowedHosts should be an array");
  assert.ok(
    cfg.allowedHosts.includes("npm"),
    "npm must be in allowedHosts (covers registry.npmjs.org)"
  );
});

test("getLockfileLintConfig: no http:// hosts in allowedHosts", () => {
  const cfg = getLockfileLintConfig();
  for (const host of cfg.allowedHosts) {
    assert.ok(
      !host.startsWith("http://"),
      `allowedHosts must not contain http:// URLs, found: ${host}`
    );
  }
});

test("getLockfileLintConfig: the same policy applies to a sub-package lockfile", () => {
  const { lockfilePath: rootPath, ...rootPolicy } = getLockfileLintConfig();
  const { lockfilePath, ...policy } = getLockfileLintConfig("electron/package-lock.json");
  assert.equal(lockfilePath, path.join(path.dirname(rootPath), "electron", "package-lock.json"));
  assert.deepEqual(policy, rootPolicy);
});

// ---------------------------------------------------------------------------
// lintLockfiles (#21014)
// ---------------------------------------------------------------------------

test("LOCKFILES: covers every package-lock.json tracked by git", () => {
  const tracked = execFileSync(
    "git",
    ["ls-files", "-z", "--", "package-lock.json", ":(glob)**/package-lock.json"],
    { encoding: "utf8" }
  )
    .split("\0")
    .filter(Boolean);
  assert.deepEqual([...LOCKFILES].sort(), tracked.sort());
});

test("lintLockfiles: runs the full policy on each lockfile", () => {
  const calls: string[][] = [];
  const results = lintLockfiles({
    bin: "lockfile-lint",
    execFile: (_command: string, args: string[]) => {
      calls.push(args);
      return " ✔ No issues detected\n";
    },
  });

  assert.deepEqual(
    calls,
    LOCKFILES.map((lockfile: string) => buildLockfileLintArgs(getLockfileLintConfig(lockfile)))
  );
  assert.deepEqual(
    results,
    LOCKFILES.map((lockfile: string) => ({ lockfile, ok: true, output: "✔ No issues detected" }))
  );
});

test("lintLockfiles: names the failing lockfile and still checks the rest", () => {
  const failing = path.join("electron", "package-lock.json");
  const results = lintLockfiles({
    bin: "lockfile-lint",
    execFile: (_command: string, args: string[]) => {
      if (args[1].endsWith(failing)) {
        throw Object.assign(new Error("lockfile-lint failed"), {
          stdout: "",
          stderr: "detected invalid host(s) for package: tar",
        });
      }
      return "ok";
    },
  });

  assert.equal(results.length, LOCKFILES.length);
  assert.deepEqual(
    results.filter((result: { ok: boolean }) => !result.ok),
    [
      {
        lockfile: "electron/package-lock.json",
        ok: false,
        output: "detected invalid host(s) for package: tar",
      },
    ]
  );
});

test("lintLockfiles: a silent run fails, because lockfile-lint checked nothing", () => {
  const results = lintLockfiles({ bin: "lockfile-lint", execFile: () => "" });
  assert.ok(results.every((result: { ok: boolean }) => !result.ok));
  assert.match(results[0].output, /matched no file/);
});

// ---------------------------------------------------------------------------
// buildLockfileLintArgs
// ---------------------------------------------------------------------------

test("buildLockfileLintArgs: includes --path and --type", () => {
  const cfg = getLockfileLintConfig();
  const args = buildLockfileLintArgs(cfg);
  assert.ok(args.includes("--path"), "args should include --path");
  assert.ok(args.includes("--type"), "args should include --type");
  const pathIdx = args.indexOf("--path");
  assert.equal(args[pathIdx + 1], cfg.lockfilePath);
  const typeIdx = args.indexOf("--type");
  assert.equal(args[typeIdx + 1], cfg.type);
});

test("buildLockfileLintArgs: includes --validate-https when validateHttps=true", () => {
  const args = buildLockfileLintArgs({
    lockfilePath: "/tmp/package-lock.json",
    type: "npm",
    validateHttps: true,
    validateIntegrity: false,
    allowedHosts: [],
  });
  assert.ok(args.includes("--validate-https"), "should include --validate-https");
});

test("buildLockfileLintArgs: omits --validate-https when validateHttps=false", () => {
  const args = buildLockfileLintArgs({
    lockfilePath: "/tmp/package-lock.json",
    type: "npm",
    validateHttps: false,
    validateIntegrity: false,
    allowedHosts: [],
  });
  assert.ok(!args.includes("--validate-https"), "should not include --validate-https");
});

test("buildLockfileLintArgs: includes the strict integrity flag when validateIntegrity=true", () => {
  const args = buildLockfileLintArgs({
    lockfilePath: "/tmp/package-lock.json",
    type: "npm",
    validateHttps: false,
    validateIntegrity: true,
    allowedHosts: [],
  });
  assert.ok(args.includes("--validate-integrity-strict"), "should require every hash");
});

test("buildLockfileLintArgs: omits the integrity flag when validateIntegrity=false", () => {
  const args = buildLockfileLintArgs({
    lockfilePath: "/tmp/package-lock.json",
    type: "npm",
    validateHttps: false,
    validateIntegrity: false,
    allowedHosts: [],
  });
  assert.ok(!args.some((arg) => arg.startsWith("--validate-integrity")));
});

test("buildLockfileLintArgs: includes --allowed-hosts and its values", () => {
  const args = buildLockfileLintArgs({
    lockfilePath: "/tmp/package-lock.json",
    type: "npm",
    validateHttps: false,
    validateIntegrity: false,
    allowedHosts: ["npm", "myprivatescope"],
  });
  assert.ok(args.includes("--allowed-hosts"), "should include --allowed-hosts");
  assert.ok(args.includes("npm"), "should include npm host");
  assert.ok(args.includes("myprivatescope"), "should include additional host");
});

test("buildLockfileLintArgs: omits --allowed-hosts when array is empty", () => {
  const args = buildLockfileLintArgs({
    lockfilePath: "/tmp/package-lock.json",
    type: "npm",
    validateHttps: false,
    validateIntegrity: false,
    allowedHosts: [],
  });
  assert.ok(!args.includes("--allowed-hosts"), "should not include --allowed-hosts when empty");
});

test("buildLockfileLintArgs: full config produces expected canonical args", () => {
  const cfg = getLockfileLintConfig();
  const args = buildLockfileLintArgs(cfg);
  // Must include every enforcement flag
  assert.ok(args.includes("--validate-https"), "must enforce HTTPS");
  assert.ok(args.includes("--validate-integrity-strict"), "must enforce integrity");
  assert.ok(args.includes("--validate-package-names"), "must match each URL to its package");
  assert.ok(args.includes("--allowed-hosts"), "must restrict hosts");
  assert.ok(args.includes("npm"), "npm must be an allowed host");
});

test("buildLockfileLintArgs: --allowed-hosts values follow immediately after the flag", () => {
  const args = buildLockfileLintArgs({
    lockfilePath: "/tmp/package-lock.json",
    type: "npm",
    validateHttps: false,
    validateIntegrity: false,
    allowedHosts: ["npm", "verdaccio"],
  });
  const hostIdx = args.indexOf("--allowed-hosts");
  assert.ok(hostIdx !== -1, "--allowed-hosts should be present");
  assert.equal(args[hostIdx + 1], "npm");
  assert.equal(args[hostIdx + 2], "verdaccio");
});

// ---------------------------------------------------------------------------
// real lockfile-lint
// ---------------------------------------------------------------------------

const SEMVER = {
  version: "7.7.4",
  resolved: "https://registry.npmjs.org/semver/-/semver-7.7.4.tgz",
};
const COMPLETE_HASH = `sha512-${Buffer.alloc(64, 1).toString("base64")}`;

function lintPackages(t: TestContext, packages: Record<string, unknown>) {
  const directory = mkdtempSync(path.join(os.tmpdir(), "omniroute-lockfile-policy-"));
  t.after(() =>
    rmSync(directory, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 })
  );
  const lockfilePath = path.join(directory, "package-lock.json");
  const root = { name: "root", version: "1.0.0" };
  writeFileSync(
    lockfilePath,
    JSON.stringify({ ...root, lockfileVersion: 3, packages: { "": root, ...packages } })
  );
  const bin = path.join("node_modules", "lockfile-lint", "bin", "lockfile-lint.js");
  const args = buildLockfileLintArgs({ ...getLockfileLintConfig(), lockfilePath });
  const { status, stdout, stderr } = spawnSync(process.execPath, [bin, ...args], {
    encoding: "utf8",
  });
  return { status, output: `${stdout}\n${stderr}` };
}

for (const [name, entry, reason] of [
  ["no hash", {}, /missing integrity/],
  ["an empty hash", { integrity: "" }, /missing integrity/],
  ["a sha512 hash that is cut short", { integrity: "sha512-AQEB" }, /invalid integrity/],
  ["a sha1 hash", { integrity: "sha1-2jmj7l5rSw0yVb/vlWAYkK/YBwk=" }, /invalid integrity/],
] as const) {
  test(`policy: a registry package with ${name} is refused`, (t) => {
    const { status, output } = lintPackages(t, { "node_modules/semver": { ...SEMVER, ...entry } });
    assert.equal(status, 1, output);
    assert.match(output, reason);
    assert.match(output, /semver@7\.7\.4/);
  });
}

test("policy: a package that resolves to the address of another package is refused", (t) => {
  const { status, output } = lintPackages(t, {
    "node_modules/semver": {
      ...SEMVER,
      resolved: "https://registry.npmjs.org/other-package/-/other-package-7.7.4.tgz",
      integrity: COMPLETE_HASH,
    },
  });
  assert.equal(status, 1, output);
  assert.match(output, /expected: semver\s+actual: other-package/);
});

test("policy: the typescript-7 alias may resolve to typescript and to nothing else", (t) => {
  const packageAt = (target: string) => ({
    name: target,
    version: "7.1.2",
    resolved: `https://registry.npmjs.org/${target}/-/${target}-7.1.2.tgz`,
    integrity: COMPLETE_HASH,
  });
  const { status, output } = lintPackages(t, {
    "node_modules/typescript-7": packageAt("typescript"),
  });
  assert.equal(status, 0, output);
  const other = lintPackages(t, { "node_modules/semver": packageAt("typescript") });
  assert.equal(other.status, 1, other.output);

  const directory = mkdtempSync(path.join(os.tmpdir(), "omniroute-lockfile-alias-"));
  t.after(() =>
    rmSync(directory, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 })
  );
  const lockfilePath = path.join(directory, "package-lock.json");
  const wrongTargets = (location: string, entry: object) => {
    writeFileSync(lockfilePath, JSON.stringify({ packages: { "": {}, [location]: entry } }));
    return findWrongAliasTargets({ ...getLockfileLintConfig(), lockfilePath }).length;
  };
  const alias = "node_modules/typescript-7";
  assert.equal(wrongTargets(alias, packageAt("typescript")), 0);
  assert.equal(wrongTargets(alias, packageAt("other-package")), 1);
  assert.equal(wrongTargets(`node_modules/example/${alias}`, packageAt("other-package")), 1);
  assert.equal(wrongTargets(alias, { ...packageAt("typescript"), version: "7.1.3" }), 1);
  assert.equal(wrongTargets("node_modules/semver", packageAt("semver")), 0);
});

test("policy: complete hashes, workspace links and bundled packages are accepted", (t) => {
  const { status, output } = lintPackages(t, {
    "node_modules/semver": {
      ...SEMVER,
      integrity: COMPLETE_HASH,
      bundleDependencies: ["inner"],
      dependencies: { inner: "1.0.0" },
    },
    "node_modules/semver/node_modules/inner": { version: "1.0.0", inBundle: true },
    "node_modules/example": { resolved: "packages/example", link: true },
    "packages/example": { name: "example", version: "1.0.0" },
  });
  assert.equal(status, 0, output);
});

// ---------------------------------------------------------------------------
// workspace dependency consistency
// ---------------------------------------------------------------------------

test("getWorkspaceDependencyCheckCommand: checks every workspace at direct depth", () => {
  const command = getWorkspaceDependencyCheckCommand("linux");
  assert.deepEqual(command.args, ["ls", "--workspaces", "--depth=0", "--package-lock-only"]);
});

test("getWorkspaceDependencyCheckCommand: invokes npm directly outside Windows", () => {
  const command = getWorkspaceDependencyCheckCommand("linux");
  assert.equal(command.command, "npm");
});

test("getWorkspaceDependencyCheckCommand: invokes npm.cmd through cmd.exe on Windows", () => {
  const command = getWorkspaceDependencyCheckCommand("win32", "C:\\Windows\\System32\\cmd.exe");
  assert.equal(command.command, "C:\\Windows\\System32\\cmd.exe");
  assert.deepEqual(command.args, [
    "/d",
    "/s",
    "/c",
    "npm.cmd",
    "ls",
    "--workspaces",
    "--depth=0",
    "--package-lock-only",
  ]);
});

test("runWorkspaceDependencyCheck: executes the selected command and returns success", () => {
  const calls: unknown[][] = [];
  const result = runWorkspaceDependencyCheck({
    platform: "linux",
    execFile: (...args: unknown[]) => {
      calls.push(args);
      return "tree is valid";
    },
  });

  assert.deepEqual(result, { ok: true });
  assert.equal(calls.length, 1);
  assert.equal(calls[0]?.[0], "npm");
  assert.deepEqual(calls[0]?.[1], ["ls", "--workspaces", "--depth=0", "--package-lock-only"]);
});

test("runWorkspaceDependencyCheck: reports npm ls failures without masking diagnostics", () => {
  const failure = Object.assign(new Error("ELSPROBLEMS"), {
    stdout: "invalid playwright",
    stderr: "npm error code ELSPROBLEMS",
  });

  const result = runWorkspaceDependencyCheck({
    platform: "linux",
    execFile: () => {
      throw failure;
    },
  });

  assert.deepEqual(result, {
    ok: false,
    stdout: "invalid playwright",
    stderr: "npm error code ELSPROBLEMS",
  });
});

test("workspace check validates lock entries independently of node_modules", (t) => {
  const root = mkdtempSync(path.join(os.tmpdir(), "omniroute-lockfile-check-"));
  t.after(() => rmSync(root, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }));
  mkdirSync(path.join(root, "packages", "example"), { recursive: true });
  writeFileSync(
    path.join(root, "package.json"),
    JSON.stringify({ name: "root", version: "1.0.0", private: true, workspaces: ["packages/*"] })
  );
  writeFileSync(
    path.join(root, "packages", "example", "package.json"),
    JSON.stringify({ name: "example", version: "1.0.0", dependencies: { semver: "7.7.4" } })
  );
  const lock = {
    name: "root",
    version: "1.0.0",
    lockfileVersion: 3,
    requires: true,
    packages: {
      "": { name: "root", version: "1.0.0", workspaces: ["packages/*"] },
      "node_modules/example": { resolved: "packages/example", link: true },
      "node_modules/semver": { version: "7.6.0" },
      "packages/example": {
        name: "example",
        version: "1.0.0",
        dependencies: { semver: "7.7.4" },
      },
    },
  };
  const lockPath = path.join(root, "package-lock.json");
  writeFileSync(lockPath, JSON.stringify(lock));

  const command = getWorkspaceDependencyCheckCommand(process.platform, process.env.ComSpec);
  assert.throws(
    () =>
      execFileSync(command.command, command.args, {
        cwd: root,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
      }),
    (error: unknown) => {
      const diagnostics = `${String((error as { stdout?: string }).stdout ?? "")}\n${String(
        (error as { stderr?: string }).stderr ?? ""
      )}`;
      return /ELSPROBLEMS|invalid/i.test(diagnostics);
    }
  );

  lock.packages["node_modules/semver"].version = "7.7.4";
  writeFileSync(lockPath, JSON.stringify(lock));
  mkdirSync(path.join(root, "node_modules", "semver"), { recursive: true });
  writeFileSync(
    path.join(root, "node_modules", "semver", "package.json"),
    JSON.stringify({ name: "semver", version: "7.6.0" })
  );
  assert.doesNotThrow(() =>
    execFileSync(command.command, command.args, {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    })
  );
});
