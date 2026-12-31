import test from "node:test";
import assert from "node:assert/strict";
import {
  applyExceptionsToNpmAudit,
  applyExceptionsToOsv,
  checkDevOnlyPaths,
  compareVersions,
  exceptionStatus,
  loadDependencyExceptions,
  resolveApplicableExceptions,
  validateException,
} from "../../../scripts/lib/dependency-audit-exceptions.mjs";

const LISTED = "GHSA-gvrf-jx37-rjv5";
const UNLISTED = "GHSA-2222-3333-4444";
const WITHIN = { now: new Date("2026-12-02T12:00:00Z") };
const EXPIRED = { now: new Date("2027-01-01T00:00:00Z") };

const exception = (over = {}) => ({
  id: "tar-below-8-dev-tooling",
  package: "tar",
  below: "8.0.0",
  advisories: [LISTED],
  devParents: ["node-gyp", "pacote"],
  retireWhenLatest: ["node-gyp", "pacote"],
  expiresAt: "2027-01-01T00:00:00Z",
  issue: "https://github.com/cheaper-inference/OmniRoute/issues/21921",
  reason: "test",
  ...over,
});

const devLock = () => ({
  "": { name: "root", devDependencies: { "node-gyp": "^12.0.0" } },
  "node_modules/node-gyp": { version: "12.4.0", dev: true, dependencies: { tar: "^7.5.4" } },
  "node_modules/node-gyp/node_modules/tar": { version: "7.5.21", dev: true },
});

const advisory = (id, severity = "high") => ({
  source: 1,
  name: "tar",
  dependency: "tar",
  title: id,
  url: `https://github.com/advisories/${id}`,
  severity,
  range: "<8.0.0",
});

const npmAuditReport = ({ ids = [LISTED], severity = "high" } = {}) => ({
  auditReportVersion: 2,
  vulnerabilities: {
    tar: {
      name: "tar",
      severity,
      isDirect: false,
      via: ids.map((id) => advisory(id, severity)),
      effects: ["node-gyp"],
      range: "<8.0.0",
      nodes: ["node_modules/node-gyp/node_modules/tar"],
    },
    "node-gyp": {
      name: "node-gyp",
      severity,
      isDirect: true,
      via: ["tar"],
      effects: [],
      range: "*",
      nodes: ["node_modules/node-gyp"],
    },
  },
  metadata: {
    vulnerabilities: {
      info: 0,
      low: 0,
      moderate: 0,
      high: severity === "high" ? 2 : 0,
      critical: severity === "critical" ? 2 : 0,
      total: 2,
    },
  },
});

const applicableFor = (lock = devLock(), options = WITHIN, entry = exception()) =>
  resolveApplicableExceptions([entry], lock, options);

test("the committed exceptions file is valid and every entry links a tracking issue", () => {
  const { exceptions, errors } = loadDependencyExceptions();
  assert.deepEqual(errors, []);
  assert.ok(exceptions.length > 0);
  for (const entry of exceptions) assert.deepEqual(validateException(entry), []);
});

test("an entry without an issue link, an expiry or GHSA ids is rejected", () => {
  const problems = validateException(
    exception({ issue: "", expiresAt: "soon", advisories: ["CVE-2026-1"] })
  );
  assert.equal(problems.length, 3);
});

test("versions compare numerically", () => {
  assert.equal(compareVersions("7.5.21", "8.0.0"), -1);
  assert.equal(compareVersions("8.0.0", "8.0.0"), 0);
  assert.equal(compareVersions("10.0.0", "8.0.0"), 1);
});

test("an exception is active within its validity and expired from expiresAt on", () => {
  assert.equal(exceptionStatus(exception(), WITHIN).state, "active");
  assert.equal(exceptionStatus(exception(), EXPIRED).state, "expired");
});

test("an exception retires once the latest node-gyp and pacote both need tar 8", () => {
  const latest = (ranges) => ({ ...WITHIN, latestDependencyRange: (pkg) => ranges[pkg] });
  assert.equal(
    exceptionStatus(exception(), latest({ "node-gyp": "^8.0.0", pacote: "^8.0.1" })).state,
    "retired"
  );
  assert.equal(
    exceptionStatus(exception(), latest({ "node-gyp": "^8.0.0", pacote: "^7.4.3" })).state,
    "active"
  );
  // A registry lookup that fails never retires (nor blocks) by itself.
  assert.equal(exceptionStatus(exception(), latest({})).state, "active");
});

test("dev-only copies under listed parents pass the path check", () => {
  assert.deepEqual(checkDevOnlyPaths(devLock(), exception()), {
    covered: ["node_modules/node-gyp/node_modules/tar"],
    violations: [],
  });
});

