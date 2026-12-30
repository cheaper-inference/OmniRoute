import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";

import {
  APP_STAGING_ALLOWED_EXACT_PATHS,
  APP_STAGING_ALLOWED_PATH_PREFIXES,
  PACK_ARTIFACT_ALLOWED_EXACT_PATHS,
  PACK_ARTIFACT_ALLOWED_PATH_PREFIXES,
  PACK_ARTIFACT_REQUIRED_PATHS,
  findDuplicatedLocaleCatalogChunks,
  findMissingArtifactPaths,
  localeCatalogChunkLocale,
  findUnexpectedArtifactPaths,
  normalizeArtifactPath,
  parseJsonArrayOutput,
  parseJsonValuesOutput,
} from "../../scripts/build/pack-artifact-policy.ts";

test("artifact path policy arrays contain no duplicate entries", () => {
  const policies = {
    APP_STAGING_ALLOWED_EXACT_PATHS,
    APP_STAGING_ALLOWED_PATH_PREFIXES,
    PACK_ARTIFACT_ALLOWED_EXACT_PATHS,
    PACK_ARTIFACT_ALLOWED_PATH_PREFIXES,
    PACK_ARTIFACT_REQUIRED_PATHS,
  };

  for (const [name, paths] of Object.entries(policies)) {
    const duplicates = [...new Set(paths.filter((entry, index) => paths.indexOf(entry) !== index))];
    assert.deepEqual(duplicates, [], `${name} contains duplicate paths: ${duplicates.join(", ")}`);
  }
});

test("normalizeArtifactPath normalizes slashes and leading relative markers", () => {
  assert.equal(
    normalizeArtifactPath("./app\\scripts\\ad-hoc\\test.js"),
    "app/scripts/ad-hoc/test.js"
  );
});

test("OTLP request-header helper is required in the published source manifest", () => {
  const helper = "src/lib/logExport/destinations/otlpRequestHeaders.ts";
  assert.ok(PACK_ARTIFACT_REQUIRED_PATHS.includes(helper));
  assert.ok(existsSync(new URL(`../../${helper}`, import.meta.url)));
  const pkg = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8"));
  assert.ok(pkg.files.includes("src/lib/"));
});

test("parseJsonArrayOutput extracts the first valid array from mixed command output", () => {
  const output = [
    "notice [not-json]",
    '[{"path":"src/[literal].ts","files":[["nested"]]}]',
    "notice [second-array]",
  ].join("\n");
  assert.deepEqual(parseJsonArrayOutput(output), [
    { path: "src/[literal].ts", files: [["nested"]] },
  ]);
});

test("parseJsonArrayOutput can skip valid arrays that are not the target payload", () => {
  const output = `[]
[{"filename":"omniroute.tgz","files":[{"path":"src/index.ts"}]}]`;
  assert.deepEqual(
    parseJsonArrayOutput(output, (candidate) =>
      candidate.some(
        (entry) =>
          typeof entry === "object" &&
          entry !== null &&
          Array.isArray((entry as { files?: unknown }).files)
      )
    ),
    [{ filename: "omniroute.tgz", files: [{ path: "src/index.ts" }] }]
  );
});

test("parseJsonValuesOutput extracts object reports as well as arrays", () => {
  assert.deepEqual(parseJsonValuesOutput('notice\n{"files":[{"path":"src/index.ts"}]}'), [
    { files: [{ path: "src/index.ts" }] },
  ]);
});

test("findUnexpectedArtifactPaths flags staged app files outside the allowlist", () => {
  const unexpectedPaths = findUnexpectedArtifactPaths(
    [
      "open-sse/services/compression/engines/rtk/filters/generic-output.json",
      "open-sse/services/compression/rules/en/filler.json",
      "package-lock.json",
      "scripts/dev/sync-env.mjs",
      "server.js",
    ],
    {
      exactPaths: APP_STAGING_ALLOWED_EXACT_PATHS,
      prefixPaths: APP_STAGING_ALLOWED_PATH_PREFIXES,
    }
  );

  assert.deepEqual(unexpectedPaths, ["package-lock.json"]);
});

