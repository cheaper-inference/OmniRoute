// Contract for config/merge-queue/config.json (omni-queue). The runtime validator in
// scripts/merge-queue/config.mjs is dependency-free on purpose (the queue workflow never runs
// `npm ci`), so the file is ALSO validated here with Zod, and both validators must agree on a
// battery of mutated configs (differential test).
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { posix } from "node:path";
import test from "node:test";
import { z } from "zod";
import {
  DEFAULT_CONFIG_PATH,
  LANDING_ACTORS,
  PREFLIGHT_DEFAULTS,
  VOICES,
  isManagedBase,
  loadConfig,
  validateConfig,
} from "../../../scripts/merge-queue/config.mjs";
import {
  APPROVAL_CONTEXTS,
  isProtectedPath,
  matchesGlob,
} from "../../../scripts/merge-queue/contracts.mjs";

const raw = JSON.parse(readFileSync(DEFAULT_CONFIG_PATH, "utf8"));

const label = z.string().regex(/^[^\s,][^,]{0,49}$/);
const unique = (list) => new Set(list).size === list.length;
const anchoredRegExp = z.string().refine((source) => {
  try {
    new RegExp(source);
    return source.startsWith("^") && source.endsWith("$");
  } catch {
    return false;
  }
});

const STATUS_CONTEXT_RE = /^[A-Za-z0-9._/-]{1,100}$/;
const NOREPLY_RE = /^[^\s@]+@users\.noreply\.github\.com$/;

const LandingSchema = z
  .strictObject({
    mode: z.enum(["merge-ff", "squash-api"]),
    actor: z.enum(["app", "owner"]).default("app"),
    identity: z
      .strictObject({
        name: z.string().trim().min(1),
        email: z.string().regex(NOREPLY_RE),
      })
      .optional(),
    // inside the omni-queue/ namespace the verdict ignores, and never an approval context
    statusContext: z
      .string()
      .regex(STATUS_CONTEXT_RE)
      .regex(/^omni-queue\/./)
      .refine((context) => !Object.values(APPROVAL_CONTEXTS).includes(context))
      .default("omni-queue/land"),
    // optional: sign the queue's merge commits with the owner's SSH key (owner actor only)
    signing: z.enum(["none", "ssh"]).default("none"),
  })
  .refine((l) => (l.actor === "owner") === (l.identity !== undefined))
  .refine((l) => l.signing !== "ssh" || l.actor === "owner");

const ConfigSchema = z
  .strictObject({
    schemaVersion: z.literal(1),
    label,
    protectedApprovalLabel: label,
    parkedLabel: label.default("omni-queue-parked"),
    approvers: z
      .array(z.string().regex(/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/))
      .min(1)
      .refine(unique),
    appSlug: z.string().regex(/^[a-z0-9][a-z0-9-]{0,33}$/),
    bases: anchoredRegExp,
    blockLabels: z.array(label).refine(unique),
    batch: z
      .strictObject({
        maxSize: z.number().int().min(1).max(32),
        minSize: z.number().int().min(1).max(32),
        maxWaitMinutes: z.number().int().min(0).max(1440),
        // optional: the batch size adapts (a window from startSize, between minSize and maxSize)
        adaptive: z.boolean().default(false),
        startSize: z.number().int().optional(),
        // optional: the window never shrinks below it (from minSize to startSize)
        windowFloor: z.number().int().optional(),
        // optional: what a red root batch does to the window
        onRed: z.enum(["halve", "step"]).default("halve"),
      })
      .refine((b) => b.minSize <= b.maxSize)
      .refine(
        (b) => b.startSize === undefined || (b.minSize <= b.startSize && b.startSize <= b.maxSize)
      )
      .refine(
        (b) =>
          b.windowFloor === undefined ||
          (b.minSize <= b.windowFloor && b.windowFloor <= (b.startSize ?? b.maxSize))
      ),
    landing: LandingSchema,
    requiredChecks: z.array(z.string().trim().min(1)).min(1).refine(unique),
    advisoryChecks: z.array(z.string().trim().min(1)).refine(unique),
    aggregateChecks: z.array(z.string().trim().min(1)).refine(unique),
    checksTimeoutMinutes: z.number().int().min(10).max(1440),
    infraRetries: z.number().int().min(0).max(5),
    // optional: re-runs of a red candidate's failed jobs before it is classified (0 = off)
    flakyReruns: z.number().int().min(0).max(1).default(1),
    // optional: checks whose failure a re-run cannot change (classified without the re-run)
    deterministicChecks: z.array(z.string().trim().min(1)).refine(unique).default([]),
    confirmedRetryChecks: z.array(z.string().trim().min(1)).refine(unique).default([]),
    // optional: a confirmed retry of those checks is also a proof (off when left out)
    confirmedRetryProof: z.boolean().optional(),
    preferGreenPrChecks: z.boolean(),
    prGreenCheck: z.string().trim().min(1),
    // optional: PR-level checks that must be green on a PR's head before it enters a batch
    prChecksRequired: z.array(z.string().trim().min(1)).refine(unique).default([]),
    // optional: validation reuse (M9) and declared dependencies (X.1), both off when left out
    reuse: z
      .strictObject({ enabled: z.boolean(), maxAgeMinutes: z.number().int().min(1).max(1440) })
      .optional(),
    dependsOn: z.boolean().optional(),
    protectedPaths: z.array(z.string().trim().min(1)).min(1).refine(unique),
    protectedSurfaceFromBase: z.boolean().optional(),
    // optional: the landing-time protected check on the candidate's merge commits (M10-S2)
    landingProtectedCheck: z.boolean().optional(),
    // optional: the hotfix lane and the base-repair lane, each selected by its own label;
    // maxConsecutive (optional): the most hotfix batches in a row
    lanes: z
      .strictObject({
        hotfixLabel: label,
        baseRepairLabel: label,
        maxConsecutive: z.number().int().min(1).optional(),
      })
      .optional(),
    // optional: how many cumulative prefixes one bisection round tests at once (1 = serial)
    parallel: z
      .strictObject({
        prefixes: z.number().int().min(1).max(4),
        stacked: z.number().int().min(1).max(4).optional(),
        secondSignal: z.boolean().optional(),
        elimination: z.boolean().optional(),
        suspectFirst: z.boolean().optional(),
        rootHint: z.union([z.boolean(), z.literal("shadow")]).optional(),
        // optional: minutes between the full reads that let a stacked chain grow (none: no such read)
        stackReadMinutes: z.number().int().min(1).optional(),
      })
      .optional(),
    // optional: the pre-admission (one PR tested alone on the base tip before it may enter a
    // batch); only `enabled` is required with the block, the other keys have defaults
    preflight: z
      .strictObject({
        enabled: z.union([z.literal(false), z.literal("shadow"), z.literal(true)]),
        checks: z.array(z.string().trim().min(1)).min(1).refine(unique).optional(),
        maxAgeMinutes: z.number().int().min(5).max(1440).optional(),
        maxPendingMinutes: z.number().int().min(10).max(240).optional(),
        concurrency: z.number().int().min(1).max(16).optional(),
      })
      .optional(),
    mode: z.enum(["shadow", "live"]),
    approvalClasses: z
      .strictObject({
        enabled: z.boolean(),
        classes: z.array(z.enum(["L0", "L1"])).min(1),
        maxPerRun: z.number().int().min(1).max(50),
      })
      .optional(),
    // optional: who performs the queue's comments, label removals and issue writes
    voice: z.enum(["app", "owner"]).default("app"),
    // optional: labeled PRs a tick reads at once (default 4, pool.mjs)
    snapshotConcurrency: z.number().int().min(1).max(10).optional(),
    // optional: with a candidate in flight, read every labeled PR or only the batch's
    inFlightSnapshot: z.enum(["full", "batch"]).optional(),
    // optional: confirm a conflict GitHub reports with git merge-tree (merge-ff only)
    localConflictCheck: z.boolean().optional(),
  })
  .refine((c) => c.label !== c.protectedApprovalLabel)
  .refine(
    (c) =>
      ![
        c.label,
        c.protectedApprovalLabel,
        ...c.blockLabels,
        ...(c.lanes ? [c.lanes.hotfixLabel, c.lanes.baseRepairLabel] : []),
      ].some((other) => other.toLowerCase() === c.parkedLabel.toLowerCase())
  )
  // lane labels: distinct from each other and from every other label the queue reads
  // (case-insensitive, as GitHub label names)
  .refine((c) => {
    if (!c.lanes) return true;
    const lanes = [c.lanes.hotfixLabel, c.lanes.baseRepairLabel].map((l) => l.toLowerCase());
    const others = [c.label, c.protectedApprovalLabel, ...c.blockLabels].map((l) =>
      l.toLowerCase()
    );
    return lanes[0] !== lanes[1] && !lanes.some((l) => others.includes(l));
  })
  .refine((c) => !c.requiredChecks.some((name) => c.advisoryChecks.includes(name)))
  // a required or aggregate check is never classified without its re-run
  .refine(
    (c) =>
      !c.deterministicChecks.some((name) =>
        [...c.requiredChecks, ...c.aggregateChecks].includes(name)
      )
  )
  // an advisory check never makes a candidate red: its failure is never classified
  .refine((c) => !c.deterministicChecks.some((name) => c.advisoryChecks.includes(name)))
  .refine((c) => ![...c.requiredChecks, ...c.aggregateChecks].includes(c.landing.statusContext))
  // a preflight check (the listed ones, or the defaults) is a deterministic check: only those
  // can prove a PR red
  .refine(
    (c) =>
      !c.preflight ||
      (c.preflight.checks ?? PREFLIGHT_DEFAULTS.checks).every((name) =>
        c.deterministicChecks.includes(name)
      )
  )
  // a preflight tests a PR alone, without the PRs it depends on
  .refine((c) => !c.preflight || c.preflight.enabled === false || c.dependsOn !== true)
  .refine((c) => c.parallel?.elimination !== true || c.landing.mode === "merge-ff");

