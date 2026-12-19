/**
 * tests/unit/entry-guard-is-symlink-safe.test.ts
 *
 * A script that decides "was I the entry program?" has to resolve `process.argv[1]`
 * before comparing, because Node resolves the module through its real path while
 * argv[1] keeps whatever the caller typed. Comparing `import.meta.url` with
 * `pathToFileURL(process.argv[1])` reports "imported" for every script reached
 * through a symlinked directory, so `main()` never runs and the process exits 0 —
 * which for a checker reads as a pass.
 *
 * The guard is `process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename`:
 * `import.meta.filename` is already the real path, so only the argument needs resolving,
 * and the guard stays inside each script (the suite stages scripts into throwaway repos,
 * so a sibling module would not be there).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const SCANNED_DIRS = ["scripts", "bin", "docker"];
const GUARD = "process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename";

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
      walk(full, out);
    } else if (/\.(mjs|js|cjs|ts)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

/** Blank out comments, keeping newlines so reported line numbers stay true. */
function stripComments(text: string): string {
  const out: string[] = [];
  let quote: string | null = null;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (quote) {
      out.push(ch);
      if (ch === "\\") {
        out.push(next ?? "");
        i++;
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      out.push(ch);
      continue;
    }
    if (ch === "/" && next === "/") {
      while (i < text.length && text[i] !== "\n") i++;
      out.push("\n");
      continue;
    }
    if (ch === "/" && next === "*") {
      i += 2;
      while (i < text.length && !(text[i] === "*" && text[i + 1] === "/")) {
        if (text[i] === "\n") out.push("\n");
        i++;
      }
      i++;
      continue;
    }
    out.push(ch);
  }
  return out.join("");
}

/**
 * The old shape always mentions `import.meta.url`; the guard mentions
 * `import.meta.filename` instead, so a statement with both `import.meta.url` and
 * `process.argv[1]` is the pattern to keep out, whatever operator or spelling it uses.
 */
type GuardOffender = { file: string; line: number; guard: string };

function scanForOffenders(root: string, dirs: string[] = SCANNED_DIRS): GuardOffender[] {
  const offenders: GuardOffender[] = [];
  for (const dir of dirs) {
    const base = path.join(root, dir);
    if (!fs.existsSync(base)) continue;
    for (const file of walk(base)) {
      const text = stripComments(fs.readFileSync(file, "utf-8"));
      if (!text.includes("import.meta.url")) continue;
      const shown = path.relative(root, file).split(path.sep).join("/");
      const lines = text.split("\n");
      // A guard written on one statement, and one that first parks argv[1] in a
      // variable a line or two above, both have to be seen.
      for (let i = 0; i < lines.length; i++) {
        const statement = lines[i];
        const window = lines.slice(i, i + 3).join(" ");
        // Both tokens alone are not a guard — a file may derive a path from
        // import.meta.url and read argv for its arguments. A guard compares them.
        const hit = [statement, window].find(
          (candidate) =>
            candidate.includes("import.meta.url") &&
            /process\.argv\s*\[\s*1\s*\]/.test(candidate) &&
            /(===|==|Object\.is)/.test(candidate)
        );
        if (!hit) continue;
        offenders.push({ file: shown, line: i + 1, guard: hit.trim().replace(/\s+/g, " ") });
        i += 2;
      }
    }
  }
  return offenders;
}

function fingerprint({ file, guard }: GuardOffender): string {
  return createHash("sha256").update(file).update("\0").update(guard).digest("hex");
}

// FIXME(#20678): Remaining pre-existing guards, verified against release/v3.8.56
// at 6712946e4b585ac646bbef0c4b7562cf6dc6b739. Each allowance is for exactly
// one matching file + guard, not for new guards added to the same file. Remove
// the entry when the respective guard is migrated.
const INHERITED_GUARD_FINGERPRINTS = [
  "dd80c654e1577c2bce986fa24b635273a071c79678a1e83c091fc7867634c101", // scripts/ad-hoc/migrate-feature-flags-to-files.mjs
  "527ce91dd48fb0dd208d2cda9fe3c595b88223a315bd04ead3e146776e963c00", // scripts/build/electron-store-build.mjs
  "9ae1f120c7a32e6a286a9c432a0969bf5a92c70a9a63245ae000a27c8584f95b", // scripts/build/generate-appx-tiles.mjs
  "f9d046a93ddce4795c48a623b2243dbb444d2fdd3730693cb4a86841e6f5329c", // scripts/ci/compare-v8-coverage-shadow.mjs
  "b0b64128bf8c7babfdc7cf761dab9ba9792d5453a3247fe3a7ae2b789f4a05cb", // scripts/ci/digitalocean-marketplace.mjs
  "4746defdd43ceb3b54426607c8f166de11818566aa834eacfb55b6377a7adba6", // scripts/ci/docker-candidate-smoke.mjs
  "78c0287e2e2123f8baf9fa54a1dafb4df2675fcb9b0f1d6662533a1d20593c45", // scripts/ci/release-green-suite-matrix.mjs
  "8d47ec3c66ba3e530f5375da22bd16b949ecedd3bdfe53cec975bdcd256e8293", // scripts/ci/run-tests-with-retry.mjs
  "2d107fa0397a47db4d7d36dae9ccef62b7f3335b87bcb2a05194bf5c2be64023", // scripts/i18n/check-wrong-text.mjs
  "8a23a716998e350eebad9f922ea68369118a9d9fdfc3eefb0748c9fb4f0bf646", // scripts/ops/actions-queue-guard.mjs
  "16d13384c48ea07f66466c19100bde1b63a844445ff8dadb808ab1ec6fcdb17c", // scripts/quality/pr-merge-files.mjs
  "e8cb5deeda80cb78e54ad6b30853f07d70e7d8982848fc8f261f6f5bbecdfbff", // scripts/quality/run-doc-pinned-tests.mjs
  "966ebe8e6027df645559fa48754a8af4c018c4afbc50b8d3da09a54eab86e208", // scripts/quality/select-doc-pinned-tests.mjs
  "ea795e368c4448c0452461fae43d2b94f57eeb2fa11231756bb38edb303a1718", // scripts/release/radar-export-target.mjs
];

