// Unit coverage is merged per shard and the Coverage job decides on the 16 partials: each
// unit shard folds the raw coverage it sealed into one partial and uploads it, and Coverage
// selects the partial of each shard's chosen attempt, downloads it by id, folds them with
// "combine" and renders the report that the thresholds and the ratchet judge. Every event runs
// these steps, none of them may fail silently, and the raw coverage of a green shard is not
// uploaded any more (docs/architecture/QUALITY_GATES.md, "Unit coverage: merged per shard").
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { cp, mkdir, mkdtemp, readFile, rename, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { load } from "js-yaml";

const read = (path) => readFileSync(new URL("../../../" + path, import.meta.url), "utf8");
const ci = load(read(".github/workflows/ci.yml"));
const unit = ci.jobs["test-unit"];
const coverage = ci.jobs["test-coverage"];
const UNIT_STEPS = [
  "Package successful shard coverage",
  "Merge shard coverage into a partial",
  "Upload shard partial coverage",
  "Preserve raw coverage from failed shards",
];
const COVERAGE_STEPS = [
  "Select coverage producers for this attempt",
  "Download all shard coverage",
  "Merge + report + gate",
];
const named = (job, name) => {
  const steps = job.steps.filter((step) => step.name === name);
  assert.equal(steps.length, 1, "one step named " + name);
  return steps[0];
};
const indexOf = (job, name) => job.steps.indexOf(named(job, name));
const commands = (step) =>
  String(step.run ?? "")
    .replace(/\\\n[ \t]{0,40}/g, " ")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));
// The identity arguments every evidence command takes after its input, output and shard.
const BINDING = '"$GITHUB_SHA" "$GITHUB_RUN_ID" "$GITHUB_RUN_ATTEMPT" "$GITHUB_WORKSPACE"';
const UPLOAD = /^actions\/upload-artifact@[a-f0-9]{40}$/;
const root = resolve(fileURLToPath(new URL("../../../", import.meta.url)));
const posix = { skip: process.platform === "win32" };

test("each unit shard merges the artifact it sealed and uploads the partial, on every event", () => {
  const positions = UNIT_STEPS.map((name) => indexOf(unit, name));
  assert.deepEqual(
    positions,
    positions.map((_, offset) => positions[0] + offset),
    "packaging, merge, upload, then the failure fallback, in this order"
  );
  assert.equal(positions.at(-1), unit.steps.length - 1, "the failure fallback comes last");
  const [pack, merge, upload, failed] = UNIT_STEPS.map((name) => named(unit, name));
  for (const step of [pack, merge, upload]) {
    // No condition and no continue-on-error: these steps decide on every event.
    assert.equal(step.if, undefined, step.name);
    assert.equal(step["continue-on-error"], undefined, step.name);
  }
  const sealed = / pack \S+ (\S+) /.exec(pack.run)[1];
  // The whole command of the step, so its exit status is the step's.
  assert.deepEqual(commands(merge), [
    "timeout --kill-after=30s 300 node scripts/ci/prepare-v8-coverage.mjs merge-shard " +
      sealed +
      ' coverage-partial-upload "$TEST_SHARD" ' +
      BINDING,
  ]);
  // A hung merge must fail its step, not run into the job limit: a job cancelled at its limit
  // skips the failure() fallback below, and the shard's raw coverage would be lost with it.
  assert.equal(merge["timeout-minutes"], 6, "measured 55–90 s; the ceiling leaves 4×");
  assert.ok(merge["timeout-minutes"] < unit["timeout-minutes"]);
  assert.equal(merge.env.TEST_SHARD, pack.env.TEST_SHARD);
  assert.equal(merge.env.NODE_V8_COVERAGE, undefined);
  // Its own heap, not the Coverage job's (see the next test).
  assert.match(merge.env.NODE_OPTIONS, /^--max-old-space-size=\d+$/);
  assert.match(upload.uses, UPLOAD);
  assert.equal(upload.with.name, "coverage-partial-${{ github.run_attempt }}-${{ matrix.shard }}");
  assert.equal(upload.with.path, "coverage-partial-upload/");
  assert.equal(upload.with["if-no-files-found"], "error");
  // The retention of the raw artifact it replaces: a rerun of Coverage days later reads it.
  assert.equal(upload.with["retention-days"], undefined);
  // A red shard still keeps its raw files; a green shard uploads only its partial.
  assert.equal(failed.if, "failure()");
  assert.equal(failed.with.path, "coverage-shard/*.json");
  assert.match(String(failed.with.name), /^failed-unit-coverage-/);
  const uploads = unit.steps.filter((step) => UPLOAD.test(String(step.uses ?? "")));
  assert.deepEqual(
    uploads.map((step) => step.name),
    [upload.name, failed.name]
  );
  assert.ok(!JSON.stringify(unit.steps).includes("coverage-shard-upload/"), "no raw upload");
  // The merge replaced the raw upload in the same limit, on every event.
  assert.equal(unit["timeout-minutes"], 35);
  assert.equal(unit["continue-on-error"], undefined);
});