test("the shipped config passes the Zod schema and the runtime validator", () => {
  const parsed = ConfigSchema.safeParse(raw);
  assert.equal(parsed.success, true, JSON.stringify(parsed.error?.issues ?? []));
  assert.deepEqual(validateConfig(raw), { ok: true, config: raw, errors: [] });
  assert.equal(loadConfig().label, "omni-queue");
});

test("culprit by elimination requires merge-ff landings", () => {
  const config = clone();
  config.landing.mode = "squash-api";
  config.localConflictCheck = false;
  config.parallel.elimination = true;
  assert.deepEqual(validateConfig(config).errors, [
    'parallel.elimination: needs landing.mode "merge-ff"',
  ]);

  config.parallel.elimination = false;
  assert.equal(validateConfig(config).ok, true);
});

test("the shipped config writes the preflight block, every key at its default", () => {
  const { enabled, ...others } = raw.preflight ?? {};
  assert.ok([false, "shadow", true].includes(enabled), JSON.stringify(raw.preflight));
  assert.deepEqual(others, { ...PREFLIGHT_DEFAULTS });
  assert.deepEqual(others.checks, ["Lint", "Candidate Pre-flight (static)"]);
});

test("approvalClasses is optional, ships enabled and validates both bounds and every member", () => {
  const { approvalClasses, ...old } = raw;
  assert.equal(validateConfig(old).ok, true);
  assert.equal(Object.hasOwn(validateConfig(old).config, "approvalClasses"), false);
  const off = { enabled: false, classes: ["L0", "L1"], maxPerRun: 10 };
  assert.deepEqual(approvalClasses, { enabled: true, classes: ["L0"], maxPerRun: 10 });
  for (const block of [
    { enabled: false, classes: ["L0"], maxPerRun: 1 },
    { enabled: true, classes: ["L1"], maxPerRun: 50 },
    off,
  ]) {
    const input = { ...old, approvalClasses: block };
    assert.equal(ConfigSchema.safeParse(input).success, true);
    assert.deepEqual(validateConfig(input).config?.approvalClasses, block);
  }
  for (const [key, block] of [
    ["", null],
    ["enabled", { enabled: undefined }],
    ["enabled", { enabled: "true" }],
    ["classes", { classes: undefined }],
    ["classes", { classes: [] }],
    ["classes", { classes: "L0" }],
    ["classes", { classes: ["L0", "L2"] }],
    ["classes", { classes: ["L3"] }],
    ["maxPerRun", { maxPerRun: undefined }],
    ["maxPerRun", { maxPerRun: 0 }],
    ["maxPerRun", { maxPerRun: 51 }],
    ["maxPerRun", { maxPerRun: 10.5 }],
    ["maxPerRun", { maxPerRun: "10" }],
    ["extra", { extra: true }],
  ]) {
    const input = { ...old, approvalClasses: block === null ? null : { ...off, ...block } };
    const field = key ? `approvalClasses.${key}` : "approvalClasses";
    assert.equal(ConfigSchema.safeParse(input).success, false, field);
    const actual = validateConfig(input);
    assert.equal(actual.ok, false, field);
    assert.ok(
      actual.errors.some((e) => e.startsWith(field)),
      JSON.stringify(actual.errors)
    );
  }
});

test("parkedLabel defaults, accepts an override and rejects colliding and invalid labels", () => {
  const { parkedLabel: _, ...config } = raw;
  assert.equal(validateConfig(config).config?.parkedLabel, "omni-queue-parked");
  for (const value of ["queue-quarantine", "parked for retry"]) {
    const input = { ...config, parkedLabel: value };
    assert.equal(ConfigSchema.safeParse(input).success, true);
    assert.equal(validateConfig(input).config?.parkedLabel, value);
  }
  for (const value of [
    config.label,
    config.protectedApprovalLabel,
    ...config.blockLabels,
    config.lanes.hotfixLabel,
    config.lanes.baseRepairLabel,
    " bad",
    null,
  ]) {
    const input = {
      ...config,
      parkedLabel: typeof value === "string" ? value.toUpperCase() : value,
    };
    assert.equal(ConfigSchema.safeParse(input).success, false);
    assert.ok(validateConfig(input).errors.some((e) => e.startsWith("parkedLabel:")));
  }
  const defaultCollision = { ...config, blockLabels: ["OMNI-QUEUE-PARKED"] };
  assert.equal(ConfigSchema.safeParse(defaultCollision).success, false);
  assert.ok(validateConfig(defaultCollision).errors.some((e) => e.startsWith("parkedLabel:")));
});

test("the shipped config lands as the owner with the noreply identity", () => {
  assert.deepEqual(LANDING_ACTORS, ["app", "owner"]);
  assert.deepEqual(raw.landing, {
    mode: "merge-ff",
    actor: "owner",
    identity: {
      name: "diegosouzapw",
      email: "8016841+diegosouzapw@users.noreply.github.com",
    },
    statusContext: "omni-queue/land",
    signing: "ssh",
  });
});