function newOffenders(guards: GuardOffender[], inherited: Iterable<string>) {
  const remaining = new Set(inherited);
  return guards.filter((guard) => !remaining.delete(fingerprint(guard)));
}

test("no new scripts compare import.meta.url with the entry argument by hand", () => {
  assert.deepEqual(
    newOffenders(scanForOffenders(ROOT), INHERITED_GUARD_FINGERPRINTS),
    [],
    "compare " + GUARD + " instead: import.meta.url carries no symlink, so the old forms fail open"
  );
});

test("an inherited allowance covers one unchanged guard only", () => {
  const guard = { file: "scripts/sample.mjs", line: 20, guard: "original guard" };
  const duplicate = { ...guard, line: 30 };
  const different = { ...guard, line: 40, guard: "new guard" };
  assert.deepEqual(newOffenders([guard, duplicate, different], [fingerprint(guard)]), [
    duplicate,
    different,
  ]);
});

test("a dispatcher argument comparison next to an import.meta.url path is not an entry guard", (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "entry-guard-dispatch-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, "scripts"));
  fs.writeFileSync(
    path.join(root, "scripts/dispatch.mjs"),
    'if (process.argv[2] === "--run") {\n  run(fileURLToPath(import.meta.url));\n}\n'
  );
  assert.deepEqual(scanForOffenders(root), []);
});

test("the guard runs a script reached through a symlinked directory", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "entry-guard-"));
  const real = path.join(dir, "real");
  const scripts = path.join(real, "scripts");
  fs.mkdirSync(scripts, { recursive: true });
  const body = (condition: string) =>
    [
      'import { realpathSync } from "node:fs";',
      `if (${condition}) {`,
      '  console.log("ran");',
      "} else {",
      '  console.log("skipped");',
      "}",
      "",
    ].join("\n");
  fs.writeFileSync(path.join(scripts, "guarded.mjs"), body(GUARD));
  fs.writeFileSync(
    path.join(scripts, "naive.mjs"),
    body('import.meta.url === pathToFileURL(process.argv[1] || "").href').replace(
      'import { realpathSync } from "node:fs";',
      'import { pathToFileURL } from "node:url";'
    )
  );
  const link = path.join(dir, "link");
  fs.symlinkSync(real, link, "dir");

  const guardedDirect = spawnSync(process.execPath, [path.join(real, "scripts/guarded.mjs")], {
    encoding: "utf-8",
  });
  const guardedLinked = spawnSync(process.execPath, [path.join(link, "scripts/guarded.mjs")], {
    encoding: "utf-8",
  });
  assert.equal(guardedDirect.stdout.trim(), "ran", guardedDirect.stderr);
  assert.equal(guardedLinked.stdout.trim(), "ran", "a symlinked path is still the entry program");

  const naiveLinked = spawnSync(process.execPath, [path.join(link, "scripts/naive.mjs")], {
    encoding: "utf-8",
  });
  assert.equal(
    naiveLinked.stdout.trim(),
    "skipped",
    "the direct comparison is what fails open, so the case above has to differ from it"
  );
  fs.rmSync(dir, { recursive: true, force: true });
});

test("importing a guarded script does not run it", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "entry-guard-import-"));
  const file = path.join(dir, "guarded.mjs");
  fs.writeFileSync(
    file,
    [
      'import { realpathSync } from "node:fs";',
      `if (${GUARD}) {`,
      '  console.log("ran");',
      "}",
      "",
    ].join("\n")
  );
  const imported = spawnSync(
    process.execPath,
    [
      "--input-type=module",
      "-e",
      `await import(${JSON.stringify(file)}); console.log("imported");`,
    ],
    { encoding: "utf-8" }
  );
  assert.equal(imported.status, 0, imported.stderr);
  assert.equal(imported.stdout.trim(), "imported");
  fs.rmSync(dir, { recursive: true, force: true });
});
