// Temporary, reviewed exceptions for dependency advisories that cannot be fixed yet.
// Shared by scripts/quality/audit-dependencies.mjs (npm audit) and
// scripts/check/check-vuln-ratchet.mjs (osv-scanner). An exception covers ONE package below
// ONE version, ONLY the advisories it lists, and ONLY while every copy of that package in the
// lockfile is dev-only and required by the listed dev parents. It never covers a critical
// advisory. It stops applying when it expires, or when the latest release of each
// `retireWhenLatest` package depends on the fixed major (the upstream fix is out).
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { compareStringsByCodeUnit } from "./compare-strings-by-code-unit.mjs";

export const DEPENDENCY_EXCEPTIONS_PATH = "config/quality/dependency-audit-exceptions.json";
const GHSA_ID = /^GHSA(-[23456789cfghjmpqrvwx]{4}){3}$/;
const VERSION = /^\d+\.\d+\.\d+$/;
const NODE_MODULES = "node_modules/";

const isNonEmptyString = (value) => typeof value === "string" && value.length > 0;
const isStringList = (value) =>
  Array.isArray(value) && value.length > 0 && value.every(isNonEmptyString);

/** Field-by-field check of one entry; returns the list of problems (empty when valid). */
export function validateException(entry) {
  const problems = [];
  if (!entry || typeof entry !== "object") return ["entry is not an object"];
  if (!isNonEmptyString(entry.id)) problems.push("id");
  if (!isNonEmptyString(entry.package)) problems.push("package");
  if (!VERSION.test(entry.below ?? "")) problems.push("below (x.y.z)");
  if (!isStringList(entry.advisories) || !entry.advisories.every((id) => GHSA_ID.test(id)))
    problems.push("advisories (GHSA ids)");
  if (!isStringList(entry.devParents)) problems.push("devParents");
  if (entry.retireWhenLatest !== undefined && !isStringList(entry.retireWhenLatest))
    problems.push("retireWhenLatest");
  if (!isNonEmptyString(entry.expiresAt) || Number.isNaN(Date.parse(entry.expiresAt)))
    problems.push("expiresAt (ISO date)");
  if (!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/issues\/\d+$/.test(entry.issue ?? ""))
    problems.push("issue (GitHub issue URL)");
  if (!isNonEmptyString(entry.reason)) problems.push("reason");
  return problems.map((field) => `${entry.id ?? "?"}: invalid ${field}`);
}

/** Reads and validates the exceptions file; a missing file means no exceptions. */
export function loadDependencyExceptions({
  root = process.cwd(),
  path = DEPENDENCY_EXCEPTIONS_PATH,
} = {}) {
  const file = join(root, path);
  if (!existsSync(file)) return { exceptions: [], errors: [] };
  let parsed;
  try {
    parsed = JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return { exceptions: [], errors: [`${path}: invalid JSON`] };
  }
  if (parsed?.schemaVersion !== 1 || !Array.isArray(parsed.exceptions))
    return { exceptions: [], errors: [`${path}: expected { schemaVersion: 1, exceptions: [] }`] };
  const errors = parsed.exceptions.flatMap(validateException);
  return errors.length ? { exceptions: [], errors } : { exceptions: parsed.exceptions, errors };
}

/** Numeric x.y.z comparison (pre-release tags ignored): -1, 0 or 1. */
export function compareVersions(a, b) {
  const pa = String(a).split("-")[0].split(".").map(Number);
  const pb = String(b).split("-")[0].split(".").map(Number);
  for (let i = 0; i < 3; i += 1) {
    const diff = (pa[i] || 0) - (pb[i] || 0);
    if (diff) return diff < 0 ? -1 : 1;
  }
  return 0;
}

/** Lowest major a semver range can resolve to (first number in it), or null. */
export function minimumMajor(range) {
  const match = typeof range === "string" ? range.match(/\d+/) : null;
  return match ? Number(match[0]) : null;
}

/** Latest published range of `dependency` in `pkg`, or null when the registry cannot tell. */
export function npmLatestDependencyRange(pkg, dependency, { run = spawnSync } = {}) {
  const result = run(
    process.platform === "win32" ? "npm.cmd" : "npm",
    ["view", `${pkg}@latest`, `dependencies.${dependency}`, "--json"],
    { encoding: "utf8", timeout: 30000 }
  );
  if (result.error || result.status !== 0 || typeof result.stdout !== "string") return null;
  try {
    const value = JSON.parse(result.stdout);
    return typeof value === "string" ? value : null;
  } catch {
    return null;
  }
}

