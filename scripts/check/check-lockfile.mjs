#!/usr/bin/env node
// scripts/check/check-lockfile.mjs
// Gate de política de lockfile (CLAUDE.md — extensão Hard Rule #1).
//
// Objetivo: detectar supply-chain poisoning no package-lock.json antes que código
// malicioso entre no repo. Verifica:
//   --validate-https       → toda URL "resolved" deve usar HTTPS (bloqueia http://)
//   --validate-integrity-strict → todo pacote do registry deve ter hash sha512 completo
//   --validate-package-names → a URL "resolved" tem de ser do próprio pacote
//   --allowed-hosts npm    → apenas registry.npmjs.org é host permitido
//   npm ls --workspaces    → entradas do lockfile satisfazem cada workspace
//
// Complementa check-deps (Fase 2 / allowlist de nomes): aquele garante que só
// nomes aprovados entram; este garante que os pacotes instalados vieram do registry
// legítimo com integridade verificável.
//
// Referência: PLANO-QUALITY-GATES-FASE7.md, Task 7.7.
// Tool: lockfile-lint v5 (node_modules/.bin/lockfile-lint).

import { execFileSync } from "node:child_process";
import path from "node:path";
import fs from "node:fs";

import { isMainModule } from "../lib/is-main-module.mjs";
import { AUDIT_SCOPES } from "../quality/audit-dependencies.mjs";

const ROOT = process.cwd();

/**
 * Every lockfile the policy applies to: the root and each sub-package that installs from
 * its own lock (#21014). Shares its scopes with `audit:deps`, and the unit test fails when
 * a tracked package-lock.json is missing from the list.
 */
export const LOCKFILES = AUDIT_SCOPES.map((scope) => path.posix.join(scope, "package-lock.json"));

/**
 * Returns the canonical lockfile-lint configuration used by this gate.
 * Exporting this object makes the policy auditable and unit-testable without
 * spawning a child process.
 *
 * @param {string} [lockfile] path relative to the repository root
 * @returns {{
 *   lockfilePath: string,
 *   type: string,
 *   validateHttps: boolean,
 *   validateIntegrity: boolean,
 *   validatePackageNames: boolean,
 *   allowedPackageNameAliases?: string[],
 *   allowedHosts: string[],
 * }}
 */
export function getLockfileLintConfig(lockfile = "package-lock.json") {
  return {
    lockfilePath: path.join(ROOT, lockfile),
    type: "npm",
    validateHttps: true,
    validateIntegrity: true,
    validatePackageNames: true,
    // `<name>:<package>` of an intentional npm: alias. typescript-7 is the native compiler next to
    // TypeScript 6 (#23239); tests/unit/build/typescript-toolchain.test.ts pins its exact target.
    allowedPackageNameAliases: ["typescript-7:typescript"],
    // Only the official npm registry is permitted.
    // registry.npmjs.org resolves to the "npm" shorthand in lockfile-lint.
    // If the project ever adopts a scoped/private registry, add its hostname here
    // and document the justification.
    allowedHosts: ["npm"],
  };
}

/**
 * Builds the argv array to pass to the lockfile-lint binary, derived from
 * the config returned by getLockfileLintConfig().
 *
 * @param {ReturnType<typeof getLockfileLintConfig>} cfg
 * @returns {string[]}
 */
export function buildLockfileLintArgs(cfg) {
  const args = ["--path", cfg.lockfilePath, "--type", cfg.type];
  if (cfg.validateHttps) args.push("--validate-https");
  if (cfg.validateIntegrity) args.push("--validate-integrity-strict");
  if (cfg.validatePackageNames) args.push("--validate-package-names");
  if (cfg.allowedPackageNameAliases?.length) {
    args.push("--allowed-package-name-aliases", ...cfg.allowedPackageNameAliases);
  }
  if (cfg.allowedHosts.length) {
    args.push("--allowed-hosts", ...cfg.allowedHosts);
  }
  return args;
}

/**
 * Returns the addresses of allowed aliases that are not the one of their package. lockfile-lint
 * skips the name check of an alias completely, so it accepts any package behind it.
 *
 * @param {ReturnType<typeof getLockfileLintConfig>} cfg
 * @returns {string[]}
 */
export function findWrongAliasTargets(cfg) {
  const { packages = {} } = JSON.parse(fs.readFileSync(cfg.lockfilePath, "utf8"));
  const targets = new Map((cfg.allowedPackageNameAliases ?? []).map((pair) => pair.split(":")));
  return Object.entries(packages).flatMap(([location, { resolved, version }]) => {
    const name = location.split("node_modules/").at(-1);
    const target = targets.get(name);
    const expected = `https://registry.npmjs.org/${target}/-/${target}-${version}.tgz`;
    return !target || resolved === expected
      ? []
      : [`${location}: the alias must resolve to ${target}, not to ${resolved}`];
  });
}

