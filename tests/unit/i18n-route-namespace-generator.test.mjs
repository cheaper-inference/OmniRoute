import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

test("namespace generator resolves the project from the analyzer and preserves existing layouts", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "namespace-generator-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const root = join(cwd, "project");
  const scripts = join(root, "scripts/i18n");
  mkdirSync(join(scripts, "lib"), { recursive: true });
  for (const file of ["generate-route-namespaces.mjs", "lib/routeNamespacesAnalyzer.mjs"]) {
    copyFileSync(join(import.meta.dirname, "../../scripts/i18n", file), join(scripts, file));
  }
  mkdirSync(join(root, "src/i18n"), { recursive: true });
  const app = join(root, "src/app/(dashboard)");
  const section = join(app, "dashboard/widgets");
  mkdirSync(section, { recursive: true });
  mkdirSync(join(app, "home"));
  writeFileSync(join(app, "layout.tsx"), "");
  writeFileSync(join(section, "page.tsx"), '"use client";\nconst t = useTranslations("widgets");');
  const existing = join(app, "home/layout.tsx");
  writeFileSync(existing, "// custom layout");

  execFileSync(process.execPath, [join(scripts, "generate-route-namespaces.mjs")], { cwd });
  const map = JSON.parse(
    readFileSync(join(root, "src/i18n/routeNamespaces.generated.json"), "utf8")
  );
  assert.deepEqual(map.sections.widgets, ["widgets"]);
  assert.match(readFileSync(join(section, "layout.tsx"), "utf8"), /sections\["widgets"\]/);
  assert.equal(readFileSync(existing, "utf8"), "// custom layout");
});
