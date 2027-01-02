import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parse } from "yaml";
import {
  CLI_COMMANDS_GENERATOR,
  PACKED_TARBALL_ENV,
  resolveSmokeOptions,
} from "../../../scripts/check/check-pack-boot.mjs";

/**
 * The rehearsals of the npm package must build and test what npm-publish.yml publishes.
 *
 * After the v3.8.57 tag, two runs of npm-publish.yml failed on problems no rehearsal had seen. It
 * regenerated the CLI commands before packing, and every rehearsal packed the older committed
 * ones; check:pack-boot now generates them for its own pack
 * (tests/unit/check-pack-boot-generated-commands.test.ts). Only npm-publish.yml passed the option
 * that loaded the native bindings; those now load on every run
 * (tests/unit/check-pack-boot-native-bindings.test.ts).
 *
 * Not covered: the two steps of NOT_REHEARSED, a check:* script that starts writing files, `env`
 * and `if` of a step, and the packages of nightly-v4-build.yml and bun-pack.mjs.
 */

type Step = { name?: string; uses?: string; run?: string; env?: Record<string, string> };
const read = (file: string) => readFileSync(new URL(`../../../${file}`, import.meta.url), "utf8");
const workflowSteps = (file: string, job: string): Step[] =>
  parse(read(`.github/workflows/${file}`)).jobs[job].steps;
const scripts: Record<string, string> = JSON.parse(read("package.json")).scripts;

