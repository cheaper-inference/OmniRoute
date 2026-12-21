import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { parse } from "yaml";

type Step = {
  name?: string;
  uses?: string;
  with?: Record<string, string>;
  run?: string;
  env?: Record<string, string>;
  if?: string;
  "working-directory"?: string;
};
type Workflow = {
  jobs: Record<
    string,
    { steps: Step[]; strategy: { matrix: { include: { os: string; arch: string }[] } } }
  >;
};

const ROOT = join(import.meta.dirname, "..", "..");
const workflow = readFileSync(join(ROOT, ".github", "workflows", "electron-release.yml"), "utf8");
const release: Workflow = parse(workflow);
const ci: Workflow = parse(readFileSync(join(ROOT, ".github", "workflows", "ci.yml"), "utf8"));

test("Electron release installs without restoring a dependency cache", () => {
  assert.doesNotMatch(workflow, /path:\s*node_modules/);
  assert.doesNotMatch(workflow, /cache:\s*npm/);
  assert.match(workflow, /package-manager-cache:\s*false/);
});

test("Electron release prepares both root installs through the script-free CI action", () => {
  for (const job of [release.jobs["web-build"], release.jobs.build]) {
    const install = job.steps.find((step) => step.uses === "./.github/actions/npm-ci-retry");
    assert.ok(install?.with, "the root install must use the shared CI action");
    assert.equal(install.with.cache, "false");
    assert.equal(install.with["install-scripts-profile"], undefined);
    assert.ok(
      job.steps.indexOf(install) < job.steps.findIndex((step) => step.run === "npm run build")
    );
    assert.equal(
      job.steps.some((step) => !step["working-directory"] && /^npm ci\b/.test(step.run ?? "")),
      false
    );
  }
  assert.doesNotMatch(workflow, /run:\s*npm install --no-audit --no-fund/);
});

test("Electron release and CI smoke install the locked desktop tree without lifecycle hooks", () => {
  for (const job of [release.jobs.build, ci.jobs["electron-package-smoke"]]) {
    const install = job.steps.find((step) => step.name === "Install Electron dependencies");
    const audit = job.steps.find((step) => step.name === "Verify Electron install-script policy");
    assert.ok(install?.run && audit, "the desktop install must be followed by an explicit audit");
    assert.equal(install["working-directory"], "electron");
    assert.equal(install.run, "npm ci --ignore-scripts --no-audit --no-fund");
    assert.equal(
      audit.run,
      "node scripts/check/check-install-scripts.mjs --installed electron/package-lock.json"
    );
    assert.equal(job.steps.indexOf(audit), job.steps.indexOf(install) + 1);
    const versionSync = job.steps.find(
      (step) => step.name === "Sync version in electron/package.json"
    );
    if (versionSync) assert.ok(job.steps.indexOf(audit) < job.steps.indexOf(versionSync));
  }
  assert.match(readFileSync(join(ROOT, "electron", ".npmrc"), "utf8"), /^ignore-scripts=true$/m);
  const pack = ci.jobs["electron-package-smoke"].steps.find(
    (step) => step.name === "Pack Electron app"
  );
  assert.equal(pack?.run, "npm run pack -- --publish never");
});

test("Electron release hydrates both web build paths and passes cross-targets to staging", () => {
  const { steps, strategy } = release.jobs.build;
  const binding = steps.find(
    (step) => step.name === "Install Linux arm64 wreq binding for cross-package"
  );
  assert.ok(binding?.run);
  assert.match(
    binding.run,
    /npm install --no-save --ignore-scripts .*\\\n\s+@wreq-js\/binding-linux-arm64-gnu@3\.2\.0/
  );
  const fallback = steps.find(
    (step) => step.name === "Build Next.js standalone (legacy per-leg fallback)"
  );
  const restore = steps.find((step) => step.name === "Restore shared web bundle");
  const hydrate = steps.find((step) => step.name === "Hydrate and verify standalone natives");
  assert.ok(fallback?.if && restore?.if);
  assert.match(fallback.if, /needs\.web-build\.result == 'skipped'/);
  assert.match(restore.if, /needs\.web-build\.result == 'success'/);
  assert.ok(hydrate?.env && hydrate.run, "both paths must pass through native hydration");
  assert.equal(hydrate.if, undefined);
  assert.ok(steps.indexOf(binding) < steps.indexOf(fallback));
  assert.ok(steps.indexOf(fallback) < steps.indexOf(hydrate));
  assert.ok(steps.indexOf(restore) < steps.indexOf(hydrate));
  assert.match(
    hydrate.run,
    /standaloneBundle\.mjs hydrate --platform "\$ELECTRON_TARGET_PLATFORM" --arch "\$ELECTRON_TARGET_ARCHS"/
  );
  const packaging = steps.find((step) => step.name?.startsWith("Build Electron for"));
  assert.ok(packaging?.env);
  assert.ok(steps.indexOf(hydrate) < steps.indexOf(packaging));
  assert.equal(packaging.env.ELECTRON_TARGET_PLATFORM, hydrate.env.ELECTRON_TARGET_PLATFORM);
  assert.equal(packaging.env.ELECTRON_TARGET_ARCHS, hydrate.env.ELECTRON_TARGET_ARCHS);
  assert.equal(hydrate.env.ELECTRON_TARGET_PLATFORM, "${{ matrix.os }}");
  assert.equal(hydrate.env.ELECTRON_TARGET_ARCHS, "${{ matrix.arch }}");
  assert.deepEqual(
    strategy.matrix.include.map(({ os, arch }) => [os, arch]),
    [
      ["win32", "x64"],
      ["darwin", "x64"],
      ["darwin", "arm64"],
      ["linux", "x64,arm64"],
    ]
  );
});

test("Electron release retains packaged-app smoke coverage", () => {
  assert.match(workflow, /- name: Smoke packaged Electron app\s+if: matrix\.platform != 'linux'/);
  assert.match(
    workflow,
    /- name: Smoke packaged Electron app \(Linux\)\s+if: matrix\.platform == 'linux'/
  );
});
