#!/usr/bin/env node
// scripts/check/lib/exemption-proof.mjs — the runtime-exemption rule.
//
// Reuses the shared exemption registry without duplicating its detectors. Discovery reads
// declarations (never mentions) and coverage is keyed by the full `file#name`
// identity, so a same-named constant in another file is never silently covered.
//
// The registry proof entry is a *neutralization* proof: it declares that one
// anchored declaration can be rewritten in memory and names the source-level case
// that checks the rewrite. That is a liveness marker, not behavioural evidence
// that the program depends on the value. `runProof` is the behavioural runner and
// reports `proved` only when a control run is green, the neutralized run is red,
// and the target module was actually loaded and rewritten. The neutralizer
// mechanism lives in exemption-proof-loader.mjs.

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const REGISTRY = "config/quality/gate-exemptions.json";
const DECLARATION_RE = /^[ \t]*(?:export )?const ((?:KNOWN|ALLOWED|EXEMPT)_[A-Z_]+)/;
const REVIEW_DUE_RE = /^REVIEW-DUE (.+?): last reviewed (.+) \((.+)\)$/;
const DEFAULT_PATTERNS = ["*.mjs", "*.ts", "*.js", "*.tsx"];
const PROOF_FIELDS = ["test", "case", "neutralValue"];

const DIFF_SCOPE_CHECKS = new Set([
  "scripts/check/check-db-rules.mjs",
  "scripts/check/check-deps.mjs",
  "scripts/check/check-docs-symbols.mjs",
  "scripts/check/check-fetch-targets.mjs",
  "scripts/check/check-known-symbols.ts",
  "scripts/check/check-openapi-routes.mjs",
  "scripts/check/check-provider-consistency.ts",
  "scripts/check/check-public-creds.mjs",
  "scripts/check/check-route-guard-membership.ts",
  "scripts/check/check-migration-numbering.mjs",
  "scripts/check/check-error-helper.mjs",
]);

/**
 * Split a registry target into its file and declaration name. A target without
 * both halves is not a full identity and never matches a discovered declaration.
 * @returns {{file: string, name: string}|null}
 */
const constantParts = (entry) => {
  const target = String(entry?.target ?? "");
  const hash = target.lastIndexOf("#");
  if (hash < 1 || hash === target.length - 1) return null;
  return { file: target.slice(0, hash), name: target.slice(hash + 1) };
};

/** Registry/declaration identity: `file#name`. */
const constantIdentity = (entry) => {
  const parts = constantParts(entry);
  return parts ? `${parts.file}#${parts.name}` : null;
};

const declarationIdentity = (declaration) => `${declaration.file}#${declaration.name}`;

export function readExemptionRegistry(root = process.cwd()) {
  return JSON.parse(readFileSync(resolve(root, REGISTRY), "utf8"));
}

