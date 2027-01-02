import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  REQUIRED_DOCS_RUNTIME_FILES,
  REQUIRED_MACHINE_TOKEN_RUNTIME_FILES,
  REQUIRED_PASSKEY_RUNTIME_FILES,
  REQUIRED_SQLJS_RUNTIME_FILES,
} from "../../scripts/check/check-pack-boot.mjs";
import {
  makeFakeRoot,
  makeFixtureTarball,
  PACKED_TARBALL_ENV,
} from "../helpers/packedTarballGate.ts";

/**
 * @huggingface/transformers 4.4.0 pins onnxruntime-node 1.31.1. With the range ^4.3.2 a clean
 * npm install nested it next to our onnxruntime-node 1.30.0, and one process cannot load both.
 * ci.yml, preview-artifact.yml and Release-Green run the gate without options, and that run never
 * loaded a native binding: only npm-publish.yml did, after the tag.
 *
 * The real script runs here. Only npm is replaced, by a shim that installs small packages with the
 * same rule as npm: the newest published version the range admits, nested when ours differs.
 */

const SCRIPT_PATH = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../scripts/check/check-pack-boot.mjs"
);
const VERSION = "3.8.58";

const FAKE_NPM = String.raw`#!/usr/bin/env node
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const args = process.argv.slice(2);
const tarball = args[args.length - 1];
const manifest = JSON.parse(
  execFileSync("tar", ["-xzOf", tarball, "package/package.json"], { encoding: "utf8" })
);
const root = path.join(args[args.indexOf("--prefix") + 1], "lib", "node_modules", "omniroute");
const put = (dir, name, pkg, files) => {
  const target = path.join(dir, "node_modules", name);
  for (const [file, source] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(target, file)), { recursive: true });
    fs.writeFileSync(path.join(target, file), source);
  }
  fs.writeFileSync(path.join(target, "package.json"), JSON.stringify({ name, ...pkg }));
  return target;
};
// One libonnxruntime per process: the second version fails the way dlopen does.
const onnxruntime = (version) => [
  { version, main: "index.js" },
  {
    "index.js":
      "const key = Symbol.for('fixture.libonnxruntime');" +
      "if (process[key] && process[key] !== '" + version + "')" +
      " throw Object.assign(new Error('libonnxruntime.so.1: version VERS_" + version +
      " not found'), { code: 'ERR_DLOPEN_FAILED' });" +
      "process[key] = '" + version + "';" +
      "exports.Tensor = class { constructor(type, data) { this.data = data; } };" +
      "exports.InferenceSession = { create: async () =>" +
      " ({ run: async ({ x }) => ({ y: x }), release: async () => {} }) };",
  },
];
const TRANSFORMERS = { "4.3.2": "1.30.0", "4.4.0": "1.31.1" };
const range = manifest.optionalDependencies["@huggingface/transformers"];
const transformers = range.startsWith("^") ? "4.4.0" : range;

for (const file of JSON.parse(process.env.FIXTURE_RUNTIME_FILES)) {
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  fs.writeFileSync(path.join(root, file), "{}");
}
fs.mkdirSync(path.join(root, "dist"), { recursive: true });
fs.writeFileSync(path.join(root, "dist", "server.js"), "");
fs.writeFileSync(path.join(root, "package.json"), JSON.stringify(manifest));
put(root, "onnxruntime-node", ...onnxruntime("1.30.0"));
const installed = put(
  root,
  "@huggingface/transformers",
  { version: transformers, main: "index.js" },
  { "index.js": "require('onnxruntime-node'); exports.env = {};" }
);
if (TRANSFORMERS[transformers] !== "1.30.0")
  put(installed, "onnxruntime-node", ...onnxruntime(TRANSFORMERS[transformers]));
put(root, "better-sqlite3", { main: "index.js" }, {
  "index.js":
    "module.exports = class { prepare() { return { get: () => ({ value: 42 }) }; } close() {} };",
});
put(root, "wreq-js", { main: "index.js" }, {
  "index.js": "exports.fetch = async (url, init) => globalThis.fetch(url, init);",
});
put(root, "@atjsh/llmlingua-2", { main: "index.js" }, {
  "index.js": "exports.LLMLingua2 = { WithBERTMultilingual() {} };",
});
put(root, "js-tiktoken", { exports: { "./lite": "./lite.js" } }, {
  "lite.js": "exports.Tiktoken = class {};",
});
`;

function runGate(transformersRange: string, args: string[]) {
  const manifest = {
    name: "omniroute",
    version: VERSION,
    optionalDependencies: { "@huggingface/transformers": transformersRange },
  };
  const root = makeFakeRoot(manifest);
  const shimDir = mkdtempSync(path.join(os.tmpdir(), "pack-boot-native-npm-"));
  writeFileSync(path.join(shimDir, "npm"), FAKE_NPM, { mode: 0o755 });
  try {
    const run = spawnSync(process.execPath, [SCRIPT_PATH, ...args], {
      cwd: root,
      env: {
        ...process.env,
        PATH: `${shimDir}${path.delimiter}${process.env.PATH ?? ""}`,
        FIXTURE_RUNTIME_FILES: JSON.stringify([
          ...REQUIRED_SQLJS_RUNTIME_FILES,
          ...REQUIRED_MACHINE_TOKEN_RUNTIME_FILES,
          ...REQUIRED_DOCS_RUNTIME_FILES,
          ...REQUIRED_PASSKEY_RUNTIME_FILES,
        ]),
        [PACKED_TARBALL_ENV]: makeFixtureTarball(root, manifest),
        // The script imports .ts files without tsx. Their V8 coverage has another source layout,
        // and the shard's coverage merge rejects it. Node copies the variable when it is absent.
        NODE_V8_COVERAGE: "",
      },
      encoding: "utf8",
      timeout: 120_000,
    });
    return { status: run.status, output: run.stdout + run.stderr };
  } finally {
    rmSync(root, { recursive: true, force: true });
    rmSync(shimDir, { recursive: true, force: true });
  }
}

const RUNS: Array<[string, string[]]> = [
  ["without options (ci.yml, preview-artifact.yml, Release-Green)", []],
  [
    "with the npm-publish options",
    ["--install-profile", "ignore-scripts", "--sqlite-driver", "better-sqlite3"],
  ],
];

for (const [label, args] of RUNS) {
  test(`a run ${label} fails when npm installs two onnxruntime-node versions`, (t) => {
    const { status, output } = runGate("^4.3.2", args);
    if (/ONNX CPU skipped/.test(output)) return t.skip("no ONNX CPU binary for this platform");
    assert.equal(status, 1, output);
    assert.match(output, /version VERS_1\.31\.1 not found/);
    assert.doesNotMatch(output, /^ONNX CPU inference and Transformers\/LLMLingua imports passed/m);
  });

  test(`a run ${label} loads every native binding of a single-version install`, (t) => {
    const { output } = runGate("4.3.2", args);
    if (/ONNX CPU skipped/.test(output)) return t.skip("no ONNX CPU binary for this platform");
    assert.match(output, /consumer better-sqlite3 passed SELECT 42/);
    assert.match(output, /wreq loopback request passed/);
    assert.match(output, /^ONNX CPU inference and Transformers\/LLMLingua imports passed/m);
    // The fixture has no CLI to boot, so the run stops after the native checks.
    assert.doesNotMatch(output, /ERR_DLOPEN_FAILED/);
  });
}
