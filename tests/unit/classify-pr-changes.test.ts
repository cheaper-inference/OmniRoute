/**
 * tests/unit/classify-pr-changes.test.ts
 *
 * Locks the *existence reason* of each change flag used by ci.yml path filters:
 * - code  → heavy static + unit/vitest (code regression surface)
 * - docs  → docs-sync / prose only
 * - i18n  → translation validation; pure messages must NOT force full unit
 * - workflow → always code (CI is part of the safety net)
 * - unknown → code (fail-safe over-run)
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import {
  CHANGE_DOMAINS,
  classifyDomain,
  classifyDomains,
  classifyPaths,
  touchesE2eSurface,
} from "../../scripts/quality/classify-pr-changes.mjs";

test("pure docs PR → docs only (no code unit/lint bag)", () => {
  const c = classifyPaths(["docs/architecture/QUALITY_GATES.md", "README.md"]);
  assert.deepEqual(c, { code: false, docs: true, i18n: false, workflow: false, testsOnly: false });
});

test("openapi under docs/ → docs (contract gates live in docs-sync, not unit)", () => {
  const c = classifyPaths(["docs/openapi.yaml"]);
  assert.equal(c.docs, true);
  assert.equal(c.code, false);
});

test("pure message catalog → i18n only (not full unit suite)", () => {
  const c = classifyPaths(["src/i18n/messages/en.json", "src/i18n/messages/ko.json"]);
  assert.deepEqual(c, { code: false, docs: false, i18n: true, workflow: false, testsOnly: false });
});

test("i18n tooling/scripts → i18n + code (tooling can break runtime paths)", () => {
  const c = classifyPaths(["scripts/i18n/check-ui-keys-coverage.mjs"]);
  assert.equal(c.i18n, true);
  assert.equal(c.code, true);
});

test("src/i18n loader TS (non-messages) → i18n + code", () => {
  const c = classifyPaths(["src/i18n/request.ts"]);
  assert.equal(c.i18n, true);
  assert.equal(c.code, true);
});

test("workflow change → workflow + code (gates protect the gates)", () => {
  const c = classifyPaths([".github/workflows/ci.yml"]);
  assert.equal(c.workflow, true);
  assert.equal(c.code, true);
});

test("production source → code", () => {
  const c = classifyPaths(["open-sse/handlers/chatCore.ts", "src/lib/db/core.ts"]);
  assert.deepEqual(c, { code: true, docs: false, i18n: false, workflow: false, testsOnly: false });
});

test("truthful usage helpers, persistence, fixtures and UI retain the code CI lane", () => {
  const paths = [
    "open-sse/utils/finalizeStreamingUsage.ts",
    "open-sse/utils/streamGeneratedContent.ts",
    "open-sse/utils/streamUsageMerge.ts",
    "open-sse/utils/passthroughTrailingUsage.ts",
    "open-sse/utils/usageEstimation.ts",
    "src/lib/usage/usageEvidence.ts",
    "src/lib/usage/storedUsageEvidence.ts",
    "src/lib/db/usageEvidenceAggregates.ts",
    "src/lib/db/migrations/20261115112344_truthful_usage_evidence.sql",
    "src/lib/db/migrations/20261115112345_daily_usage_evidence.sql",
    "src/lib/db/settings/cacheMetrics.ts",
    "src/lib/logExport/destinations/bigquery.ts",
    "src/lib/usage/usageHistory.ts",
    "src/shared/components/RequestLogTokens.tsx",
    "src/shared/components/UsageEvidenceNotice.tsx",
    "src/shared/utils/usageDisplay.ts",
    "src/app/(dashboard)/dashboard/cache/page.tsx",
    "src/app/(dashboard)/dashboard/cache/cacheUsageDisplay.ts",
    "tests/unit/truthful-usage-evidence.test.ts",
    "tests/unit/truthful-stream-integration.test.ts",
    "tests/unit/truthful-usage-persistence.test.ts",
    "tests/unit/usage-evidence-aggregates.test.ts",
    "tests/unit/truthful-cache-metrics.test.ts",
    "tests/unit/ui/truthful-usage-display.test.tsx",
    "tests/unit/ui/truthful-cache-page.test.tsx",
    "tests/fixtures/truthful-usage/synthetic.sse",
  ];
  for (const file of paths) assert.equal(classifyPaths([file]).code, true, file);
});

test("mixed docs + code → both flags (jobs union their filters)", () => {
  const c = classifyPaths(["docs/README.md", "src/lib/db/core.ts"]);
  assert.equal(c.docs, true);
  assert.equal(c.code, true);
});

test("unknown path → code fail-safe (never skip heavy gates by accident)", () => {
  const c = classifyPaths(["weird/unclassified.bin"]);
  assert.equal(c.code, true);
});

test("empty change list → all false (nothing to validate)", () => {
  const c = classifyPaths([]);
  assert.deepEqual(c, { code: false, docs: false, i18n: false, workflow: false, testsOnly: false });
});

// WS3.1 (v3.8.49 quality plan) — testsOnly powers the hotfix/test-only fast lane:
// a diff touching ONLY tests/ (and no tests/e2e/ spec) does not change the served
// app, so the 9-shard E2E matrix adds wall-time without coverage. e2e specs are
// excluded from the shortcut — changing an e2e spec REQUIRES running e2e.

test("testsOnly: pure unit-test diff → true (still code)", () => {
  const c = classifyPaths(["tests/unit/foo.test.ts", "tests/integration/bar.test.ts"]);
  assert.equal(c.testsOnly, true);
  assert.equal(c.code, true);
});

test("testsOnly: any non-test file flips it false", () => {
  const c = classifyPaths(["tests/unit/foo.test.ts", "src/lib/db/core.ts"]);
  assert.equal(c.testsOnly, false);
});

test("testsOnly: touching an e2e spec is NOT tests-only (e2e must run)", () => {
  const c = classifyPaths(["tests/e2e/login.spec.ts"]);
  assert.equal(c.testsOnly, false);
});

test("testsOnly: empty change list → false (fail-safe)", () => {
  const c = classifyPaths([]);
  assert.equal(c.testsOnly, false);
});

// ── One-CI-policy step 1 (rail 3.8.52, RFC #8084 D1-full) ─────────────────────
// A second, ADDITIVE classification level: the set of real change *domains*.
// Nothing consumes it yet — ci.yml / quality.yml only expose it as
// `outputs.domains` so the future single policy can be measured in parallel.
// classifyPaths() and the legacy five stdout lines MUST stay byte-identical.

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const CLASSIFY_SCRIPT = path.join(REPO_ROOT, "scripts", "quality", "classify-pr-changes.mjs");

test("domains: the published domain list is the closed, sorted set", () => {
  assert.deepEqual(
    [...CHANGE_DOMAINS],
    [
      "build",
      "catalog",
      "cli",
      "core",
      "db",
      "docs",
      "i18n",
      "provider",
      "routing",
      "tests",
      "ui",
      "workflow",
    ]
  );
});

// Two real (or real-shaped) positive paths per domain.
const POSITIVE_CASES: Array<[string, string[]]> = [
  ["provider", ["open-sse/executors/base.ts", "open-sse/translator/index.ts"]],
  ["provider", ["open-sse/config/providers/foo.ts", "src/shared/constants/providers.ts"]],
  ["provider", ["src/shared/constants/providers/oauth.ts"]],
  ["routing", ["open-sse/services/combo.ts", "open-sse/services/combo/strategies.ts"]],
  [
    "routing",
    [
      "open-sse/services/autoCombo/complexityRouter.ts",
      "open-sse/services/accountFallback.ts",
      "open-sse/services/providerCooldownTracker.ts",
      "open-sse/services/rateLimitManager.ts",
      "open-sse/services/fusion.ts",
      "src/lib/resilience/settings.ts",
      "src/shared/utils/circuitBreaker.ts",
    ],
  ],
  ["catalog", ["src/app/api/v1/models/route.ts", "src/lib/catalog/index.ts"]],
  ["catalog", ["open-sse/config/providerRegistry.ts"]],
  ["ui", ["src/app/(dashboard)/dashboard/page.tsx", "src/shared/components/Button.tsx"]],
  ["i18n", ["src/i18n/messages/en.json", "scripts/i18n/check-ui-keys-coverage.mjs"]],
  ["i18n", ["config/i18n.json", "src/i18n/request.ts"]],
  ["db", ["src/lib/db/core.ts", "src/lib/db/migrations/001_initial_schema.sql"]],
  ["cli", ["bin/omniroute.mjs", "bin/cli/commands/serve.mjs"]],
  [
    "build",
    [
      "package.json",
      "package-lock.json",
      "next.config.mjs",
      "Dockerfile",
      "Dockerfile.bun",
      "tsconfig.json",
      "tsconfig.typecheck-core.json",
      "scripts/build/postinstall.mjs",
      "open-sse/package.json",
    ],
  ],
  [
    "core",
    [
      "open-sse/handlers/chatCore.ts",
      "open-sse/utils/error.ts",
      "src/server/authz/routeGuard.ts",
      "src/lib/memory/store.ts",
      "open-sse/services/model.ts",
    ],
  ],
  [
    "tests",
    [
      "tests/unit/foo.test.ts",
      "tests/e2e/login.spec.ts",
      "open-sse/services/__tests__/combo.test.ts",
    ],
  ],
  ["docs", ["docs/architecture/QUALITY_GATES.md", "README.md", "open-sse/services/AGENTS.md"]],
  [
    "workflow",
    [".github/workflows/ci.yml", ".zizmor.yml", ".github/actions/npm-ci-retry/action.yml"],
  ],
];

for (const [domain, files] of POSITIVE_CASES) {
  test(`domains: ${files.join(", ")} → ${domain}`, () => {
    for (const f of files) assert.equal(classifyDomain(f), domain, f);
    assert.deepEqual(classifyDomains(files), [domain]);
  });
}

test("domains: multi-domain diff → sorted, de-duplicated union", () => {
  const d = classifyDomains([
    "src/lib/db/core.ts",
    "open-sse/executors/base.ts",
    "docs/README.md",
    "open-sse/executors/other.ts",
    "tests/unit/x.test.ts",
    ".github/workflows/ci.yml",
  ]);
  assert.deepEqual(d, ["db", "docs", "provider", "tests", "workflow"]);
});

test("domains: unknown path → core (fail-safe, same spirit as code=true)", () => {
  assert.equal(classifyDomain("weird/unclassified.bin"), "core");
  assert.equal(classifyDomain("src/app/login/page.tsx"), "core");
  assert.deepEqual(classifyDomains(["weird/unclassified.bin"]), ["core"]);
});

test("domains: empty change list → empty set", () => {
  assert.deepEqual(classifyDomains([]), []);
  assert.deepEqual(classifyDomains(["", "   "]), []);
});

test("domains: backslash paths are normalized like classifyPaths()", () => {
  assert.equal(classifyDomain("open-sse\\executors\\base.ts"), "provider");
});

test("domains: every classifier result is a member of CHANGE_DOMAINS", () => {
  const all = POSITIVE_CASES.flatMap(([, files]) => files).concat(["x/y", "LICENSE"]);
  for (const f of all) assert.ok(CHANGE_DOMAINS.includes(classifyDomain(f)), f);
});

// ── Regression: the legacy flags and the legacy stdout lines are unchanged ──

test("regression: classifyPaths() keeps its exact legacy shape (no domains key)", () => {
  const c = classifyPaths(["open-sse/handlers/chatCore.ts", "src/lib/db/core.ts"]);
  assert.deepEqual(Object.keys(c), ["code", "docs", "i18n", "workflow", "testsOnly"]);
});

function runCli(lines: string[]) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "classify-domains-"));
  try {
    fs.writeFileSync(path.join(cwd, "changed-files.txt"), lines.join("\n") + "\n");
    const res = spawnSync(process.execPath, [CLASSIFY_SCRIPT, "changed-files.txt"], {
      cwd,
      encoding: "utf8",
    });
    assert.equal(res.status, 0, res.stderr);
    return res.stdout;
  } finally {
    fs.rmSync(cwd, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

const LEGACY_STDOUT_CASES: Array<[string[], string, string]> = [
  [
    ["docs/architecture/QUALITY_GATES.md", "README.md"],
    "code=false\ndocs=true\ni18n=false\nworkflow=false\ntestsOnly=false\n",
    "docs",
  ],
  [
    [".i18n-state.json"],
    "code=false\ndocs=true\ni18n=false\nworkflow=false\ntestsOnly=false\n",
    "docs",
  ],
  [
    ["docs/i18n/pt-BR/docs/architecture/QUALITY_GATES.md", ".i18n-state.json"],
    "code=false\ndocs=true\ni18n=false\nworkflow=false\ntestsOnly=false\n",
    "docs",
  ],
  [
    [".i18n-state.json", "src/lib/db/core.ts"],
    "code=true\ndocs=true\ni18n=false\nworkflow=false\ntestsOnly=false\n",
    "db,docs",
  ],
  [
    [".i18n-state.json.bak"],
    "code=true\ndocs=false\ni18n=false\nworkflow=false\ntestsOnly=false\n",
    "core",
  ],
  [
    ["src/i18n/messages/en.json"],
    "code=false\ndocs=false\ni18n=true\nworkflow=false\ntestsOnly=false\n",
    "i18n",
  ],
  [
    [".github/workflows/ci.yml"],
    "code=true\ndocs=false\ni18n=false\nworkflow=true\ntestsOnly=false\n",
    "workflow",
  ],
  [
    ["open-sse/handlers/chatCore.ts", "src/lib/db/core.ts"],
    "code=true\ndocs=false\ni18n=false\nworkflow=false\ntestsOnly=false\n",
    "core,db",
  ],
  [
    ["tests/unit/foo.test.ts"],
    "code=true\ndocs=false\ni18n=false\nworkflow=false\ntestsOnly=true\n",
    "tests",
  ],
  [
    ["weird/unclassified.bin"],
    "code=true\ndocs=false\ni18n=false\nworkflow=false\ntestsOnly=false\n",
    "core",
  ],
];

for (const [files, legacy, domains] of LEGACY_STDOUT_CASES) {
  test(`classifier CLI emits the five workflow flags and domains for ${files.join(", ")}`, () => {
    const out = runCli(files);
    // None of these diffs touches the browser E2E surface (asserted on its own below).
    assert.equal(out, `${legacy}domains=${domains}\ne2eSurface=false\n`);
  });
}

// Push / dispatch events skip the classifier and enable every lane; the inline
// `domains=` literal in both workflows must therefore be the full domain set.
for (const wf of ["ci.yml", "quality.yml"]) {
  test(`workflow ${wf}: changes job exposes outputs.domains and the push literal is the full set`, () => {
    const src = fs.readFileSync(path.join(REPO_ROOT, ".github", "workflows", wf), "utf8");
    assert.match(src, /^ {6}domains: \$\{\{ steps\.classify\.outputs\.domains \}\}$/m);
    assert.ok(
      src.includes(`echo "domains=${CHANGE_DOMAINS.join(",")}"`),
      `${wf} must echo the full domain list for non-PR events`
    );
  });
}

// ── A rename must be classified by BOTH of its paths ──
// `git diff --name-only` detects renames by default and lists only the destination, so
// `git mv src/lib/foo.ts docs/foo.ts` read as a docs-only change: code=false, and the PR skipped
// build, typecheck and every test suite. --no-renames lists the deleted source path too.
test("a file renamed from code into docs classifies as code when the diff lists both paths", () => {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "classify-rename-"));
  const git = (...args: string[]) => {
    const res = spawnSync(
      "git",
      ["-c", "user.name=t", "-c", "user.email=t@example.invalid", ...args],
      {
        cwd,
        encoding: "utf8",
      }
    );
    assert.equal(res.status, 0, res.stderr);
    return res.stdout;
  };
  try {
    git("init", "-q");
    fs.mkdirSync(path.join(cwd, "src/lib"), { recursive: true });
    fs.mkdirSync(path.join(cwd, "docs"), { recursive: true });
    fs.writeFileSync(path.join(cwd, "src/lib/foo.ts"), "export const foo = 1;\n".repeat(20));
    git("add", "-A");
    git("commit", "-q", "-m", "base");
    git("mv", "src/lib/foo.ts", "docs/foo.ts");
    git("commit", "-q", "-m", "move");
    const names = (...flags: string[]) =>
      git("diff", "--name-only", ...flags, "HEAD~1", "HEAD")
        .split("\n")
        .filter(Boolean);
    // The hole: with rename detection the diff names the destination only.
    assert.deepEqual(names("-M"), ["docs/foo.ts"]);
    assert.equal(classifyPaths(names("-M")).code, false);
    // The fix: both paths, so the removed source file makes it a code change.
    assert.deepEqual(names("--no-renames"), ["docs/foo.ts", "src/lib/foo.ts"]);
    assert.deepEqual(classifyPaths(names("--no-renames")), {
      code: true,
      docs: true,
      i18n: false,
      workflow: false,
      testsOnly: false,
    });
  } finally {
    fs.rmSync(cwd, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

test("every workflow diff that feeds classify-pr-changes lists both paths of a rename", () => {
  const dir = path.join(REPO_ROOT, ".github", "workflows");
  const callers: string[] = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const lines = fs.readFileSync(path.join(dir, name), "utf8").split("\n");
    lines.forEach((line, index) => {
      if (!/node scripts\/quality\/classify-pr-changes\.mjs\b/.test(line)) return;
      callers.push(name);
      // The list the classifier reads is written by the diff right above its call.
      const list = /classify-pr-changes\.mjs (\S+)/.exec(line)?.[1];
      assert.ok(list, `${name}:${index + 1} must pass the changed-file list`);
      const diff = lines
        .slice(0, index)
        .findLast((candidate) => candidate.includes("git diff") && candidate.includes(`> ${list}`));
      assert.ok(diff, `${name}:${index + 1} has no diff writing ${list}`);
      assert.match(diff, /git diff --name-only --no-renames /, `${name}: ${diff.trim()}`);
    });
  }
  assert.deepEqual(callers, ["ci.yml", "quality.yml"]);
});

// ── The browser E2E surface: what makes an ordinary PR run the E2E matrix itself ──
// 2026-11-29: #21442 changed the create-key modal, its own CI skipped the E2E matrix (a
// full-matrix lane then) and tests/e2e/api-keys-flow.spec.ts failed in the omni-queue batch
// b89, which cost a bisection. `e2eSurface` is true when the diff touches the interface (the
// `ui` domain of classifyDomain(), the rest of src/app/ without src/app/api/ and the route
// handlers, the vendored UI kit), an entry every page goes through (the request proxy and
// authz, the Next and PostCSS configs, the lockfile, the i18n request config) or the E2E
// suite's own files; ci.yml's test-e2e job and the admission condition `e2e-surface` both
// read it.
const PR_21442 = [
  "changelog.d/fixes/kea-9789-api-key-name-validation.md",
  "src/app/(dashboard)/dashboard/api-manager/ApiManagerPageClient.tsx",
  "src/app/(dashboard)/dashboard/api-manager/keyTemplatePolicyUtils.ts",
  "src/i18n/routeNamespaces.generated.json",
  "tests/unit/ui/api-key-create-name-validation.test.tsx",
];

const E2E_SURFACE_CASES: Array<[string, string[], boolean]> = [
  ["the real file list of #21442", PR_21442, true],
  ["a dashboard page", ["src/app/(dashboard)/dashboard/combos/page.tsx"], true],
  ["a shared component", ["src/shared/components/Modal.tsx"], true],
  ["an E2E spec", ["tests/e2e/api-keys-flow.spec.ts"], true],
  ["an E2E helper", ["tests/e2e/helpers/auth.ts"], true],
  ["an E2E spec module that is not a spec", ["tests/e2e/responsiveSpecs.ts"], true],
  ["a spec playwright.config.ts ignores", ["tests/e2e/analytics-tabs.spec.ts"], true],
  // node:test suites of other jobs that live in tests/e2e/ but not in Playwright's testMatch.
  ["the ecosystem suite", ["tests/e2e/ecosystem.test.ts"], false],
  ["the protocol clients suite", ["tests/e2e/protocol-clients.test.ts"], false],
  ["the system failover suite", ["tests/e2e/system-failover.test.ts"], false],
  ["the Playwright config", ["playwright.config.ts"], true],
  ["the shard balancer", ["scripts/quality/balance-e2e-shards.mjs"], true],
  ["the shard timings", ["config/quality/e2e-timings.json"], true],
  ["the server Playwright starts", ["scripts/dev/run-next-playwright.mjs"], true],
  // Pages and the app shell outside the dashboard: the specs open /login, /landing, /terms,
  // /status and the error pages, and every page renders inside the root layout.
  ["a page outside the dashboard", ["src/app/login/page.tsx"], true],
  ["the root layout", ["src/app/layout.tsx"], true],
  ["the global stylesheet", ["src/app/globals.css"], true],
  ["an error page", ["src/app/not-found.tsx"], true],
  ["a UI kit component", ["packages/ui-kit/src/tooltip.tsx"], true],
  ["a UI kit stylesheet", ["packages/ui-kit/src/variable-textarea.css"], true],
  ["an API route", ["src/app/api/v1/chat/completions/route.ts"], false],
  // A Next route handler is backend wherever it lives under src/app/, not only under api/.
  ["a route handler outside api/", ["src/app/a2a/route.ts"], false],
  ["a health route handler", ["src/app/healthz/route.ts"], false],
  ["a .well-known route handler", ["src/app/.well-known/agent-card.json/route.ts"], false],
  ["a route handler in another extension", ["src/app/authorize/route.mjs"], false],
  ["a route handler beside a page", ["src/app/docs/api/search/route.ts"], false],
  ["a page whose name only starts with route", ["src/app/status/routeMap.tsx"], true],
  // Entries every page goes through: the request proxy and the authz pipeline it runs (the way
  // to /login included), the Next and PostCSS configs, the lockfile (a bump of next, react or
  // @playwright/test changes the app or the suite's runner) and the i18n request config with
  // its generated route namespaces.
  ["the request proxy", ["src/proxy.ts"], true],
  ["the authz pipeline", ["src/server/authz/pipeline.ts"], true],
  ["an authz policy", ["src/server/authz/policies/management.ts"], true],
  ["the Next config", ["next.config.mjs"], true],
  ["the PostCSS config", ["postcss.config.mjs"], true],
  ["the lockfile", ["package-lock.json"], true],
  ["the i18n request config", ["src/i18n/request.ts"], true],
  ["the generated route namespaces", ["src/i18n/routeNamespaces.generated.json"], true],
  ["an authz unit test", ["src/server/authz/__tests__/pipeline.test.ts"], false],
  ["an authz document", ["src/server/authz/README.md"], false],
  ["server code outside authz", ["src/server/cors/origins.ts"], false],
  // Left out on purpose (QUALITY_GATES.md, "Left out on purpose").
  ["package.json alone", ["package.json"], false],
  ["a public asset", ["public/favicon.svg"], false],
  ["another locale catalog", ["src/i18n/messages/pt-BR.json"], false],
  ["a store", ["src/store/themeStore.ts"], false],
  ["a shared hook", ["src/shared/hooks/useTheme.ts"], false],
  // The ui domain keeps its own reading: a handler under the dashboard is still ui.
  [
    "a route handler under the dashboard",
    ["src/app/(dashboard)/dashboard/providers/services/[name]/embed/[[...path]]/route.ts"],
    true,
  ],
  ["a request handler", ["open-sse/handlers/chatCore.ts"], false],
  ["a database module", ["src/lib/db/core.ts"], false],
  // Tests and documents keep the classifier's own reading: domain tests, and docs (no code).
  ["a unit test beside a page outside the dashboard", ["src/app/login/page.test.tsx"], false],
  ["a test folder under src/app", ["src/app/landing/__tests__/hero.test.tsx"], false],
  ["a document under src/app", ["src/app/login/README.md"], false],
  ["a UI kit document", ["packages/ui-kit/PATCHES.md"], false],
  ["a UI kit test", ["packages/ui-kit/src/__tests__/tooltip.test.tsx"], false],
  ["another script under scripts/dev", ["scripts/dev/with-env.mjs"], false],
  ["a shared hook outside those paths", ["src/shared/hooks/useThing.ts"], false],
  ["a backslash path", ["src\\app\\(dashboard)\\dashboard\\page.tsx"], true],
  [
    "backend code with one shared component",
    ["open-sse/handlers/chatCore.ts", "src/shared/components/Modal.tsx"],
    true,
  ],
  [
    "backend code only",
    ["open-sse/handlers/chatCore.ts", "src/lib/db/core.ts", "src/app/api/v1/models/route.ts"],
    false,
  ],
  ["unit tests only", ["tests/unit/foo.test.ts", "tests/integration/bar.test.ts"], false],
  [
    "a unit test that lives beside a dashboard page",
    ["src/app/(dashboard)/dashboard/combos/__tests__/page.test.tsx"],
    false,
  ],
  ["a document beside a shared component", ["src/shared/components/README.md"], false],
  // classifyPaths() calls it docs, so the build the E2E job needs would not run for it.
  ["a document under tests/e2e/", ["tests/e2e/README.md"], false],
  ["documents only", ["docs/architecture/QUALITY_GATES.md", "README.md"], false],
  ["message catalogs only", ["src/i18n/messages/en.json"], false],
  ["a workflow", [".github/workflows/ci.yml"], false],
  ["another script under scripts/quality", ["scripts/quality/admission-verdict.mjs"], false],
  ["an empty diff", [], false],
  ["blank lines only", ["", "  "], false],
];

for (const [name, files, expected] of E2E_SURFACE_CASES) {
  test(`e2eSurface: ${name} → ${expected}`, () => {
    assert.equal(touchesE2eSurface(files), expected);
  });
}

// ci.yml's test-e2e needs the build job (code=true) and skips a tests-only diff, so a surface
// that was not code, or was tests-only, could never run the job the gate would then demand.
test("e2eSurface: every diff on the surface is code and is never tests-only", () => {
  for (const [name, files, expected] of E2E_SURFACE_CASES) {
    if (!expected) continue;
    const flags = classifyPaths(files);
    assert.equal(flags.code, true, name);
    assert.equal(flags.testsOnly, false, name);
  }
});

// Playwright's test-e2e job runs tests/e2e/**/*.spec.ts (playwright.config.ts testMatch) and the
// modules they import. The *.test.ts files there belong to other jobs (ecosystem, protocol
// clients, system failover): changing one does not change what the nine shards run.
test("e2eSurface: in tests/e2e/ the specs and their modules count, other suites do not", () => {
  const config = fs.readFileSync(path.join(REPO_ROOT, "playwright.config.ts"), "utf8");
  assert.match(config, /testDir: "\.\/tests\/e2e"/);
  assert.match(config, /testMatch: \["\*\*\/\*\.spec\.ts"\]/);
  const dir = path.join(REPO_ROOT, "tests", "e2e");
  const files = fs
    .readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.relative(REPO_ROOT, path.join(entry.parentPath, entry.name)))
    .map((file) => file.split(path.sep).join("/"));
  const specs = files.filter((file) => file.endsWith(".spec.ts"));
  const others = files.filter((file) => /\.test\.[cm]?[jt]sx?$/.test(file));
  assert.ok(specs.length > 0 && others.length > 0, "tests/e2e/ holds both kinds");
  for (const file of specs) assert.equal(touchesE2eSurface([file]), true, file);
  for (const file of others) assert.equal(touchesE2eSurface([file]), false, file);
});