/**
 * Whether an exception still applies at all (independent of any lockfile):
 * active, expired, or retired (every `retireWhenLatest` package's latest release already
 * depends on the fixed major). A registry lookup that fails leaves it active.
 */
export function exceptionStatus(exception, { now = new Date(), latestDependencyRange } = {}) {
  if (now.getTime() >= Date.parse(exception.expiresAt))
    return { state: "expired", reason: `expired at ${exception.expiresAt}` };
  const parents = exception.retireWhenLatest ?? [];
  if (parents.length && typeof latestDependencyRange === "function") {
    const fixedMajor = Number(exception.below.split(".")[0]);
    const ranges = parents.map((pkg) => [pkg, latestDependencyRange(pkg, exception.package)]);
    if (ranges.every(([, range]) => (minimumMajor(range) ?? -1) >= fixedMajor))
      return {
        state: "retired",
        reason: `latest ${ranges.map(([pkg, range]) => `${pkg} needs ${exception.package} ${range}`).join(", ")}`,
      };
  }
  return { state: "active", reason: "within validity" };
}

const packageNameOf = (key) => key.slice(key.lastIndexOf(NODE_MODULES) + NODE_MODULES.length);

/** Lockfile key that `fromKey` resolves `name` to, following Node's node_modules lookup. */
export function resolveLockDependency(lockPackages, fromKey, name) {
  let base = fromKey;
  for (;;) {
    const candidate = base ? `${base}/${NODE_MODULES}${name}` : `${NODE_MODULES}${name}`;
    if (lockPackages[candidate]) return candidate;
    if (!base) return null;
    const cut = base.lastIndexOf(`/${NODE_MODULES}`);
    base = cut < 0 ? "" : base.slice(0, cut);
  }
}

/**
 * Checks that every copy of the excepted package below `below` in a lockfile v2/v3
 * `packages` map is dev-only and required only by the listed dev parents.
 * Returns the covered keys and any violation (a production path).
 */
export function checkDevOnlyPaths(lockPackages, exception) {
  const covered = [];
  const violations = [];
  const keys = Object.keys(lockPackages ?? {});
  const suffix = `${NODE_MODULES}${exception.package}`;
  for (const key of keys) {
    if (!(key === suffix || key.endsWith(`/${suffix}`))) continue;
    const entry = lockPackages[key];
    if (!entry?.version || compareVersions(entry.version, exception.below) >= 0) continue;
    covered.push(key);
    if (entry.dev !== true) violations.push(`${key}@${entry.version} is not dev-only`);
  }
  for (const key of keys) {
    const entry = lockPackages[key];
    const declares = ["dependencies", "optionalDependencies", "peerDependencies"].some(
      (field) => entry?.[field] && Object.hasOwn(entry[field], exception.package)
    );
    if (!declares) continue;
    const target = resolveLockDependency(lockPackages, key, exception.package);
    if (!target || !covered.includes(target)) continue;
    const parent = key === "" ? "(root)" : packageNameOf(key);
    if (!exception.devParents.includes(parent))
      violations.push(`${target} is required by ${parent}, which is not a listed dev parent`);
  }
  return { covered, violations };
}

/** Advisory id of an npm audit `via` object (its GitHub advisory URL). */
export const npmAdvisoryId = (via) =>
  String(via?.url ?? "")
    .split("/")
    .pop();

/**
 * Removes from an npm audit (auditReportVersion 2) report the vulnerability records that the
 * applicable exceptions fully cover, and returns the recounted metadata. A record is covered when
 * every `via` is a listed, non-critical advisory of the excepted package on a covered (dev-only,
 * below-fix) node, or the name of another covered record (its dependents, e.g. node-gyp via tar).
 */
