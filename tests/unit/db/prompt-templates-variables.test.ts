import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("prompt-variables-");
test.after(cleanup);
const { getDbInstance } = await import("../../../src/lib/db/core.ts");
const {
  getActivePrompt,
  getPromptVersion,
  listPromptVersions,
  listPrompts,
  renderPrompt,
  rollbackPrompt,
  savePrompt,
} = await import("../../../src/lib/db/prompts.ts");

test("damaged variable metadata is isolated to its own prompt version", () => {
  const slug = "metadata";
  for (const content of ["first", "second", "third", "fourth"]) {
    savePrompt(slug, content, { variables: ["valid"] });
  }
  const patch = getDbInstance().prepare(
    "UPDATE prompt_templates SET variables = ? WHERE slug = ? AND version = ?"
  );
  patch.run("[", slug, 1);
  patch.run('{"name":true}', slug, 2);
  patch.run(JSON.stringify(["name", null, 3, "city", {}]), slug, 3);

  assert.deepEqual(
    listPromptVersions(slug).map(({ version, variables }) => [version, variables]),
    [
      [4, ["valid"]],
      [3, ["name", "city"]],
      [2, null],
      [1, null],
    ]
  );
  assert.equal(getPromptVersion(slug, 1)?.content, "first");
  assert.equal(getPromptVersion(slug, 5), null);
  assert.deepEqual(getActivePrompt(slug)?.variables, ["valid"]);
});

test("rollback restores the selected template and keeps newer versions available", () => {
  const slug = "welcome";
  assert.equal(renderPrompt(slug), null);
  savePrompt(slug, "Hello {{name}}, welcome {{name}}", { variables: ["name"] });
  const latest = savePrompt(slug, "Welcome");
  assert.equal(rollbackPrompt(slug, 99), null);
  assert.equal(renderPrompt(slug), "Welcome");
  assert.equal(rollbackPrompt(slug, 1)?.isActive, true);
  assert.equal(renderPrompt(slug, { name: "Sam" }), "Hello Sam, welcome Sam");
  assert.equal(getPromptVersion(slug, 2)?.isActive, false);
  assert.equal(savePrompt(slug, "Welcome").id, latest.id);
  assert.deepEqual(
    listPrompts().find((row) => row.slug === slug),
    { slug, activeVersion: 1, totalVersions: 2 }
  );
});
