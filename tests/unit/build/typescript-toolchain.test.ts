import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));
const cli = "node_modules/typescript-7/bin/tsc";

test("the pinned native CLI runs alongside the TypeScript 6 compiler API", () => {
  const version = "7.1.2";
  assert.equal(pkg.devDependencies["typescript-7"], "npm:typescript@" + version);
  assert.equal(
    execFileSync(process.execPath, [resolve(root, cli), "--version"], { encoding: "utf8" }).trim(),
    "Version " + version
  );
  assert.match(ts.version, /^6\./);
  assert.equal(ts.readConfigFile(resolve(root, "tsconfig.json"), ts.sys.readFile).error, undefined);
});

test("typecheck scripts select the native compiler regardless of the tsc shim", () => {
  for (const [script, config] of Object.entries({
    "typecheck:core": "tsconfig.typecheck-core.json",
    "typecheck:build": "tsconfig.build.json",
    "typecheck:noimplicit:core": "tsconfig.typecheck-noimplicit-core.json",
  })) {
    assert.equal(pkg.scripts[script], `node ${cli} --pretty false -p ${config}`);
  }
});