// b156, shard 3 (job 142010779551): the merge hung from 16:52 until the job limit cancelled
// the job at 17:22; the step's timeout-minutes never fired and the failure() fallback never ran.
test("a hung or runaway merge fails its own step, from inside the job's shell", async () => {
  const merge = named(unit, "Merge shard coverage into a partial");
  const ceiling = /^timeout --kill-after=(\d+)s (\d+) node /.exec(commands(merge)[0]);
  assert.ok(ceiling, "the command carries its own ceiling");
  const [killAfter, seconds] = [Number(ceiling[1]), Number(ceiling[2])];
  // Measured 39–57 s over 823 merges (2026-11-29/30): at least 4× the slowest.
  assert.ok(seconds >= 4 * 57, String(seconds));
  // SIGKILL lands before the agent's own ceiling, which stays as the backstop.
  assert.ok(seconds + killAfter < merge["timeout-minutes"] * 60);
  assert.ok(merge["timeout-minutes"] < unit["timeout-minutes"]);

  // Every isolate takes the heap limit: the main thread and each verification thread "auto"
  // starts, however many cores the runner has. Together they must fit the 16 GB runner with
  // 4 GB left for the system, the young generations and the off-heap buffers.
  const heap = Number(/^--max-old-space-size=(\d+)$/.exec(merge.env.NODE_OPTIONS)[1]);
  const { resolveVerificationWorkers } = await import(
    pathToFileURL(join(root, "scripts/ci/prepare-v8-coverage.mjs")).href
  );
  const isolates =
    1 + resolveVerificationWorkers({ requested: "auto", files: 1_000_000, parallelism: 1024 });
  assert.ok(heap * isolates <= 12 * 1024, heap + " MB × " + isolates + " isolates");
  // The fold of a real shard (2,377 raw inputs, 5.3 GB) peaked at 322 MB of heap: 4× that.
  assert.ok(heap >= 4 * 322, String(heap));
});

test("the merge's heap limit binds its verification threads too", posix, () => {
  const merge = named(unit, "Merge shard coverage into a partial");
  const heap = Number(/^--max-old-space-size=(\d+)$/.exec(merge.env.NODE_OPTIONS)[1]);
  const probe =
    'const { Worker } = require("node:worker_threads");' +
    'const limit = () => require("node:v8").getHeapStatistics().heap_size_limit;' +
    "const worker = new Worker(\"require('node:worker_threads').parentPort" +
    ".postMessage(require('node:v8').getHeapStatistics().heap_size_limit)\", { eval: true });" +
    'worker.on("message", (inner) => { console.log(JSON.stringify([limit(), inner])); worker.terminate(); });';
  const run = spawnSync(process.execPath, ["-e", probe], {
    encoding: "utf8",
    timeout: 30_000,
    env: { ...process.env, NODE_OPTIONS: merge.env.NODE_OPTIONS },
  });
  assert.equal(run.status, 0, run.stderr);
  const MB = 1024 * 1024;
  for (const limit of JSON.parse(run.stdout)) {
    // heap_size_limit adds the young generation to the old-space limit.
    assert.ok(limit >= heap * MB && limit < (heap + 256) * MB, String(limit / MB));
  }
});

test(
  "the merge's ceiling kills a process that ignores SIGTERM and fails the step",
  posix,
  async (t) => {
    const merge = named(unit, "Merge shard coverage into a partial");
    // The workflow's own command with its delays shortened, around a merge that never ends.
    const command = commands(merge)[0]
      .replace(/--kill-after=\d+s \d+ /, "--kill-after=1s 1 ")
      .replace(
        / node .*$/,
        " node -e 'process.on(\"SIGTERM\", () => undefined); setInterval(() => undefined, 1000)'"
      );
    assert.match(command, /^timeout --kill-after=1s 1 node -e /);
    // As the runner runs a step: a script file under bash -eo pipefail.
    const dir = await mkdtemp(join(tmpdir(), "ci-merge-ceiling-"));
    t.after(() => rm(dir, { recursive: true, force: true }));
    await writeFile(join(dir, "step.sh"), command + "\n");
    const started = Date.now();
    const run = spawnSync("/bin/bash", ["--noprofile", "--norc", "-eo", "pipefail", "step.sh"], {
      cwd: dir,
      encoding: "utf8",
      timeout: 30_000,
    });
    // 128 + SIGKILL: the step fails on its own, and failure() keeps the raw files.
    assert.equal(run.status, 137, run.stderr);
    assert.ok(Date.now() - started < 10_000);
  }
);