test("findUnexpectedArtifactPaths flags app pack files outside the allowlist", () => {
  const unexpectedPaths = findUnexpectedArtifactPaths(
    [
      "dist/open-sse/services/compression/engines/rtk/filters/generic-output.json",
      "dist/open-sse/services/compression/rules/en/filler.json",
      "dist/server.js",
      "dist/scripts/dev/sync-env.mjs",
      "dist/scripts/build/prepublish.mjs",
      "docs/extra.md",
    ],
    {
      exactPaths: PACK_ARTIFACT_ALLOWED_EXACT_PATHS,
      prefixPaths: PACK_ARTIFACT_ALLOWED_PATH_PREFIXES,
    }
  );

  assert.deepEqual(unexpectedPaths, ["dist/scripts/build/prepublish.mjs", "docs/extra.md"]);
});

test("findUnexpectedArtifactPaths flags node_modules even inside an allowed prefix", () => {
  // Regression guard: the allowlist grants the whole `@omniroute/opencode-provider/`
  // prefix, which used to authorize a nested node_modules inside it — 79 MB of
  // devDependencies (80% of the tarball) whenever the publish ran from a machine
  // that had installed inside that subpackage. package.json `files[]` excludes it
  // at the source; this asserts the gate FAILS instead of allowing a regression.
  const unexpectedPaths = findUnexpectedArtifactPaths(
    [
      "@omniroute/opencode-provider/node_modules/tsup/package.json",
      "@omniroute/opencode-provider/node_modules/esbuild/lib/main.js",
      "@omniroute/opencode-provider/dist/index.js",
      "@omniroute/opencode-provider/package.json",
    ],
    {
      exactPaths: [],
      prefixPaths: ["@omniroute/opencode-provider/"],
    }
  );

  assert.deepEqual(unexpectedPaths, [
    "@omniroute/opencode-provider/node_modules/esbuild/lib/main.js",
    "@omniroute/opencode-provider/node_modules/tsup/package.json",
  ]);
});

test("staging mode (neverAllowedSegments: []) keeps runtime node_modules under allowed prefixes (#11317)", () => {
  // #9985/#11300-class regression: the app-STAGING prune reused the npm-pack
  // never-allowed "node_modules" segment, deleting the standalone server's
  // runtime deps — Turbopack-hashed sql.js (sql-wasm.wasm!) and transformers
  // ort-wasm — so every packaged boot 500'd on all DB-backed routes while
  // /api/monitoring/health stayed green. Staging allowlist prefixes are the
  // runtime contract; the node_modules segment ban is a PUBLISH-tarball rule.
  const unexpectedPaths = findUnexpectedArtifactPaths(
    [
      ".build/next/node_modules/sql.js-59d66b30daa0a8d2/dist/sql-wasm.wasm",
      ".build/next/node_modules/@huggingface/transformers-31f28a0eb9b916d1/dist/transformers.js",
      ".build/next/node_modules/@huggingface/transformers-31f28a0eb9b916d1/node_modules/tsup/package.json",
      "node_modules/sql.js/dist/sql-wasm.wasm",
      "package-lock.json",
    ],
    {
      exactPaths: APP_STAGING_ALLOWED_EXACT_PATHS,
      prefixPaths: APP_STAGING_ALLOWED_PATH_PREFIXES,
      neverAllowedSegments: [],
    }
  );

  assert.deepEqual(unexpectedPaths, ["package-lock.json"]);
});

test("default pack mode still rejects node_modules under .build/next (tarball guard intact)", () => {
  const unexpectedPaths = findUnexpectedArtifactPaths(
    [".build/next/node_modules/sql.js-59d66b30daa0a8d2/dist/sql-wasm.wasm"],
    {
      exactPaths: PACK_ARTIFACT_ALLOWED_EXACT_PATHS,
      prefixPaths: PACK_ARTIFACT_ALLOWED_PATH_PREFIXES,
    }
  );

  assert.deepEqual(unexpectedPaths, [
    ".build/next/node_modules/sql.js-59d66b30daa0a8d2/dist/sql-wasm.wasm",
  ]);
});

