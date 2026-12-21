// Under the unit shard every verification thread of this file writes its own raw V8 coverage
// file: identity is compared on 2 and 4 threads, each error path on one thread count.
//
// The coverage preparer verifies raw inputs on worker threads and folds them on the calling
// thread, in the order of the serial loop. The serial path (one worker) is the oracle: the
// aggregate bytes, the receipt and the reported error must not depend on the worker count nor
// on the order in which the workers finish.
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { cp, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { availableParallelism, tmpdir, userInfo } from "node:os";
import { join, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";

const root = resolve(fileURLToPath(new URL("../../../", import.meta.url)));
const helperPath = join(root, "scripts/ci/prepare-v8-coverage.mjs");
const {
  decodeError,
  encodeError,
  packCoverageShard,
  prepareCoverageShards,
  resolveVerificationWorkers,
} = await import(pathToFileURL(helperPath).href);
const { createMapDigestMemo, matchingTransformProofs } = await import(
  pathToFileURL(join(root, "scripts/ci/v8-transform-evidence.mjs")).href
);
const posix = { skip: process.platform === "win32" };
const candidateSha = spawnSync("git", ["rev-parse", "HEAD"], {
  cwd: root,
  encoding: "utf8",
}).stdout.trim();
const runId = "987654321";
const runAttempt = "1";
const TOTAL = 3;
const PER_SHARD = 6;
const SAMPLES = TOTAL * PER_SHARD;
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
const sourceUrl = (path) => pathToFileURL(join(root, path)).href;
const INSTRUMENTED = sourceUrl("scripts/quality/audit-dependencies.mjs");
const SECOND = sourceUrl("scripts/ci/select-v8-coverage.mjs");
const EXCLUDED = sourceUrl("tests/unit/build/v8-shard-evidence.test.mjs");
const UNTRACKED = sourceUrl("_v8-prepare-parallel-untracked.js");
const INSTRUMENTED_PATH = "scripts/quality/audit-dependencies.mjs";
const INSTRUMENTED_TEXT = readFileSync(join(root, INSTRUMENTED_PATH), "utf8");
// Fold position p belongs to shard (p % TOTAL) + 1, so the sorted names interleave the shards.
const rawName = (position) => "coverage-7000-" + String(1794431026000 + position) + "-0.json";

// Every sample differs, and the incremental merge is sensitive to their order: function-level
// entries with a count, block entries with adjacent ranges, and a source map entry that the
// last sample wins.
function rawCoverage(position, embedded = INSTRUMENTED_TEXT) {
  const block = position % 3 !== 0;
  // The embedded source text is checked against the candidate blob in every sample.
  const map = {
    lineLengths: [40, 12],
    data: {
      version: 3,
      sources: [INSTRUMENTED],
      sourcesContent: [embedded],
      names: [],
      mappings: ";AAAA",
    },
    url: null,
  };
  return {
    result: [
      {
        scriptId: "1",
        url: INSTRUMENTED,
        functions: [
          {
            functionName: "alpha",
            ranges: block
              ? [
                  { startOffset: 0, endOffset: 200, count: position + 1 },
                  { startOffset: 10, endOffset: 60, count: position % 2 },
                  { startOffset: 60, endOffset: 110, count: position % 4 },
                ]
              : [{ startOffset: 0, endOffset: 200, count: position + 1 }],
            isBlockCoverage: block,
          },
          {
            functionName: "beta",
            ranges: [{ startOffset: 200, endOffset: 300, count: position % 5 === 0 ? 0 : 1 }],
            isBlockCoverage: position % 4 === 3,
          },
        ],
      },
      {
        scriptId: "2",
        url: SECOND,
        functions: [
          {
            functionName: "gamma",
            ranges: [{ startOffset: 0, endOffset: 50, count: position }],
            isBlockCoverage: true,
          },
        ],
      },
      {
        scriptId: "3",
        url: EXCLUDED,
        functions: [
          {
            functionName: "",
            ranges: [{ startOffset: 0, endOffset: 9, count: 1 }],
            isBlockCoverage: true,
          },
        ],
      },
      {
        scriptId: "4",
        url: "node:internal/fixture",
        functions: [
          {
            functionName: "",
            ranges: [{ startOffset: 0, endOffset: 9, count: 1 }],
            isBlockCoverage: true,
          },
        ],
      },
    ],
    "source-map-cache": {
      [INSTRUMENTED]: map,
      [INSTRUMENTED + "?alias=1"]: structuredClone(map),
      [UNTRACKED]: { lineLengths: [position], data: null, url: null },
      [UNTRACKED.replace(".js", "-" + position + ".js")]: {
        lineLengths: [1],
        data: null,
        url: null,
      },
    },
  };
}

let fixture;
test.before(async () => {
  const dir = await mkdtemp(join(tmpdir(), "v8-prepare-parallel-"));
  const directory = join(dir, "downloads");
  await mkdir(directory);
  for (let index = 1; index <= TOTAL; index++) {
    const inputDirectory = join(dir, "raw-" + index);
    await mkdir(inputDirectory);
    for (let position = index - 1; position < SAMPLES; position += TOTAL) {
      await writeFile(
        join(inputDirectory, rawName(position)),
        JSON.stringify(rawCoverage(position))
      );
    }
    await packCoverageShard({
      inputDirectory,
      outputDirectory: join(directory, "coverage-shard-" + runAttempt + "-" + index),
      shard: index + "/" + TOTAL,
      candidateSha,
      runId,
      runAttempt,
      sourceRoot: root,
    });
  }
  fixture = { dir, directory };
});
test.after(() => fixture && rm(fixture.dir, { recursive: true, force: true }));

let sequence = 0;
function optionsFor(directory = fixture.directory, extra = {}) {
  return {
    directory,
    outputDirectory: join(fixture.dir, "prepared-" + ++sequence),
    total: TOTAL,
    candidateSha,
    runId,
    runAttempt,
    sourceRoot: root,
    ...extra,
  };
}

async function prepared(extra) {
  const options = optionsFor(fixture.directory, extra);
  const receipt = await prepareCoverageShards(options);
  const aggregate = await readFile(join(options.outputDirectory, "coverage-merged.json"));
  return { receipt, aggregate, sha256: digest(aggregate) };
}

async function failure(options) {
  let caught;
  await prepareCoverageShards(options).catch((error) => {
    caught = error;
  });
  assert.ok(caught instanceof Error, "the preparation must fail");
  // A failed preparation publishes nothing and leaves no staging directory behind.
  const names = await readdir(fixture.dir);
  assert.ok(!names.includes(options.outputDirectory.split("/").at(-1)));
  assert.deepEqual(
    names.filter((name) => name.startsWith(".v8-evidence-")),
    []
  );
  return caught;
}

// A copy of the packed shards with one raw input replaced by other bytes. The manifest is
// rewritten for the fields named in "attest", so the chosen check is the first one to fail.
async function tampered(edits) {
  const directory = join(fixture.dir, "tampered-" + ++sequence);
  await cp(fixture.directory, directory, { recursive: true });
  for (const { position, bytes, attest } of edits) {
    const artifact = join(
      directory,
      "coverage-shard-" + runAttempt + "-" + ((position % TOTAL) + 1)
    );
    const manifestPath = join(artifact, "manifest.json");
    const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
    const input = manifest.inputs.find((item) => item.name === rawName(position));
    const packed = gzipSync(bytes, { level: 1 });
    await writeFile(join(artifact, "raw", rawName(position) + ".gz"), packed);
    if (attest.includes("packed")) {
      manifest.packedBytes += packed.length - input.packedBytes;
      Object.assign(input, { packedBytes: packed.length, packedSha256: digest(packed) });
    }
    if (attest.includes("raw")) {
      manifest.inputBytes += bytes.length - input.bytes;
      Object.assign(input, { bytes: bytes.length, sha256: digest(bytes) });
    }
    await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
  }
  return directory;
}

test("the worker count comes from the request, bounded by the inputs", () => {
  const count = (requested, files = 100, parallelism = 16) =>
    resolveVerificationWorkers({ requested, files, parallelism });
  // No request: the calling thread. Only "auto" (the command line) asks for the machine's cores.
  assert.equal(count(undefined), 1);
  assert.equal(count("auto"), 4);
  assert.equal(count("auto", 100, 2), 2);
  // A handful of inputs is verified faster than threads start.
  assert.equal(count("auto", 16), 4);
  assert.equal(count("auto", 15), 1);
  assert.equal(count("4", 3), 3);
  assert.equal(count("1"), 1);
  assert.equal(count(1), 1);
  assert.equal(count("8"), 8);
  assert.equal(count("8", 5), 5);
  assert.equal(count("16"), 16);
  for (const invalid of ["0", "17", "-1", "1.5", "two", "4 ", 0, ""])
    assert.throws(() => count(invalid), /^Error: Invalid V8_PREPARE_WORKERS$/, String(invalid));
});

test("the fixture is sensitive to the fold order", posix, async () => {
  const { aggregate } = await prepared({ workers: 1 });
  const merged = JSON.parse(aggregate.toString("utf8"));
  // The last sample of the fold wins a shared source map key.
  assert.deepEqual(merged["source-map-cache"][UNTRACKED].lineLengths, [SAMPLES - 1]);
  const first = Object.keys(merged["source-map-cache"]).filter((key) => key.includes("untracked-"));
  assert.deepEqual(
    first,
    Array.from({ length: SAMPLES }, (_, position) =>
      UNTRACKED.replace(".js", "-" + position + ".js")
    )
  );
  assert.deepEqual(
    merged.result.map((script) => script.url),
    [SECOND, INSTRUMENTED]
  );
});

test("parallel verification yields the serial aggregate and receipt", posix, async () => {
  const serial = await prepared({ workers: 1 });
  assert.equal(serial.receipt.status, "COMPLETE");
  assert.equal(serial.receipt.inputFiles, SAMPLES);
  for (const workers of [2, 4]) {
    const parallel = await prepared({ workers });
    assert.equal(parallel.sha256, serial.sha256, workers + " workers: same aggregate bytes");
    assert.deepEqual(parallel.receipt, serial.receipt, workers + " workers: same receipt");
  }
});

test("a caller that asks for no workers gets the serial path", posix, async () => {
  // Every other test of the repository calls the preparer this way: no thread may start.
  const modes = [];
  const onVerification = (mode) => modes.push(mode);
  const serial = await prepared({ onVerification });
  const automatic = await prepared({ workers: "auto", onVerification });
  assert.deepEqual(modes, [
    { workers: 1, inputs: SAMPLES },
    { workers: Math.min(availableParallelism(), 4), inputs: SAMPLES },
  ]);
  assert.equal(automatic.sha256, serial.sha256);
  assert.deepEqual(automatic.receipt, serial.receipt);
});

test("workers that finish out of order do not change the result", posix, async () => {
  const serial = await prepared({ workers: 1 });
  const arrivals = [];
  const outstanding = [];
  // The earliest inputs are the slowest, so later ones are verified first.
  const delayMs = Object.fromEntries(
    Array.from({ length: SAMPLES }, (_, position) => [position, position % 4 === 0 ? 250 : 0])
  );
  const parallel = await prepared({
    workers: 4,
    verification: {
      window: 6,
      faults: { delayMs },
      onDispatch: ({ dispatched, taken }) => outstanding.push(dispatched - taken),
      onVerified: ({ position }) => arrivals.push(position),
    },
  });
  assert.equal(arrivals.length, SAMPLES);
  assert.notDeepEqual(
    arrivals,
    [...arrivals].sort((a, b) => a - b),
    "the fixture must really deliver results out of order"
  );
  assert.equal(parallel.sha256, serial.sha256);
  assert.deepEqual(parallel.receipt, serial.receipt);
  // Backpressure: never more than the window of samples dispatched ahead of the fold.
  assert.equal(outstanding.length, SAMPLES);
  assert.ok(Math.max(...outstanding) <= 6, "window exceeded: " + Math.max(...outstanding));
});

test("the byte budget bounds what is verified ahead of the fold", posix, async () => {
  const serial = await prepared({ workers: 1 });
  const largest = Buffer.byteLength(JSON.stringify(rawCoverage(SAMPLES - 1)));
  const ahead = [];
  // Room for two inputs: a third is dispatched only after the fold released one.
  const parallel = await prepared({
    workers: 4,
    verification: {
      windowBytes: largest + 1,
      onDispatch: ({ dispatched, taken, aheadBytes }) =>
        ahead.push({ count: dispatched - taken, aheadBytes }),
    },
  });
  assert.equal(parallel.sha256, serial.sha256);
  assert.deepEqual(parallel.receipt, serial.receipt);
  assert.equal(ahead.length, SAMPLES);
  assert.ok(
    ahead.every(({ count }) => count <= 2),
    JSON.stringify(ahead)
  );
  assert.ok(ahead.every(({ aheadBytes }) => aheadBytes <= 2 * largest));
  assert.ok(
    ahead.some(({ count }) => count === 2),
    "two inputs do run ahead"
  );
  // A budget smaller than any input still lets one input run at a time.
  const starved = await prepared({ workers: 2, verification: { windowBytes: 1 } });
  assert.equal(starved.sha256, serial.sha256);
});

test("a corrupted input reports the serial error of the first failing input", posix, async () => {
  const invalid = Buffer.from('{"result": [', "utf8");
  // Position 5 fails its raw hash; position 9 is not JSON. Position 9 is verified first.
  const directory = await tampered([
    { position: 5, bytes: Buffer.from(JSON.stringify(rawCoverage(99))), attest: ["packed"] },
    { position: 9, bytes: invalid, attest: ["packed", "raw"] },
  ]);
  const serial = await failure(optionsFor(directory, { workers: 1 }));
  assert.equal(serial.message, "Raw coverage hash mismatch");
  for (const workers of [2, 4]) {
    const parallel = await failure(
      optionsFor(directory, { workers, verification: { faults: { delayMs: { 5: 300 } } } })
    );
    assert.equal(parallel.message, serial.message);
    assert.equal(parallel.name, serial.name);
  }
});

test("an error raised by a worker keeps its message, type and cause", posix, async () => {
  const directory = await tampered([
    { position: 9, bytes: Buffer.from('{"result": [', "utf8"), attest: ["packed", "raw"] },
  ]);
  const serial = await failure(optionsFor(directory, { workers: 1 }));
  assert.match(
    serial.message,
    /^V8_EVIDENCE_INCOMPLETE:invalid-raw-json \{"shard":"1\/3","rawInput"/
  );
  assert.ok(serial.cause instanceof SyntaxError);
  const parallel = await failure(optionsFor(directory, { workers: 3 }));
  assert.equal(parallel.message, serial.message);
  assert.ok(parallel.cause instanceof SyntaxError);
  assert.equal(parallel.cause.message, serial.cause.message);

  const missing = await tampered([]);
  await rm(join(missing, "coverage-shard-" + runAttempt + "-2", "raw", rawName(4) + ".gz"));
  // The inventory check runs before the fold, on the calling thread, in both modes.
  const absentSerial = await failure(optionsFor(missing, { workers: 1 }));
  const absentParallel = await failure(optionsFor(missing, { workers: 4 }));
  assert.equal(absentParallel.message, absentSerial.message);
});

test(
  "a source text verified in an earlier input does not vouch for a different one",
  posix,
  async () => {
    // Positions 0 and 3 (same shard, same text) are verified first; position 6 embeds other text.
    const forged = Buffer.from(JSON.stringify(rawCoverage(6, INSTRUMENTED_TEXT + "\n// forged\n")));
    const directory = await tampered([{ position: 6, bytes: forged, attest: ["packed", "raw"] }]);
    const expected =
      "V8_EVIDENCE_INCOMPLETE:generated-evidence-embedded-source (" + INSTRUMENTED_PATH + ")";
    for (const workers of [1, 2]) {
      const error = await failure(optionsFor(directory, { workers }));
      assert.equal(error.message, expected, workers + " workers");
    }
  }
);

test("a source map key that is not a file URL keeps its error across threads", posix, async () => {
  // The key is only refused where the fold stores the caches, after the projection.
  const raw = rawCoverage(4);
  raw["source-map-cache"]["https://example.invalid/bundle.js"] = {
    lineLengths: [1],
    data: null,
    url: null,
  };
  const directory = await tampered([
    { position: 4, bytes: Buffer.from(JSON.stringify(raw)), attest: ["packed", "raw"] },
  ]);
  const serial = await failure(optionsFor(directory, { workers: 1 }));
  assert.equal(serial.code, "ERR_INVALID_URL_SCHEME");
  assert.ok(serial instanceof TypeError);
  for (const workers of [3]) {
    const parallel = await failure(optionsFor(directory, { workers }));
    assert.equal(parallel.message, serial.message);
    assert.equal(parallel.code, serial.code);
    assert.ok(parallel instanceof TypeError);
  }
});

test("an error keeps its native class across threads", posix, async () => {
  // fileURLToPath refuses this script URL with a URIError, not a TypeError.
  const raw = rawCoverage(4);
  raw.result[1].url = SECOND.replace("select-v8-coverage", "%E0%A4%A");
  const directory = await tampered([
    { position: 4, bytes: Buffer.from(JSON.stringify(raw)), attest: ["packed", "raw"] },
  ]);
  const serial = await failure(optionsFor(directory, { workers: 1 }));
  assert.ok(serial instanceof URIError, serial.name);
  for (const workers of [3]) {
    const parallel = await failure(optionsFor(directory, { workers }));
    assert.ok(parallel instanceof URIError, parallel.name);
    assert.equal(parallel.name, serial.name);
    assert.equal(parallel.message, serial.message);
    assert.equal(parallel.code, serial.code);
  }
});

test("an error crosses a thread with its class, name, fields, cause and members", () => {
  const sent = (error) => decodeError(structuredClone(encodeError(error)));
  for (const Type of [EvalError, RangeError, ReferenceError, SyntaxError, TypeError, URIError]) {
    const received = sent(new Type("refused", { cause: new RangeError("inner") }));
    assert.ok(received instanceof Type, Type.name);
    assert.equal(received.name, Type.name);
    assert.equal(received.message, "refused");
    assert.ok(received.cause instanceof RangeError);
    assert.equal(received.cause.message, "inner");
  }
  const system = Object.assign(new Error("ENOENT: no such file"), { code: "ENOENT", errno: -2 });
  assert.deepEqual({ ...sent(system) }, { code: "ENOENT", errno: -2 });
  assert.equal(sent(system).cause, undefined);
  assert.equal(Object.hasOwn(sent(system), "cause"), false);
  const aggregate = sent(new AggregateError([new URIError("first"), new Error("second")], "both"));
  assert.ok(aggregate instanceof AggregateError);
  assert.equal(aggregate.message, "both");
  assert.ok(aggregate.errors[0] instanceof URIError);
  assert.deepEqual(
    aggregate.errors.map((error) => error.message),
    ["first", "second"]
  );
  // A class of another module comes back as an Error that still carries its name.
  class QuotaError extends Error {
    name = "QuotaError";
  }
  const foreign = sent(Object.assign(new QuotaError("over"), { code: "E_QUOTA" }));
  assert.ok(foreign instanceof Error);
  assert.equal(foreign.name, "QuotaError");
  assert.equal(foreign.code, "E_QUOTA");
  assert.equal(String(foreign), "QuotaError: over");
  assert.equal(sent("plain text").message, "plain text");
});

test("a worker that never answers fails the preparation instead of hanging", posix, async () => {
  const started = Date.now();
  const error = await failure(
    optionsFor(fixture.directory, {
      workers: 2,
      // Long enough for the threads to start on a busy machine, short enough for a test.
      verification: { stallMs: 8_000, faults: { hangAt: 7 } },
    })
  );
  assert.match(error.message, /^V8_EVIDENCE_INCOMPLETE:verification-worker-stalled /);
  assert.deepEqual(JSON.parse(error.message.slice(error.message.indexOf("{"))), {
    shard: (7 % TOTAL) + 1,
    rawInput: rawName(7),
    stalledMs: 8_000,
  });
  assert.ok(Date.now() - started < 60_000, "the deadline, not a job timeout, ends the wait");
  // The deadline is per input at the head of the fold: a slow input within it still passes.
  const slow = await prepared({
    workers: 2,
    verification: { stallMs: 30_000, faults: { delayMs: { 7: 800 } } },
  });
  assert.equal(slow.receipt.status, "COMPLETE");
});

test("a worker that dies fails the preparation instead of skipping its input", posix, async () => {
  const error = await failure(
    optionsFor(fixture.directory, { workers: 2, verification: { faults: { exitAt: 7 } } })
  );
  assert.match(error.message, /^V8_EVIDENCE_INCOMPLETE:verification-worker-failed /);
  assert.deepEqual(JSON.parse(error.message.slice(error.message.indexOf("{"))), {
    shard: (7 % TOTAL) + 1,
    rawInput: rawName(7),
    exitCode: 70,
  });
  // Every worker gone: the inputs nobody verified fail too, none is treated as verified.
  const all = await failure(
    optionsFor(fixture.directory, { workers: 1 + 1, verification: { faults: { exitAt: "all" } } })
  );
  assert.match(all.message, /^V8_EVIDENCE_INCOMPLETE:verification-worker-failed /);
  assert.equal(JSON.parse(all.message.slice(all.message.indexOf("{"))).rawInput, rawName(0));
});

test(
  "a failing fold asks its workers to stop and lets an input in flight finish",
  posix,
  async () => {
    // Ending a thread with terminate() while it gunzips an input can abort the whole process
    // (Node 24: CompressionStream::Close "close before init" during the worker's cleanup).
    const directory = await tampered([
      { position: 9, bytes: Buffer.from('{"result": [', "utf8"), attest: ["packed", "raw"] },
    ]);
    const stops = [];
    // Inputs 10 and 11 are still being verified when the fold fails at input 9.
    await failure(
      optionsFor(directory, {
        workers: 3,
        verification: {
          faults: { delayMs: { 10: 400, 11: 400 } },
          onStop: (stop) => stops.push(stop),
        },
      })
    );
    assert.equal(stops.length, 3, JSON.stringify(stops));
    assert.ok(
      stops.every(({ forced }) => forced === false),
      JSON.stringify(stops)
    );
    assert.ok(
      stops.some(({ busy }) => busy),
      "a worker was still verifying an input when the pool closed"
    );
  }
);

test("a worker that does not stop on request is ended after the stop deadline", posix, async () => {
  const stops = [];
  const error = await failure(
    optionsFor(fixture.directory, {
      workers: 2,
      verification: {
        // Long enough for the threads to start on a busy machine, as for the worker that never answers.
        stallMs: 8_000,
        stopMs: 300,
        faults: { holdAt: 7 },
        onStop: (stop) => stops.push(stop),
      },
    })
  );
  assert.match(error.message, /^V8_EVIDENCE_INCOMPLETE:verification-worker-stalled /);
  assert.equal(stops.length, 2, JSON.stringify(stops));
  assert.equal(stops.filter(({ forced }) => forced).length, 1, JSON.stringify(stops));
});

test("V8_PREPARE_WORKERS selects the serial path from the command line", posix, async () => {
  const run = (workers) => {
    const outputDirectory = join(fixture.dir, "cli-" + ++sequence);
    const env = { ...process.env };
    delete env.V8_PREPARE_WORKERS;
    if (workers !== undefined) env.V8_PREPARE_WORKERS = workers;
    const result = spawnSync(
      process.execPath,
      [
        helperPath,
        "prepare",
        fixture.directory,
        outputDirectory,
        String(TOTAL),
        candidateSha,
        runId,
        runAttempt,
        root,
      ],
      { cwd: root, encoding: "utf8", env, timeout: 60_000 }
    );
    return { ...result, outputDirectory };
  };
  const serial = run("1");
  assert.equal(serial.status, 0, serial.stderr);
  const announced = (threads) =>
    new RegExp(
      "^\\[coverage-evidence\\] Verifying " + SAMPLES + " inputs on " + threads + "$",
      "m"
    );
  assert.match(serial.stderr, announced("the main thread"));
  const aggregate = digest(await readFile(join(serial.outputDirectory, "coverage-merged.json")));
  for (const workers of ["3", undefined]) {
    const parallel = run(workers);
    assert.equal(parallel.status, 0, parallel.stderr);
    // No variable: the command line is the one caller that takes the machine's cores.
    assert.match(parallel.stderr, announced("\\d+ worker threads"));
    assert.equal(
      parallel.stdout,
      serial.stdout,
      "the receipt printed for the workflow is the same"
    );
    assert.equal(
      digest(await readFile(join(parallel.outputDirectory, "coverage-merged.json"))),
      aggregate
    );
  }
  const invalid = run("0");
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /^\[coverage-evidence\] Invalid V8_PREPARE_WORKERS$/m);
});

// The digest the proofs are matched against: sha256 of the map with its keys sorted.
function referenceDigest(value) {
  const stable = (item) =>
    Array.isArray(item)
      ? item.map(stable)
      : item && typeof item === "object"
        ? Object.fromEntries(
            Object.keys(item)
              .sort()
              .map((key) => [key, stable(item[key])])
          )
        : item;
  return digest(JSON.stringify(stable(value)));
}

test("the map digest memo never answers for a different map", () => {
  const memo = createMapDigestMemo();
  const original = () => ({
    version: 3,
    sources: ["file:///origin/a.ts"],
    sourcesContent: ["const a = 1;\n"],
    names: [],
    mappings: ";AAAA",
  });
  const map = original();
  assert.equal(memo("a", map), referenceDigest(original()));
  // Deep-equal maps share the digest, whatever their key order.
  const reordered = Object.fromEntries(Object.entries(original()).reverse());
  assert.equal(memo("a", reordered), referenceDigest(original()));
  // Relocation rewrites the sample's map by assignment after its digest was taken.
  map.sources = ["file:///target/a.ts"];
  map.sourceRoot = "";
  const relocated = { ...original(), sources: ["file:///target/a.ts"], sourceRoot: "" };
  assert.notEqual(referenceDigest(relocated), referenceDigest(original()));
  // The remembered map must be a snapshot: the sample itself now equals the relocated map.
  assert.equal(memo("a", relocated), referenceDigest(relocated), "no digest of the earlier state");
  assert.equal(memo("a", original()), referenceDigest(original()));
  assert.equal(memo("a", relocated), referenceDigest(relocated));
  // Keys are independent, and only plain objects are remembered.
  assert.equal(memo("b", relocated), referenceDigest(relocated));
  assert.equal(memo("c", ["x"]), referenceDigest(["x"]));
  assert.equal(memo("c", { 0: "x" }), referenceDigest({ 0: "x" }));
  assert.equal(memo("d", "ab"), referenceDigest("ab"));
  assert.equal(memo("d", { 0: "a", 1: "b" }), referenceDigest({ 0: "a", 1: "b" }));
});

test("transform proofs match the same with and without the digest memo", () => {
  const map = { version: 3, sources: ["file:///r/a.ts"], names: [], mappings: ";AAAA" };
  const cache = { lineLengths: [10, 4], data: map, url: null };
  const descriptor = (normalizedMapSha256) => ({
    sourcePath: "a.ts",
    sourceUrl: "file:///r/a.ts",
    kind: "identical-code",
    normalizedBodySha256: "b".repeat(64),
    normalizedMapSha256,
    layouts: [
      { suffixKind: "inline-source-map", trailerLineIndex: 1, lineLengths: [10, 4] },
      {
        suffixKind: "inline-source-map-and-source-url",
        trailerLineIndex: 1,
        lineLengths: [10, 4, 0, 9],
      },
    ],
    payloadSha256: "c".repeat(64),
    codeSha256: "d".repeat(64),
    mapSha256: "e".repeat(64),
  });
  const index = new Map([["a.ts", [descriptor(referenceDigest(map)), descriptor("f".repeat(64))]]]);
  const memo = createMapDigestMemo();
  const digestOf = (value) => memo("file:///r/a.ts", value);
  const plain = matchingTransformProofs(index, cache, "a.ts", "file:///r/a.ts");
  assert.equal(plain.length, 1);
  assert.equal(plain[0].suffixKind, "inline-source-map");
  for (let round = 0; round < 3; round++) {
    assert.deepEqual(
      matchingTransformProofs(index, structuredClone(cache), "a.ts", "file:///r/a.ts", digestOf),
      plain
    );
  }
  // A map that changed is digested again and no longer matches the proof.
  const changed = { ...cache, data: { ...map, mappings: ";AACA" } };
  assert.deepEqual(matchingTransformProofs(index, changed, "a.ts", "file:///r/a.ts", digestOf), []);
  assert.deepEqual(matchingTransformProofs(index, changed, "a.ts", "file:///r/a.ts"), []);
  // No evidence for the source: nothing to match, with or without a map.
  assert.deepEqual(matchingTransformProofs(index, cache, "b.ts", "file:///r/b.ts", digestOf), []);
});

// ── Two checkout roots, transform proofs and layout projection ──
// The fixtures above never relocate a path nor project a layout. Here the shards alternate
// between two checkouts of one small candidate whose paths differ in length, as an omni-ci
// slot and a hosted runner do: the consumer relocates half of the samples, matches each
// against the transform its producer executed, and projects its ranges and line lengths.
const requireHere = createRequire(import.meta.url);
const TSX_SOURCE = "src/branch.ts";
const TSX_TEXT = "export const value = true;\n";
const MOVED_TOTAL = 4;
const MOVED_PER_SHARD = 3;

function generatedSample(sourceRoot, { count, query = "", names = [] }) {
  const path = join(sourceRoot, TSX_SOURCE);
  const url = pathToFileURL(path).href;
  const banner = "__filename=" + JSON.stringify(path) + ";(()=>{";
  const code = banner + "\nconst value=true;\n})()\n";
  const map = {
    version: 3,
    mappings: ";AAAA",
    names: [],
    ignoreList: [],
    sources: [path],
    sourcesContent: [TSX_TEXT],
  };
  const executable =
    code +
    "\n//# sourceMappingURL=data:application/json;base64," +
    Buffer.from(JSON.stringify(map)).toString("base64") +
    "\n\n//# sourceURL=" +
    url;
  const raw = {
    result: [
      {
        scriptId: "1",
        url: url + query,
        functions: [
          {
            functionName: "",
            ranges: [{ startOffset: 0, endOffset: executable.length, count }],
            isBlockCoverage: true,
          },
          {
            functionName: "",
            ranges: [
              { startOffset: banner.length - 5, endOffset: code.length - 4, count },
              { startOffset: banner.length + 1, endOffset: banner.length + 12, count: count % 2 },
            ],
            isBlockCoverage: true,
          },
        ],
      },
    ],
    "source-map-cache": {
      [url + query]: {
        lineLengths: executable.split("\n").map((line) => line.length),
        data: { ...map, names, sources: [url], sourceRoot: "" },
        url: null,
      },
    },
  };
  return { code, map, raw };
}

// Queried imports of one module share its map; "foreign" gives one of them another map.
async function movedFixture(t, { foreign = false } = {}) {
  const dir = await mkdtemp(join(tmpdir(), "v8-prepare-moved-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const firstRoot = join(dir, "omni-ci-checkout");
  const secondRoot = join(dir, "hosted-checkout");
  await mkdir(join(firstRoot, "src"), { recursive: true });
  await writeFile(join(firstRoot, TSX_SOURCE), TSX_TEXT);
  const identity = {
    GIT_AUTHOR_NAME: "Coverage Fixture",
    GIT_AUTHOR_EMAIL: "coverage@example.test",
    GIT_COMMITTER_NAME: "Coverage Fixture",
    GIT_COMMITTER_EMAIL: "coverage@example.test",
  };
  const git = (args, input) =>
    execFileSync("git", args, {
      cwd: firstRoot,
      env: { ...process.env, ...identity },
      input,
      encoding: "utf8",
      stdio: ["pipe", "pipe", "pipe"],
    }).trim();
  git(["init", "--quiet"]);
  const blob = git(["hash-object", "-w", "--stdin"], TSX_TEXT);
  const subtree = git(["mktree"], "100644 blob " + blob + "\tbranch.ts\n");
  const tree = git(["mktree"], "040000 tree " + subtree + "\tsrc\n");
  const sha = git(["commit-tree", tree, "-m", "coverage fixture"]);
  git(["update-ref", "HEAD", sha]);
  git(["clone", "--quiet", "--local", firstRoot, secondRoot]);
  const directory = join(dir, "downloads");
  await mkdir(directory);
  const uid = process.geteuid ? process.geteuid() : userInfo().username;
  for (let index = 1; index <= MOVED_TOTAL; index++) {
    const sourceRoot = index % 2 ? firstRoot : secondRoot;
    const shard = index + "/" + MOVED_TOTAL;
    const inputDirectory = join(dir, "raw-" + index);
    const cacheDirectory = join(dir, "exclusive-cache-" + index);
    await mkdir(inputDirectory);
    await mkdir(join(cacheDirectory, "tsx-" + uid), { recursive: true });
    for (let sample = 0; sample < MOVED_PER_SHARD; sample++) {
      // Names sort by sample first, so the fold alternates between the two roots.
      const position = sample * MOVED_TOTAL + index;
      // The first root also imports the module through query strings, as tests do.
      const queried = index % 2 === 1 && sample > 0;
      const value = generatedSample(sourceRoot, {
        count: position,
        query: queried ? "?case=" + position : "",
        names: foreign && index === 3 && sample === 2 ? ["foreign"] : [],
      });
      await writeFile(
        join(inputDirectory, "coverage-" + String(position).padStart(2, "0") + ".json"),
        JSON.stringify(value.raw)
      );
      if (sample === 0)
        await writeFile(
          join(cacheDirectory, "tsx-" + uid, "17950-" + "a".repeat(40)),
          JSON.stringify({ code: value.code, map: JSON.stringify(value.map) })
        );
    }
    await writeFile(
      join(cacheDirectory, "producer.json"),
      JSON.stringify({
        schemaVersion: 1,
        policy: "exclusive-tsx-cache-v1",
        candidateSha: sha,
        runId,
        runAttempt,
        shard,
        sourceRoot,
        nodeVersion: process.version,
        c8Version: requireHere("c8/package.json").version,
        tsxVersion: requireHere("tsx/package.json").version,
      })
    );
    await packCoverageShard({
      inputDirectory,
      outputDirectory: join(directory, "coverage-shard-" + runAttempt + "-" + index),
      shard,
      candidateSha: sha,
      runId,
      runAttempt,
      sourceRoot,
      transformCacheDirectory: cacheDirectory,
    });
  }
  let outputs = 0;
  return (extra) => ({
    directory,
    outputDirectory: join(dir, "prepared-" + ++outputs),
    total: MOVED_TOTAL,
    candidateSha: sha,
    runId,
    runAttempt,
    sourceRoot: firstRoot,
    ...extra,
  });
}

test(
  "relocated, proven and projected samples give the serial aggregate on every thread count",
  posix,
  async (t) => {
    const options = await movedFixture(t);
    const run = async (extra) => {
      const chosen = options(extra);
      const receipt = await prepareCoverageShards(chosen);
      return {
        receipt,
        aggregate: await readFile(join(chosen.outputDirectory, "coverage-merged.json")),
      };
    };
    const serial = await run({ workers: 1 });
    // The fixture does exercise what the other fixtures leave out.
    assert.equal(serial.receipt.inputFiles, MOVED_TOTAL * MOVED_PER_SHARD);
    assert.equal(serial.receipt.relocatedFiles, (MOVED_TOTAL / 2) * MOVED_PER_SHARD);
    assert.equal(serial.receipt.projectedFiles, (MOVED_TOTAL / 2) * MOVED_PER_SHARD);
    assert.equal(
      serial.receipt.layoutProjection.projectedScriptSamples,
      (MOVED_TOTAL / 2) * MOVED_PER_SHARD
    );
    assert.ok(serial.receipt.generatedEvidenceBytes > 0);
    const merged = JSON.parse(serial.aggregate.toString("utf8"));
    assert.equal(merged.result.length, 1);
    assert.equal(
      merged.result[0].functions[0].ranges[0].count,
      (MOVED_TOTAL * MOVED_PER_SHARD * (MOVED_TOTAL * MOVED_PER_SHARD + 1)) / 2,
      "every sample of both roots is counted once"
    );
    for (const workers of [2, 4]) {
      const delayMs = { 0: 200, 1: 150 };
      const parallel = await run({ workers, verification: { faults: { delayMs } } });
      assert.ok(parallel.aggregate.equals(serial.aggregate), workers + " workers: aggregate bytes");
      assert.deepEqual(parallel.receipt, serial.receipt, workers + " workers: receipt");
    }
  }
);

test(
  "a queried import with another map is refused the same on every thread count",
  posix,
  async (t) => {
    const options = await movedFixture(t, { foreign: true });
    const run = async (extra) => {
      const conflicts = [];
      const chosen = options({
        ...extra,
        onLayoutConflict: (conflict) => conflicts.push(conflict),
      });
      let caught;
      await prepareCoverageShards(chosen).catch((error) => {
        caught = error;
      });
      assert.ok(caught instanceof Error, "the preparation must fail");
      return { message: caught.message, diagnostics: caught.layoutDiagnostics, conflicts };
    };
    const serial = await run({ workers: 1 });
    assert.match(serial.message, /^V8_EVIDENCE_INCOMPLETE:source-map-layout-/);
    assert.equal(serial.diagnostics.sourceCount, 1);
    for (const workers of [3])
      assert.deepEqual(await run({ workers }), serial, workers + " workers");
  }
);