test("e2eSurface: every path of the ui domain of classifyDomain() is on the surface", () => {
  const all = POSITIVE_CASES.flatMap(([, files]) => files);
  const ui = all.filter((file) => classifyDomain(file) === "ui");
  assert.ok(ui.length > 0, "the domain cases include ui paths");
  for (const file of ui) assert.equal(touchesE2eSurface([file]), true, file);
});

test("e2eSurface: the classifier CLI prints it last, after the flags and the domains", () => {
  assert.equal(
    runCli(PR_21442),
    "code=true\ndocs=true\ni18n=true\nworkflow=false\ntestsOnly=false\n" +
      "domains=docs,i18n,tests,ui\ne2eSurface=true\n"
  );
  assert.ok(runCli(["tests/e2e/smoke.spec.ts"]).endsWith("domains=tests\ne2eSurface=true\n"));
  assert.ok(runCli(["src/lib/db/core.ts"]).endsWith("domains=db\ne2eSurface=false\n"));
});

// --no-renames (ci.yml's diff) lists the old path too, so a page moved out of the dashboard
// still counts; with rename detection the diff would name only the destination.
test("e2eSurface: a page renamed out of the dashboard counts by its old path", () => {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "classify-e2e-rename-"));
  const git = (...args: string[]) => {
    const res = spawnSync(
      "git",
      ["-c", "user.name=t", "-c", "user.email=t@example.invalid", ...args],
      { cwd, encoding: "utf8" }
    );
    assert.equal(res.status, 0, res.stderr);
    return res.stdout;
  };
  try {
    git("init", "-q");
    const page = "src/app/(dashboard)/dashboard/widgets/WidgetPanel.tsx";
    fs.mkdirSync(path.join(cwd, path.dirname(page)), { recursive: true });
    fs.mkdirSync(path.join(cwd, "src/lib/widgets"), { recursive: true });
    fs.writeFileSync(path.join(cwd, page), "export const panel = 1;\n".repeat(20));
    git("add", "-A");
    git("commit", "-q", "-m", "base");
    git("mv", page, "src/lib/widgets/WidgetPanel.tsx");
    git("commit", "-q", "-m", "move");
    const names = (...flags: string[]) =>
      git("diff", "--name-only", ...flags, "HEAD~1", "HEAD")
        .split("\n")
        .filter(Boolean);
    assert.deepEqual(names("-M"), ["src/lib/widgets/WidgetPanel.tsx"]);
    assert.equal(touchesE2eSurface(names("-M")), false);
    assert.deepEqual(names("--no-renames"), [page, "src/lib/widgets/WidgetPanel.tsx"]);
    assert.equal(touchesE2eSurface(names("--no-renames")), true);
  } finally {
    fs.rmSync(cwd, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

// Only ci.yml has the E2E job. quality.yml's classify step prints the line as well (same
// script) and exposes no output for it: its admission profile has no condition that reads it.
test("workflow ci.yml: changes job exposes outputs.e2eSurface and the push literal is true", () => {
  const src = fs.readFileSync(path.join(REPO_ROOT, ".github", "workflows", "ci.yml"), "utf8");
  assert.match(src, /^ {6}e2eSurface: \$\{\{ steps\.classify\.outputs\.e2eSurface \}\}$/m);
  assert.ok(src.includes('echo "e2eSurface=true"'), "non-PR events run the whole matrix");
});