test("package.json files[] excludes nested node_modules from the published package", () => {
  // The gate above is defence-in-depth; this pins the actual fix. Without the
  // node_modules negation, a nested install inside @omniroute/* ships its
  // devDependencies — the 2026 regression this guard pins.
  //
  // Directory-only form on purpose: npm 12 (npm-packlist 11) expands every `files[]`
  // entry with globSync and turns each match into one literal ignore rule (one per
  // file, two per directory), so the historical `!**/node_modules/**` produced
  // 201,034 matches / 220,151 rules on the v3.8.54 tree — over eight minutes for
  // `npm pack --dry-run` (506 s measured), against 104 s on npm 11.
  // `!**/node_modules` matches the 236 node_modules directories themselves (472
  // rules) and each directory match re-ignores its whole subtree. The file list is
  // identical on a fixture covering dist/node_modules and @omniroute/*/node_modules
  // under npm 11 and npm 12.
  const files: string[] = JSON.parse(
    readFileSync(new URL("../../package.json", import.meta.url), "utf8")
  ).files;

  assert.ok(
    files.includes("!**/node_modules"),
    'package.json "files" must keep the "!**/node_modules" negation — without it, ' +
      "a nested install inside @omniroute/* ships ~79 MB of devDependencies."
  );
  assert.ok(
    !files.includes("!**/node_modules/**"),
    'use the directory-only "!**/node_modules": the "/**" form expands to one ignore ' +
      "rule per matched file under npm-packlist 11 (201,034 matches / 220,151 rules measured)"
  );
});

test("package.json files[] scopes test negations to the published roots", () => {
  // Same npm 12 expansion as the node_modules entry above: the historical tree-wide
  // test negations produced 10,559 literal rules on the v3.8.54 tree. The scoped forms
  // match 216 rules (186 files + 15 `__tests__` directories) and leave `tests/` and
  // `node_modules` out of the walk; the 131 co-located `.test.ts(x)` files and the 54
  // `__tests__` entries that can actually ship are a subset (the rest sit under `src/app`,
  // which `files[]` never publishes).
  const files: string[] = JSON.parse(
    readFileSync(new URL("../../package.json", import.meta.url), "utf8")
  ).files;

  const globals = files.filter(
    (entry) => entry === "!**/__tests__/**" || /^!\*\*\/\*\.(?:test|spec)\./.test(entry)
  );
  assert.deepEqual(
    globals,
    [],
    "tree-wide test negations expand to one ignore rule per matched file under npm 12; " +
      "scope them to the roots that package.json actually ships"
  );

  for (const entry of [
    "!src/**/__tests__",
    "!src/**/*.test.ts",
    "!src/**/*.test.tsx",
    "!open-sse/**/__tests__",
    "!open-sse/**/*.test.ts",
    "!@omniroute/**/*.test.ts",
  ]) {
    assert.ok(files.includes(entry), `package.json "files" must keep ${entry}`);
  }
});

test("build-next-isolated sibling imports are allowed in the published package", () => {
  const buildDependencies = [
    "scripts/build/assembleStandalone.mjs",
    "scripts/build/backendOnlyPages.mjs",
    "scripts/build/build-tproxy-native.mjs",
    "scripts/i18n/generate-global-error-messages.mjs",
  ];

  const unexpectedPaths = findUnexpectedArtifactPaths(buildDependencies, {
    exactPaths: PACK_ARTIFACT_ALLOWED_EXACT_PATHS,
    prefixPaths: PACK_ARTIFACT_ALLOWED_PATH_PREFIXES,
  });

  assert.deepEqual(unexpectedPaths, []);

  assert.deepEqual(
    findUnexpectedArtifactPaths(["scripts/i18n/private-catalog.mjs"], {
      exactPaths: PACK_ARTIFACT_ALLOWED_EXACT_PATHS,
      prefixPaths: PACK_ARTIFACT_ALLOWED_PATH_PREFIXES,
    }),
    ["scripts/i18n/private-catalog.mjs"]
  );
});

test("webdav-handler.mjs is allowed in staging dist/ (server-ws.mjs dependency, missed in 3.8.22 build)", () => {
  const unexpectedPaths = findUnexpectedArtifactPaths(["webdav-handler.mjs"], {
    exactPaths: APP_STAGING_ALLOWED_EXACT_PATHS,
    prefixPaths: APP_STAGING_ALLOWED_PATH_PREFIXES,
  });
  assert.deepEqual(unexpectedPaths, []);
});

