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
    const deployment = yaml.load(
      fs.readFileSync(path.join(REPO_ROOT, "deploy/kubernetes/base/deployment.yaml"), "utf8")
    ) as {
      spec: {
        template: { spec: { containers: Array<{ env: Array<{ name: string; value?: string }> }> } };
      };
    };
    const value = deployment.spec.template.spec.containers[0].env.find(
      (entry) => entry.name === "OMNIROUTE_SKILLS_OUTPUT_DIR"
    )?.value;
    assert.ok(value?.startsWith("/app/data/"), `unexpected output dir: ${value}`);
    return value.slice("/app/data/".length);
  },
  "Helm chart": () => {
    const template = fs.readFileSync(
      path.join(REPO_ROOT, "deploy/helm/omniroute/templates/deployment.yaml"),
      "utf8"
    );
    const match = template.match(
      /- name: OMNIROUTE_SKILLS_OUTPUT_DIR\s+value: \{\{ printf "%s\/([^"]+)" \(\.Values\.config\.dataDir/
    );
    assert.ok(match, "Helm Deployment must derive OMNIROUTE_SKILLS_OUTPUT_DIR from config.dataDir");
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