test("a tar copy on a production path or under an unlisted parent is a violation", () => {
  const prod = devLock();
  prod["node_modules/node-gyp/node_modules/tar"].dev = false;
  assert.match(checkDevOnlyPaths(prod, exception()).violations[0], /not dev-only/);

  const unlisted = devLock();
  unlisted["node_modules/some-runtime-lib"] = {
    version: "1.0.0",
    dev: true,
    dependencies: { tar: "^7.0.0" },
  };
  unlisted["node_modules/tar"] = { version: "7.5.21", dev: true };
  assert.match(
    checkDevOnlyPaths(unlisted, exception()).violations.join(),
    /required by some-runtime-lib/
  );
});

test("within validity the listed advisory and its dependents are excepted", () => {
  const { applicable } = applicableFor();
  const { counts, excepted } = applyExceptionsToNpmAudit(npmAuditReport(), applicable);
  assert.deepEqual(excepted, ["node-gyp", "tar"]);
  assert.equal(counts.high, 0);
  assert.equal(counts.total, 0);
});

test("dependency cycles between dependents are excepted together", () => {
  const report = npmAuditReport();
  report.vulnerabilities["app-builder-lib"] = {
    name: "app-builder-lib",
    severity: "high",
    via: ["dmg-builder", "tar"],
    nodes: [],
  };
  report.vulnerabilities["dmg-builder"] = {
    name: "dmg-builder",
    severity: "high",
    via: ["app-builder-lib"],
    nodes: [],
  };
  report.metadata.vulnerabilities.high = 4;
  report.metadata.vulnerabilities.total = 4;
  const { counts } = applyExceptionsToNpmAudit(report, applicableFor().applicable);
  assert.equal(counts.high, 0);
});

test("an advisory that is not listed keeps failing, and so do its dependents", () => {
  const { counts, excepted } = applyExceptionsToNpmAudit(
    npmAuditReport({ ids: [LISTED, UNLISTED] }),
    applicableFor().applicable
  );
  assert.deepEqual(excepted, []);
  assert.equal(counts.high, 2);
});

test("a critical advisory is never excepted, even when listed", () => {
  const { counts } = applyExceptionsToNpmAudit(
    npmAuditReport({ severity: "critical" }),
    applicableFor().applicable
  );
  assert.equal(counts.critical, 2);
});

test("an expired exception or a production path is reported and not applied", () => {
  const expired = applicableFor(devLock(), EXPIRED);
  assert.deepEqual(expired.applicable, []);
  assert.equal(expired.notes[0].state, "expired");

  const prod = devLock();
  prod["node_modules/node-gyp/node_modules/tar"].dev = false;
  const onProd = applicableFor(prod);
  assert.deepEqual(onProd.applicable, []);
  assert.equal(onProd.notes[0].state, "production-path");
});

test("osv findings: listed non-critical ids (or aliases) are removed, the rest stay", () => {
  const osv = {
    results: [
      {
        packages: [
          {
            package: { name: "tar", version: "7.5.21", ecosystem: "npm" },
            vulnerabilities: [
              { id: LISTED, database_specific: { severity: "HIGH" } },
              {
                id: "GHSA-5555-6666-7777",
                aliases: ["CVE-2026-9"],
                database_specific: { severity: "CRITICAL" },
              },
              { id: UNLISTED, database_specific: { severity: "HIGH" } },
            ],
            groups: [{ ids: [LISTED] }, { ids: ["GHSA-5555-6666-7777"] }, { ids: [UNLISTED] }],
          },
        ],
      },
    ],
  };
  const entry = exception({ advisories: [LISTED, "GHSA-5555-6666-7777"] });
  const { applicable } = applicableFor(devLock(), WITHIN, entry);
  const { report, removed } = applyExceptionsToOsv(osv, applicable);
  assert.deepEqual(removed, [LISTED]);
  const pkg = report.results[0].packages[0];
  assert.deepEqual(
    pkg.vulnerabilities.map((v) => v.id),
    ["GHSA-5555-6666-7777", UNLISTED]
  );
  assert.equal(pkg.groups.length, 2);
});

test("osv findings: the removed ids come back in the default sort order", () => {
  const ids = ["GHSA-xxxx-xxxx-xxxx", "GHSA-2222-3333-4444", "GHSA-cccc-ffff-gggg"];
  const osv = {
    results: [
      {
        packages: [
          {
            package: { name: "tar", version: "7.5.21", ecosystem: "npm" },
            vulnerabilities: ids.map((id) => ({ id, database_specific: { severity: "HIGH" } })),
          },
        ],
      },
    ],
  };
  const { applicable } = applicableFor(devLock(), WITHIN, exception({ advisories: ids }));
  const { removed } = applyExceptionsToOsv(osv, applicable);
  assert.deepEqual(removed, [...ids].sort());
  assert.notDeepEqual(removed, ids);
});