test("the Coverage job folds the chosen partials into the report that decides", () => {
  const positions = COVERAGE_STEPS.map((name) => indexOf(coverage, name));
  assert.deepEqual(
    [...positions].sort((a, b) => a - b),
    positions
  );
  const [select, download, merge] = COVERAGE_STEPS.map((name) => named(coverage, name));
  for (const step of [select, download, merge]) {
    assert.equal(step.if, undefined, step.name);
    assert.equal(step["continue-on-error"], undefined, step.name);
  }
  const shards = unit.strategy.matrix.shard.length;
  assert.ok(
    select.run.includes(
      "node scripts/ci/select-v8-coverage.mjs coverage/coverage-selection.json " +
        shards +
        " partial"
    ),
    select.run
  );
  assert.equal(select.id, "coverage_selection");
  // By immutable id, nothing but what the selection chose.
  assert.equal(
    download.with["artifact-ids"],
    "${{ steps.coverage_selection.outputs.artifact_ids }}"
  );
  assert.equal(download.with.pattern, undefined);
  assert.equal(download.with["merge-multiple"], false);
  assert.equal(download.with.path, "coverage-partials/");
  const lines = commands(merge);
  assert.ok(
    lines.includes(
      "node scripts/ci/prepare-v8-coverage.mjs combine coverage-partials coverage-partials-verified " +
        shards +
        " " +
        BINDING +
        ' coverage/coverage-selection.json "$RUN_HEAD_SHA" "$GITHUB_REPOSITORY" > coverage/coverage-preparation.json'
    ),
    lines.join("\n")
  );
  assert.equal(merge.env.V8_PREPARE_WORKERS, "1", "one partial in memory at a time");
  const report = lines.find((line) => line.startsWith("npx c8 report"));
  assert.match(report, /--temp-directory coverage-partials-verified\b/);
  assert.match(report, /--reports-dir coverage\b/);
  assert.match(
    report,
    /--check-coverage\s+--statements 60 --lines 60 --functions 60 --branches 60/
  );
  assert.ok(lines.indexOf(report) > lines.findIndex((line) => line.includes(" combine ")));
  assert.equal(lines.at(-1), "node scripts/ci/prepare-v8-coverage.mjs verify-report coverage");
  // The raw fold, its disk cleanup and the shadow comparison are gone.
  const job = JSON.stringify(coverage);
  assert.doesNotMatch(job, /prepare-v8-coverage\.mjs prepare |coverage-shards|rm -rf \/usr/);
  assert.doesNotMatch(job, /shadow|compare-v8-coverage/i);
  assert.equal(coverage.needs, "test-unit");
  assert.equal(coverage.if, "${{ !cancelled() && needs.test-unit.result == 'success' }}");
});

test("no step of the coverage path can fail without failing its job", () => {
  // Only the informational Codecov upload may: it decides nothing.
  for (const job of [unit, coverage]) {
    assert.equal(job["continue-on-error"], undefined);
    const lenient = job.steps.filter((step) => step["continue-on-error"] !== undefined);
    assert.deepEqual(
      lenient.map((step) => step.name),
      job === coverage ? ["Upload coverage to Codecov (informational)"] : []
    );
  }
  assert.doesNotMatch(read(".github/workflows/ci.yml"), /\(shadow\)|coverage-shadow/);
});

// ── The steps themselves, run as the workflow writes them ──