test("the shipped config speaks as the owner and signs merge commits", () => {
  assert.deepEqual(VOICES, ["app", "owner"]);
  assert.equal(raw.voice, "owner");
  assert.equal(raw.landing.signing, "ssh");
  // live since the cut-over (docs/ops/OMNI_QUEUE.md → "Cut-over and rollback", step 9)
  assert.equal(raw.mode, "live");
  assert.deepEqual(validateConfig(raw).errors, [], "the shipped config validates");
});

test("voice: app (the default) or owner; anything else is refused", () => {
  const { voice: _shipped, ...withoutVoice } = raw;
  const absent = validateConfig(withoutVoice);
  assert.equal(absent.ok, true, JSON.stringify(absent.errors));
  assert.equal(absent.config.voice, "app", "absent = the App's voice");
  const owner = validateConfig({ ...raw, voice: "owner" });
  assert.equal(owner.ok, true, JSON.stringify(owner.errors));
  assert.equal(owner.config.voice, "owner");
  for (const voice of ["Owner", "bot", "", null, true, ["owner"]]) {
    const result = validateConfig({ ...raw, voice });
    assert.equal(result.ok, false, JSON.stringify(voice));
    assert.match(result.errors.join("\n"), /voice: expected one of app, owner/);
  }
});

test("landing.signing: none (the default) or ssh, and ssh only when the owner lands", () => {
  const { signing: _shipped, ...landing } = raw.landing;
  const absent = validateConfig({ ...raw, landing });
  assert.equal(absent.ok, true, JSON.stringify(absent.errors));
  assert.equal(absent.config.landing.signing, "none");
  const ssh = validateConfig({ ...raw, landing: { ...landing, signing: "ssh" } });
  assert.equal(ssh.ok, true, JSON.stringify(ssh.errors));
  assert.equal(ssh.config.landing.signing, "ssh");
  // The App's commits carry the App's bot identity: no account of the owner could verify them.
  const asApp = validateConfig({ ...raw, landing: { mode: "merge-ff", signing: "ssh" } });
  assert.equal(asApp.ok, false);
  assert.match(asApp.errors.join("\n"), /landing\.signing: "ssh" needs landing\.actor "owner"/);
  for (const signing of ["gpg", "SSH", true, "", null]) {
    const result = validateConfig({ ...raw, landing: { ...landing, signing } });
    assert.equal(result.ok, false, JSON.stringify(signing));
    assert.match(result.errors.join("\n"), /landing\.signing: expected one of none, ssh/);
  }
});

test("landing: actor owner needs a noreply identity", () => {
  const bad = validateConfig({ ...raw, landing: { mode: "merge-ff", actor: "owner" } });
  assert.equal(bad.ok, false);
  assert.match(bad.errors.join("\n"), /landing\.identity/);
  const leaked = validateConfig({
    ...raw,
    landing: { mode: "merge-ff", actor: "owner", identity: { name: "x", email: "x@gmail.com" } },
  });
  assert.equal(leaked.ok, false);
  assert.match(leaked.errors.join("\n"), /users\.noreply\.github\.com/);
});

test("landing: an identity is only accepted for the owner actor", () => {
  const identity = { name: "x", email: "1+x@users.noreply.github.com" };
  for (const landing of [
    { mode: "merge-ff", identity },
    { mode: "merge-ff", actor: "app", identity },
  ]) {
    const result = validateConfig({ ...raw, landing });
    assert.equal(result.ok, false);
    assert.match(result.errors.join("\n"), /landing\.identity/);
  }
});

test("landing: defaults keep the App as the actor", () => {
  const ok = validateConfig({ ...raw, landing: { mode: "merge-ff" } });
  assert.equal(ok.ok, true, JSON.stringify(ok.errors));
  assert.deepEqual(ok.config.landing, {
    mode: "merge-ff",
    actor: "app",
    statusContext: "omni-queue/land",
    signing: "none",
  });
});

test("landing: unknown actor and unknown keys are rejected", () => {
  for (const landing of [
    { mode: "merge-ff", actor: "bot" },
    { mode: "merge-ff", force: true },
  ]) {
    const result = validateConfig({ ...raw, landing });
    assert.equal(result.ok, false);
    assert.match(result.errors.join("\n"), /landing/);
  }
});

test("landing: statusContext is a plain status context", () => {
  for (const statusContext of ["", "a b", "x".repeat(101), "Gate / CI", "ok\n", 7]) {
    const result = validateConfig({ ...raw, landing: { mode: "merge-ff", statusContext } });
    assert.equal(result.ok, false, JSON.stringify(statusContext));
    assert.match(result.errors.join("\n"), /landing\.statusContext/, JSON.stringify(statusContext));
  }
  const ok = validateConfig({
    ...raw,
    landing: { mode: "merge-ff", statusContext: "omni-queue/c_d-e.2" },
  });
  assert.equal(ok.ok, true, JSON.stringify(ok.errors));
});

test("landing: statusContext is inside omni-queue/ and is not an approval context", () => {
  // Outside the prefix the candidate verdict would read it (a withdrawn status turns a candidate
  // red); equal to an approval context, a label approval would be a blessing.
  for (const statusContext of [
    "a.b/c_d-e",
    "queue/land",
    "omni-queue",
    "omni-queue/",
    "x/omni-queue/land",
    ...Object.values(APPROVAL_CONTEXTS),
  ]) {
    const result = validateConfig({ ...raw, landing: { mode: "merge-ff", statusContext } });
    assert.equal(result.ok, false, statusContext);
    assert.match(result.errors.join("\n"), /landing\.statusContext/, statusContext);
  }
});

test("landing: statusContext must not collide with a required or aggregate check", () => {
  const asRequired = validateConfig({
    ...raw,
    requiredChecks: [...raw.requiredChecks, "omni-queue/ci"],
    landing: { mode: "merge-ff", statusContext: "omni-queue/ci" },
  });
  assert.equal(asRequired.ok, false);
  assert.match(asRequired.errors.join("\n"), /landing\.statusContext/);
  const asAggregate = validateConfig({
    ...raw,
    aggregateChecks: ["omni-queue/ci"],
    landing: { mode: "merge-ff", statusContext: "omni-queue/ci" },
  });
  assert.equal(asAggregate.ok, false);
  assert.match(asAggregate.errors.join("\n"), /landing\.statusContext/);
  // The default context is checked too, not only an explicit one.
  const asDefault = validateConfig({
    ...raw,
    requiredChecks: [...raw.requiredChecks, "omni-queue/land"],
    landing: { mode: "merge-ff" },
  });
  assert.equal(asDefault.ok, false);
  assert.match(asDefault.errors.join("\n"), /landing\.statusContext/);
});

test("flakyReruns: 0 or 1, default 1, anything else refused with a clear message", () => {
  assert.equal(raw.flakyReruns, 1, "the shipped config writes it");
  const absent = clone();
  delete absent.flakyReruns;
  const ok = validateConfig(absent);
  assert.equal(ok.ok, true, JSON.stringify(ok.errors));
  assert.equal(ok.config.flakyReruns, 1, "default: re-run once");
  const off = validateConfig({ ...raw, flakyReruns: 0 });
  assert.equal(off.ok, true, JSON.stringify(off.errors));
  assert.equal(off.config.flakyReruns, 0);
  for (const value of [2, -1, 0.5, "1", true, null]) {
    const result = validateConfig({ ...raw, flakyReruns: value });
    assert.equal(result.ok, false, JSON.stringify(value));
    assert.deepEqual(
      result.errors,
      ["flakyReruns: expected 0 (off) or 1 (re-run a red candidate's failed jobs once)"],
      JSON.stringify(value)
    );
  }
});

