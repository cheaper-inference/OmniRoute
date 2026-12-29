#!/usr/bin/env node
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";

import { realpathSync } from "node:fs";

function verifyDirectDependencyVersions(root, lock) {
  const manifest = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));
  assert.ok([2, 3].includes(lock.lockfileVersion), "unsupported dependency lockfile version");
  assert.ok(lock.packages?.[""], "missing root dependency lockfile entry");
  const declared = { ...manifest.dependencies, ...manifest.devDependencies };
  const entries = Object.entries(declared);
  assert.ok(entries.length > 0, "missing declared dependencies for install verification");
  for (const [name, spec] of entries) {
    assert.match(name, /^(?:@[a-z0-9._-]+\/)?[a-z0-9._-]+$/, "invalid dependency name");
    const lockedSpec =
      lock.packages[""].devDependencies?.[name] ?? lock.packages[""].dependencies?.[name];
    assert.equal(lockedSpec, spec, `${name}: declaration differs from lockfile`);
    const locked = lock.packages[`node_modules/${name}`];
    assert.ok(
      typeof locked?.version === "string" && locked.version.length > 0,
      `${name}: missing resolved version in lockfile`
    );
    const installed = JSON.parse(
      readFileSync(resolve(root, "node_modules", name, "package.json"), "utf8")
    );
    assert.equal(
      installed.version,
      locked.version,
      `${name}: installed version differs from lockfile (expected ${locked.version})`
    );
  }
  return entries.length;
}

/** Version parity and native operations do not replace a clean-install receipt. */
export function verifyCiInstall(root = process.cwd()) {
  const lockText = readFileSync(resolve(root, "package-lock.json"), "utf8");
  const lock = JSON.parse(lockText);
  const checked = verifyDirectDependencyVersions(root, lock);
  const requireFromRoot = createRequire(resolve(root, "package.json"));
  const Database = requireFromRoot("better-sqlite3");
  const database = new Database(":memory:");
  try {
    const row = database.prepare("SELECT 42 AS value").get();
    assert.equal(row?.value, 42, "SQLite native query returned an unexpected result");
  } finally {
    database.close();
  }
  const esbuild = requireFromRoot("esbuild");
  const transformed = esbuild.transformSync("const value: number = 1;", { loader: "ts" });
  assert.ok(
    typeof transformed.code === "string" && transformed.code.length > 0,
    "esbuild native transform produced no output"
  );
  const swc = requireFromRoot("@swc/core");
  assert.ok(swc.getBinaryMetadata().target, "SWC native binding is missing");
  assert.ok(
    swc.transformSync("const value: number = 1;", { jsc: { parser: { syntax: "typescript" } } })
      .code,
    "SWC native transform produced no output"
  );
  // Load the platform binding directly. The JS wrapper can install a fallback
  // using npm when the expected binary is missing.
  const linuxSuffix = process.report.getReport().header.glibcVersionRuntime ? "-gnu" : "-musl";
  const resolverPath = Object.keys(lock.packages).find((path) => {
    const entry = lock.packages[path];
    return (
      path.startsWith("node_modules/@unrs/resolver-binding-") &&
      entry.optional &&
      entry.os?.includes(process.platform) &&
      entry.cpu?.includes(process.arch) &&
      (process.platform !== "linux" || path.includes(linuxSuffix))
    );
  });
  assert.ok(resolverPath, "unrs-resolver has no locked native binding for this platform");
  const { ResolverFactory } = requireFromRoot(resolve(root, resolverPath));
  const resolved = new ResolverFactory({}).sync(root, "esbuild");
  assert.equal(resolved.path, requireFromRoot.resolve("esbuild"), "unrs-resolver failed");

  return {
    dependencies: {
      status: "PASS",
      checked,
      lockfileSha256: createHash("sha256").update(lockText).digest("hex"),
    },
    sqlite: "PASS",
    esbuild: "PASS",
    swc: "PASS",
    unrsResolver: "PASS",
    node: process.version,
    abi: process.versions.modules,
  };
}

if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  try {
    console.log(`[verify-ci-install] ${JSON.stringify(verifyCiInstall())}`);
  } catch (error) {
    console.error(`[verify-ci-install] unusable dependency installation: ${error.message}`);
    process.exitCode = 1;
  }
}