const withoutComments = (shell: string) => shell.replace(/^\s*#.*$/gm, "");

/** Script files a shell text runs, in order and once each, with `npm run` expanded. */
function scriptFiles(shell: string): string[] {
  const files = [
    ...withoutComments(shell).matchAll(
      /npm run ([\w:-]+)|(scripts\/[\w./-]+\.(?:mjs|cjs|js|ts|sh))/g
    ),
  ];
  return [
    ...new Set(
      files.flatMap(([, script, file]) => {
        if (file) return [file];
        // check:* only reads the package.
        return script.startsWith("check:") ? [] : scriptFiles(scripts[script] ?? "");
      })
    ),
  ];
}

/** The scripts of `publication` that `rehearsal` does not run in the same order. */
function missingSteps(publication: string[], rehearsal: string[]): string[] {
  let from = 0;
  return publication.filter((file) => {
    const at = rehearsal.indexOf(file, from);
    if (at === -1) return true;
    from = at + 1;
    return false;
  });
}

// Steps of the publish job before the pack whose commands are not compared, and why.
const NOT_REHEARSED: Record<string, string> = {
  "Resolve version, dist-tag and skip flag": "reads the version and the npm dist-tag",
  "Reuse CI's next-build artifact (skips the heavy rebuild)":
    "downloads the Next.js build that ci.yml made for the same commit",
};

// Commands of the other steps that change nothing a rehearsal could miss.
const HARMLESS_COMMANDS = new Set([
  // The rehearsals pack the version package.json already has.
  'npm version "$VERSION" --no-git-tag-version --allow-same-version',
  'export OMNIROUTE_BUILD_SHA="${OMNIROUTE_BUILD_SHA:0:7}"',
  "git fetch --no-tags --depth=50 origin +refs/heads/main:refs/remotes/origin/main",
  "set -euo pipefail",
  'TARBALL="omniroute-${VERSION}.tgz"',
  'rm -f "$TARBALL"',
  "STARTED=$(date +%s)",
]);

// Actions of the publish job before the pack: they prepare the runner.
const KNOWN_ACTIONS = ["actions/checkout", "actions/setup-node", "./.github/actions/npm-ci-retry"];

const publishSteps = workflowSteps("npm-publish.yml", "publish");
const packAt = publishSteps.findIndex((step) => /^npm pack\b/m.test(step.run ?? ""));
const publishShell = [
  ...publishSteps.slice(0, packAt).filter((step) => !(step.name && step.name in NOT_REHEARSED)),
  { run: publishSteps[packAt]?.run?.split(/^npm pack\b/m)[0] },
]
  .map((step) => step.run ?? "")
  .join("\n");
const publication = scriptFiles(publishShell);

/** Commands of a shell text that run no known script and are not listed as harmless. */
function unexplainedCommands(shell: string): string[] {
  return withoutComments(shell)
    .replace(/\\\n\s*/g, " ")
    .split("\n")
    .map((line) => line.trim())
    .filter(
      (line) =>
        line &&
        !HARMLESS_COMMANDS.has(line) &&
        !/^npm run [\w:-]+$/.test(line) &&
        !/^node scripts\/[\w./-]+$/.test(line)
    );
}

const untilBoot = (shell: string) => withoutComments(shell).split("npm run check:pack-boot")[0];
const jobShell = (file: string, job: string) =>
  untilBoot(
    workflowSteps(file, job)
      .map((step) => step.run ?? "")
      .join("\n")
  );
const releaseGreen = read("scripts/quality/validate-release-green.mjs");
const REHEARSALS: Record<string, string> = {
  "ci.yml": jobShell("ci.yml", "package-artifact"),
  "preview-artifact.yml": jobShell("preview-artifact.yml", "build"),
  "Release-Green": releaseGreen
    .slice(
      releaseGreen.indexOf("async function runPackArtifactGate"),
      releaseGreen.indexOf("async function runUnitShards")
    )
    .replace(/\["run", "([\w:-]+)"/g, "npm run $1"),
  "preflight-build.sh": untilBoot(read("scripts/release/preflight-build.sh")),
};

test("every publish command before the pack is rehearsed or listed with a reason", () => {
  assert.ok(packAt > 0, "the publish job packs the tarball");
  assert.deepEqual(
    unexplainedCommands(publishShell),
    [],
    "a command that changes the package needs a rehearsal; any other goes in HARMLESS_COMMANDS"
  );
  assert.deepEqual(publication, [
    CLI_COMMANDS_GENERATOR,
    "scripts/build/prepublish.ts",
    "scripts/build/write-build-sha.mjs",
  ]);
  assert.deepEqual(
    publishSteps.slice(0, packAt).flatMap((step) => step.uses?.split("@")[0] ?? []),
    KNOWN_ACTIONS,
    "a new action that changes the package needs a rehearsal"
  );
});

test("unexplainedCommands reports a loose command next to a known script", () => {
  assert.deepEqual(
    unexplainedCommands("# note\nnpm run build:cli\ncp a dist/\nnode scripts/x.mjs && rm b"),
    ["cp a dist/", "node scripts/x.mjs && rm b"]
  );
});

for (const [name, shell] of Object.entries(REHEARSALS)) {
  test(`${name} runs every script that changes the published package, in the same order`, () => {
    // check:pack-boot runs the generator itself: it ends every one of these rehearsals.
    const rehearsed = [CLI_COMMANDS_GENERATOR, ...scriptFiles(shell)];
    assert.deepEqual(missingSteps(publication, rehearsed), []);
  });
}

test("the workflow rehearsals pack the tree themselves", () => {
  for (const [file, job] of [
    ["ci.yml", "package-artifact"],
    ["preview-artifact.yml", "build"],
  ]) {
    const boot = workflowSteps(file, job).filter((step) =>
      step.run?.includes("npm run check:pack-boot")
    );
    assert.equal(boot.length, 1, file);
    assert.ok(!(PACKED_TARBALL_ENV in (boot[0].env ?? {})), file);
  }
});

test("the preview uploads the commands that its boot check tests", () => {
  const steps = workflowSteps("preview-artifact.yml", "build");
  const pack = steps.findIndex((step) => /\bnpm pack\b/.test(step.run ?? ""));
  const before = scriptFiles(
    steps
      .slice(0, pack)
      .map((step) => step.run ?? "")
      .join("\n")
  );
  assert.ok(
    before.includes(CLI_COMMANDS_GENERATOR),
    "the upload would hold the committed commands"
  );
});

test("missingSteps reports a script that is absent or out of order", () => {
  assert.deepEqual(missingSteps(["a", "b"], ["a", "x", "b"]), []);
  assert.deepEqual(missingSteps(["a", "b"], ["b"]), ["a"]);
  assert.deepEqual(missingSteps(["a", "b"], ["b", "a"]), ["b"]);
});

// Options of check:pack-boot that only the publication passes, and why that hides nothing.
const PUBLISH_ONLY_OPTIONS: Record<string, string> = {
  "--sqlite-driver":
    "the server boots on better-sqlite3 there and on the sql.js fallback in the rehearsals; " +
    "both load every native binding",
  "--tarball-sha256": "the publication boots the tarball it packed in an earlier step",
};

/** Arguments of each `npm run check:pack-boot` in a shell text. */
function packBootArgs(shell: string): string[][] {
  const commands = shell.replace(/\\\n\s*/g, " ").matchAll(/npm run check:pack-boot\b([^\n]*)/g);
  return [...commands].map(([, rest]) => rest.replace(/^\s*--(?=\s)/, "").match(/\S+/g) ?? []);
}

test("the rehearsals and the publication boot the package with the same options", () => {
  const shellOf = (file: string, job: string) =>
    workflowSteps(file, job)
      .map((step) => step.run ?? "")
      .join("\n");
  const [published, ...others] = packBootArgs(shellOf("npm-publish.yml", "publish"));
  assert.ok(published?.length > 0, "the publish job boots the tarball");
  assert.deepEqual(others, []);
  const rehearsed = [
    ...packBootArgs(shellOf("ci.yml", "package-artifact")),
    ...packBootArgs(shellOf("preview-artifact.yml", "build")),
    ...packBootArgs(releaseGreen.replace(/\["run", "([\w:-]+)"\]/g, "npm run $1\n")),
    ...packBootArgs(read("scripts/release/preflight-build.sh")),
  ];
  assert.equal(rehearsed.length, 4, "ci.yml, preview-artifact.yml, Release-Green, preflight");

  const flags = (args: string[]) => args.filter((arg) => arg.startsWith("--"));
  for (const args of rehearsed) {
    assert.equal(resolveSmokeOptions(args).profile, resolveSmokeOptions(published).profile);
    const differing = [...new Set([...flags(published), ...flags(args)])].filter(
      (flag) => flag !== "--install-profile" && !(flag in PUBLISH_ONLY_OPTIONS)
    );
    assert.deepEqual(differing, [], "an option used on one side only must be explained");
  }
});
