import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import semver from "semver";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const lock = JSON.parse(fs.readFileSync(path.join(root, "package-lock.json"), "utf8"));

test("#17017 ref-parser receives js-yaml 5, not an incompatible nested 4", () => {
  const parser = lock.packages["node_modules/@apidevtools/json-schema-ref-parser"];
  assert.ok(parser, "ref-parser must remain installed");
  assert.match(parser.dependencies["js-yaml"], /^\^5\./);
  assert.equal(pkg.overrides["@apidevtools/json-schema-ref-parser"]["js-yaml"], "^5.7.0");
  assert.equal(pkg.dependencies["js-yaml"], "^5.7.0");
  assert.equal(lock.packages[""].dependencies["js-yaml"], pkg.dependencies["js-yaml"]);
  assert.equal(lock.packages["node_modules/js-yaml"].version, "5.7.0");
  // markdownlint-cli2 0.24.2 (#20998) pins js-yaml 5.5.0 exactly; the override makes it share
  // the root copy.
  assert.equal(pkg.overrides["markdownlint-cli2"]["js-yaml"], "^5.7.0");
  assert.equal(
    lock.packages["node_modules/markdownlint-cli2/node_modules/js-yaml"],
    undefined,
    "no older js-yaml 5 kept for markdownlint-cli2"
  );
  assert.equal(
    lock.packages["node_modules/@apidevtools/json-schema-ref-parser/node_modules/js-yaml"],
    undefined,
    "no nested js-yaml 4 shadowing the root package"
  );
});

test("#17017 preserve unrelated packages' intentional js-yaml 4 installations", () => {
  for (const name of ["@yarnpkg/parsers", "lockfile-lint"]) {
    const entry = lock.packages[`node_modules/${name}/node_modules/js-yaml`];
    assert.ok(entry, `missing intentional legacy js-yaml for ${name}`);
    assert.match(entry.version, /^4\./);
  }
  // xmlbuilder2 left the tree with @cyclonedx/cyclonedx-npm 7 (its js-yaml 4 guard went with it).
  // If it comes back, restore it to the list above so its legacy js-yaml stays guarded.
  assert.equal(
    lock.packages["node_modules/xmlbuilder2"],
    undefined,
    "xmlbuilder2 left the lockfile with @cyclonedx/cyclonedx-npm 7: if it is back, restore it to the legacy js-yaml guard above"
  );
});

test("every locked js-yaml copy is at 4.4.1 or 5.7.0 or newer", () => {
  const lockfiles = [
    "package-lock.json",
    "electron/package-lock.json",
    "@omniroute/opencode-plugin/package-lock.json",
    "@omniroute/opencode-plugin-v2/package-lock.json",
    "@omniroute/opencode-provider/package-lock.json",
  ];
  const copies = lockfiles.flatMap((file) => {
    const { packages } = JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
    return Object.entries(packages as Record<string, { version?: string }>)
      .filter(([name]) => name.endsWith("node_modules/js-yaml"))
      .map(([name, entry]) => ({ where: `${file}: ${name}`, version: entry.version ?? "" }));
  });
  assert.ok(copies.length > 0, "js-yaml must be locked somewhere");
  const outdated = copies.filter(({ version }) => !semver.satisfies(version, "^4.4.1 || >=5.7.0"));
  assert.deepEqual(outdated, []);
});
