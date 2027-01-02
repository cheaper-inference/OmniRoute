import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  compareFreshInstall,
  freshInstallManifest,
  reportFreshInstall,
} from "../../scripts/check/check-fresh-install-natives.mjs";
import { freshInstallRecord } from "../../scripts/quality/validate-release-green.mjs";

const SCRIPT_PATH = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../scripts/check/check-fresh-install-natives.mjs"
);

/**
 * The registry of 2026-12-28, reduced to the packages involved: transformers 4.4.0 pins
 * onnxruntime-node 1.31.1, transformers 4.3.2 pins the 1.30.0 we declare.
 */
function resolved(range: string) {
  const transformers = range.startsWith("^") ? "4.4.0" : range;
  const onnx = transformers === "4.4.0" ? "1.31.1" : "1.30.0";
  const native = { os: ["darwin", "linux", "win32"], hasInstallScript: true };
  const nested =
    onnx === "1.30.0"
      ? {}
      : {
          "node_modules/@huggingface/transformers/node_modules/onnxruntime-node": {
            version: onnx,
            ...native,
          },
        };
  return {
    "": {
      dependencies: { sharp: "^0.35.6" },
      optionalDependencies: { "@huggingface/transformers": range, "onnxruntime-node": "1.30.0" },
    },
    "node_modules/@huggingface/transformers": {
      version: transformers,
      dependencies: { "onnxruntime-node": onnx, sharp: "^0.35.6" },
    },
    "node_modules/onnxruntime-node": { version: "1.30.0", ...native },
    ...nested,
    "node_modules/sharp": {
      version: "0.35.6",
      optionalDependencies: { "@img/sharp-linux-x64": "0.35.6" },
    },
    "node_modules/@img/sharp-linux-x64": { version: "0.35.6", os: ["linux"], cpu: ["x64"] },
  };
}
const LOCK = resolved("4.3.2");

test("the range ^4.3.2 fails: it installs a second onnxruntime-node next to ours", () => {
  const { code, lines } = reportFreshInstall(compareFreshInstall(resolved("^4.3.2"), LOCK));
  assert.equal(code, 1);
  assert.equal(
    lines[0],
    "❌ onnxruntime-node resolves to 2 versions on a fresh install: " +
      "1.30.0 (omniroute) + 1.31.1 (@huggingface/transformers@4.4.0)"
  );
});

test("the pin 4.3.2 passes", () => {
  const { code, lines } = reportFreshInstall(compareFreshInstall(resolved("4.3.2"), LOCK));
  assert.equal(code, 0);
  assert.deepEqual(lines, ["4 native packages checked, 0 duplicated, 0 outside package-lock.json"]);
});

test("a native package newer than the lockfile is listed and does not fail", () => {
  const fresh: Record<string, Record<string, unknown>> = resolved("4.3.2");
  fresh["node_modules/sharp"] = { ...fresh["node_modules/sharp"], version: "0.35.7" };
  fresh["node_modules/@img/sharp-linux-x64"] = { version: "0.35.7", os: ["linux"] };
  const { code, lines } = reportFreshInstall(compareFreshInstall(fresh, LOCK));
  assert.equal(code, 0);
  // The platform binaries of sharp move with it, so only sharp is named.
  assert.match(lines[0], /1 outside package-lock\.json: sharp 0\.35\.6 → 0\.35\.7$/);
});

test("several versions that package-lock.json already holds are not a finding", () => {
  const both = resolved("^4.3.2");
  assert.deepEqual(compareFreshInstall(both, both).duplicated, []);
  // A dev-only copy is not one of them: a user never installs it.
  const devOnly: Record<string, Record<string, unknown>> = structuredClone(both);
  const nested = "node_modules/@huggingface/transformers/node_modules/onnxruntime-node";
  devOnly[nested].dev = true;
  assert.equal(compareFreshInstall(both, devOnly).duplicated.length, 1);
});

test("the resolved manifest carries our ranges without overrides or dev dependencies", () => {
  const manifest = freshInstallManifest({
    name: "omniroute",
    dependencies: { sharp: "^0.35.6" },
    optionalDependencies: { "onnxruntime-node": "1.30.0" },
    devDependencies: { typescript: "^6.0.3" },
    overrides: { "onnxruntime-node": "1.30.0" },
  });
  assert.deepEqual(Object.keys(manifest).sort(), [
    "dependencies",
    "name",
    "optionalDependencies",
    "private",
    "version",
  ]);
});

