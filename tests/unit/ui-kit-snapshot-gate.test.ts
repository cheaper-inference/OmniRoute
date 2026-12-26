import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  assertNoSwitzer,
  prepareUiKitSnapshot,
} from "../../scripts/dev/prepare-ui-kit-snapshot.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = (p: string) => fs.readFileSync(path.join(ROOT, p), "utf8");

test("packages/ui-kit is a private, UNLICENSED workspace pinned to an upstream commit", () => {
  const pkg = JSON.parse(read("packages/ui-kit/package.json"));
  assert.equal(pkg.name, "@omniroute/ui-kit");
  assert.equal(pkg.private, true);
  assert.equal(pkg.license, "UNLICENSED");
  assert.equal(pkg.exports["."], "./src/index.ts");
  assert.equal(pkg.exports["./styles.css"], "./src/ci-styles.css");
  for (const target of Object.values(pkg.exports))
    assert.ok(
      fs.existsSync(path.join(ROOT, "packages/ui-kit", target as string)),
      `export target missing: ${target}`
    );
  const upstream = read("packages/ui-kit/UPSTREAM.md");
  assert.match(upstream, /commit:\s*[0-9a-f]{40}/);
  const pinnedVersion = /^- version:\s*(\d+\.\d+\.\d+)$/m.exec(upstream)?.[1];
  assert.equal(
    pinnedVersion,
    pkg.version,
    "the workspace version mirrors the pinned upstream version"
  );
  assert.match(upstream, /license-authorization:/);
});

test("vendored sources carry no .js suffix on relative imports (sync transform applied)", () => {
  const src = path.join(ROOT, "packages/ui-kit/src");
  const files = fs.readdirSync(src).filter((f) => /\.(ts|tsx)$/.test(f));
  assert.ok(files.length > 60, `expected the kit sources, got ${files.length} files`);
  for (const f of files) {
    const text = fs.readFileSync(path.join(src, f), "utf8");
    assert.doesNotMatch(text, /from "\.{1,2}\/[^"]+\.js"/, `${f} still imports with a .js suffix`);
  }
});

test("the public UI kit contains no Switzer files or references", () => {
  assert.doesNotThrow(() => assertNoSwitzer(path.join(ROOT, "packages/ui-kit/src")));
});

function snapshotFixture(t: TestContext) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "ui-kit-snapshot-test-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const src = path.join(root, "src");
  fs.mkdirSync(src);
  return { root, src };
}

test("preparing a mixed stylesheet removes Switzer and preserves the allowed face", (t) => {
  const { src } = snapshotFixture(t);
  const stylesheet = path.join(src, "ci-fonts.css");
  const allowed = '@font-face { font-family: "Inter"; src: url("inter.woff2"); }\n';
  fs.writeFileSync(stylesheet, `${allowed}@font-face { font-family: "Switzer"; }`);

  prepareUiKitSnapshot(src);

  assert.equal(fs.readFileSync(stylesheet, "utf8"), allowed);
});

const SWITZER_FILES = ["FFL.txt", "Switzer-Variable.woff2", "Switzer-VariableItalic.woff2"];

test("preparing a snapshot leaves no empty fonts directory behind", (t) => {
  const { src } = snapshotFixture(t);
  fs.mkdirSync(path.join(src, "fonts"));
  for (const name of SWITZER_FILES) fs.writeFileSync(path.join(src, "fonts", name), "x");
  fs.writeFileSync(path.join(src, "index.ts"), "export {};\n");

  prepareUiKitSnapshot(src);

  assert.deepEqual(fs.readdirSync(src), ["index.ts"]);
});

test("preparing a snapshot keeps a fonts directory that still holds another file", (t) => {
  const { src } = snapshotFixture(t);
  fs.mkdirSync(path.join(src, "fonts"));
  for (const name of [...SWITZER_FILES, "Inter.woff2"]) {
    fs.writeFileSync(path.join(src, "fonts", name), "x");
  }

  prepareUiKitSnapshot(src);

  assert.deepEqual(fs.readdirSync(path.join(src, "fonts")), ["Inter.woff2"]);
});

test("preparing a snapshot rejects Switzer references in SVG", (t) => {
  const { src } = snapshotFixture(t);
  fs.writeFileSync(path.join(src, "mark.svg"), '<svg font-family="Switzer"/>');

  assert.throws(() => prepareUiKitSnapshot(src), /Switzer asset or reference: mark\.svg/);
});