test("the steps that decide run end to end and fail closed", posix, async (t) => {
  const { packCoverageShard, prepareCoverageShards } = await import(
    pathToFileURL(join(root, "scripts/ci/prepare-v8-coverage.mjs")).href
  );
  const total = unit.strategy.matrix.shard.length;
  const candidateSha = spawnSync("git", ["rev-parse", "HEAD"], {
    cwd: root,
    encoding: "utf8",
  }).stdout.trim();
  const runId = "987654321";
  const attempt = "1";
  const repository = "cheaper-inference/OmniRoute";
  const dir = await mkdtemp(join(tmpdir(), "ci-coverage-per-shard-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  await mkdir(join(dir, "scripts/ci"), { recursive: true });
  for (const name of [
    "prepare-v8-coverage.mjs",
    "select-v8-coverage.mjs",
    "v8-source-map-layouts.mjs",
    "v8-transform-evidence.mjs",
  ])
    await cp(join(root, "scripts/ci", name), join(dir, "scripts/ci", name));
  // c8 is replaced by a stand-in that reports what it was given: one statement per function.
  await mkdir(join(dir, "bin"));
  await writeFile(
    join(dir, "bin/npx"),
    "#!" +
      process.execPath +
      "\n" +
      'const fs=require("node:fs"),path=require("node:path");const args=process.argv.slice(2);\n' +
      'if(args[0]!=="c8"||args[1]!=="report")process.exit(91);\n' +
      "const at=(flag)=>args[args.indexOf(flag)+1];\n" +
      'const merged=JSON.parse(fs.readFileSync(path.join(at("--temp-directory"),"coverage-merged.json")));\n' +
      "let total=0,covered=0;\n" +
      "for(const script of merged.result){total+=script.functions.length;\n" +
      "covered+=script.functions.filter((fn)=>fn.ranges[0].count>0).length;}\n" +
      "const m={total,covered,skipped:0,pct:100};\n" +
      'fs.mkdirSync(at("--reports-dir"),{recursive:true});\n' +
      'fs.writeFileSync(path.join(at("--reports-dir"),"coverage-summary.json"),JSON.stringify({total:{lines:m,statements:m,functions:m,branches:m}}));\n',
    { mode: 0o755 }
  );
  const environment = (extra) => ({
    ...process.env,
    PATH: join(dir, "bin") + ":" + dirname(process.execPath) + ":/usr/bin:/bin",
    NODE_PATH: join(root, "node_modules"),
    GITHUB_SHA: candidateSha,
    GITHUB_RUN_ID: runId,
    GITHUB_RUN_ATTEMPT: attempt,
    GITHUB_WORKSPACE: root,
    GITHUB_REPOSITORY: repository,
    RUN_HEAD_SHA: candidateSha,
    EVENT_NAME: "push",
    V8_PREPARE_WORKERS: "1",
    ...extra,
  });
  const step = (job, name, env) =>
    spawnSync("/bin/bash", ["-e", "-c", named(job, name).run], {
      cwd: dir,
      encoding: "utf8",
      timeout: 60_000,
      env: environment(env),
    });
  const source = pathToFileURL(join(root, "scripts/quality/audit-dependencies.mjs")).href;
  const raw = (index) => ({
    result: [
      {
        scriptId: "1",
        url: source,
        functions: [
          {
            functionName: "alpha",
            ranges: [
              { startOffset: 0, endOffset: 200, count: index },
              { startOffset: 10, endOffset: 40, count: index % 2 },
            ],
            isBlockCoverage: true,
          },
        ],
      },
    ],
  });

  // Each shard seals its raw coverage, then the merge step runs on it as the job writes it.
  // The raw artifacts are kept here only to fold the reference below; the job uploads none.
  await mkdir(join(dir, "raw-artifacts"));
  await mkdir(join(dir, "coverage-partials"));
  for (let index = 1; index <= total; index++) {
    const input = join(dir, "raw-" + index);
    await mkdir(input);
    await writeFile(join(input, "coverage-4606-1794431026139-0.json"), JSON.stringify(raw(index)));
    await packCoverageShard({
      inputDirectory: input,
      outputDirectory: join(dir, "coverage-shard-upload"),
      shard: index + "/" + total,
      candidateSha,
      runId,
      runAttempt: attempt,
      sourceRoot: root,
    });
    if (index === 1) {
      // Another attempt than the one that sealed the artifact: the shard fails.
      const refused = step(unit, UNIT_STEPS[1], {
        TEST_SHARD: "1/" + total,
        GITHUB_RUN_ATTEMPT: "2",
      });
      assert.equal(refused.status, 1);
      assert.match(
        refused.stderr,
        /^\[coverage-evidence\] Incompatible coverage shard identity \{"shard":1,"field":"runAttempt"\}$/m
      );
    }
    const merged = step(unit, UNIT_STEPS[1], { TEST_SHARD: index + "/" + total });
    assert.equal(merged.status, 0, merged.stdout + merged.stderr);
    assert.match(merged.stdout, /"policy":"v8-shard-partial-v1"/);
    await rename(
      join(dir, "coverage-shard-upload"),
      join(dir, "raw-artifacts", "coverage-shard-" + attempt + "-" + index)
    );
    await rename(
      join(dir, "coverage-partial-upload"),
      join(dir, "coverage-partials", "coverage-partial-" + attempt + "-" + index)
    );
  }

  const receipt = (kind) => ({
    schemaVersion: 1,
    policy: kind === "partial" ? "v8-shard-partial-provenance-v1" : "v8-shard-provenance-v1",
    repository,
    candidateSha,
    runHeadSha: candidateSha,
    runId,
    consumerAttempt: attempt,
    total,
    producers: Array.from({ length: total }, (_, offset) => ({
      index: offset + 1,
      producerAttempt: attempt,
      jobId: String(101 + offset),
      artifactId: String(201 + offset),
      artifactName:
        (kind === "partial" ? "coverage-partial-" : "coverage-shard-") +
        attempt +
        "-" +
        (offset + 1),
      // 64 hex digits for any shard number (a decimal "10".repeat(64) has 128).
      artifactDigest: "sha256:" + (offset + 1).toString(16).padStart(2, "0").repeat(32),
      jobStartedAt: "2026-11-18T12:00:00.000Z",
      artifactCreatedAt: "2026-11-18T12:01:00.000Z",
      jobCompletedAt: "2026-11-18T12:02:00.000Z",
      attemptStartedAt: "2026-11-18T12:00:00.000Z",
      nextAttemptStartedAt: null,
    })),
  });
  await mkdir(join(dir, "coverage"));
  const selection = join(dir, "coverage/coverage-selection.json");
  const report = async (kind = "partial") => {
    await rm(join(dir, "coverage-partials-verified"), { recursive: true, force: true });
    await rm(join(dir, "coverage/coverage-summary.json"), { force: true });
    await writeFile(selection, JSON.stringify(receipt(kind)));
    return step(coverage, "Merge + report + gate");
  };
  const decided = await report();
  assert.equal(decided.status, 0, decided.stdout + decided.stderr);
  const combination = JSON.parse(
    await readFile(join(dir, "coverage/coverage-preparation.json"), "utf8")
  );
  assert.equal(combination.method, "v8-shard-partial-v1");
  assert.equal(combination.status, "COMPLETE");
  assert.deepEqual(combination.producerAttempts, Array(total).fill(attempt));
  assert.equal(combination.packManifestHashes.length, total);
  const summary = JSON.parse(await readFile(join(dir, "coverage/coverage-summary.json"), "utf8"));
  assert.deepEqual(summary.total.functions, { total: 1, covered: 1, skipped: 0, pct: 100 });
  // The same aggregate the raw fold builds from every raw input: one input per shard leaves
  // no range that the two folds could nest differently.
  const reference = await prepareCoverageShards({
    directory: join(dir, "raw-artifacts"),
    outputDirectory: join(dir, "reference"),
    total,
    candidateSha,
    runId,
    runAttempt: attempt,
    sourceRoot: root,
  });
  assert.equal(combination.aggregateSha256, reference.aggregateSha256);
  assert.deepEqual(combination.packManifestHashes, reference.manifestHashes);

  // A receipt of raw artifacts does not admit the partials, and c8 never runs.
  const wrongKind = await report("raw");
  assert.equal(wrongKind.status, 1);
  assert.match(
    wrongKind.stderr,
    /^\[coverage-evidence\] V8_EVIDENCE_INCOMPLETE:receipt-policy-invalid$/m
  );
  assert.equal(spawnSync("test", ["-e", join(dir, "coverage/coverage-summary.json")]).status, 1);

  // A partial of another candidate under a chosen name.
  const manifestPath = join(dir, "coverage-partials/coverage-partial-1-3/manifest.json");
  const original = await readFile(manifestPath, "utf8");
  await writeFile(
    manifestPath,
    JSON.stringify({ ...JSON.parse(original), candidateSha: "b".repeat(40) })
  );
  const foreign = await report();
  assert.equal(foreign.status, 1);
  assert.match(
    foreign.stderr,
    /^\[coverage-evidence\] Incompatible coverage shard identity \{"shard":3,"field":"candidateSha"\}$/m
  );
  await writeFile(manifestPath, original);

  // A partial that never arrived.
  await rm(join(dir, "coverage-partials/coverage-partial-1-5"), { recursive: true });
  const missing = await report();
  assert.equal(missing.status, 1);
  assert.match(
    missing.stderr,
    /^\[coverage-evidence\] V8_EVIDENCE_INCOMPLETE:downloaded-partial-inventory-mismatch \{"missing":\["coverage-partial-1-5"\],"unexpected":\[\]\}$/m
  );
  assert.equal(spawnSync("test", ["-e", join(dir, "coverage/coverage-summary.json")]).status, 1);
});