test("tls-options.mjs is allowed in staging dist/ (server-ws.mjs dependency, missed in 3.8.41 build — #5452)", () => {
  const unexpectedPaths = findUnexpectedArtifactPaths(["tls-options.mjs"], {
    exactPaths: APP_STAGING_ALLOWED_EXACT_PATHS,
    prefixPaths: APP_STAGING_ALLOWED_PATH_PREFIXES,
  });
  assert.deepEqual(unexpectedPaths, []);
});

test("call-log artifact worker is kept and required in packaged runtimes", () => {
  const workerPath = "src/lib/usage/callLogArtifactWorker.js";
  assert.ok(APP_STAGING_ALLOWED_EXACT_PATHS.includes(workerPath));
  assert.ok(PACK_ARTIFACT_REQUIRED_PATHS.includes(`dist/${workerPath}`));
});

test("db ESM worker scope survives staging prune and ships in the tarball", () => {
  // readQueryWorker.js / healthCheckWorker.js are --format=esm bundles under a
  // CommonJS standalone root; without this scoped package.json Node loads them as CJS.
  const staged = [
    "src/lib/db/healthCheckWorker.js",
    "src/lib/db/readQueryWorker.js",
    "src/lib/db/exportCopyWorker.js",
    "src/lib/db/package.json",
  ];
  assert.deepEqual(
    findUnexpectedArtifactPaths(staged, {
      exactPaths: APP_STAGING_ALLOWED_EXACT_PATHS,
      prefixPaths: APP_STAGING_ALLOWED_PATH_PREFIXES,
      neverAllowedSegments: [],
    }),
    []
  );
  for (const workerPath of staged) {
    assert.ok(PACK_ARTIFACT_REQUIRED_PATHS.includes(`dist/${workerPath}`), workerPath);
  }
});

test("dist/tls-options.mjs is a required tarball path (regression guard for #5452)", () => {
  const missingPaths = findMissingArtifactPaths([], PACK_ARTIFACT_REQUIRED_PATHS);
  assert.ok(
    missingPaths.includes("dist/tls-options.mjs"),
    "dist/tls-options.mjs must be enforced by the pack-artifact gate"
  );
});

test("setupPolyfill.ts is allowed in the tarball (bin/omniroute.mjs imports it at startup)", () => {
  const unexpectedPaths = findUnexpectedArtifactPaths(["open-sse/utils/setupPolyfill.ts"], {
    exactPaths: PACK_ARTIFACT_ALLOWED_EXACT_PATHS,
    prefixPaths: PACK_ARTIFACT_ALLOWED_PATH_PREFIXES,
  });

  assert.deepEqual(unexpectedPaths, []);
});

test("config/i18n.json ships in the tarball: allowed, required, and in package.json files[]", () => {
  // Locale source of truth read at runtime by bin/cli/i18n.mjs (OMNIROUTE_LANG alias
  // resolution, e.g. uk → uk-UA / fil → phi) and bin/cli/commands/config.mjs
  // (`config lang list`). package.json "files" never shipped config/, so the published
  // CLI silently fell back to en for every alias — pin all three layers so the file can
  // never drop out of the tarball again.
  const configPath = "config/i18n.json";

  const unexpectedPaths = findUnexpectedArtifactPaths([configPath], {
    exactPaths: PACK_ARTIFACT_ALLOWED_EXACT_PATHS,
    prefixPaths: PACK_ARTIFACT_ALLOWED_PATH_PREFIXES,
  });
  assert.deepEqual(unexpectedPaths, [], `${configPath} must be allowed in the tarball`);

  assert.ok(
    PACK_ARTIFACT_REQUIRED_PATHS.includes(configPath),
    `${configPath} must be a required tarball path (check:pack-artifact regression guard)`
  );

  const files: string[] = JSON.parse(
    readFileSync(new URL("../../package.json", import.meta.url), "utf8")
  ).files;
  assert.ok(files.includes(configPath), `package.json "files" must list ${configPath}`);
});