/**
 * Runs lockfile-lint on each lockfile. A failure does not stop the loop, so one run
 * reports every lockfile that breaks the policy.
 *
 * @param {{ bin: string, execFile?: typeof execFileSync }} options
 * @returns {{ lockfile: string, ok: boolean, output: string }[]}
 */
export function lintLockfiles({ bin, execFile = execFileSync }) {
  return LOCKFILES.map((lockfile) => {
    const config = getLockfileLintConfig(lockfile);
    const args = buildLockfileLintArgs(config);
    try {
      const output = execFile(bin, args, {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
      }).trim();
      // lockfile-lint reads --path as a glob and exits 0 in silence when nothing matches.
      if (!output) return { lockfile, ok: false, output: "lockfile-lint matched no file" };
      const wrongAliases = findWrongAliasTargets(config);
      if (wrongAliases.length) return { lockfile, ok: false, output: wrongAliases.join("\n") };
      return { lockfile, ok: true, output };
    } catch (err) {
      const output = [err.stdout, err.stderr].filter(Boolean).join("\n").trim();
      return { lockfile, ok: false, output: output || err.message };
    }
  });
}

/**
 * Returns the cross-platform npm command that verifies direct workspace
 * dependencies from package-lock.json, independent of the installed tree.
 *
 * @param {NodeJS.Platform} [platform]
 * @param {string | undefined} [comSpec]
 * @returns {{ command: string, args: string[] }}
 */
export function getWorkspaceDependencyCheckCommand(
  platform = process.platform,
  comSpec = process.env.ComSpec
) {
  const npmArgs = ["ls", "--workspaces", "--depth=0", "--package-lock-only"];
  if (platform === "win32") {
    return {
      command: comSpec || "cmd.exe",
      args: ["/d", "/s", "/c", "npm.cmd", ...npmArgs],
    };
  }

  return {
    command: "npm",
    args: npmArgs,
  };
}

/**
 * Executes the workspace dependency consistency check while keeping the process
 * boundary injectable for deterministic success and failure tests.
 *
 * @param {{
 *   platform?: NodeJS.Platform,
 *   comSpec?: string,
 *   execFile?: typeof execFileSync,
 * }} [options]
 * @returns {{ ok: true } | { ok: false, stdout: string, stderr: string }}
 */
export function runWorkspaceDependencyCheck(options = {}) {
  const {
    platform = process.platform,
    comSpec = process.env.ComSpec,
    execFile = execFileSync,
  } = options;
  const workspaceCheck = getWorkspaceDependencyCheckCommand(platform, comSpec);

  try {
    execFile(workspaceCheck.command, workspaceCheck.args, {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      stdout: err.stdout ?? "",
      stderr: err.stderr ?? "",
    };
  }
}

function main() {
  const missing = LOCKFILES.filter((lockfile) => !fs.existsSync(path.join(ROOT, lockfile)));
  if (missing.length) {
    console.error(
      `[check-lockfile] FAIL — lockfile not found: ${missing.join(", ")}\n` +
        "  → Run `npm install` in that package to generate package-lock.json"
    );
    process.exit(1);
  }

  const bin = path.join(ROOT, "node_modules", ".bin", "lockfile-lint");
  if (!fs.existsSync(bin)) {
    console.error(
      `[check-lockfile] FAIL — lockfile-lint binary not found at:\n  ${bin}\n` +
        "  → Run `npm install` to install dev dependencies"
    );
    process.exit(1);
  }

  const results = lintLockfiles({ bin });
  for (const { lockfile, ok, output } of results) {
    // lockfile-lint outputs a green ✔ message on success
    if (ok) console.log(`[check-lockfile] OK — ${lockfile}: ${output}`);
    else console.error(`[check-lockfile] FAIL — ${lockfile}: policy violations:\n${output}`);
  }
  if (results.some((result) => !result.ok)) {
    console.error(
      "\n  Possible causes:\n" +
        "  • A package was resolved from a non-HTTPS URL (http:// poisoning attempt)\n" +
        "  • A package is missing its integrity hash (tampered or legacy entry)\n" +
        "  • A package resolves to the address of another package. An intentional npm: alias\n" +
        "    has to be listed in getLockfileLintConfig().allowedPackageNameAliases\n" +
        "  • A package was resolved from a host other than registry.npmjs.org\n" +
        "    If a scoped/private registry is intentionally used, add its hostname\n" +
        "    to getLockfileLintConfig().allowedHosts in scripts/check/check-lockfile.mjs"
    );
    process.exit(1);
  }

  const workspaceResult = runWorkspaceDependencyCheck();
  if (workspaceResult.ok) {
    console.log("[check-lockfile] OK — workspace lock entries match their manifests");
  } else {
    console.error("[check-lockfile] FAIL — workspace lock entries are inconsistent:");
    if (workspaceResult.stdout) console.error(workspaceResult.stdout);
    if (workspaceResult.stderr) console.error(workspaceResult.stderr);
    console.error("\n  → Regenerate the affected lock entries and verify with a clean `npm ci`");
    process.exit(1);
  }
}

if (isMainModule(import.meta.url)) main();