test("preparing a snapshot rejects a symlink before writing through it", (t) => {
  const { root, src } = snapshotFixture(t);
  const outside = path.join(root, "outside.css");
  const original = '@font-face { font-family: "Inter"; }\n@font-face { font-family: "Switzer"; }';
  fs.writeFileSync(outside, original);
  fs.symlinkSync(outside, path.join(src, "ci-fonts.css"));

  assert.throws(() => prepareUiKitSnapshot(src), /symbolic link: .*ci-fonts\.css/i);
  assert.equal(fs.readFileSync(outside, "utf8"), original);
});

test("the snapshot gate reports a divergent vendored file", (t) => {
  const { root, src } = snapshotFixture(t);
  const env = Object.fromEntries(
    Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_"))
  );
  const git = (...args: string[]) =>
    execFileSync("git", args, { cwd: root, env, encoding: "utf8" });
  fs.writeFileSync(path.join(src, "tokens.ts"), 'export const family = "Switzer";\n');
  git("init", "--quiet");
  git("add", "--", "src");
  const tree = git("write-tree").trim();
  const commit = git(
    "-c",
    "user.name=Snapshot Test",
    "-c",
    "user.email=snapshot@example.test",
    "commit-tree",
    tree,
    "-m",
    "snapshot fixture"
  ).trim();

  const vendored = path.join(root, "packages/ui-kit");
  fs.mkdirSync(path.join(vendored, "src"), { recursive: true });
  fs.writeFileSync(path.join(vendored, "UPSTREAM.md"), `- commit: ${commit}\n`);
  fs.writeFileSync(path.join(vendored, "src/tokens.ts"), 'export const family = "Arial";\n');
  const tmp = path.join(root, "tmp");
  fs.mkdirSync(tmp);
  const result = spawnSync(
    process.execPath,
    [path.join(ROOT, "scripts/check/check-ui-kit-snapshot.mjs")],
    {
      cwd: root,
      env: { ...env, TMPDIR: tmp, UI_KIT_CLONE: root },
      encoding: "utf8",
    }
  );

  assert.ifError(result.error);
  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stderr, /diferente: tokens\.ts/);
  assert.deepEqual(fs.readdirSync(tmp), [], "the extracted snapshot is removed after divergence");
});

test("the snapshot gate script exists and is wired in package.json", () => {
  assert.ok(fs.existsSync(path.join(ROOT, "scripts/check/check-ui-kit-snapshot.mjs")));
  const pkg = JSON.parse(read("package.json"));
  assert.equal(
    pkg.scripts["check:ui-kit-snapshot"],
    "node scripts/check/check-ui-kit-snapshot.mjs"
  );
  assert.ok(pkg.workspaces.includes("packages/ui-kit"));
  for (const dep of [
    "@radix-ui/react-dialog",
    "@radix-ui/react-dropdown-menu",
    "@radix-ui/react-popover",
    "@radix-ui/react-select",
    "@radix-ui/react-slot",
    "@radix-ui/react-tooltip",
    "react-day-picker",
  ])
    assert.ok(pkg.dependencies[dep], `${dep} must be a root dependency (kit requirement)`);
  assert.equal(pkg.dependencies["react-day-picker"], "10.0.1");
});

test("next, tsconfig, vitest and eslint know about the vendored package", () => {
  assert.match(read("next.config.mjs"), /transpilePackages:\s*\[[^\]]*"@omniroute\/ui-kit"/);
  const tsconfig = JSON.parse(read("tsconfig.json"));
  assert.deepEqual(tsconfig.compilerOptions.paths["@omniroute/ui-kit"], ["./packages/ui-kit/src"]);
  assert.deepEqual(tsconfig.compilerOptions.paths["@omniroute/ui-kit/*"], [
    "./packages/ui-kit/src/*",
  ]);
  assert.match(
    read("vitest.config.ts"),
    /"@omniroute\/ui-kit":\s*path\.resolve\(__dirname,\s*"\.\/packages\/ui-kit\/src"\)/
  );
  assert.match(read("eslint.config.mjs"), /"packages\/ui-kit\/\*\*"/);
  assert.match(read(".prettierignore"), /^packages\/ui-kit\/src\/\*\*$/m);
});
