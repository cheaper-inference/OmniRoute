import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const readJson = (file: string) => JSON.parse(readFileSync(path.join(ROOT, file), "utf8"));

const POLICY = "config/quality/npm-install-scripts.json";

test("install-scripts record carries the project version of package.json and package-lock.json", () => {
  const policy = readJson(POLICY);
  const root = policy.lockfiles["package-lock.json"].find(
    (entry: { path: string }) => entry.path === ""
  );
  assert.ok(root, POLICY + ': missing the project entry (path "") for package-lock.json');

  const manifestVersion = readJson("package.json").version;
  const lockVersion = readJson("package-lock.json").packages[""].version;
  const hint =
    'update "version" of the project entry in ' +
    POLICY +
    " when bumping the release version (scripts/ci/prepare-install-scripts.mjs fails every CI install step otherwise)";

  assert.equal(
    lockVersion,
    manifestVersion,
    "package-lock.json project version differs from package.json"
  );
  assert.equal(
    root.version,
    manifestVersion,
    POLICY + " records " + root.version + ", expected " + manifestVersion + ": " + hint
  );
  assert.equal(root.version, lockVersion, POLICY + " differs from package-lock.json: " + hint);
});