test("owner decisions D-Q1..D-Q3 and the live mode are pinned", () => {
  assert.equal(raw.landing.mode, "merge-ff");
  // the batch window starts at 6, may grow to 12 (owner, cut-over part 2), never shrinks
  // below 4 and loses one PR, not half, after a red batch
  assert.deepEqual(raw.batch, {
    maxSize: 12,
    minSize: 1,
    maxWaitMinutes: 3,
    adaptive: true,
    startSize: 6,
    windowFloor: 4,
    onRed: "step",
  });
  assert.equal(raw.label, "omni-queue");
  assert.notEqual(raw.label, "queue", "must not collide with the retired Mergify label");
  assert.equal(raw.mode, "live");
  assert.deepEqual(validateConfig(raw).errors, [], "the shipped config validates");
  assert.deepEqual(raw.approvers, ["diegosouzapw"]);
});

test("prChecksRequired: the three PR gates shipped; default []; distinct non-empty names", () => {
  // API Route Typecheck runs on every pull request to main and release/** with no path filter
  // (.github/workflows/api-route-typecheck.yml): a check that blocks a merge today blocks here.
  assert.deepEqual(raw.prChecksRequired, ["Gate / CI", "Gate / Quality", "API Route Typecheck"]);
  assert.deepEqual(validateConfig(raw).errors, [], "the shipped config validates");
  assert.equal(raw.mode, "live");
  const absent = clone();
  delete absent.prChecksRequired;
  const ok = validateConfig(absent);
  assert.equal(ok.ok, true, JSON.stringify(ok.errors));
  assert.deepEqual(ok.config.prChecksRequired, [], "default: no PR gate");
  for (const [value, errors] of [
    ["Gate / CI", ["prChecksRequired: expected an array of check names"]],
    [null, ["prChecksRequired: expected an array of check names"]],
    [["Gate / CI", " "], ["prChecksRequired[1]: expected a non-empty check name"]],
    [[7], ["prChecksRequired[0]: expected a non-empty check name"]],
    [["Gate / CI", "Gate / CI"], ["prChecksRequired: duplicate check names"]],
  ]) {
    const result = validateConfig({ ...raw, prChecksRequired: value });
    assert.equal(result.ok, false, JSON.stringify(value));
    assert.deepEqual(result.errors, errors, JSON.stringify(value));
  }
});

test("lanes: optional, default none; two label names distinct from the queue's other labels", () => {
  assert.deepEqual(raw.lanes, {
    hotfixLabel: "omni-queue-hotfix",
    baseRepairLabel: "omni-queue-base-repair",
    maxConsecutive: 2,
  });
  assert.deepEqual(loadConfig().lanes, raw.lanes);
  const absent = clone();
  delete absent.lanes;
  const ok = validateConfig(absent);
  assert.equal(ok.ok, true, JSON.stringify(ok.errors));
  assert.equal(ok.config.lanes, null, "default: no lanes");
  for (const [lanes, errors] of [
    [null, ["lanes: expected an object {hotfixLabel, baseRepairLabel}"]],
    ["omni-queue-hotfix", ["lanes: expected an object {hotfixLabel, baseRepairLabel}"]],
    [{ hotfixLabel: "omni-queue-hotfix" }, ["lanes.baseRepairLabel: invalid"]],
    [{ ...raw.lanes, extra: "x" }, ["lanes.extra: unknown key"]],
    [{ ...raw.lanes, hotfixLabel: "a,b" }, ["lanes.hotfixLabel: invalid"]],
    [{ ...raw.lanes, baseRepairLabel: 7 }, ["lanes.baseRepairLabel: invalid"]],
    [
      { hotfixLabel: "lane", baseRepairLabel: "LANE" },
      ["lanes.baseRepairLabel: must differ from lanes.hotfixLabel"],
    ],
    [
      { ...raw.lanes, hotfixLabel: "omni-queue" },
      ["lanes.hotfixLabel: must differ from label, protectedApprovalLabel and blockLabels"],
    ],
    [
      { ...raw.lanes, baseRepairLabel: "Protected-Approved" },
      ["lanes.baseRepairLabel: must differ from label, protectedApprovalLabel and blockLabels"],
    ],
    [
      { ...raw.lanes, hotfixLabel: "hold" },
      ["lanes.hotfixLabel: must differ from label, protectedApprovalLabel and blockLabels"],
    ],
  ]) {
    const result = validateConfig({ ...raw, lanes });
    assert.equal(result.ok, false, JSON.stringify(lanes));
    assert.deepEqual(result.errors, errors, JSON.stringify(lanes));
  }
});

test("batch.adaptive and batch.startSize: defaults false and maxSize; startSize within the sizes", () => {
  const absent = clone();
  delete absent.batch.adaptive;
  delete absent.batch.startSize;
  const ok = validateConfig(absent);
  assert.equal(ok.ok, true, JSON.stringify(ok.errors));
  assert.equal(ok.config.batch.adaptive, false, "default: a fixed batch size");
  assert.equal(ok.config.batch.startSize, raw.batch.maxSize, "default: maxSize");
  for (const value of ["true", 1, null]) {
    const result = validateConfig({ ...raw, batch: { ...raw.batch, adaptive: value } });
    assert.equal(result.ok, false, JSON.stringify(value));
    assert.deepEqual(
      result.errors,
      ["batch.adaptive: expected boolean (true = the batch size adapts)"],
      JSON.stringify(value)
    );
  }
  for (const value of [0, 13, 2.5, "6", null]) {
    const result = validateConfig({ ...raw, batch: { ...raw.batch, startSize: value } });
    assert.equal(result.ok, false, JSON.stringify(value));
    assert.deepEqual(
      result.errors,
      ["batch.startSize: expected an integer from batch.minSize (1) to batch.maxSize (12)"],
      JSON.stringify(value)
    );
  }
  const belowMin = validateConfig({ ...raw, batch: { ...raw.batch, minSize: 4, startSize: 3 } });
  assert.deepEqual(belowMin.errors, [
    "batch.startSize: expected an integer from batch.minSize (4) to batch.maxSize (12)",
  ]);
  // windowFloor (shipped: 4) is at most startSize, so the lower edge is tested without it
  const { windowFloor: _floor, ...noFloor } = raw.batch;
  for (const startSize of [1, 12]) {
    const edge = validateConfig({ ...raw, batch: { ...noFloor, startSize } });
    assert.equal(edge.ok, true, JSON.stringify(edge.errors));
  }
});

test("an absent batch.startSize next to an invalid batch.maxSize reports only the maxSize", () => {
  for (const maxSize of [33, 2.5, "12", null]) {
    const batch = { ...raw.batch, maxSize };
    delete batch.startSize;
    const result = validateConfig({ ...raw, batch });
    assert.equal(result.ok, false, JSON.stringify(maxSize));
    assert.deepEqual(
      result.errors,
      ["batch.maxSize: expected integer in [1, 32]"],
      JSON.stringify(maxSize)
    );
  }
  // An explicit startSize is still checked on its own when the sizes cannot be compared.
  const both = validateConfig({ ...raw, batch: { ...raw.batch, maxSize: null, startSize: "6" } });
  assert.deepEqual(both.errors, [
    "batch.maxSize: expected integer in [1, 32]",
    "batch.startSize: expected an integer from batch.minSize to batch.maxSize",
  ]);
});

