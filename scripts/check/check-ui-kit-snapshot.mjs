#!/usr/bin/env node
// Valida a fonte pública e compara com o commit de UPSTREAM.md após as transformações do sync.
// Na CI pública e em forks sem o clone privado, valida apenas a fonte pública.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { isMainModule } from "../lib/is-main-module.mjs";
import { assertNoSwitzer, prepareUiKitSnapshot } from "../dev/prepare-ui-kit-snapshot.mjs";

const ROOT = process.cwd();
const common = execFileSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
  cwd: ROOT,
})
  .toString()
  .trim();
const CLONE =
  process.env.UI_KIT_CLONE ||
  path.join(path.dirname(common), "_references", "cheaper-inference-ui-kit");
const DEST = path.join(ROOT, "packages", "ui-kit");

export function readPinnedCommit(upstreamMd) {
  const m = /^- commit: ([0-9a-f]{40})/m.exec(upstreamMd);
  return m ? m[1] : null;
}

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    e.isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
}

function main() {
  const upstream = fs.readFileSync(path.join(DEST, "UPSTREAM.md"), "utf8");
  const commit = readPinnedCommit(upstream);
  if (!commit) {
    console.error("UPSTREAM.md sem linha '- commit: <sha>'");
    process.exit(1);
  }
  const actualSrc = path.join(DEST, "src");
  assertNoSwitzer(actualSrc);
  if (!fs.existsSync(path.join(CLONE, ".git"))) {
    console.warn(
      `[check-ui-kit-snapshot] clone não encontrado em ${CLONE} — sem Switzer; comparação com upstream pulada`
    );
    return;
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ui-kit-snapshot-"));
  try {
    // Hooks inherit GIT_DIR/GIT_INDEX_FILE from the repo being committed; drop them so the
    // archive command resolves the clone, not OmniRoute.
    const cloneEnv = Object.fromEntries(
      Object.entries(process.env).filter(([k]) => !k.startsWith("GIT_"))
    );
    const archive = execFileSync("git", ["-C", CLONE, "archive", commit, "src"], {
      env: cloneEnv,
      maxBuffer: 64 * 1024 * 1024,
    });
    execFileSync("tar", ["-x", "-C", tmp], { input: archive });
    const expectedSrc = path.join(tmp, "src");
    prepareUiKitSnapshot(expectedSrc);
    const snapshot = (dir) =>
      new Map(walk(dir).map((file) => [path.relative(dir, file), fs.readFileSync(file)]));
    const expected = snapshot(expectedSrc);
    const actual = snapshot(actualSrc);
    const problems = [];
    for (const [rel, buf] of expected) {
      if (!actual.has(rel)) problems.push(`faltando: ${rel}`);
      else if (!buf.equals(actual.get(rel))) problems.push(`diferente: ${rel}`);
    }
    for (const rel of actual.keys()) if (!expected.has(rel)) problems.push(`extra: ${rel}`);
    const patches = fs.existsSync(path.join(DEST, "PATCHES.md"))
      ? fs.readFileSync(path.join(DEST, "PATCHES.md"), "utf8")
      : "";
    if (problems.length && !patches.includes(`## ${commit}`)) {
      console.error(
        `[check-ui-kit-snapshot] packages/ui-kit/src diverge do commit ${commit} e PATCHES.md não documenta:\n  ${problems.join("\n  ")}`
      );
      process.exit(1);
    }
    console.log(
      `[check-ui-kit-snapshot] ok (${expected.size} arquivos, commit ${commit.slice(0, 12)})`
    );
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

if (isMainModule(import.meta.url)) main();
