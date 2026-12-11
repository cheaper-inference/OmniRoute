import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8")) as {
  allowScripts?: Record<string, boolean>;
};

test("npm 12 allowScripts entries are name-only, never version pins", () => {
  const allow = pkg.allowScripts ?? {};
  const pinned = Object.keys(allow).filter((name) => name.lastIndexOf("@") > 0);
  assert.deepEqual(pinned, [], `pinned allowScripts keys must be name-only: ${pinned.join(", ")}`);
});

test("npm 12 compatibility allows only root dependency names with reviewed profiles", () => {
  const policy = JSON.parse(
    fs.readFileSync(path.join(root, "config/quality/npm-install-scripts.json"), "utf8")
  );
  const rootEntries = policy.lockfiles["package-lock.json"] as {
    name: string;
    path: string;
    decision: string;
  }[];
  const expected = Object.fromEntries(
    rootEntries
      .filter((entry) => entry.path)
      .map((entry) => [entry.name, entry.decision === "allow"])
  );
  assert.deepEqual(pkg.allowScripts, expected);
  assert.equal(pkg.allowScripts?.["onnxruntime-node"], false);
  assert.deepEqual(
    Object.keys(expected)
      .filter((name) => expected[name])
      .sort(),
    ["bun", "keytar", "opencode-ai"]
  );
});

test("the repository npm project defaults to lifecycle scripts blocked", () => {
  const config = fs.readFileSync(path.join(root, ".npmrc"), "utf8");
  assert.match(config, /^ignore-scripts=true$/m);
});
