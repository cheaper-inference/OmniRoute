// Docker regression tests from #21036 by same7adel.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

function stripHashComments(source) {
  return source
    .split("\n")
    .filter((line) => !/^\s*#/.test(line))
    .join("\n");
}

test("Dockerfile.bun installs the committed npm lockfile in Node before handing it off", () => {
  const bunDocker = stripHashComments(read("Dockerfile.bun"));
  const stage = (name) =>
    bunDocker.split(new RegExp(`^FROM [^\\n]+ AS ${name}$`, "m"))[1]?.split(/^FROM\s/m)[0];
  const deps = stage("node-deps");
  assert.ok(deps, "the npm install must be in its own Node stage");
  assert.match(bunDocker, /^FROM node:[^ ]+ AS node-deps$/m);
  assert.match(deps, /^COPY package\.json package-lock\.json \.npmrc \.\/$/m);
  assert.match(deps, /^RUN npm ci .*--include=optional .*--ignore-scripts$/m);
  assert.doesNotMatch(bunDocker, /^RUN bun install\b/m);

  const builder = stage("builder");
  assert.ok(builder, "the Bun build must have a builder stage");
  const copy = builder.indexOf("COPY --from=node-deps /app/ ./");
  const build = builder.search(
    /^RUN (?:sh scripts\/docker\/bun-build-retry\.sh )?bun run (?:--quiet )?build\b/m
  );
  assert.ok(copy >= 0 && copy < build, "the verified workspaces and tree must reach the Bun build");
  assert.match(bunDocker, /^COPY --from=builder \/app\/\.build\/next\/standalone \.\/$/m);
});

test("Node verifies the npm tree, prepares only the pinned Bun hook, then verifies Bun", () => {
  const bunDocker = stripHashComments(read("Dockerfile.bun")).replace(/[ \t]*\\\r?\n[ \t]*/g, " ");
  assert.match(
    bunDocker,
    /^RUN --network=none node scripts\/ci\/verify-ci-install\.mjs && node scripts\/ci\/prepare-install-scripts\.mjs --profile ci-bun-gates && node scripts\/ci\/prepare-install-scripts\.mjs --profile ci-bun-gates --verify$/m
  );
});

test("tproxy native build and VNC chromium Dockerfile contain no floating latest/npx --yes (#21014)", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.doesNotMatch(
    pkg.scripts?.["build:native:tproxy"] ?? "",
    /npx\s+--yes/,
    "package.json build:native:tproxy must not use npx --yes"
  );
  const tproxyHelper = read("scripts/build/build-tproxy-native.mjs")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .split("\n")
    .filter((l) => !/^\s*\/\//.test(l))
    .join("\n");
  assert.doesNotMatch(tproxyHelper, /npx/, "build-tproxy-native.mjs must not spawn npx");

  const chromiumDocker = stripHashComments(read("docker/vnc-browser/chromium/Dockerfile"));
  assert.doesNotMatch(chromiumDocker, /:latest\b/, "VNC chromium Dockerfile must not use :latest");
  assert.match(
    chromiumDocker,
    /^FROM\s+linuxserver\/chromium:[^\s@]+@sha256:[a-f0-9]{64}\s*$/m,
    "VNC chromium Dockerfile must pin tag + sha256 digest"
  );
});