const FAKE_NPM = `#!/usr/bin/env node
const fs = require("node:fs");
fs.appendFileSync(process.env.NPM_SHIM_LOG, process.argv.slice(2).join(" ") + "\\n");
if (process.env.FIXTURE_LOCK === "") {
  console.error("npm error code ENOTFOUND");
  process.exit(1);
}
fs.writeFileSync("package-lock.json", process.env.FIXTURE_LOCK);
`;

function runScript(freshLock: unknown) {
  const dir = mkdtempSync(path.join(os.tmpdir(), "fresh-install-natives-"));
  const npmLog = path.join(dir, "npm-calls.log");
  const tmp = mkdtempSync(path.join(dir, "tmp-"));
  writeFileSync(path.join(dir, "npm"), FAKE_NPM, { mode: 0o755 });
  writeFileSync(path.join(dir, "package.json"), JSON.stringify(LOCK[""]));
  writeFileSync(path.join(dir, "package-lock.json"), JSON.stringify({ packages: LOCK }));
  try {
    const run = spawnSync(process.execPath, [SCRIPT_PATH], {
      cwd: dir,
      env: {
        ...process.env,
        PATH: `${dir}${path.delimiter}${process.env.PATH ?? ""}`,
        TMPDIR: tmp,
        NPM_SHIM_LOG: npmLog,
        FIXTURE_LOCK: freshLock ? JSON.stringify({ packages: freshLock }) : "",
      },
      encoding: "utf8",
      timeout: 60_000,
    });
    return {
      code: run.status ?? -1,
      out: run.stdout + run.stderr,
      npmCalls: existsSync(npmLog) ? readFileSync(npmLog, "utf8").trim().split("\n") : [],
      leftovers: readdirSync(tmp),
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("the script exits 1 on a duplicate, 0 on a single version, and installs nothing", () => {
  const duplicated = runScript(resolved("^4.3.2"));
  assert.equal(duplicated.code, 1, duplicated.out);
  assert.match(duplicated.out, /onnxruntime-node resolves to 2 versions/);
  const single = runScript(resolved("4.3.2"));
  assert.equal(single.code, 0, single.out);
  for (const { npmCalls, leftovers } of [duplicated, single]) {
    assert.equal(npmCalls.length, 1);
    assert.match(npmCalls[0], /^install --package-lock-only --ignore-scripts /);
    assert.deepEqual(leftovers, [], "the npm cache is removed");
  }
});

test("when npm does not resolve, the script retries once and exits 2 with the npm error", () => {
  const { code, out, npmCalls, leftovers } = runScript(null);
  assert.equal(code, 2, out);
  assert.equal(npmCalls.length, 2);
  assert.match(out, /npm error code ENOTFOUND/);
  assert.deepEqual(leftovers, []);
});

test("Release-Green: a duplicate is HARD, an unreachable registry is DRIFT, never a pass", () => {
  assert.deepEqual(freshInstallRecord(runScript(resolved("^4.3.2"))), {
    kind: "hard",
    ok: false,
    detail:
      "❌ onnxruntime-node resolves to 2 versions on a fresh install: " +
      "1.30.0 (omniroute) + 1.31.1 (@huggingface/transformers@4.4.0)",
  });
  assert.deepEqual(freshInstallRecord(runScript(resolved("4.3.2"))), {
    kind: "hard",
    ok: true,
    detail: "4 native packages checked, 0 duplicated, 0 outside package-lock.json",
  });
  const offline = freshInstallRecord(runScript(null));
  assert.equal(offline.kind, "drift");
  assert.equal(offline.ok, false);
  assert.match(offline.detail, /^not measured: npm did not resolve .*ENOTFOUND/);
  const crashed = freshInstallRecord({ code: 1, out: "TypeError: boom\n    at main" });
  assert.equal(crashed.kind, "drift");
  assert.match(crashed.detail, /^not measured: /);
});

test("Release-Green runs the gate in its scheduled sweeps, not on every push", () => {
  const src = readFileSync(
    new URL("../../scripts/quality/validate-release-green.mjs", import.meta.url),
    "utf8"
  );
  const call = src.indexOf('["run", "check:fresh-install-natives"]');
  assert.ok(call > 0, "check:fresh-install-natives must be wired into Release-Green");
  const guard = src.lastIndexOf("if (!QUICK) {", call);
  assert.ok(guard > 0 && !/\n  \}\n/.test(src.slice(guard, call)), "only outside --quick");
});