test("acceptance mirrors the Mergify merge_conditions of .mergify.yml", () => {
  assert.deepEqual(raw.requiredChecks, [
    "Gate / CI",
    "Gate / Quality",
    "Merge integrity (changelog + generated skills)",
  ]);
  assert.deepEqual(raw.advisoryChecks, [
    "Docs Lint (prose — advisory)",
    "i18n Validation (all languages)",
    "SonarQube",
    "PR Coverage Comment",
    "Impacted unit tests (TIA shadow)",
  ]);
  assert.equal(raw.checksTimeoutMinutes, 120);
});

test("aggregate gates are the two always() gate jobs of ci.yml and quality.yml", () => {
  assert.deepEqual(raw.aggregateChecks, ["Gate / CI", "Gate / Quality"]);
});

test("protected instruction surfaces include agent guides and product skills", () => {
  for (const glob of [
    "**/AGENTS.md",
    "**/CLAUDE.md",
    "**/GEMINI.md",
    ".agents/**",
    ".claude/**",
    "skills/**/SKILL.md",
    "**/llm.txt",
    ".github/copilot-instructions.md",
  ]) {
    assert.ok(raw.protectedPaths.includes(glob), glob);
  }
});

test("workflows and the queue's own code and config are protected surfaces", () => {
  // The queue runs scripts/merge-queue and reads config/merge-queue from the default branch,
  // and a candidate runs the workflows of its own tree with repository secrets: a change to any
  // of them needs the second label, like an agent-instruction surface.
  const isProtected = (path) => raw.protectedPaths.some((glob) => matchesGlob(path, glob));
  for (const path of [
    ".github/workflows/ci.yml",
    ".github/workflows/omni-queue.yml",
    ".github/workflows/new-workflow.yml",
    ".github/actions/setup/action.yml",
    "scripts/merge-queue/tick.mjs",
    "config/merge-queue/config.json",
    "config/merge-queue/ruleset.release.json",
    ".mergify.yml",
  ]) {
    assert.equal(isProtected(path), true, path);
  }
  for (const path of [
    "src/app/page.tsx",
    "scripts/release/reconcile-changelog.mjs",
    "docs/ops/OMNI_QUEUE.md",
    ".github/dependabot.yml",
  ]) {
    assert.equal(isProtected(path), false, path);
  }
});

test("the derived-refresh autoland guards are protected surfaces", () => {
  // These scripts and derived families decide what the robot can queue without human approval.
  // Changing them requires the queue's second approval label.
  const { protectedPaths } = loadConfig();
  const releaseScripts = readdirSync("scripts/release")
    .filter((name) => name.startsWith("derived-refresh-"))
    .map((name) => `scripts/release/${name}`);
  assert.ok(releaseScripts.length >= 3, "expected at least three derived-refresh release scripts");
  for (const path of [
    ...releaseScripts,
    // The digits-only guard is currently inline. Its hypothetical separate module also matches.
    "scripts/release/derived-refresh-digit-docs.mjs",
    "config/quality/derived-paths/generated.json",
    "config/quality/derived-paths/translation.json",
    "config/quality/derived-paths/baselines.json",
    "config/quality/derived-paths/new-family.json",
    "config/quality/derived-paths/nested/new-family.json",
    "scripts/check/check-pr-derived-paths.mjs",
    // The renderer the guard compares the regenerated per-provider table against.
    "scripts/docs/freeTierProviderTable.mjs",
  ]) {
    assert.equal(isProtectedPath(path, protectedPaths), true, path);
  }
  for (const path of [
    "scripts/release/refresh-derived.mjs",
    "scripts/docs/readmeFactsFreeTier.mjs",
    "scripts/release/reach-facts.mjs",
    "scripts/release/reconcile-changelog.mjs",
    "scripts/check/check-docs-counts-sync.mjs",
    "config/quality/quality-baseline.json",
    "tests/unit/derived-refresh-autoland.test.ts",
    "scripts/release/nested/derived-refresh-x.mjs",
  ]) {
    assert.equal(isProtectedPath(path, protectedPaths), false, path);
  }
});

test("build- and install-time surfaces are protected surfaces", () => {
  // Files that run code during install, build, lint or test, outside the reviewed source: a PR
  // that edits one of them can execute in CI before anyone reads it. Owner decision 2026-12-17.
  // Dependency bumps in package.json stay unprotected: a content check, not a path rule, judges
  // lifecycle scripts there.
  const { protectedPaths } = loadConfig();
  for (const path of [
    ".npmrc",
    "electron/.npmrc",
    ".vscode/settings.json",
    ".vscode/tasks.json",
    "electron/.vscode/launch.json",
    ".husky/pre-commit",
    "config/quality/npm-install-scripts.json",
    "postcss.config.mjs",
    "next.config.mjs",
    "@omniroute/opencode-plugin/vite.config.ts",
    "vitest.config.ts",
    "vitest.integration.config.ts",
    "playwright.config.ts",
    "tailwind.config.ts",
    "@omniroute/opencode-plugin/tsup.config.ts",
    "eslint.config.mjs",
    "prettier.config.mjs",
    "Dockerfile",
    "Dockerfile.bun",
    "deploy/digitalocean/Dockerfile",
    "docker-compose.yml",
    "docker-compose.prod.yaml",
    "bin/rollback.sh",
    "bin/tools/restart.sh",
  ]) {
    assert.equal(isProtectedPath(path, protectedPaths), true, path);
  }
  for (const path of [
    "package.json",
    "package-lock.json",
    "electron/package.json",
    "src/app/page.tsx",
    "bin/omniroute.mjs",
    "docs/ops/DOCKER.md",
    "config/quality/quality-baseline.json",
    "tests/unit/postcss-config.test.ts",
  ]) {
    assert.equal(isProtectedPath(path, protectedPaths), false, path);
  }
});

test("agent skills and plugin manifests are protected wherever they sit", () => {
  // An agent reads a SKILL.md or a .claude-plugin manifest as instructions, also inside a
  // workspace package; "skills/**/SKILL.md" alone only covers the root skills/ tree.
  const { protectedPaths } = loadConfig();
  for (const path of [
    "@omniroute/claude-code-orchestrator/skills/orchestrator/SKILL.md",
    "@omniroute/claude-code-orchestrator/.claude-plugin/plugin.json",
    ".claude-plugin/marketplace.json",
    "SKILL.md",
  ]) {
    assert.equal(isProtectedPath(path, protectedPaths), true, path);
  }
  for (const path of [
    "src/lib/skills/skillLoader.ts",
    "docs/frameworks/SKILLS.md",
    "@omniroute/claude-code-orchestrator/skills/orchestrator/README.md",
    "tests/unit/skill-md-parser.test.ts",
  ]) {
    assert.equal(isProtectedPath(path, protectedPaths), false, path);
  }
});

