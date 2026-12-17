import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const lock = JSON.parse(fs.readFileSync(path.join(root, "package-lock.json"), "utf8"));

test("#17017 ref-parser receives js-yaml 5, not an incompatible nested 4", () => {
  const parser = lock.packages["node_modules/@apidevtools/json-schema-ref-parser"];
  assert.ok(parser, "ref-parser must remain installed");
  assert.match(parser.dependencies["js-yaml"], /^\^5\./);
  assert.equal(pkg.overrides["@apidevtools/json-schema-ref-parser"]["js-yaml"], "^5.6.0");
  assert.equal(pkg.dependencies["js-yaml"], "^5.6.0");
  assert.equal(lock.packages[""].dependencies["js-yaml"], pkg.dependencies["js-yaml"]);
  // markdownlint-cli2 0.24.2 (#20998) pins js-yaml 5.5.0 exactly, so it keeps its own 5.5.0
  // while the root and ref-parser use the newer 5.6.0 range.
  assert.equal(lock.packages["node_modules/js-yaml"].version, "5.6.0");
  assert.equal(
    lock.packages["node_modules/markdownlint-cli2/node_modules/js-yaml"].version,
    "5.5.0"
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
