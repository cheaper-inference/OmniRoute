// Static pre-flight of a merge candidate (ci.yml → candidate-preflight, C5 of the omni-queue
// upgrade plan). Pinned here:
//   1. the job runs on full-code and pre-admission refs, from a depth-1 checkout, on a hosted
//      runner, with a short limit;
//   2. Gate / CI requires it and the queue classifies its failure at once (deterministicChecks);
//   3. it never cancels and never runs a test, and every gate it runs also runs in Lint;
//   4. the gates step, EXECUTED with a fake npm, runs every gate even after a failure, fails with
//      exit 1 and writes an error annotation naming the gate and the file the output points at;
//   5. the whole-tree gates (G1.5 of the pre-admission design, tier 2): the boundary ratchet is
//      judged against the candidate base commit, which one step fetches alone. That step is a
//      preparation step for the queue's classifier. Exhausted fetch retries warn and succeed;
//      the job skips the boundary verdict when its base is unavailable or cannot be measured.
//   6. the generated-artifact gate uses the same base in PR mode and only fails the step
//      when it prints a failure verdict.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { load } from "js-yaml";
import { isSetupStep } from "../../../scripts/merge-queue/classify.mjs";

const ROOT = new URL("../../../", import.meta.url);
const read = (rel) => readFileSync(new URL(rel, ROOT), "utf8");
const ci = load(read(".github/workflows/ci.yml"));
const policy = JSON.parse(read("config/quality/admission-policy.json"));
const queueConfig = JSON.parse(read("config/merge-queue/config.json"));

const JOB_ID = "candidate-preflight";
const job = ci.jobs[JOB_ID];
const GATES_STEP = "Pre-flight gates (static, non-fail-fast)";
const gatesStep = () => job.steps.find((s) => s.name === GATES_STEP);
const BOUNDARY = "check:boundary:ratchet";
const GENERATED_ARTIFACTS = "check:generated-artifacts";
const BASE_RELATIVE_GATES = [BOUNDARY, GENERATED_ARTIFACTS];
const CANDIDATE_BASE = "${{ needs.changes.outputs.candidateBase }}";
/** The one step of the job that fetches: the candidate base commit. */
const fetchSteps = () => job.steps.filter((s) => /\bgit fetch\b/.test(String(s.run ?? "")));
const gateList = () => {
  const match = /^\s*gates=\(([^)]*)\)$/m.exec(gatesStep().run);
  assert.ok(match, "gates=(...) list");
  return match[1].trim().split(/\s+/);
};

test("the pre-flight job runs on full-code and pre-admission refs, shallow and short", () => {
  assert.ok(job, `ci.yml must define ${JOB_ID}`);
  assert.equal(job.name, "Candidate Pre-flight (static)");
  assert.deepEqual([job.needs].flat(), ["changes"]);
  // full-code: the same condition as Package Artifact, so a skip is never "required skipped".
  // Package Artifact also stays off an omni-queue preflight ref; this job is one of the three
  // that run there (tests/unit/merge-queue/workflows.test.mjs).
  const fullCode =
    "github.event_name != 'pull_request' || needs.changes.outputs.queueCandidate == 'true'";
  assert.equal(job.if, `\${{ ${fullCode} }}`);
  assert.equal(
    ci.jobs["package-artifact"].if,
    `\${{ needs.changes.outputs.preflight != 'true' && (${fullCode}) }}`
  );
  assert.equal(job["runs-on"], "ubuntu-latest", "candidates contain fork code: hosted only");
  assert.ok(job["timeout-minutes"] <= 15, "a short limit");
  const checkout = job.steps.find((s) => String(s.uses ?? "").startsWith("actions/checkout@"));
  assert.equal(checkout.with["fetch-depth"], 1);
  assert.equal(checkout.with["persist-credentials"], false);
});

test("Gate / CI requires it and the queue classifies its failure at once", () => {
  const verdict = ci.jobs["admission-verdict"];
  assert.ok([verdict.needs].flat().includes(JOB_ID), "admission-verdict needs it");
  const rule = policy.profiles.ci.jobs[JOB_ID];
  assert.deepEqual(
    { when: rule?.when, disposition: rule?.disposition },
    { when: "full-code", disposition: "required" }
  );
  assert.ok(queueConfig.deterministicChecks.includes(job.name), "listed in deterministicChecks");
  assert.ok(!queueConfig.advisoryChecks.includes(job.name), "never advisory");
});