test("the committed exceptions do not set aside a glob advisory in the Electron packaging tree (#22142)", () => {
  // Shape of electron/package-lock.json: app-builder-lib needs tar 7 and reaches glob 7 through
  // @electron/asar. GHSA-c6wh-w8c3-cv3g covers only glob 14 since 2026-12-21; if it reaches
  // glob 7 again, the gate has to report it.
  const lock = {
    "": { name: "electron", devDependencies: { "app-builder-lib": "^26.0.0" } },
    "node_modules/app-builder-lib": {
      version: "26.18.0",
      dev: true,
      dependencies: { "@electron/asar": "3.4.1", tar: "^7.5.7" },
    },
    "node_modules/@electron/asar": {
      version: "3.4.1",
      dev: true,
      dependencies: { glob: "^7.1.6" },
    },
    "node_modules/glob": { version: "7.2.3", dev: true },
    "node_modules/tar": { version: "7.5.21", dev: true },
  };
  const record = (name, severity, via) => ({
    name,
    severity,
    via,
    nodes: [`node_modules/${name}`],
  });
  const globAdvisory = { ...advisory("GHSA-c6wh-w8c3-cv3g", "moderate"), name: "glob" };
  const report = {
    auditReportVersion: 2,
    vulnerabilities: {
      tar: record("tar", "high", [advisory("GHSA-9239-v992-p74f")]),
      glob: record("glob", "moderate", [globAdvisory]),
      "@electron/asar": record("@electron/asar", "moderate", ["glob"]),
      "app-builder-lib": record("app-builder-lib", "high", ["@electron/asar", "tar"]),
    },
    metadata: {
      vulnerabilities: { info: 0, low: 0, moderate: 2, high: 2, critical: 0, total: 4 },
    },
  };
  const { exceptions } = loadDependencyExceptions();
  const { applicable } = resolveApplicableExceptions(exceptions, lock, WITHIN);
  const { excepted } = applyExceptionsToNpmAudit(report, applicable);
  assert.deepEqual(
    excepted.filter((name) => name !== "tar"),
    []
  );
});

test("the committed tar exception covers the four tar advisories of 2026-12-29 (#21921)", () => {
  // One unlisted advisory makes the whole tar record count again, with the severity of the listed
  // ones (high), so audit:deps fails on every non-PR run.
  const published = [
    advisory("GHSA-5vw7-xqq4-x9hg", "moderate"),
    advisory("GHSA-2h56-6pjq-xv8m", "low"),
    advisory("GHSA-9pfw-68pj-348w", "low"),
    advisory("GHSA-hjrx-998g-jwmr", "low"),
  ];
  const report = npmAuditReport();
  report.vulnerabilities.tar.via.push(...published);
  const { exceptions } = loadDependencyExceptions();
  const { applicable } = resolveApplicableExceptions(exceptions, devLock(), WITHIN);
  const { counts, excepted } = applyExceptionsToNpmAudit(report, applicable);
  assert.deepEqual(excepted, ["node-gyp", "tar"]);
  assert.equal(counts.high, 0);
});

test("the committed tar exception covers the tar 7 advisories of 2026-12-30 (#21921)", () => {
  // Published after the four above. Same effect: one unlisted advisory cancels the whole record.
  const published = [
    advisory("GHSA-5mp5-f8vr-fwgg", "moderate"),
    advisory("GHSA-8282-h5g3-523j", "moderate"),
    advisory("GHSA-844h-fxvq-x544", "moderate"),
    advisory("GHSA-fv35-hr65-fh5c", "moderate"),
    advisory("GHSA-p4w4-63wp-74wq", "moderate"),
    advisory("GHSA-q375-c72j-q2hj", "low"),
    advisory("GHSA-qm2x-gh7j-rqqf", "moderate"),
  ];
  const report = npmAuditReport();
  report.vulnerabilities.tar.via.push(...published);
  const { exceptions } = loadDependencyExceptions();
  const { applicable } = resolveApplicableExceptions(exceptions, devLock(), WITHIN);
  const { counts, excepted } = applyExceptionsToNpmAudit(report, applicable);
  assert.deepEqual(excepted, ["node-gyp", "tar"]);
  assert.equal(counts.high, 0);
});
