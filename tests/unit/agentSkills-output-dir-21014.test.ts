/**
 * #21014: the file_read/file_write skills keep one workspace per API key under
 * <DATA_DIR>/skills/workspaces. Agent Skills generation with `prune` deletes every directory of
 * its output dir that is not in the catalog, so the output dir set by the Kubernetes and Helm
 * manifests must not be the parent of those workspaces.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as yaml from "js-yaml";

import { generateAgentSkills } from "../../src/lib/agentSkills/generator.ts";
import { refreshCatalog } from "../../src/lib/agentSkills/catalog.ts";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

/** The manifest's output dir, relative to its data dir. */
const MANIFEST_OUTPUT_DIRS: Record<string, () => string> = {
  "Kustomize base": () => {
    const configMap = yaml.load(
      fs.readFileSync(path.join(REPO_ROOT, "deploy/kubernetes/base/configmap.yaml"), "utf8")
    ) as { data: Record<string, string> };
    const value = configMap.data.OMNIROUTE_SKILLS_OUTPUT_DIR;
    assert.ok(value?.startsWith("/app/data/"), `unexpected output dir: ${value}`);
    return value.slice("/app/data/".length);
  },
  "Helm chart": () => {
    const template = fs.readFileSync(
      path.join(REPO_ROOT, "deploy/helm/omniroute/templates/configmap.yaml"),
      "utf8"
    );
    const match = template.match(
      /^  OMNIROUTE_SKILLS_OUTPUT_DIR: \{\{ printf "%s\/([^"]+)" \(\.Values\.config\.dataDir/m
    );
    assert.ok(match, "Helm ConfigMap must derive OMNIROUTE_SKILLS_OUTPUT_DIR from config.dataDir");
    return match[1];
  },
};

for (const [manifest, readOutputDir] of Object.entries(MANIFEST_OUTPUT_DIRS)) {
  test(`${manifest}: prune in the configured output dir keeps the skill workspaces`, async (t) => {
    const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-skills-out-21014-"));
    t.after(() => fs.rmSync(dataDir, { recursive: true, force: true }));

    // Same layout as getWorkspaceRoot() in src/lib/skills/builtins.ts.
    const workspaceFile = path.join(
      dataDir,
      "skills",
      "workspaces",
      "0123456789abcdef01234567",
      "notes.txt"
    );
    fs.mkdirSync(path.dirname(workspaceFile), { recursive: true });
    fs.writeFileSync(workspaceFile, "kept");

    const outputDir = path.join(dataDir, readOutputDir());
    const orphan = path.join(outputDir, "retired-skill");
    fs.mkdirSync(orphan, { recursive: true });
    fs.writeFileSync(path.join(orphan, "SKILL.md"), "# Retired\n");
    refreshCatalog();

    const report = await generateAgentSkills({
      dryRun: false,
      prune: true,
      outputDir,
      onlyIds: ["cli-health"],
    });

    assert.deepEqual(report.errors, []);
    assert.deepEqual(report.pruned, ["retired-skill"], "only the orphan skill folder is pruned");
    assert.ok(fs.existsSync(workspaceFile), "the skill workspaces must survive prune");
  });
}

for (const [label, relativeOutput] of [
  ["<DATA_DIR>", "."],
  ["<DATA_DIR>/skills", "skills"],
  ["<DATA_DIR>/skills/workspaces", "skills/workspaces"],
]) {
  for (const dryRun of [true, false]) {
    test(`prune refuses ${label} as the output dir (dryRun: ${dryRun})`, async (t) => {
      const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-skills-refuse-21014-"));
      const prevDataDir = process.env.DATA_DIR;
      t.after(() => {
        if (prevDataDir === undefined) delete process.env.DATA_DIR;
        else process.env.DATA_DIR = prevDataDir;
        fs.rmSync(dataDir, { recursive: true, force: true });
      });
      process.env.DATA_DIR = dataDir;
      const kept = [
        path.join(dataDir, "skills", "workspaces", "0123456789abcdef01234567", "notes.txt"),
        path.join(dataDir, "db_backups", "backup.sqlite"),
      ];
      for (const file of kept) {
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, "kept");
      }
      const outputDir = path.join(dataDir, relativeOutput);
      refreshCatalog();

      const report = await generateAgentSkills({
        dryRun,
        prune: true,
        outputDir,
        onlyIds: ["cli-health"],
      });

      assert.deepEqual(report.pruned, []);
      assert.equal(report.errors.length, 1);
      assert.equal(report.errors[0].id, "prune");
      assert.match(report.errors[0].error, /^Refusing to prune /);
      assert.match(report.errors[0].error, /OMNIROUTE_SKILLS_OUTPUT_DIR/);
      for (const file of kept) assert.ok(fs.existsSync(file), `${file} must survive prune`);
    });
  }
}