function trackedFiles(root, patterns) {
  const result = spawnSync("git", ["-C", root, "ls-files", ...patterns], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  if (result.status !== 0) {
    throw new Error(
      `git ls-files failed: ${result.stderr?.trim() || result.error?.message || "unknown error"}`
    );
  }
  return result.stdout
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

/**
 * Sorted `{name, file, line}` declarations. Anchored on `const`/`export const`
 * at the start of a line so a regex literal or a message mentioning `KNOWN_`
 * never creates an entry. `includeChecks: true` returns the whole tree; the
 * default excludes the eleven diff-scope checks wired by the shared registry.
 */
export function discoverRuntimeConstants({
  root = process.cwd(),
  patterns = DEFAULT_PATTERNS,
  includeChecks = false,
} = {}) {
  const declarations = [];
  for (const file of trackedFiles(root, patterns)) {
    if (!includeChecks && DIFF_SCOPE_CHECKS.has(file)) continue;
    let text;
    try {
      text = readFileSync(resolve(root, file), "utf8");
    } catch {
      continue;
    }
    text.split("\n").forEach((line, index) => {
      const match = line.match(DECLARATION_RE);
      if (match) declarations.push({ name: match[1], file, line: index + 1 });
    });
  }
  return declarations.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
}

/** Number of registry entries carrying `surface: "runtime"` (the ratchet source). */
export function countRuntimeExemptions({ root = process.cwd(), registry = null } = {}) {
  const data = registry ?? readExemptionRegistry(root);
  return (data.exemptions ?? []).filter((entry) => entry?.surface === "runtime").length;
}

/**
 * Single English summary line, shared by the gate and its tests. The counts are
 * deliberately separate: a marker is not a behavioural proof.
 */
export function formatExemptionSummary({
  declared,
  absences,
  unverified,
  missing,
  proved = 0,
  due,
}) {
  return (
    `exemptions runtime: ${declared} declared, ${absences} undeclared, ` +
    `${proved} behaviourally proved, ${unverified} unverified proof markers, ` +
    `${missing} missing proof markers, ${due} due for review`
  );
}

function missingProofFields(entry) {
  const proof = entry?.neutralizationProof ?? {};
  return PROOF_FIELDS.filter((field) => typeof proof[field] !== "string" || !proof[field].trim());
}

/**
 * Fast, static marker check used by the CLI. It answers "does the named proof
 * case exist and does the file iterate registry cases with the neutralizer?",
 * never "is the declaration behaviourally required?". The counter built on it is
 * reported as unverified proof markers so the gate cannot claim a behavioural
 * proof it did not run.
 */
export function neutralizationMarker({ entry, root = process.cwd(), declarations = null } = {}) {
  const emptyFields = missingProofFields(entry);
  if (emptyFields.length) {
    return {
      present: false,
      reason: `missing neutralization proof field ${emptyFields.join(", ")}`,
    };
  }
  const identity = constantIdentity(entry);
  if (!identity) {
    return { present: false, reason: "target is not a file#name identity" };
  }
  const proof = entry.neutralizationProof;
  if (!existsSync(resolve(root, proof.test))) {
    return { present: false, reason: `test file missing: ${proof.test}` };
  }
  const found = declarations ?? discoverRuntimeConstants({ root, includeChecks: true });
  if (!found.some((declaration) => declarationIdentity(declaration) === identity)) {
    return { present: false, reason: `declaration not discovered: ${identity}` };
  }
  const text = readFileSync(resolve(root, proof.test), "utf8");
  // The case is generated from the registry, so it is not a literal in the file.
  // Requiring both the generator reference and the neutralizer call rejects a
  // file that only mentions the marker in a comment; it still does not prove
  // that the target module is imported, which is what `runProof` checks.
  if (!text.includes("neutralizationProof.case") || !text.includes("neutralizeDeclaration(")) {
    return { present: false, reason: `neutralization proof marker missing: ${proof.test}` };
  }
  return { present: true };
}

let proofRunCounter = 0;

/**
 * Behavioural proof: run the entry's named case twice — once unchanged (must be
 * green) and once with one declaration neutralized in memory (must be red).
 * The loader writes a marker when it actually rewrites the target, so a test
 * that never imports the target file cannot be reported as proved even if it
 * happens to fail. A green neutralized run means the case does not exercise the
 * declaration; no status is ever accepted as proof on its own.
 *
 * @param {{entry: object, root?: string, loaderUrl?: string,
 *   declaration?: {file: string, name: string, line: number}|null,
 *   declarations?: Array<{file: string, name: string, line: number}>|null,
 *   spawn?: Function, markerFile?: string|null}} input
 * @returns {{proved: boolean, controlStatus: number|null, neutralStatus: number|null,
 *   targetLoaded: boolean, reason: string}}
 */
export function runProof({
  entry,
  root = process.cwd(),
  loaderUrl,
  declaration = null,
  declarations = null,
  spawn = spawnSync,
  markerFile = null,
} = {}) {
  const emptyFields = missingProofFields(entry);
  if (emptyFields.length) {
    return {
      proved: false,
      controlStatus: null,
      neutralStatus: null,
      targetLoaded: false,
      reason: `missing neutralization proof field ${emptyFields.join(", ")}`,
    };
  }
  const parts = constantParts(entry);
  if (!parts) {
    return {
      proved: false,
      controlStatus: null,
      neutralStatus: null,
      targetLoaded: false,
      reason: "target is not a file#name identity",
    };
  }
  const proof = entry.neutralizationProof;
  const loader = loaderUrl ?? new URL("./exemption-proof-loader.mjs", import.meta.url).href;
  const resolved =
    declaration ??
    (declarations ?? discoverRuntimeConstants({ root, includeChecks: true })).find(
      (candidate) => candidate.file === parts.file && candidate.name === parts.name
    );
  if (!resolved) {
    return {
      proved: false,
      controlStatus: null,
      neutralStatus: null,
      targetLoaded: false,
      reason: `declaration not discovered: ${constantIdentity(entry)}`,
    };
  }

  const marker =
    markerFile ??
    join(tmpdir(), `omniroute-exemption-proof-${process.pid}-${(proofRunCounter += 1)}.marker`);
  const args = [
    "--import",
    "tsx/esm",
    "--import",
    loader,
    "--test",
    `--test-name-pattern=${proof.case}`,
    proof.test,
  ];
  const options = { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 };
  // A proof subprocess is a fresh test runner, not a nested test context. When
  // the suite itself runs under `node --test`, the inherited marker makes the
  // child skip the test file (exit 0, no load), which would fake a green control.
  // Inherited proof variables are stripped for the same reason: the control run
  // must never neutralize, even when a caller left the environment behind.
  // NODE_V8_COVERAGE cannot be removed: Node propagates it to child processes.
  // Clearing it disables coverage in the child, whose neutralized source would
  // otherwise reach the shard pack and fail it with
  // V8_EVIDENCE_INCOMPLETE:generated-evidence-embedded-source.
  const childEnv = Object.fromEntries(
    Object.entries(process.env).filter(
      ([key]) => key !== "NODE_TEST_CONTEXT" && !key.startsWith("OMNIROUTE_EXEMPTION_PROOF_")
    )
  );
  if ("NODE_V8_COVERAGE" in childEnv) childEnv.NODE_V8_COVERAGE = "";

  const control = spawn(process.execPath, args, { ...options, env: { ...childEnv } });
  if (control.status !== 0) {
    return {
      proved: false,
      controlStatus: control.status ?? null,
      neutralStatus: null,
      targetLoaded: false,
      reason: `control run failed with status ${control.status}`,
    };
  }

  rmSync(marker, { force: true });
  const neutral = spawn(process.execPath, args, {
    ...options,
    env: {
      ...childEnv,
      OMNIROUTE_EXEMPTION_PROOF_REGISTER: "1",
      OMNIROUTE_EXEMPTION_PROOF_TARGET: `${resolved.file}#${parts.name}`,
      OMNIROUTE_EXEMPTION_PROOF_NEUTRAL: proof.neutralValue,
      OMNIROUTE_EXEMPTION_PROOF_LINE: String(resolved.line),
      OMNIROUTE_EXEMPTION_PROOF_MARKER: marker,
    },
  });
  const neutralStatus = neutral.status ?? null;
  // Read before cleanup: the marker is the only evidence that the neutralizer
  // reached the target module rather than the test failing on its own.
  const targetLoaded = existsSync(marker);
  rmSync(marker, { force: true });

  if (!targetLoaded) {
    return {
      proved: false,
      controlStatus: control.status ?? null,
      neutralStatus,
      targetLoaded: false,
      reason: "the test never loaded the target declaration",
    };
  }
  if (neutralStatus === 0) {
    return {
      proved: false,
      controlStatus: control.status ?? null,
      neutralStatus,
      targetLoaded: true,
      reason: "the neutralized run stayed green: the test does not exercise the declaration",
    };
  }
  if (typeof neutralStatus !== "number") {
    return {
      proved: false,
      controlStatus: control.status ?? null,
      neutralStatus,
      targetLoaded: true,
      reason: "the neutralized run did not report a status",
    };
  }
  return {
    proved: true,
    controlStatus: control.status ?? null,
    neutralStatus,
    targetLoaded: true,
    reason: "control green and neutralized red",
  };
}

/**
 * Enrich the registry result with the runtime-exemption rule. Pure apart from the
 * optional proof runner, so every branch is unit-testable. Returns
 * `{errors, warnings, summary}` with `summary.exemptionsRuntime` holding the
 * single summary line. `requireBehavioral` switches from the static marker to
 * `runProof` and fails every entry that is not behaviourally proved.
 */
export async function checkRuntimeExemptions({
  root = process.cwd(),
  registry,
  warnings = [],
  summary = {},
  now = "",
  declarations = null,
  proofRunner = neutralizationMarker,
  requireBehavioral = false,
} = {}) {
  const errors = [];
  const outWarnings = [];
  if (!registry || !Array.isArray(registry.exemptions)) {
    return {
      errors: ["missing exemption registry"],
      warnings: outWarnings,
      summary: {
        ...summary,
        exemptionsRuntime: formatExemptionSummary({
          declared: 0,
          absences: 0,
          unverified: 0,
          missing: 0,
          due: 0,
        }),
      },
    };
  }

  const found = declarations ?? discoverRuntimeConstants({ root });
  const all = declarations ?? discoverRuntimeConstants({ root, includeChecks: true });
  const allIdentities = new Set(all.map(declarationIdentity));
  const declaredIdentities = new Set(
    (registry.exemptions ?? [])
      .filter((entry) => entry?.kind === "constant")
      .map(constantIdentity)
      .filter(Boolean)
  );
  let absences = 0;
  for (const declaration of found) {
    const identity = declarationIdentity(declaration);
    if (declaredIdentities.has(identity)) continue;
    absences++;
    errors.push(`undeclared runtime exemption: ${identity}`);
  }

  const runtimeEntries = (registry.exemptions ?? []).filter(
    (entry) => entry?.surface === "runtime"
  );
  let unverified = 0;
  let missing = 0;
  let proved = 0;
  for (const entry of runtimeEntries) {
    const identity = constantIdentity(entry);
    if (!identity) {
      missing++;
      errors.push(`runtime exemption without full identity: ${entry.id} (${entry.target})`);
      continue;
    }
    if (!allIdentities.has(identity)) {
      missing++;
      errors.push(`runtime exemption target not discovered: ${entry.id} (${identity})`);
      continue;
    }
    if (missingProofFields(entry).length) {
      missing++;
      errors.push(
        `missing neutralization proof field ${missingProofFields(entry).join(", ")}: ${entry.id}`
      );
      continue;
    }
    const result = await proofRunner({ entry, root, now, declarations: all });
    if (requireBehavioral) {
      if (result?.proved) {
        proved++;
        continue;
      }
      unverified++;
      errors.push(`unproven runtime exemption: ${entry.id} (${result?.reason ?? "no proof"})`);
      continue;
    }
    if (result?.present) {
      unverified++;
      continue;
    }
    missing++;
    errors.push(
      `missing neutralization proof marker: ${entry.id} (${result?.reason ?? "no marker"})`
    );
  }

  let due = 0;
  const runtimeIds = new Set(runtimeEntries.map((entry) => entry.id));
  for (const warning of warnings) {
    const match = String(warning).match(REVIEW_DUE_RE);
    if (!match) {
      outWarnings.push(warning);
      continue;
    }
    const [, id, tag, date] = match;
    if (!runtimeIds.has(id)) {
      // Non-runtime reminders belong to the registry gate; leave them untouched.
      outWarnings.push(warning);
      continue;
    }
    due++;
    outWarnings.push(`Review due ${id}: last reviewed ${tag} (${date})`);
  }

  const declared = countRuntimeExemptions({ root, registry });
  return {
    errors,
    warnings: outWarnings,
    summary: {
      ...summary,
      exemptionsRuntime: formatExemptionSummary({
        declared,
        absences,
        unverified,
        missing,
        proved,
        due,
      }),
    },
  };
}