test("it never cancels, never runs a test, and takes its shell values from env", () => {
  for (const step of job.steps) {
    assert.equal(step["continue-on-error"], undefined, step.name ?? step.uses);
    assert.doesNotMatch(String(step.run ?? ""), /\bcancel\b/, "a cancel reads as infrastructure");
    assert.doesNotMatch(String(step.run ?? ""), /--test\b|vitest|playwright|npm (run )?test\b/);
    assert.doesNotMatch(String(step.run ?? ""), /\$\{\{/, "an expression inside a script");
  }
  assert.equal(job["continue-on-error"], undefined);
});

test("the gate list: three cross-file gates, three whole-tree gates and generated artifacts", () => {
  assert.deepEqual(gateList(), [
    "typecheck:core",
    "check:migration-numbering",
    "check:known-symbols",
    BOUNDARY,
    "check:cycles:ratchet",
    "check:feature-flags-index",
    GENERATED_ARTIFACTS,
  ]);
});

test("every gate of the fast job is also a step of Lint", () => {
  const lint = ci.jobs.lint.steps.filter((s) => typeof s.run === "string");
  for (const gate of gateList()) {
    const command = new RegExp(`^\\s*npm run ${gate}(?![\\w:-])`, "m");
    const step = lint.find((s) => command.test(s.run));
    assert.ok(step, `${gate} is not a step of Lint`);
    assert.equal(step["continue-on-error"], undefined, `${gate} is blocking in Lint`);
  }
  // The boundary gate is base-relative in both jobs, on the same candidate base.
  const boundary = lint.find((s) => s.run.includes(`npm run ${BOUNDARY}`));
  assert.ok(boundary.env.PR_BASE_SHA.includes("needs.changes.outputs.candidateBase"));
  assert.equal(gatesStep().env.BASE_SHA, CANDIDATE_BASE);
});

test("the base fetch step is a setup step for the classifier", () => {
  const [step, ...others] = fetchSteps();
  assert.ok(step, "one step of the job fetches the candidate base commit");
  assert.deepEqual(others, [], "and only one");
  assert.equal(isSetupStep(step.name), true, `${step.name}: the classifier recognizes setup`);
  // Controls: the name the same step has in Quality Gates (Extended) would make a failed fetch a
  // red of the batch, and the gates step stays a step of the job's own (its red is the batch's).
  assert.equal(isSetupStep("Fetch the omni-queue candidate base commit"), false);
  assert.equal(isSetupStep(GATES_STEP), false);
  const index = (s) => job.steps.indexOf(s);
  const checkout = job.steps.find((s) => String(s.uses ?? "").startsWith("actions/checkout@"));
  assert.ok(index(checkout) < index(step), "after the checkout");
  assert.ok(index(step) < index(gatesStep()), "before the gates");
  assert.equal(step.env.BASE_SHA, CANDIDATE_BASE);
  assert.equal(step.if, undefined, "it decides in the script: no base, nothing to fetch");
  // One commit, never history: the job's own checkout stays depth 1.
  assert.match(step.run, /git fetch --no-tags --depth=1 origin "\$BASE_SHA"/);
  assert.equal(step.run.match(/\bgit fetch --/g).length, 1);
  // A real candidate gains no step that looks at preflight refs.
  assert.doesNotMatch(JSON.stringify(job), /outputs\.preflight|\/pf/);
});

test("the base fetch step invokes git fetch only through timeout 60", () => {
  const [step] = fetchSteps();
  assert.equal(step.run.match(/\bgit fetch\b/g)?.length, 1);
  assert.match(step.run, /^\s*if timeout 60 git fetch --no-tags --depth=1 origin "\$BASE_SHA";/m);
});

// Like the real npm: without --silent it prints the "> pkg@version script" banner, whose second
// line names a config file of the checkout (tsconfig.typecheck-core.json is created below). The
// log gets one line per call: the gate, then whatever the step passed after it.
const FAKE_NPM = `#!/usr/bin/env bash
silent=0
words=()
for arg in "$@"; do
  if [ "$arg" = "--silent" ]; then silent=1; else words+=("$arg"); fi
done
gate="\${words[1]}"
printf '%s\\n' "\${words[*]:1}" >> "$FAKE_NPM_LOG"
if [ "$silent" -eq 0 ]; then
  printf '\\n> omniroute@3.8.55 %s\\n> tsc --pretty false -p tsconfig.typecheck-core.json\\n\\n' "$gate"
fi
if [ "$gate" = "\${FAKE_FAIL:-}" ]; then printf '%s\\n' "$FAKE_OUT"; exit "\${FAKE_RC:-2}"; fi
echo ok
`;

// Git as the runner has it: no user or system configuration, and nothing a hook passed down.
const GIT_ENV = {
  GIT_CONFIG_GLOBAL: "/dev/null",
  GIT_CONFIG_NOSYSTEM: "1",
  GIT_AUTHOR_NAME: "t",
  GIT_AUTHOR_EMAIL: "t@example.invalid",
  GIT_COMMITTER_NAME: "t",
  GIT_COMMITTER_EMAIL: "t@example.invalid",
};
function git(cwd, args, input = "") {
  const res = spawnSync("git", args, {
    cwd,
    encoding: "utf8",
    input,
    env: { PATH: process.env.PATH, ...GIT_ENV },
  });
  assert.equal(res.status, 0, `git ${args.join(" ")}: ${res.stderr}`);
  return res.stdout.trim();
}
const EMPTY_TREE = (dir) => git(dir, ["hash-object", "-t", "tree", "-w", "--stdin"]);
/** A repository at dir holding one commit that no ref names; returns its sha. */
function repoWithCommit(dir, message = "base") {
  git(dir, ["init", "-q"]);
  return git(dir, ["commit-tree", EMPTY_TREE(dir), "-m", message]);
}
const hasCommit = (dir, sha) =>
  spawnSync("git", ["cat-file", "-e", `${sha}^{commit}`], {
    cwd: dir,
    env: { PATH: process.env.PATH, ...GIT_ENV },
  }).status === 0;

/** Runs a step's script as GitHub does (bash -e -o pipefail) in dir, with exactly this env. */
function runScript(dir, script, env) {
  writeFileSync(join(dir, "step.sh"), script);
  return spawnSync("bash", ["--noprofile", "--norc", "-e", "-o", "pipefail", "step.sh"], {
    cwd: dir,
    encoding: "utf8",
    env,
  });
}

/**
 * The gates step in a checkout that holds the candidate base commit (`res.base`) by default.
 * A test can override BASE_SHA through `env` or provide its own checkout and base SHA.
 */
function runGates(t, env, checkout) {
  const dir = checkout?.work ?? mkdtempSync(join(tmpdir(), "candidate-preflight-"));
  if (!checkout) t.after(() => rmSync(dir, { recursive: true, force: true }));
  const bin = join(dir, "bin");
  mkdirSync(bin);
  writeFileSync(join(bin, "npm"), FAKE_NPM);
  chmodSync(join(bin, "npm"), 0o755);
  mkdirSync(join(dir, "src", "lib"), { recursive: true });
  writeFileSync(join(dir, "src", "lib", "broken.ts"), "export {};\n");
  writeFileSync(join(dir, "tsconfig.typecheck-core.json"), "{}\n");
  mkdirSync(join(dir, "config", "quality"), { recursive: true });
  writeFileSync(join(dir, "config", "quality", "e2e-timings.json"), "{}\n");
  const base = checkout?.baseSha ?? repoWithCommit(dir);
  const files = { FAKE_NPM_LOG: join(dir, "npm-log"), GITHUB_STEP_SUMMARY: join(dir, "summary") };
  writeFileSync(files.FAKE_NPM_LOG, "");
  writeFileSync(files.GITHUB_STEP_SUMMARY, "");
  const res = runScript(dir, gatesStep().run, {
    PATH: `${bin}:${process.env.PATH}`,
    TMPDIR: dir,
    ...GIT_ENV,
    ...files,
    BASE_SHA: base,
    ...env,
  });
  return {
    code: res.status,
    stdout: res.stdout,
    stderr: res.stderr,
    base,
    calls: readFileSync(files.FAKE_NPM_LOG, "utf8").split("\n").filter(Boolean),
    summary: readFileSync(files.GITHUB_STEP_SUMMARY, "utf8"),
  };
}
/** What the step asks npm for, one line per gate, when the candidate base is `base`. */
const expectedCalls = (base) =>
  gateList().map((gate) => {
    if (gate === BOUNDARY) return `${gate} -- --base-ref ${base}`;
    if (gate === GENERATED_ARTIFACTS) return `${gate} -- --mode=pr --pinned-base=${base}`;
    return gate;
  });

test("green: every gate runs and the step passes", (t) => {
  const res = runGates(t, {});
  assert.equal(res.code, 0, res.stderr);
  assert.deepEqual(res.calls, expectedCalls(res.base), "both base-relative gates get the base");
  assert.doesNotMatch(res.stdout, /::error|::warning/);
  assert.equal(res.summary, `Pre-flight: ${gateList().length} gate(s) green\n`);
});

test("red: the failed gate is annotated with its file, and the later gates still run", (t) => {
  const [first] = gateList();
  const res = runGates(t, {
    FAKE_FAIL: first,
    FAKE_OUT: "src/lib/broken.ts(3,7): error TS2304: Cannot find name 'x'.",
  });
  assert.equal(res.code, 1, "failure, never a cancel");
  assert.deepEqual(res.calls, expectedCalls(res.base), "non-fail-fast");
  assert.match(
    res.stdout,
    new RegExp(
      `^::error file=src/lib/broken\\.ts,title=Pre-flight: ${first}::${first} failed \\(exit 2\\)`,
      "m"
    )
  );
  assert.match(res.stdout, /error TS2304/);
  assert.match(res.summary, new RegExp(`1 gate\\(s\\) failed: ${first}`));
});

test("red without a file of the checkout: the annotation still names the gate", (t) => {
  const gate = "check:feature-flags-index";
  const res = runGates(t, {
    FAKE_FAIL: gate,
    FAKE_OUT: "duplicate migration number in nowhere/x.sql",
  });
  assert.equal(res.code, 1);
  assert.match(res.stdout, new RegExp(`^::error title=Pre-flight: ${gate}::${gate} failed`, "m"));
  assert.doesNotMatch(res.stdout, /::error file=/);
});

// The real failure lines of two gates (independent review, 2026-11-29): neither carries an
// English keyword, and under `bash -e -o pipefail` a failing grep in an assignment used to end
// the step there, with no annotation and the later gates never run.
for (const [gate, out] of [
  ["check:migration-numbering", "✗ prefixo de versão duplicado 241"],
  ["check:known-symbols", "[known-symbols] 2 símbolo(s) falharam"],
  ["check:known-symbols", "something unexpected happened"],
  [
    "check:cycles:ratchet",
    "[cycles] RATCHET FAIL - 15 cycles exceeds the quality-baseline.json ceiling of 14.",
  ],
  ["check:feature-flags-index", "[feature-flags] ✗ index.ts: NEW_FLAG: flag file not in the index"],
]) {
  test(`red with the real output of ${gate} (${out}): annotated, and the loop goes on`, (t) => {
    const res = runGates(t, { FAKE_FAIL: gate, FAKE_OUT: out });
    assert.equal(res.code, 1, res.stderr);
    assert.deepEqual(res.calls, expectedCalls(res.base), "every gate still runs");
    const line = res.stdout.split("\n").find((l) => l.startsWith("::error"));
    assert.ok(line, res.stdout);
    assert.match(line, new RegExp(`title=Pre-flight: ${gate}::${gate} failed \\(exit 2\\): `));
    assert.ok(line.endsWith(out), line);
    assert.match(res.summary, new RegExp(`1 gate\\(s\\) failed: ${gate}`));
  });
}

test("red on the boundary gate: annotated with its verdict, and the later gates still run", (t) => {
  // The verdict line of measure-boundary.mjs (evaluateBoundaryRatchetRelative). It is longer
  // than what an annotation keeps (cut -c1-300); the counts come first, so they survive the cut.
  const verdict =
    "[boundary] RATCHET FAIL - this PR adds open-sse → src edges (head 775, base 774, baseline " +
    "ceiling 774; effective ceiling max(ceiling, base) = 774). The engine must not gain new " +
    "imports from src/: move the code into open-sse/ or inject it. Run `npm run quality:boundary` " +
    "for the full edge list. Do not raise the ceiling to make this gate green.";
  const res = runGates(t, {
    FAKE_FAIL: BOUNDARY,
    FAKE_OUT: `[boundary] PR mode (--base-ref 0123456789ab): 774 open-sse → src edges on the base.\n${verdict}`,
  });
  assert.equal(res.code, 1, res.stderr);
  assert.deepEqual(res.calls, expectedCalls(res.base), "every gate still runs");
  const errors = res.stdout.split("\n").filter((l) => l.startsWith("::error"));
  assert.equal(errors.length, 1, res.stdout);
  const prefix = `::error title=Pre-flight: ${BOUNDARY}::${BOUNDARY} failed (exit 2): `;
  assert.ok(errors[0].startsWith(prefix + verdict.slice(0, 250)), errors[0]);
  assert.doesNotMatch(res.stdout, /::warning/);
  assert.equal(res.summary, `Pre-flight: 1 gate(s) failed: ${BOUNDARY}\n`);
});

const BASE_MEASUREMENT_FALLBACK = "falling back to the absolute ceiling";

test("the boundary fallback marker used by the workflow matches measure-boundary.mjs", () => {
  const warning = read("scripts/quality/measure-boundary.mjs").match(
    /^\s*console\.error\(\s*(`\[boundary\] WARNING --base-ref [^`]+`)\s*\);/m
  )?.[1];
  assert.ok(warning?.includes(BASE_MEASUREMENT_FALLBACK), "the marker is in the printed warning");
  assert.ok(gatesStep().run.includes(BASE_MEASUREMENT_FALLBACK));
});

test("a boundary failure on the absolute ceiling is skipped when base measurement failed", (t) => {
  // The warning emitted by measure-boundary.mjs when measuring --base-ref throws.
  const fallback =
    "[boundary] WARNING --base-ref 0123456789ab could not be measured (git archive failed); falling back to the absolute ceiling.";
  const res = runGates(t, {
    FAKE_FAIL: BOUNDARY,
    FAKE_OUT: `${fallback}\n[boundary] RATCHET FAIL - open-sse → src edges exceed the quality-baseline.json ceiling (775 edges, ceiling 774).`,
  });
  assert.equal(res.code, 0, res.stdout + res.stderr);
  assert.deepEqual(res.calls, expectedCalls(res.base), "every gate still runs");
  assert.match(
    res.stdout,
    /^::warning title=Pre-flight: check:boundary:ratchet skipped::.*base.*could not be measured.*$/m
  );
  assert.doesNotMatch(res.stdout, /::error|Lint judges it/);
  assert.equal(res.summary, `Pre-flight: 6 gate(s) green (skipped: ${BOUNDARY})\n`);
});

const GENERATED_ARTIFACTS_FAIL = "[generated-artifacts] FAIL";

test("the generated-artifact failure marker used by the workflow matches the gate", () => {
  const source = read("scripts/check/check-generated-artifacts.mjs");
  const tag = source.match(/^export const GENERATED_ARTIFACT_TAG = "([^"]+)";/m)?.[1];
  const verdict = source.match(/^\s*`\$\{GENERATED_ARTIFACT_TAG\}( FAIL) — /m)?.[1];
  assert.equal(`${tag}${verdict}`, GENERATED_ARTIFACTS_FAIL);
  assert.ok(gatesStep().run.includes(String.raw`^\[generated-artifacts\] FAIL `));
});

test("a generated-artifact failure verdict makes the step fail after running every gate", (t) => {
  // The gate's real output in Actions for an artifact the batch edited: the failure line, its
  // own file annotation (printed by check-generated-artifacts.mjs), then the verdict.
  const artifact = "config/quality/e2e-timings.json";
  const problem = `${artifact} misses 1 spec(s): b.spec.ts — run \`node scripts/quality/balance-e2e-shards.mjs --sync\``;
  const fileAnnotation = `::error file=${artifact},title=check:generated-artifacts: stale::${problem}`;
  const res = runGates(t, {
    FAKE_FAIL: GENERATED_ARTIFACTS,
    // The gate's verdict exit code (1); an error exits 2.
    FAKE_RC: "1",
    FAKE_OUT:
      `[generated-artifacts] ✗ ${problem}\n` +
      `${fileAnnotation}\n` +
      `${GENERATED_ARTIFACTS_FAIL} — 1 of 1 judged generated artifact(s) differ from their generator`,
  });
  assert.equal(res.code, 1, res.stderr);
  assert.deepEqual(res.calls, expectedCalls(res.base));
  assert.deepEqual(res.stdout.match(/^::error .+$/gm), [
    fileAnnotation,
    `::error title=Pre-flight: ${GENERATED_ARTIFACTS}::${GENERATED_ARTIFACTS} failed (exit 1): [generated-artifacts] ✗ ${problem}`,
  ]);
  assert.doesNotMatch(res.stdout, /::warning/);
  assert.equal(res.summary, `Pre-flight: 1 gate(s) failed: ${GENERATED_ARTIFACTS}\n`);
});

test("the generated-artifact gate is skipped on a nonzero exit without a failure verdict", (t) => {
  for (const output of [
    "[generated-artifacts] error: could not resolve pinned base",
    "[generated-artifacts] mode=pr (flag: --mode=pr); no diff base to tell which generated artifacts this change edits — judging all 17 strictly (fail-closed)",
    "Error: the script could not run",
  ]) {
    const res = runGates(t, { FAKE_FAIL: GENERATED_ARTIFACTS, FAKE_OUT: output });
    assert.equal(res.code, 0, res.stdout + res.stderr);
    assert.deepEqual(res.calls, expectedCalls(res.base));
    assert.deepEqual(res.stdout.match(/^::warning .+$/gm), [
      `::warning title=Pre-flight: ${GENERATED_ARTIFACTS} skipped::${GENERATED_ARTIFACTS} did not run against the candidate base in this job because it exited without a verdict (see the step log).`,
    ]);
    assert.doesNotMatch(res.stdout, /::error/);
    assert.equal(res.summary, `Pre-flight: 6 gate(s) green (skipped: ${GENERATED_ARTIFACTS})\n`);
  }
});

test("exit 1 without the FAIL line is not a verdict either", (t) => {
  const res = runGates(t, {
    FAKE_FAIL: GENERATED_ARTIFACTS,
    FAKE_RC: "1",
    FAKE_OUT: "[generated-artifacts] ✗ something, but no verdict line",
  });
  assert.equal(res.code, 0, res.stdout + res.stderr);
  assert.match(res.stdout, /^::warning title=Pre-flight: check:generated-artifacts skipped::/m);
  assert.doesNotMatch(res.stdout, /::error/);
});

test("an error exit is never a verdict, even when its text carries the FAIL line", (t) => {
  // An exception message can hold any text (a provider id in a renderer error, say). Exit 2 is the
  // gate's error code, so the step skips the gate whatever the output says.
  const res = runGates(t, {
    FAKE_FAIL: GENERATED_ARTIFACTS,
    FAKE_RC: "2",
    FAKE_OUT: `[generated-artifacts] error: bad row\n${GENERATED_ARTIFACTS_FAIL} — injected by the message`,
  });
  assert.equal(res.code, 0, res.stdout + res.stderr);
  assert.match(res.stdout, /^::warning title=Pre-flight: check:generated-artifacts skipped::/m);
  assert.doesNotMatch(res.stdout, /::error/);
});

test("the gate exits 1 only with its verdict and 2 on an error", () => {
  const source = read("scripts/check/check-generated-artifacts.mjs");
  assert.match(source, /process\.exit\(failed\.length > 0 \? 1 : 0\)/);
  const handler = source.slice(source.indexOf("main().catch("));
  assert.match(handler, /process\.exit\(2\)/);
  assert.doesNotMatch(handler, /process\.exit\(1\)/);
});

// Without its base the script falls back to the absolute ceiling of quality-baseline.json
// (measure-boundary.mjs), which reds a clean batch on a base that drifted.
const UNKNOWN_SHA = "0123456789abcdef0123456789abcdef01234567";
const EMPTY_TREE_SHA = "4b825dc642cb6eb9a060e54bf8d69288fbee4904";
const NO_BASE = [
  ["no candidate base (a ref that is not a queue candidate)", "", "notice", /no candidate base/],
  ["a base commit the checkout does not hold", UNKNOWN_SHA, "warning", /not in the checkout/],
  [
    "an object of the checkout that is not a commit",
    EMPTY_TREE_SHA,
    "warning",
    /not in the checkout/,
  ],
  ["a value that is not a commit id", "--batch-all-objects", "warning", /invalid/],
];

test("the base-relative gates never run without their base", async (t) => {
  // Read: the guard is in the script, before the one place that runs a gate.
  const script = gatesStep().run;
  const guard = script.indexOf('git cat-file -e "$BASE_SHA^{commit}"');
  const npmRuns = [...script.matchAll(/^\s*npm run\b.*$/gm)];
  assert.ok(guard > 0, "the guard");
  assert.equal(npmRuns.length, 1, "one place runs a gate");
  assert.ok(guard < npmRuns[0].index, "the guard precedes the gate");
  assert.match(script, /--base-ref "\$BASE_SHA"/);
  assert.match(script, /--mode=pr "--pinned-base=\$BASE_SHA"/);
  // Executed: neither gate is asked for, exactly one skip annotation is emitted per gate,
  // the other gates run and the step passes.
  const others = gateList().filter((gate) => !BASE_RELATIVE_GATES.includes(gate));
  for (const [name, baseSha, level, reason] of NO_BASE) {
    await t.test(name, (scenario) => {
      const res = runGates(scenario, { BASE_SHA: baseSha });
      assert.equal(res.code, 0, res.stderr);
      assert.deepEqual(res.calls, others);
      const annotations = res.stdout.match(/^::(?:notice|warning) .+$/gm) ?? [];
      assert.equal(annotations.length, BASE_RELATIVE_GATES.length, res.stdout);
      for (const [index, gate] of BASE_RELATIVE_GATES.entries()) {
        assert.match(
          annotations[index],
          new RegExp(`^::${level} title=Pre-flight: ${gate} skipped::`)
        );
        assert.match(annotations[index], /did not run in this job/);
        assert.match(annotations[index], reason);
      }
      assert.doesNotMatch(res.stdout, /::error|Lint judges it/);
      assert.equal(
        res.summary,
        `Pre-flight: ${others.length} gate(s) green (skipped: ${BASE_RELATIVE_GATES.join(" ")})\n`
      );
    });
  }
  // Control: with the commit in the checkout the same harness runs both (the green test above).
  const withBase = runGates(t, {});
  assert.ok(withBase.calls.includes(`${BOUNDARY} -- --base-ref ${withBase.base}`));
  assert.ok(
    withBase.calls.includes(`${GENERATED_ARTIFACTS} -- --mode=pr --pinned-base=${withBase.base}`)
  );
});

test("skipped base-relative gates hide no red: another gate still fails the step", (t) => {
  const gate = "check:cycles:ratchet";
  for (const [baseSha, level] of [
    ["", "notice"],
    [UNKNOWN_SHA, "warning"],
  ]) {
    const res = runGates(t, {
      BASE_SHA: baseSha,
      FAKE_FAIL: gate,
      FAKE_OUT: "[cycles] RATCHET FAIL",
    });
    assert.equal(res.code, 1, res.stderr);
    assert.match(res.stdout, new RegExp(`^::error title=Pre-flight: ${gate}::${gate} failed`, "m"));
    for (const skipped of BASE_RELATIVE_GATES) {
      assert.match(
        res.stdout,
        new RegExp(`^::${level} title=Pre-flight: ${skipped} skipped::`, "m")
      );
    }
    assert.equal(
      res.summary,
      `Pre-flight: 1 gate(s) failed: ${gate} (skipped: ${BASE_RELATIVE_GATES.join(" ")})\n`
    );
  }
});

/**
 * The base fetch step in a depth-1-like checkout: a repository whose `origin` is another one
 * that holds the base commit (or a path that does not exist). `sleep` is a fake that records
 * its argument, so the retries do not wait.
 */
function runFetch(
  t,
  { originExists = true, baseSha, sleepLogName = "sleeps", timesOut = false } = {}
) {
  const dir = mkdtempSync(join(tmpdir(), "candidate-preflight-fetch-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const bin = join(dir, "bin");
  const origin = join(dir, "origin");
  const work = join(dir, "work");
  for (const d of [bin, origin, work]) mkdirSync(d);
  const sleeps = join(dir, sleepLogName);
  writeFileSync(sleeps, "");
  writeFileSync(
    join(bin, "sleep"),
    `#!/usr/bin/env bash\nprintf '%s\\n' "$1" >> "$FAKE_SLEEP_LOG"\n`
  );
  chmodSync(join(bin, "sleep"), 0o755);
  if (timesOut) {
    writeFileSync(
      join(bin, "timeout"),
      '#!/usr/bin/env bash\necho "simulated fetch timeout" >&2\nexit 124\n',
      { mode: 0o755 }
    );
  }
  const base = repoWithCommit(origin);
  // A commit no ref names, as a base that moved on: the server must accept a want by id.
  git(origin, ["config", "uploadpack.allowAnySHA1InWant", "true"]);
  repoWithCommit(work, "the tested commit");
  git(work, ["remote", "add", "origin", `file://${originExists ? origin : join(dir, "gone")}`]);
  const [step] = fetchSteps();
  const env = {
    PATH: `${bin}:${process.env.PATH}`,
    ...GIT_ENV,
    LC_ALL: "C",
    BASE_SHA: baseSha ?? base,
    FAKE_SLEEP_LOG: sleeps,
  };
  const run = () => {
    const res = runScript(work, step.run, env);
    return { code: res.status, stdout: res.stdout, stderr: res.stderr };
  };
  return {
    base,
    baseSha: env.BASE_SHA,
    work,
    run,
    sleeps: () => readFileSync(sleeps, "utf8").split("\n").filter(Boolean),
  };
}

test("the base fetch step brings the one commit the boundary gate compares with", (t) => {
  const repo = runFetch(t);
  assert.equal(hasCommit(repo.work, repo.base), false, "not in the checkout before");
  const first = repo.run();
  assert.equal(first.code, 0, first.stderr);
  assert.equal(hasCommit(repo.work, repo.base), true, "the guard of the gates step now holds");
  const again = repo.run();
  assert.equal(again.code, 0, again.stderr);
  assert.match(again.stdout, /already in the checkout/);
  assert.deepEqual(repo.sleeps(), []);
});

test("the base fetch step does nothing and succeeds on a ref with no candidate base", (t) => {
  for (const baseSha of ["", "not-a-commit-id"]) {
    const repo = runFetch(t, { originExists: false, baseSha });
    const res = repo.run();
    assert.equal(res.code, 0, res.stderr);
    assert.doesNotMatch(res.stdout + res.stderr, /::error|fatal/, "no fetch was tried");
    assert.deepEqual(repo.sleeps(), []);
  }
});

test("a base commit that cannot be fetched warns and succeeds after 3 attempts", (t) => {
  const repo = runFetch(t, { originExists: false, baseSha: UNKNOWN_SHA });
  const res = repo.run();
  assert.equal(res.code, 0, res.stdout + res.stderr);
  const warnings = res.stdout.match(/^::warning .+$/gm) ?? [];
  assert.equal(warnings.length, 1, res.stdout);
  assert.match(warnings[0], /^::warning title=Pre-flight: candidate base not fetched::/);
  assert.ok(
    warnings[0].includes(`Git fetch of base commit ${repo.baseSha} failed after 3 attempts.`),
    warnings[0]
  );
  assert.match(
    warnings[0],
    /after 3 attempts\. The step succeeds\. The gates step will skip the base-relative gates unless the base commit is in the checkout\.$/
  );
  assert.doesNotMatch(res.stdout, /::error/);
  assert.equal(res.stderr.match(/^fatal: Could not read from remote repository\.$/gm)?.length, 3);
  assert.deepEqual(repo.sleeps(), ["2", "5"]);
});

test("three base fetch timeouts warn once and the step succeeds", (t) => {
  const repo = runFetch(t, { originExists: false, baseSha: UNKNOWN_SHA, timesOut: true });
  const res = repo.run();
  assert.equal(res.stderr.match(/^simulated fetch timeout$/gm)?.length, 3, res.stderr);
  assert.equal(res.code, 0, res.stdout + res.stderr);
  const warnings = res.stdout.match(/^::warning .+$/gm) ?? [];
  assert.equal(warnings.length, 1, res.stdout);
  assert.match(warnings[0], /^::warning title=Pre-flight: candidate base not fetched::/);
  assert.doesNotMatch(res.stdout, /::error/);
  assert.deepEqual(repo.sleeps(), ["2", "5"]);
});

test("after an unsuccessful base fetch the gates step skips the base-relative gates and passes", (t) => {
  const repo = runFetch(t, { originExists: false, baseSha: UNKNOWN_SHA });
  const fetch = repo.run();
  assert.equal(fetch.code, 0, fetch.stdout + fetch.stderr);
  assert.equal(hasCommit(repo.work, repo.baseSha), false);
  const res = runGates(t, {}, repo);
  assert.equal(res.code, 0, res.stderr);
  assert.deepEqual(
    res.calls,
    gateList().filter((gate) => !BASE_RELATIVE_GATES.includes(gate))
  );
  assert.match(res.stdout, /^::warning title=Pre-flight: check:boundary:ratchet skipped::/m);
  assert.match(res.stdout, /^::warning title=Pre-flight: check:generated-artifacts skipped::/m);
  assert.doesNotMatch(res.stdout, /::error/);
  assert.equal(
    res.summary,
    `Pre-flight: 5 gate(s) green (skipped: ${BASE_RELATIVE_GATES.join(" ")})\n`
  );
});

test("the fake sleep records retry delays with quotes in its log path", (t) => {
  const repo = runFetch(t, { originExists: false, sleepLogName: 'sleeps "retry"' });
  repo.run();
  assert.deepEqual(repo.sleeps(), ["2", "5"]);
});

test("the annotation points at the failing source file, not at the npm banner's config", (t) => {
  const res = runGates(t, {
    FAKE_FAIL: "typecheck:core",
    FAKE_OUT: "src/lib/broken.ts(84,14): error TS2339: Property 'x' does not exist.",
  });
  assert.equal(res.code, 1, res.stderr);
  assert.match(
    res.stdout,
    /^::error file=src\/lib\/broken\.ts,title=Pre-flight: typecheck:core::/m
  );
  assert.doesNotMatch(res.stdout, /file=tsconfig/);
  assert.match(gatesStep().run, /npm run --silent "\$g"/);
});

test("the generated-skills gate is not in the pre-flight: on depth 1 it can only skip", () => {
  assert.ok(!gateList().includes("check:agent-skills-sync"));
  const lintRuns = ci.jobs.lint.steps.map((s) => String(s.run ?? "")).join("\n");
  assert.ok(lintRuns.includes("npm run check:agent-skills-sync"), "it stays in Lint");
});

test("the pre-flight installs with the Bun gate profile, because check:known-symbols runs on Bun", () => {
  // Without the lockfile Bun binary (placed by its postinstall), check:known-symbols fails with
  // "Bun's postinstall script was not run" on every candidate (b155, 30/11).
  const install = job.steps.find((s) => s.uses === "./.github/actions/npm-ci-retry");
  assert.ok(install, "the pre-flight installs through npm-ci-retry");
  if (gateList().includes("check:known-symbols")) {
    assert.equal(install.with?.["install-scripts-profile"], "ci-bun-gates");
  }
});