test("the coverage gate's evidence scripts are protected surfaces", () => {
  // The queue reads only the lag refusal of select-v8-coverage.mjs as infrastructure (no culprit):
  // a PR that changed the selector or the shard packaging could print that marker on purpose and
  // avoid blame while the queue retries and pauses. Owner decision 2026-12-02 ~23:15Z.
  const { protectedPaths } = loadConfig();
  for (const path of ["scripts/ci/select-v8-coverage.mjs", "scripts/ci/prepare-v8-coverage.mjs"]) {
    assert.equal(isProtectedPath(path, protectedPaths), true, path);
  }
  for (const path of [
    "scripts/ci/run-tests-with-retry.mjs",
    "scripts/ci/release-green-suite-matrix.mjs",
  ]) {
    assert.equal(isProtectedPath(path, protectedPaths), false, path);
  }
});

test("the autoland guard imports only protected local modules or explicit exceptions", () => {
  const autoland = "scripts/release/derived-refresh-autoland.mjs";
  const source = readFileSync(autoland, "utf8");
  const imports = [...source.matchAll(/ from "(\.{1,2}\/[^"\n]{1,200})";/g)];
  const exceptions = new Set([
    // Checks whether the CLI was invoked directly. It contains no autoland eligibility rules.
    "scripts/lib/is-main-module.mjs",
  ]);
  const { protectedPaths } = loadConfig();
  assert.ok(imports.length > 0, "expected autoland to import local modules");
  for (const [, specifier] of imports) {
    const path = posix.join(posix.dirname(autoland), specifier);
    if (exceptions.has(path)) continue;
    assert.equal(isProtectedPath(path, protectedPaths), true, path);
  }
});

test("the derived-refresh guard modules import only protected local modules", () => {
  // The guard's own modules decide what lands without a human. Whatever they import decides it
  // too, so each of those files has to sit behind the second approval label as well.
  const { protectedPaths } = loadConfig();
  const guards = ["derived-refresh-digit-docs.mjs", "derived-refresh-provider-table.mjs"].map(
    (name) => `scripts/release/${name}`
  );
  const imported = [];
  for (const guard of guards) {
    const source = readFileSync(guard, "utf8");
    for (const [, specifier] of source.matchAll(/ from "(\.{1,2}\/[^"\n]{1,200})";/g)) {
      imported.push(posix.join(posix.dirname(guard), specifier));
    }
  }
  assert.ok(imported.includes("scripts/docs/freeTierProviderTable.mjs"), imported.join(", "));
  for (const path of imported) {
    assert.equal(isProtectedPath(path, protectedPaths), true, path);
  }
  assert.doesNotMatch(readFileSync("scripts/docs/freeTierProviderTable.mjs", "utf8"), /\bimport\b/);
});

test("bases only matches exact release branches", () => {
  const config = loadConfig();
  assert.equal(isManagedBase(config, "release/v3.8.54"), true);
  for (const base of ["main", "release/v3.8", "release/v3.8.54-rc", "xrelease/v3.8.54", ""]) {
    assert.equal(isManagedBase(config, base), false, base);
  }
});

