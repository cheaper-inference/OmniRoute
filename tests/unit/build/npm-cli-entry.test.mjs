import assert from "node:assert/strict";
import { join } from "node:path";
import { test } from "node:test";
import { resolveNpmCliEntry } from "../../../scripts/ci/npm-cli-entry.mjs";
import { resolveBundledNpmEntry } from "../../../scripts/build/resolveNpmEntry.ts";

const execPath = join("/opt", "node", "bin", "node");
const npmExecPath = join("/srv", "npm", "bin", "npm-cli.js");
const cases = [
  {
    name: "npm_execpath sibling first",
    present: [join("/srv", "npm", "bin", "npm-cli.js")],
    npmExecPath,
  },
  {
    name: "npm beside the Node binary (Windows layout)",
    present: [join("/opt", "node", "bin", "node_modules", "npm", "bin", "npm-cli.js")],
  },
  {
    name: "npm under <prefix>/lib (POSIX layout)",
    present: [join("/opt", "node", "bin", "..", "lib", "node_modules", "npm", "bin", "npm-cli.js")],
  },
  { name: "nothing installed", present: [] },
];

for (const { name, present, npmExecPath: execPathOfNpm } of cases) {
  test(`resolveNpmCliEntry matches resolveBundledNpmEntry: ${name}`, () => {
    const deps = {
      execPath,
      npmExecPath: execPathOfNpm ?? "",
      exists: (path) => present.includes(path),
    };
    const expected = resolveBundledNpmEntry("npm-cli.js", deps);
    assert.equal(resolveNpmCliEntry("npm-cli.js", deps), expected);
    assert.equal(expected, present[0] ?? null);
  });
}

test("the install prep script never imports the TypeScript resolver", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(
    new URL("../../../scripts/ci/prepare-install-scripts.mjs", import.meta.url),
    "utf8"
  );
  assert.doesNotMatch(source, /resolveNpmEntry\.ts/);
  assert.match(source, /from "\.\/npm-cli-entry\.mjs"/);
});