test("CLI runtime manifest ships without allowing arbitrary config files", () => {
  const manifestPath = "config/cli-tools-manifest.json";
  const unrelatedConfigPaths = ["config/private.json", "config/cli-tools-manifest.json.bak"];
  assert.deepEqual(
    findUnexpectedArtifactPaths([manifestPath, ...unrelatedConfigPaths], {
      exactPaths: PACK_ARTIFACT_ALLOWED_EXACT_PATHS,
      prefixPaths: PACK_ARTIFACT_ALLOWED_PATH_PREFIXES,
    }),
    unrelatedConfigPaths.toSorted()
  );
  assert.ok(PACK_ARTIFACT_REQUIRED_PATHS.includes(manifestPath));
  assert.deepEqual(
    findMissingArtifactPaths(
      PACK_ARTIFACT_REQUIRED_PATHS.filter((entry) => entry !== manifestPath),
      PACK_ARTIFACT_REQUIRED_PATHS
    ),
    [manifestPath]
  );
  const files: string[] = JSON.parse(
    readFileSync(new URL("../../package.json", import.meta.url), "utf8")
  ).files;
  assert.ok(files.includes(manifestPath));
});

test("findMissingArtifactPaths flags missing root runtime files in the tarball", () => {
  const missingPaths = findMissingArtifactPaths(
    [
      "dist/server.js",
      "bin/omniroute.mjs",
      "package.json",
      "scripts/build/postinstall.mjs",
      "scripts/build/postinstallSupport.mjs",
    ],
    PACK_ARTIFACT_REQUIRED_PATHS
  );

  // findMissingArtifactPaths returns the missing required paths sorted
  // alphabetically (bin/ < dist/ < scripts/ < src/), minus the paths present
  // above (dist/server.js, bin/omniroute.mjs, package.json, the postinstall scripts).
  assert.deepEqual(missingPaths, [
    "bin/aliasResolver.mjs",
    "bin/aliasResolverHook.mjs",
    "bin/cli/data-dir.mjs",
    "bin/cli/launch-env.mjs",
    "bin/cli/npm-exec.mjs",
    "bin/cli/privateDataDir.mjs",
    "bin/cli/program.mjs",
    "bin/cli/runtime/nativeDeps.mjs",
    "bin/cli/runtime/sqliteRuntime.mjs",
    "bin/cli/utils/ensureAndroidCacheDir.mjs",
    "bin/cli/utils/formatCliError.mjs",
    "bin/cli/utils/parseEnvValue.mjs",
    "bin/cli/utils/stdoutIsData.mjs",
    "bin/cli/utils/storageKeyProvision.mjs",
    "bin/cli/utils/untrustedCwdEnv.mjs",
    "bin/cli/utils/versionFastPath.mjs",
    "bin/cli/utils/volatileEnvPath.mjs",
    "bin/mcp-server.mjs",
    "bin/mcpStdioConsoleGuard.mjs",
    "bin/nodeRuntimeSupport.mjs",
    "bin/os-user-info-fallback.mjs",
    "config/cli-tools-manifest.json",
    "config/i18n.json",
    "config/release/wreq-js-native-manifest.json",
    "config/release/wreq-js-rust-license-inventory.json",
    "config/release/wreq-js-rust-notices.md",
    "dist/codex-agent-control-ws.mjs",
    "dist/h2c-upgrade-guard.cjs",
    "dist/head-response-guard.cjs",
    "dist/http-method-guard.cjs",
    // #13636/#14064: server-ws.mjs crash guard, enforced by the closure suites.
    "dist/httpClientAbortGuard.mjs",
    "dist/main-server-timeouts.mjs",
    "dist/open-sse/services/compression/engines/rtk/filters/generic-output.json",
    "dist/open-sse/services/compression/rules/en/filler.json",
    "dist/open-sse/vendor/codex-chatgpt-web/adapters/chatgpt-web/mcp-server.js",
    "dist/peer-stamp.mjs",
    "dist/responses-pii.bundle.mjs",
    "dist/responses-pii.mjs",
    "dist/responses-ws-proxy.mjs",
    "dist/server-ws.mjs",
    "dist/src/lib/db/cleanup/package.json",
    "dist/src/lib/db/cleanup/vacuumSnapshotWorker.js",
    "dist/src/lib/db/exportCopyWorker.js",
    "dist/src/lib/db/healthCheckWorker.js",
    "dist/src/lib/db/package.json",
    "dist/src/lib/db/readQueryWorker.js",
    "dist/src/lib/logExport/exportChild.js",
    "dist/src/lib/logExport/package.json",
    "dist/src/lib/usage/callLogArtifactWorker.js",
    "dist/systemd-notify.mjs",
    "dist/tls-options.mjs",
    "dist/webdav-handler.mjs",
    "scripts/build/colocateOptionals.mjs",
    "scripts/build/fixPlaywrightAndroid.mjs",
    "scripts/build/native-binary-compat.mjs",
    "scripts/build/runtime-env.mjs",
    "scripts/build/sqliteRebuildPlan.mjs",
    "scripts/build/uninstall.mjs",
    "scripts/build/wreqJsNative.mjs",
    "scripts/packs/optionalPackInstaller.mjs",
    "scripts/packs/optionalPackManifest.mjs",
    "src/lib/logExport/destinations/otlpRequestHeaders.ts",
    "src/shared/utils/nodeRuntimeSupport.ts",
  ]);
});