const clone = () => structuredClone(raw);
const MUTATIONS = {
  "missing label": (c) => delete c.label,
  "unknown top-level key": (c) => (c.extra = true),
  "wrong schemaVersion": (c) => (c.schemaVersion = 2),
  "label with comma": (c) => (c.label = "a,b"),
  "label equals protected label": (c) => (c.protectedApprovalLabel = c.label),
  "empty approvers": (c) => (c.approvers = []),
  "invalid approver login": (c) => (c.approvers = ["bad login"]),
  "duplicate approvers": (c) => (c.approvers = ["a", "a"]),
  "null approver": (c) => (c.approvers = [null]),
  "numeric approver": (c) => (c.approvers = [123]),
  "boolean approver": (c) => (c.approvers = [true]),
  "valid approver next to a null one": (c) => (c.approvers = ["diegosouzapw", null]),
  "numeric block label": (c) => (c.blockLabels = [123]),
  "uppercase app slug": (c) => (c.appSlug = "Omni"),
  "unanchored bases": (c) => (c.bases = "release/.*"),
  "invalid bases regexp": (c) => (c.bases = "^release/(v$"),
  "batch maxSize zero": (c) => (c.batch.maxSize = 0),
  "batch maxSize too big": (c) => (c.batch.maxSize = 33),
  "batch minSize above maxSize": (c) => (c.batch.minSize = c.batch.maxSize + 1),
  "batch startSize above maxSize": (c) => (c.batch.startSize = c.batch.maxSize + 1),
  "batch startSize below minSize": (c) => {
    c.batch.minSize = 4;
    c.batch.startSize = 3;
  },
  "batch startSize zero": (c) => (c.batch.startSize = 0),
  "fractional batch startSize": (c) => (c.batch.startSize = 2.5),
  "string batch startSize": (c) => (c.batch.startSize = "6"),
  "string batch adaptive": (c) => (c.batch.adaptive = "true"),
  "numeric batch adaptive": (c) => (c.batch.adaptive = 1),
  "batch windowFloor above startSize": (c) => (c.batch.windowFloor = c.batch.startSize + 1),
  "batch windowFloor below minSize": (c) => {
    c.batch.minSize = 3;
    c.batch.windowFloor = 2;
  },
  "batch windowFloor zero": (c) => (c.batch.windowFloor = 0),
  "fractional batch windowFloor": (c) => (c.batch.windowFloor = 1.5),
  "string batch windowFloor": (c) => (c.batch.windowFloor = "4"),
  "batch onRed unknown": (c) => (c.batch.onRed = "half"),
  "batch onRed null": (c) => (c.batch.onRed = null),
  "batch windowFloor above a default startSize": (c) => {
    delete c.batch.startSize;
    c.batch.windowFloor = c.batch.maxSize + 1;
  },
  "batch unknown key": (c) => (c.batch.priority = 1),
  "fractional wait": (c) => (c.batch.maxWaitMinutes = 1.5),
  "unknown landing mode": (c) => (c.landing.mode = "rebase"),
  "landing extra key": (c) => (c.landing.force = true),
  "unknown landing actor": (c) => (c.landing.actor = "bot"),
  "owner actor without identity": (c) => delete c.landing.identity,
  "identity with a non-noreply email": (c) => (c.landing.identity.email = "x@gmail.com"),
  "identity with an empty name": (c) => (c.landing.identity.name = ""),
  "identity with an extra key": (c) => (c.landing.identity.signingKey = "x"),
  "app actor with an identity": (c) => {
    c.landing.actor = "app";
    c.landing.signing = "none";
  },
  "empty status context": (c) => (c.landing.statusContext = ""),
  "status context with a space": (c) => (c.landing.statusContext = "a b"),
  "status context equal to a required check": (c) => {
    c.requiredChecks.push("omni-queue/ci");
    c.landing.statusContext = "omni-queue/ci";
  },
  "status context outside omni-queue/": (c) => (c.landing.statusContext = "queue.land/v2"),
  "status context equal to the approval context": (c) =>
    (c.landing.statusContext = "omni-queue/approval"),
  "status context equal to the protected approval context": (c) =>
    (c.landing.statusContext = "omni-queue/protected-approval"),
  "no required checks": (c) => (c.requiredChecks = []),
  "blank required check": (c) => (c.requiredChecks = ["  "]),
  "advisory overlaps required": (c) => (c.advisoryChecks = ["Gate / CI"]),
  "missing aggregate checks": (c) => delete c.aggregateChecks,
  "aggregate checks not an array": (c) => (c.aggregateChecks = "Gate / CI"),
  "blank aggregate check": (c) => (c.aggregateChecks = [" "]),
  "duplicate aggregate checks": (c) => (c.aggregateChecks = ["Gate / CI", "Gate / CI"]),
  "timeout too small": (c) => (c.checksTimeoutMinutes = 5),
  "negative infra retries": (c) => (c.infraRetries = -1),
  "too many infra retries": (c) => (c.infraRetries = 6),
  "flakyReruns above 1": (c) => (c.flakyReruns = 2),
  "negative flakyReruns": (c) => (c.flakyReruns = -1),
  "fractional flakyReruns": (c) => (c.flakyReruns = 0.5),
  "string flakyReruns": (c) => (c.flakyReruns = "1"),
  "deterministic checks not an array": (c) => (c.deterministicChecks = "Lint"),
  "blank deterministic check": (c) => (c.deterministicChecks = ["Lint", " "]),
  "numeric deterministic check": (c) => (c.deterministicChecks = [7]),
  "duplicate deterministic checks": (c) => (c.deterministicChecks = ["Lint", "Lint"]),
  "deterministic check that is a required check": (c) =>
    c.deterministicChecks.push("Merge integrity (changelog + generated skills)"),
  "deterministic check that is an aggregate check": (c) => (c.deterministicChecks = ["Gate / CI"]),
  "deterministic check that is an aggregate, not required, check": (c) => {
    c.aggregateChecks.push("Summary");
    c.deterministicChecks.push("Summary");
  },
  "deterministic check that is an advisory check": (c) =>
    c.deterministicChecks.push(c.advisoryChecks[0]),
  "advisory check added to the deterministic ones": (c) => {
    c.advisoryChecks.push("Prose");
    c.deterministicChecks.push("Prose");
  },
  "string boolean": (c) => (c.preferGreenPrChecks = "true"),
  "empty pr green check": (c) => (c.prGreenCheck = ""),
  "pr checks required not an array": (c) => (c.prChecksRequired = "Gate / CI"),
  "blank pr check required": (c) => (c.prChecksRequired = ["Gate / CI", " "]),
  "numeric pr check required": (c) => (c.prChecksRequired = [7]),
  "duplicate pr checks required": (c) => (c.prChecksRequired = ["Gate / CI", "Gate / CI"]),
  "no protected paths": (c) => (c.protectedPaths = []),
  "lanes null": (c) => (c.lanes = null),
  "lanes not an object": (c) => (c.lanes = "omni-queue-hotfix"),
  "lanes missing a label": (c) => delete c.lanes.baseRepairLabel,
  "lanes unknown key": (c) => (c.lanes.extra = "x"),
  "lane label with a comma": (c) => (c.lanes.hotfixLabel = "a,b"),
  "numeric lane label": (c) => (c.lanes.baseRepairLabel = 7),
  "lane labels equal (case-insensitive)": (c) => {
    c.lanes.hotfixLabel = "lane";
    c.lanes.baseRepairLabel = "LANE";
  },
  "lane label equals the queue label": (c) => (c.lanes.hotfixLabel = c.label),
  "lane label equals the protected label": (c) =>
    (c.lanes.baseRepairLabel = c.protectedApprovalLabel.toUpperCase()),
  "lane label equals a block label": (c) => (c.lanes.hotfixLabel = c.blockLabels[0]),
  "lanes.maxConsecutive zero": (c) => (c.lanes.maxConsecutive = 0),
  "negative lanes.maxConsecutive": (c) => (c.lanes.maxConsecutive = -1),
  "fractional lanes.maxConsecutive": (c) => (c.lanes.maxConsecutive = 1.5),
  "string lanes.maxConsecutive": (c) => (c.lanes.maxConsecutive = "2"),
  "unknown mode": (c) => (c.mode = "on"),
  "unknown voice": (c) => (c.voice = "bot"),
  "voice not a string": (c) => (c.voice = true),
  "unknown signing": (c) => (c.landing.signing = "gpg"),
  "boolean signing": (c) => (c.landing.signing = true),
  "ssh signing with the app actor": (c) => {
    c.landing.actor = "app";
    delete c.landing.identity;
    c.landing.signing = "ssh";
  },
  "valid: owner voice": (c) => (c.voice = "owner"),
  "valid: voice left out (default app)": (c) => delete c.voice,
  "valid: ssh signing with the owner actor": (c) => (c.landing.signing = "ssh"),
  "valid: signing left out (default none)": (c) => delete c.landing.signing,
  "valid: owner voice with the app actor": (c) => {
    c.voice = "owner";
    c.landing.actor = "app";
    c.landing.signing = "none";
    delete c.landing.identity;
  },
  // Both localConflictCheck and parallel.elimination require merge-ff.
  "valid: squash-api landing": (c) => {
    c.landing.mode = "squash-api";
    c.localConflictCheck = false;
    c.parallel.elimination = false;
  },
  "invalid: squash-api with parallel elimination": (c) => {
    c.landing.mode = "squash-api";
    c.localConflictCheck = false;
    c.parallel.elimination = true;
  },
  "valid: app actor without identity": (c) => {
    c.landing.actor = "app";
    c.landing.signing = "none";
    delete c.landing.identity;
  },
  "valid: landing with only a mode": (c) => (c.landing = { mode: "merge-ff" }),
  "valid: custom status context": (c) => (c.landing.statusContext = "omni-queue/land.v2"),
  "valid: live mode": (c) => (c.mode = "live"),
  "valid: no block labels": (c) => (c.blockLabels = []),
  "valid: no aggregate checks": (c) => (c.aggregateChecks = []),
  "valid: flakyReruns off": (c) => (c.flakyReruns = 0),
  "valid: flakyReruns left out (default 1)": (c) => delete c.flakyReruns,
  // A preflight check must be a deterministic one, so these two go together with the block.
  "valid: no deterministic check (and no preflight block)": (c) => {
    c.deterministicChecks = [];
    delete c.preflight;
  },
  "invalid: no deterministic check under the preflight block": (c) => (c.deterministicChecks = []),
  "valid: an advisory check that is no deterministic one": (c) => c.advisoryChecks.push("Prose"),
  "valid: deterministicChecks left out (default []), no preflight block": (c) => {
    delete c.deterministicChecks;
    delete c.preflight;
  },
  "invalid: deterministicChecks left out under the preflight block": (c) =>
    delete c.deterministicChecks,
  "valid: no PR gate required": (c) => (c.prChecksRequired = []),
  "valid: prChecksRequired left out (default [])": (c) => delete c.prChecksRequired,
  "valid: adaptive off": (c) => (c.batch.adaptive = false),
  "valid: adaptive and startSize left out": (c) => {
    delete c.batch.adaptive;
    delete c.batch.startSize;
  },
  "valid: lanes left out (no lanes)": (c) => delete c.lanes,
  "valid: other lane label names": (c) => (c.lanes = { hotfixLabel: "hf", baseRepairLabel: "fix" }),
  "valid: lanes.maxConsecutive left out (no cap)": (c) => delete c.lanes.maxConsecutive,
  "valid: lanes.maxConsecutive 1": (c) => (c.lanes.maxConsecutive = 1),
  "valid: lanes.maxConsecutive 32": (c) => (c.lanes.maxConsecutive = 32),
  "valid: startSize equal to maxSize": (c) => (c.batch.startSize = c.batch.maxSize),
  "valid: startSize equal to minSize": (c) => {
    c.batch.startSize = c.batch.minSize;
    c.batch.windowFloor = c.batch.minSize; // the floor is at most startSize
  },
  "valid: windowFloor left out (default minSize)": (c) => delete c.batch.windowFloor,
  "valid: windowFloor equal to startSize": (c) => (c.batch.windowFloor = c.batch.startSize),
  "valid: windowFloor equal to minSize": (c) => (c.batch.windowFloor = c.batch.minSize),
  "valid: onRed left out (default halve)": (c) => delete c.batch.onRed,
  "valid: onRed halve": (c) => (c.batch.onRed = "halve"),
  "valid: parallel left out (serial halves)": (c) => delete c.parallel,
  "valid: parallel with 1 prefix": (c) => (c.parallel = { prefixes: 1 }),
  "valid: parallel with 4 prefixes": (c) => (c.parallel = { prefixes: 4 }),
  "valid: parallel stacked 1": (c) => (c.parallel = { prefixes: 1, stacked: 1 }),
  "valid: parallel stacked 4": (c) => (c.parallel = { prefixes: 2, stacked: 4 }),
  "parallel stacked 5": (c) => (c.parallel = { prefixes: 1, stacked: 5 }),
  "parallel stacked 0": (c) => (c.parallel = { prefixes: 1, stacked: 0 }),
  "parallel stacked without prefixes": (c) => (c.parallel = { stacked: 2 }),
  "parallel with 5 prefixes": (c) => (c.parallel = { prefixes: 5 }),
  "parallel with 0 prefixes": (c) => (c.parallel = { prefixes: 0 }),
  "parallel with a fractional count": (c) => (c.parallel = { prefixes: 2.5 }),
  "parallel without prefixes": (c) => (c.parallel = {}),
  "parallel with an unknown key": (c) => (c.parallel = { prefixes: 2, stack: 2 }),
  "parallel not an object": (c) => (c.parallel = 3),
  "valid: parallel secondSignal on": (c) => (c.parallel = { prefixes: 3, secondSignal: true }),
  "valid: parallel secondSignal off": (c) => (c.parallel = { prefixes: 3, secondSignal: false }),
  "parallel secondSignal not a boolean": (c) => (c.parallel = { prefixes: 3, secondSignal: "yes" }),
  "valid: parallel elimination on": (c) => (c.parallel = { prefixes: 3, elimination: true }),
  "valid: parallel suspectFirst on": (c) => (c.parallel = { prefixes: 3, suspectFirst: true }),
  "parallel elimination not a boolean": (c) => (c.parallel = { prefixes: 3, elimination: 1 }),
  "parallel suspectFirst not a boolean": (c) => (c.parallel = { prefixes: 3, suspectFirst: "on" }),
  "valid: parallel stackReadMinutes 1": (c) => (c.parallel = { prefixes: 3, stackReadMinutes: 1 }),
  "valid: parallel stackReadMinutes 5": (c) =>
    (c.parallel = { prefixes: 3, stacked: 2, stackReadMinutes: 5 }),
  "parallel stackReadMinutes 0": (c) => (c.parallel = { prefixes: 3, stackReadMinutes: 0 }),
  "parallel stackReadMinutes fractional": (c) =>
    (c.parallel = { prefixes: 3, stackReadMinutes: 2.5 }),
  "parallel stackReadMinutes not a number": (c) =>
    (c.parallel = { prefixes: 3, stackReadMinutes: "5" }),
  "valid: zero wait and zero retries": (c) => {
    c.batch.maxWaitMinutes = 0;
    c.infraRetries = 0;
  },
  "valid: snapshotConcurrency left out (default 4)": (c) => delete c.snapshotConcurrency,
  "valid: snapshotConcurrency 1 (one PR at a time)": (c) => (c.snapshotConcurrency = 1),
  "valid: snapshotConcurrency 10": (c) => (c.snapshotConcurrency = 10),
  "invalid: snapshotConcurrency 0": (c) => (c.snapshotConcurrency = 0),
  "invalid: snapshotConcurrency 11": (c) => (c.snapshotConcurrency = 11),
  "invalid: snapshotConcurrency not an integer": (c) => (c.snapshotConcurrency = 2.5),
  "valid: inFlightSnapshot left out (default full)": (c) => delete c.inFlightSnapshot,
  "valid: inFlightSnapshot batch": (c) => (c.inFlightSnapshot = "batch"),
  "invalid: inFlightSnapshot unknown": (c) => (c.inFlightSnapshot = "none"),
  "valid: preflight left out (off)": (c) => delete c.preflight,
  "valid: preflight shadow": (c) => (c.preflight.enabled = "shadow"),
  "valid: preflight on": (c) => (c.preflight.enabled = true),
  "valid: preflight with enabled alone (defaults)": (c) => (c.preflight = { enabled: false }),
  "invalid: preflight without enabled": (c) => delete c.preflight.enabled,
  "invalid: preflight enabled as text": (c) => (c.preflight.enabled = "true"),
  "invalid: preflight unknown key": (c) => (c.preflight.maxRuns = 3),
  "invalid: preflight check that is not deterministic": (c) =>
    (c.preflight.checks = ["Lint", "Unit Tests"]),
  "invalid: preflight default checks no longer deterministic": (c) =>
    (c.deterministicChecks = c.deterministicChecks.filter((name) => name !== "Lint")),
  "invalid: preflight maxAgeMinutes 4": (c) => (c.preflight.maxAgeMinutes = 4),
  "invalid: preflight maxPendingMinutes 241": (c) => (c.preflight.maxPendingMinutes = 241),
  "invalid: preflight concurrency 17": (c) => (c.preflight.concurrency = 17),
  "invalid: preflight shadow with dependsOn": (c) => {
    c.preflight.enabled = "shadow";
    c.dependsOn = true;
  },
  "valid: preflight off with dependsOn": (c) => (c.dependsOn = true),
};

