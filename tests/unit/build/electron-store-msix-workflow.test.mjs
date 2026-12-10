import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { load } from "js-yaml";

const workflowPath = new URL("../../../.github/workflows/electron-store-msix.yml", import.meta.url);
const identityInputs = {
  MSSTORE_IDENTITY_NAME: "msstore_identity_name",
  MSSTORE_PUBLISHER: "msstore_publisher",
  MSSTORE_PUBLISHER_DISPLAY_NAME: "msstore_publisher_display_name",
};

test("builds the Store MSIX only by manual dispatch with a required package identity", () => {
  const source = readFileSync(workflowPath, "utf8");
  const workflow = load(source);
  assert.deepEqual(Object.keys(workflow.on), ["workflow_dispatch"]);
  assert.deepEqual(workflow.permissions, { contents: "read" });
  assert.doesNotMatch(source, /\$\{\{[^}]*\bsecrets\b/);

  const inputs = workflow.on.workflow_dispatch.inputs;
  assert.deepEqual(Object.keys(inputs).sort(), Object.values(identityInputs).sort());
  for (const [name, config] of Object.entries(inputs)) {
    assert.equal(config.required, true, name);
    assert.equal(config.type, "string", name);
    assert.equal(Object.hasOwn(config, "default"), false, name);
  }

  assert.deepEqual(Object.keys(workflow.jobs), ["build"]);
  const job = workflow.jobs.build;
  assert.equal(job["runs-on"], "windows-latest");
  assert.equal(job.permissions, undefined);
  const checkout = job.steps.find((step) => step.uses?.startsWith("actions/checkout@"));
  assert.equal(checkout?.with["persist-credentials"], false);

  const build = job.steps.find((step) => step.run === "npm run build:win-store");
  assert.equal(build?.["working-directory"], "electron");
  for (const [envName, input] of Object.entries(identityInputs)) {
    const expression = `\${{ inputs.${input} }}`;
    assert.equal(build.env[envName], expression);
    assert.equal(source.split(expression).length, 2, input);
  }
  for (const step of job.steps) {
    if (step.run) assert.doesNotMatch(step.run, /\$\{\{/);
  }

  const upload = job.steps.find((step) => step.uses?.startsWith("actions/upload-artifact@"));
  assert.ok(job.steps.indexOf(upload) > job.steps.indexOf(build));
  assert.equal(upload.with.path, ".build/electron-store/*.msix");
  assert.equal(upload.with["include-hidden-files"], true);
  assert.equal(upload.with["if-no-files-found"], "error");
});