test("every shipped @omniroute workspace package is covered by an artifact prefix", () => {
  const packageJson = JSON.parse(readFileSync("package.json", "utf8")) as { files: string[] };
  assert.ok(packageJson.files.includes("@omniroute/"));

  const workspacePackages = readdirSync("@omniroute", { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(`@omniroute/${entry.name}/package.json`))
    .map((entry) => `@omniroute/${entry.name}/`);

  assert.ok(workspacePackages.includes("@omniroute/opencode-plugin-v2/"));
  const uncovered = workspacePackages.filter(
    (prefix) => !PACK_ARTIFACT_ALLOWED_PATH_PREFIXES.includes(prefix)
  );
  assert.deepEqual(uncovered, []);
});

// #20439: npm 3.8.54 carried every full locale catalog twice — once per Turbopack server
// chunking context (pages under chunks/ssr/, the /authorize route handler under chunks/).
test("findDuplicatedLocaleCatalogChunks flags a locale catalog bundled into two server chunks", () => {
  const server = "dist/.build/next/server/chunks";
  const npm3854 = [
    `${server}/ssr/src_i18n_messages_my_json_[json]_cjs_1ap5wabmv6a_s._.js`,
    `${server}/src_i18n_messages_my_json_[json]_cjs_0bhhk0zicqmb6._.js`,
    `${server}/ssr/src_i18n_messages_pt-BR_json_[json]_cjs_0aaa._.js`,
    `${server}/src_i18n_messages_pt-BR_json_[json]_cjs_0bbb._.js`,
    `${server}/ssr/src_i18n_messages_zh-CN_json_[json]_cjs_0ccc._.js`,
    // The import()-context map chunk is not a catalog.
    `${server}/ssr/src_i18n_messages_05i1c2n_vi448._.js`,
    `${server}/ssr/src_i18n_global-error-messages_my_json_0ddd._.js`,
  ];
  assert.equal(localeCatalogChunkLocale(npm3854[0]), "my");
  assert.equal(localeCatalogChunkLocale(npm3854[3]), "pt-BR");
  assert.equal(localeCatalogChunkLocale(npm3854[5]), null);
  assert.equal(localeCatalogChunkLocale(npm3854[6]), null);
  assert.deepEqual(findDuplicatedLocaleCatalogChunks(npm3854), [
    `${server}/src_i18n_messages_my_json_[json]_cjs_0bhhk0zicqmb6._.js`,
    `${server}/src_i18n_messages_pt-BR_json_[json]_cjs_0bbb._.js`,
    `${server}/ssr/src_i18n_messages_my_json_[json]_cjs_1ap5wabmv6a_s._.js`,
    `${server}/ssr/src_i18n_messages_pt-BR_json_[json]_cjs_0aaa._.js`,
  ]);
  assert.deepEqual(
    findDuplicatedLocaleCatalogChunks(npm3854.filter((path) => path.includes("/ssr/"))),
    []
  );
});