for (const [name, mutate] of Object.entries(MUTATIONS)) {
  test(`runtime validator agrees with Zod: ${name}`, () => {
    const config = clone();
    mutate(config);
    const zodOk = ConfigSchema.safeParse(config).success;
    const runtime = validateConfig(config);
    assert.equal(runtime.ok, zodOk, `zod=${zodOk} runtime=${JSON.stringify(runtime.errors)}`);
    assert.equal(zodOk, name.startsWith("valid:"), "mutation table expectation");
  });
}

test("non-object configs are rejected", () => {
  for (const value of [null, [], "x", 1]) assert.equal(validateConfig(value).ok, false);
});

test("parallel.rootHint accepts false, shadow or true and needs prefixes above one when enabled", () => {
  for (const rootHint of [false, "shadow", true]) {
    const result = validateConfig({ ...raw, parallel: { prefixes: 3, rootHint } });
    assert.equal(result.ok, true);
    assert.equal(result.config.parallel.rootHint, rootHint);
  }
  assert.equal(validateConfig({ ...raw, parallel: { prefixes: 1, rootHint: false } }).ok, true);
  for (const rootHint of ["shadow", true]) {
    assert.match(
      validateConfig({ ...raw, parallel: { prefixes: 1, rootHint } }).errors.join(),
      /parallel.rootHint.*prefixes/
    );
  }
  for (const rootHint of ["true", 0, null]) {
    assert.match(
      validateConfig({ ...raw, parallel: { prefixes: 3, rootHint } }).errors.join(),
      /parallel.rootHint.*expected/
    );
  }
});