export function applyExceptionsToNpmAudit(report, applicable) {
  const vulnerabilities = report?.vulnerabilities ?? {};
  const coveredAdvisory = (via) =>
    typeof via === "object" &&
    via.severity !== "critical" &&
    applicable.some(
      ({ exception }) =>
        via.name === exception.package && exception.advisories.includes(npmAdvisoryId(via))
    );
  const nodesCovered = (record) =>
    applicable.some(
      ({ exception, covered }) =>
        record.name === exception.package &&
        Array.isArray(record.nodes) &&
        record.nodes.length > 0 &&
        record.nodes.every((node) => covered.includes(node))
    );
  // Greatest fixed point, so dependency cycles (app-builder-lib <-> dmg-builder) resolve:
  // start from every non-critical record and drop the ones with any uncovered cause.
  const excepted = new Set(
    Object.entries(vulnerabilities)
      .filter(([, record]) => record.severity !== "critical" && Array.isArray(record.via))
      .map(([name]) => name)
  );
  let changed = true;
  while (changed) {
    changed = false;
    for (const name of [...excepted]) {
      const record = vulnerabilities[name];
      const direct = record.via.some((via) => typeof via === "object");
      const ok =
        (!direct || nodesCovered(record)) &&
        record.via.every((via) =>
          typeof via === "string" ? excepted.has(via) : coveredAdvisory(via)
        );
      if (!ok) {
        excepted.delete(name);
        changed = true;
      }
    }
  }
  // Keep only records that actually lead to a covered advisory (no cause-less cycles).
  const leadsToAdvisory = new Set(
    [...excepted].filter((name) => vulnerabilities[name].via.some((via) => typeof via === "object"))
  );
  changed = true;
  while (changed) {
    changed = false;
    for (const name of excepted) {
      if (leadsToAdvisory.has(name)) continue;
      if (vulnerabilities[name].via.some((via) => leadsToAdvisory.has(via))) {
        leadsToAdvisory.add(name);
        changed = true;
      }
    }
  }
  for (const name of [...excepted]) if (!leadsToAdvisory.has(name)) excepted.delete(name);
  const counts = { ...report.metadata.vulnerabilities };
  for (const name of excepted) {
    const severity = vulnerabilities[name].severity;
    if (Number.isSafeInteger(counts[severity])) counts[severity] -= 1;
    counts.total -= 1;
  }
  return { counts, excepted: [...excepted].sort(compareStringsByCodeUnit) };
}

/**
 * Removes from an osv-scanner JSON report the vulnerabilities that the applicable exceptions
 * cover (listed id or alias, non-critical, excepted package below the fix), with the groups
 * left empty by it. Returns a new report and the removed ids.
 */
export function applyExceptionsToOsv(osvJson, applicable) {
  const removed = new Set();
  const results = (osvJson?.results ?? []).map((result) => ({
    ...result,
    packages: (result.packages ?? []).map((pkg) => {
      const matching = applicable.filter(
        ({ exception }) =>
          pkg.package?.name === exception.package &&
          compareVersions(pkg.package?.version ?? "0.0.0", exception.below) < 0
      );
      if (!matching.length) return pkg;
      const drop = new Set();
      for (const vuln of pkg.vulnerabilities ?? []) {
        const ids = [vuln.id, ...(vuln.aliases ?? [])];
        const severity = String(vuln.database_specific?.severity ?? "").toUpperCase();
        if (
          severity !== "CRITICAL" &&
          matching.some(({ exception }) => ids.some((id) => exception.advisories.includes(id)))
        )
          drop.add(vuln.id);
      }
      drop.forEach((id) => removed.add(id));
      return {
        ...pkg,
        vulnerabilities: (pkg.vulnerabilities ?? []).filter((vuln) => !drop.has(vuln.id)),
        ...(Array.isArray(pkg.groups)
          ? { groups: pkg.groups.filter((group) => !(group.ids ?? []).every((id) => drop.has(id))) }
          : {}),
      };
    }),
  }));
  // osv-scanner ids are strings. String() keeps the default sort order for any other value.
  const byDefaultOrder = (a, b) => compareStringsByCodeUnit(String(a), String(b));
  return { report: { ...osvJson, results }, removed: [...removed].sort(byDefaultOrder) };
}

/**
 * Decides, for one lockfile, which exceptions apply: active ones whose package copies are all
 * dev-only under listed parents. Everything else is reported so the gate can say why it fails.
 */
export function resolveApplicableExceptions(exceptions, lockPackages, options = {}) {
  const applicable = [];
  const notes = [];
  for (const exception of exceptions) {
    const paths = checkDevOnlyPaths(lockPackages, exception);
    if (!paths.covered.length) continue;
    const status = exceptionStatus(exception, options);
    if (status.state !== "active") {
      notes.push({
        id: exception.id,
        state: status.state,
        reason: status.reason,
        issue: exception.issue,
      });
    } else if (paths.violations.length) {
      notes.push({
        id: exception.id,
        state: "production-path",
        reason: paths.violations.join("; "),
        issue: exception.issue,
      });
    } else {
      applicable.push({ exception, covered: paths.covered });
      notes.push({
        id: exception.id,
        state: "applied",
        reason: status.reason,
        issue: exception.issue,
      });
    }
  }
  return { applicable, notes };
}
