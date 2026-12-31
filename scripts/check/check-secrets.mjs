#!/usr/bin/env node
// scripts/check/check-secrets.mjs
// Catraca de secret scanning via gitleaks (Task 7.18 — Fase 7).
//
// Complementa `check-public-creds.mjs` (Fase 6, cobre credenciais OAuth públicas
// conhecidas em 2 arquivos específicos): este gate pega a classe geral de secrets —
// `const API_KEY = "sk-…"` e tokens indevidamente incluídos nos arquivos.
//
// Saída (stdout):
//   secretFindings=N      — número de findings do gitleaks
//   secretFindings=SKIP reason=binary-absent   — gitleaks não está no PATH
//
// A varredura por diretório é ADVISORY. Passe --ratchet para tornar BLOQUEANTE:
// lê metrics.secretFindings.value de config/quality/quality-baseline.json, compara
// a contagem MEDIDA e SAI 1 SE — E SOMENTE SE — a medida for MAIOR que o baseline
// (regressão real, direction:down). Qualquer SKIP gracioso (binário ausente, nenhum
// dir de fonte) SAI 0 mesmo com --ratchet — falta de infraestrutura nunca bloqueia,
// só uma regressão medida bloqueia.
//
// Uso:
//   node scripts/check/check-secrets.mjs
//   node scripts/check/check-secrets.mjs --json     # imprime JSON com valores mascarados
//   node scripts/check/check-secrets.mjs --quiet    # suprime logs de diagnóstico
//   node scripts/check/check-secrets.mjs --ratchet   # falha (exit 1) numa regressão
//   node scripts/check/check-secrets.mjs --staged   # 1 para bloqueios, 2 para erro do scanner
//
// Env: CHECK_SECRETS_DIR_TIMEOUT_MS — limit per `gitleaks dir` run (default 240000). A run
// past the limit is retried once; a second timeout exits 2 (infrastructure timeout).

import fs from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import os from "node:os";
import path from "node:path";

import { isMainModule } from "../lib/is-main-module.mjs";

const ROOT = process.cwd();
const QUIET = process.argv.includes("--quiet");
const PRINT_JSON = process.argv.includes("--json");
const RATCHET = process.argv.includes("--ratchet");
const STAGED = process.argv.includes("--staged");
const GITLEAKS_CONFIG = path.join(ROOT, ".gitleaks.toml");
const BASELINE_PATH = path.join(ROOT, "config/quality/quality-baseline.json");

// The bounded CI scan covers source, deployment, configuration, docs and test
// directories. A full directory walk reads node_modules before applying path
// allowlists and has timed out in CI. The staged scan below covers the index
// across all paths.
export const SECRET_SCAN_DIRS = [
  "src",
  "open-sse",
  "bin",
  "electron",
  "scripts",
  "packages",
  "@omniroute",
  "deploy",
  "docker",
  ".github",
  "config",
  "contrib",
  "examples",
  "skills",
  "tests",
  "docs",
];

// Tracked files at the repository root are not a directory scan target (`.` would
// walk node_modules again). They are copied into a temporary directory and scanned
// there, so the report's File paths stay relative to the repository root.
export const ROOT_TRACKED_FILES_LOCATION = "root-tracked-files";

export const SECRET_SCAN_LOCATIONS = Object.freeze([
  ...SECRET_SCAN_DIRS,
  ROOT_TRACKED_FILES_LOCATION,
]);

/**
 * Lists tracked files whose path has no directory component (repository root).
 * Outside a Git checkout there is no index to read: warns and returns an empty list.
 * Inside one, a `git ls-files` failure throws, so the scan never passes with the root
 * files unread. `.git` is looked up on disk because git itself can be what fails (missing
 * binary, repository owned by another user); the scan runs from the repository root.
 *
 * @param {string} root
 * @returns {string[]}
 */
export function listTrackedRootFiles(root = ROOT) {
  const result = spawnSync("git", ["ls-files", "-z"], {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
  });
  if (result.status !== 0 || typeof result.stdout !== "string") {
    if (fs.existsSync(path.join(root, ".git"))) {
      const detail = result.error?.message ?? String(result.stderr ?? "").trim();
      throw new Error(detail.slice(0, 500) || `git exited with status ${result.status}`);
    }
    process.stderr.write(
      "[check-secrets] AVISO: fora de uma cópia do Git; varredura dos arquivos da raiz ignorada.\n"
    );
    return [];
  }
  return result.stdout
    .split("\0")
    .filter((file) => file && !file.includes("/") && !file.includes("\\"))
    .filter((file) => {
      try {
        return fs.statSync(path.join(root, file)).isFile();
      } catch {
        return false;
      }
    });
}

// Gitleaks can exit 1 for operational errors. Reserve a distinct code for findings.
const STAGED_FINDINGS_EXIT_CODE = 99;

// ---------------------------------------------------------------------------
// Pure parsing function (exported for tests)
// ---------------------------------------------------------------------------

/**
 * Conta findings no JSON emitido por `gitleaks detect --report-format json`.
 *
 * O gitleaks emite um array de findings (ou array vazio / null quando limpo):
 * [
 *   {
 *     Description: string,
 *     StartLine: number,
 *     EndLine: number,
 *     Match: string,       // valor mascarado ou trecho
 *     Secret: string,      // valor mascarado
 *     File: string,        // caminho relativo
 *     Commit: string,
 *     Entropy: number,
 *     Author: string,
 *     Email: string,
 *     Date: string,
 *     Tags: string[],
 *     RuleID: string,
 *     Fingerprint: string
 *   },
 *   ...
 * ]
 *
 * @param {Array|null} gitleaksJson - Array de findings do gitleaks (ou null)
 * @returns {{ findingCount: number, byRule: Record<string, number>, byFile: Record<string, number> }}
 */
export function parseGitleaksJson(gitleaksJson) {
  // null ou array vazio = nenhum finding
  if (gitleaksJson === null || (Array.isArray(gitleaksJson) && gitleaksJson.length === 0)) {
    return { findingCount: 0, byRule: {}, byFile: {} };
  }

  if (!Array.isArray(gitleaksJson)) {
    return { findingCount: 0, byRule: {}, byFile: {} };
  }

  let findingCount = 0;
  const byRule = {};
  const byFile = {};

  for (const finding of gitleaksJson) {
    if (!finding || typeof finding !== "object") continue;

    findingCount++;

    // Agrupar por RuleID (gitleaks usa PascalCase)
    const ruleId = finding.RuleID ?? finding.ruleId ?? "unknown";
    byRule[ruleId] = (byRule[ruleId] ?? 0) + 1;

    // Agrupar por arquivo
    const file = String(finding.File ?? finding.file ?? "unknown").replaceAll("\\", "/");
    byFile[file] = (byFile[file] ?? 0) + 1;
  }

  return { findingCount, byRule, byFile };
}

// ---------------------------------------------------------------------------
// Ratchet (direction:down) — exported for tests
// ---------------------------------------------------------------------------

/**
 * Avalia a contagem MEDIDA de secrets contra o baseline.
 * Direction: down (a contagem só pode CAIR — mais secrets = regressão).
 *
 * @param {number} current  - Contagem de findings medida agora.
 * @param {number} baseline - Contagem congelada em quality-baseline.json.
 * @returns {{ regressed: boolean, improved: boolean }}
 */
export function evaluateSecretsRatchet(current, baseline) {
  return {
    regressed: current > baseline,
    improved: current < baseline,
  };
}

/**
 * Lê metrics.secretFindings.value do quality-baseline.json.
 * Retorna null se o arquivo ou a métrica estiverem ausentes (sem baseline não há
 * ratchet possível — o caller trata como SKIP gracioso, exit 0).
 *
 * @param {string} baselinePath
 * @returns {number|null}
 */
export function readBaselineSecretsValue(baselinePath = BASELINE_PATH) {
  if (!fs.existsSync(baselinePath)) return null;
  let baselineJson;
  try {
    baselineJson = JSON.parse(fs.readFileSync(baselinePath, "utf8"));
  } catch {
    return null;
  }
  const metric = baselineJson?.metrics?.secretFindings;
  if (!metric || typeof metric.value !== "number") return null;
  return metric.value;
}

// ---------------------------------------------------------------------------
// Binary detection
// ---------------------------------------------------------------------------

/**
 * Detecta se o binário `gitleaks` está disponível no PATH.
 * Usa `which` (Unix) sem interpolação de shell — Hard Rule #13.
 *
 * @returns {string|null} Caminho para o binário, ou null se ausente.
 */
export function findGitleaks() {
  try {
    const result = spawnSync("which", ["gitleaks"], {
      encoding: "utf8",
      timeout: 5_000,
    });
    if (result.status === 0) {
      return result.stdout.trim();
    }
  } catch {
    // which não disponível
  }

  // Fallback: tentar executar diretamente para verificar ENOENT
  try {
    const result = spawnSync("gitleaks", ["version"], {
      encoding: "utf8",
      timeout: 5_000,
    });
    if (result.error?.code !== "ENOENT") return "gitleaks";
  } catch {
    // noop
  }

  return null;
}

// ---------------------------------------------------------------------------
// One directory scan, with a single retry on timeout (exported for tests)
// ---------------------------------------------------------------------------

// Wall-clock limit for one `gitleaks dir` run. Measured on the Fast Quality Gates job
// (quality.yml, 2026-11-29): every directory but config/ scans in under 7 s; config/ then also
// held the generated test impact map (~630 MB, gitignored, built earlier in the same job) and
// scanned in 83-84 s on a fast runner, ~126 s projected on the slowest runner seen (src/ 1.5x
// slower), past the old 90 s limit. The map is now written to .artifacts/, outside
// SECRET_SCAN_DIRS. 240 s leaves ~1.9x headroom over the old worst case, and two attempts
// (480 s) still fit inside the workflow's 10 min per-gate limit (GATE_TIMEOUT).
export const DEFAULT_DIR_TIMEOUT_MS = 240_000;

// Ceiling for the CHECK_SECRETS_DIR_TIMEOUT_MS override: two attempts at 600 s each already
// exceed the workflow's 10 min GATE_TIMEOUT, so a larger value would only hide a hung scan.
export const MAX_DIR_TIMEOUT_MS = 600_000;

/**
 * The per-directory limit: CHECK_SECRETS_DIR_TIMEOUT_MS when it is a positive integer
 * (milliseconds), capped at MAX_DIR_TIMEOUT_MS; DEFAULT_DIR_TIMEOUT_MS otherwise.
 *
 * @param {Record<string, string | undefined>} env
 * @returns {number}
 */
export function resolveDirTimeoutMs(env = process.env) {
  const value = Number(env.CHECK_SECRETS_DIR_TIMEOUT_MS);
  if (!Number.isInteger(value) || value <= 0) return DEFAULT_DIR_TIMEOUT_MS;
  return Math.min(value, MAX_DIR_TIMEOUT_MS);
}

/** True when execFileSync stopped the child because it ran past its `timeout`. */
export function isTimeoutError(err) {
  return err?.code === "ETIMEDOUT";
}

const formatSeconds = (ms) => `${Math.round(ms / 1000)} s`;

/**
 * Runs `gitleaks dir` on one directory. A run cut by the time limit is retried exactly once;
 * any other outcome (clean scan, findings, crash) is returned as is, without a retry.
 *
 * @returns {{ stdout?: string, err?: any }}
 */
export function runGitleaksDir(gitleaksBin, args, dir, timeoutMs, cwd = ROOT) {
  const attempt = () => {
    try {
      return {
        stdout: execFileSync(gitleaksBin, args, {
          cwd,
          encoding: "utf8",
          maxBuffer: 32 * 1024 * 1024,
          timeout: timeoutMs,
        }),
      };
    } catch (err) {
      return { err };
    }
  };
  const first = attempt();
  if (!isTimeoutError(first.err)) return first;
  process.stderr.write(
    `[check-secrets] gitleaks timed out on ${dir} after ${formatSeconds(timeoutMs)}; retrying once\n`
  );
  return attempt();
}

function reportInfraTimeout(dir, timeoutMs, err) {
  const summary =
    `gitleaks timed out twice on '${dir}' (limit ${formatSeconds(timeoutMs)} per attempt): ` +
    "infrastructure timeout, not a secret finding. The scan did not finish, so the gate fails closed.";
  process.stderr.write(`[check-secrets] ERRO ao executar gitleaks em '${dir}': ${err.message}\n`);
  process.stderr.write(`[check-secrets] infrastructure timeout: ${summary}\n`);
  if (process.env.GITHUB_ACTIONS === "true") {
    process.stdout.write(`::error title=check-secrets infrastructure timeout::${summary}\n`);
  }
}

// ---------------------------------------------------------------------------
// Directory scan targets
// ---------------------------------------------------------------------------

function gitleaksDirArgs(target) {
  const args = [
    "dir",
    target,
    "--redact=100",
    "--report-format",
    "json",
    "--report-path",
    "-", // output para stdout
    "--no-banner",
  ];
  if (fs.existsSync(GITLEAKS_CONFIG)) {
    args.push("--config", GITLEAKS_CONFIG);
  }
  return args;
}

function scanTargets(gitleaksBin, targets, dirTimeoutMs, gitleaksJson) {
  for (const target of targets) {
    const args = gitleaksDirArgs(target.path);
    const { stdout: scanStdout, err } = runGitleaksDir(
      gitleaksBin,
      args,
      target.label,
      dirTimeoutMs,
      target.cwd
    );
    let stdout = scanStdout ?? "";
    if (err) {
      // exit 1 com stdout = findings encontrados (comportamento esperado do gitleaks)
      stdout = err.stdout ? String(err.stdout) : "";
      const stderr = err.stderr ? String(err.stderr) : "";

      if (isTimeoutError(err)) {
        // Both attempts hit the limit: the scan never finished. Fail closed, as before,
        // and say it is an infrastructure timeout rather than a finding.
        reportInfraTimeout(target.label, dirTimeoutMs, err);
        return 2;
      } else if (err.status === 1 && stdout.trim()) {
        // Normal: gitleaks achou findings neste dir e saiu com exit 1
      } else if (!stdout.trim()) {
        process.stderr.write(
          `[check-secrets] ERRO ao executar gitleaks em '${target.label}': ${err.message}\n`
        );
        if (stderr) process.stderr.write(`[check-secrets] stderr: ${stderr.slice(0, 500)}\n`);
        return 2;
      }
    }

    if (!stdout.trim() || stdout.trim() === "null") {
      continue; // sem findings neste dir
    }
    let parsed;
    try {
      parsed = JSON.parse(stdout.trim());
    } catch (parseErr) {
      process.stderr.write(
        `[check-secrets] ERRO ao parsear JSON do gitleaks em '${target.label}': ${parseErr.message}\n`
      );
      process.stderr.write(
        `[check-secrets] stdout (primeiros 500 chars): ${stdout.slice(0, 500)}\n`
      );
      return 2;
    }
    if (Array.isArray(parsed)) {
      gitleaksJson.push(...parsed);
    }
  }
  return 0;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function main() {
  const gitleaksBin = findGitleaks();

  if (!gitleaksBin) {
    console.log("secretFindings=SKIP reason=binary-absent");
    if (STAGED || !QUIET) {
      process.stderr.write(
        "[check-secrets] AVISO: gitleaks não encontrado no PATH. Varredura de segredos ignorada.\n"
      );
    }
    process.exitCode = 0;
    return;
  }

  if (STAGED) {
    process.exitCode = runStagedScan(gitleaksBin);
    return;
  }

  // Resolver os diretórios de fonte que realmente existem (robusto se um sumir).
  const scanDirs = SECRET_SCAN_DIRS.filter((d) => fs.existsSync(path.join(ROOT, d)));
  let rootFiles;
  try {
    rootFiles = listTrackedRootFiles();
  } catch (listErr) {
    process.stderr.write(
      `[check-secrets] ERRO ao listar os arquivos rastreados da raiz (git ls-files): ${listErr.message}\n`
    );
    process.exitCode = 2;
    return;
  }

  const targets = scanDirs.map((dir) => ({ path: dir, label: dir, cwd: ROOT }));
  let rootScanDir = null;
  if (rootFiles.length > 0) {
    rootScanDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-secret-root-"));
    try {
      for (const file of rootFiles) {
        fs.copyFileSync(path.join(ROOT, file), path.join(rootScanDir, file));
      }
    } catch (copyErr) {
      fs.rmSync(rootScanDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
      process.stderr.write(
        `[check-secrets] ERRO ao preparar a varredura da raiz: ${copyErr.message}\n`
      );
      process.exitCode = 2;
      return;
    }
    targets.push({
      path: ".",
      label: ROOT_TRACKED_FILES_LOCATION,
      cwd: rootScanDir,
    });
  }

  if (targets.length === 0) {
    // Nenhum dir de fonte encontrado — nada a escanear (advisory, sai 0).
    console.log("secretFindings=0");
    if (!QUIET) {
      process.stderr.write("[check-secrets] Nenhum diretório de fonte encontrado para escanear.\n");
    }
    process.exitCode = 0;
    return;
  }

  if (!QUIET) {
    const descriptions = targets.map((target) =>
      target.label === ROOT_TRACKED_FILES_LOCATION
        ? `${target.label} (${rootFiles.length} arquivos)`
        : target.label
    );
    process.stderr.write(
      `[check-secrets] Rodando gitleaks dir <dir> --report-format json para: ${descriptions.join(", ")} ...\n`
    );
  }

  // `gitleaks dir` aceita UM ÚNICO path posicional (uso: `gitleaks dir [flags]
  // [path]`). Passar múltiplos paths faz o gitleaks ignorar os extras e cair para
  // escanear o CWD inteiro (`.`) — o que re-traz node_modules/docs/tests e o
  // timeout original. Por isso escaneamos CADA diretório de fonte em uma invocação
  // separada e concatenamos os findings.
  const gitleaksJson = [];
  const dirTimeoutMs = resolveDirTimeoutMs();
  let scanStatus = 0;
  try {
    scanStatus = scanTargets(gitleaksBin, targets, dirTimeoutMs, gitleaksJson);
  } finally {
    if (rootScanDir) {
      fs.rmSync(rootScanDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    }
  }
  if (scanStatus !== 0) {
    process.exitCode = scanStatus;
    return;
  }

  if (PRINT_JSON) {
    process.stdout.write(JSON.stringify(gitleaksJson, null, 2) + "\n");
    return;
  }

  const { findingCount, byRule, byFile } = parseGitleaksJson(gitleaksJson);

  // Emitir em formato KEY=VALUE para o coletor de métricas (collect-metrics.mjs)
  console.log(`secretFindings=${findingCount}`);

  if (!QUIET) {
    if (findingCount > 0) {
      const topRules = Object.entries(byRule)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
        .map(([r, n]) => `${r}(${n})`)
        .join(", ");
      process.stderr.write(`[check-secrets] Findings: ${findingCount} (top rules: ${topRules})\n`);
      process.stderr.write(
        "[check-secrets] Para allowlistar findings legítimos (fixtures de teste, creds públicas),\n" +
          "[check-secrets] adicione entradas em .gitleaks.toml [[allowlists]] com comentário.\n"
      );
    } else {
      process.stderr.write("[check-secrets] Nenhum finding detectado.\n");
    }
  }

  // Medição bem-sucedida → aplica o ratchet (bloqueante só com --ratchet).
  applyRatchet(findingCount);
}

// ---------------------------------------------------------------------------
// Release merges: findings the merge brings in unchanged from a release branch
// ---------------------------------------------------------------------------

function runGitRead(args) {
  const result = spawnSync("git", args, {
    cwd: ROOT,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  return result.status === 0 ? result.stdout : null;
}

/**
 * The commit being merged, when a merge is in progress and some origin/release/* branch already
 * contains that commit. Returns null outside a merge or for any other merged branch.
 */
export function resolveReleaseMergeHead(git = runGitRead) {
  const mergeHead = git(["rev-parse", "-q", "--verify", "MERGE_HEAD^{commit}"])?.trim();
  if (!mergeHead) return null;
  const tips = (
    git(["for-each-ref", "--format=%(objectname)", "refs/remotes/origin/release/"]) ?? ""
  )
    .split("\n")
    .filter(Boolean);
  return tips.some((tip) => git(["merge-base", "--is-ancestor", mergeHead, tip]) !== null)
    ? mergeHead
    : null;
}

/**
 * True when a finding comes unchanged from the release side of the merge: the staged file is the
 * release's file, or every line of the finding already exists in the release's version of it.
 * A line the merge resolution writes is never inherited, so it is still checked.
 */
export function isInheritedFromRelease({ File, StartLine, EndLine }, mergeHead, git = runGitRead) {
  const theirsId = git(["rev-parse", "-q", "--verify", `${mergeHead}:${File}`])?.trim();
  const oursId = git(["rev-parse", "-q", "--verify", `:${File}`])?.trim();
  if (!theirsId || !oursId) return false;
  if (theirsId === oursId) return true;
  const theirs = git(["cat-file", "blob", theirsId]);
  const ours = git(["cat-file", "blob", oursId]);
  if (theirs === null || ours === null) return false;
  const known = new Set(theirs.split("\n"));
  const last = Math.max(StartLine, Number.isInteger(EndLine) ? EndLine : StartLine);
  const lines = ours.split("\n").slice(StartLine - 1, last);
  return lines.length > 0 && lines.every((line) => known.has(line));
}

function runStagedScan(gitleaksBin) {
  const args = [
    "git",
    "--pre-commit",
    "--staged",
    "--redact=100",
    "--exit-code",
    String(STAGED_FINDINGS_EXIT_CODE),
    "--report-format",
    "json",
    "--report-path",
    "-",
    "--no-banner",
  ];
  if (fs.existsSync(GITLEAKS_CONFIG)) args.push("--config", GITLEAKS_CONFIG);
  args.push(".");

  const { status, signal, error, stdout } = spawnSync(gitleaksBin, args, {
    cwd: ROOT,
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
    timeout: 60_000,
  });
  if (error || (status !== 0 && status !== STAGED_FINDINGS_EXIT_CODE)) {
    process.stderr.write(
      `[check-secrets --staged] ERRO ao executar gitleaks (${error?.code ?? signal ?? status}).\n`
    );
    return 2;
  }

  let findings;
  try {
    findings = JSON.parse(stdout);
  } catch {
    process.stderr.write("[check-secrets --staged] ERRO: JSON inválido do gitleaks.\n");
    return 2;
  }
  // Gitleaks versions may report a clean scan as either [] or null.
  findings ??= [];
  if (
    !Array.isArray(findings) ||
    findings.some(
      (item) =>
        typeof item?.File !== "string" ||
        !item.File ||
        typeof item.RuleID !== "string" ||
        !item.RuleID ||
        !Number.isInteger(item.StartLine) ||
        item.StartLine < 1
    ) ||
    (status === STAGED_FINDINGS_EXIT_CODE) !== findings.length > 0
  ) {
    process.stderr.write(
      `[check-secrets --staged] ERRO: relatório inconsistente do gitleaks (código ${status}).\n`
    );
    return 2;
  }

  const locations = [];
  const warnings = [];
  const blockers = [];
  const inherited = [];
  let releaseMergeHead;
  for (const { File, RuleID, StartLine, EndLine } of findings) {
    const location = { File: File.replaceAll("\\", "/"), RuleID, StartLine };
    locations.push(location);

    const isDocumentation =
      File === "README.md" ||
      File.startsWith("docs/i18n/") ||
      (File.startsWith("docs/") && File.endsWith(".md"));
    if (RuleID === "generic-api-key" && isDocumentation) {
      warnings.push(location);
      continue;
    }
    releaseMergeHead ??= resolveReleaseMergeHead() ?? false;
    const fromRelease =
      releaseMergeHead &&
      isInheritedFromRelease({ File: location.File, StartLine, EndLine }, releaseMergeHead);
    (fromRelease ? inherited : blockers).push(location);
  }
  if (PRINT_JSON) {
    console.log(JSON.stringify(locations, null, 2));
  } else if (!QUIET) {
    console.log(`stagedSecretFindings=${locations.length}`);
  }

  reportStagedFindings("AVISO", warnings);
  reportStagedFindings("HERDADO DA RELEASE (merge, não bloqueia)", inherited);
  reportStagedFindings("BLOQUEADO", blockers);
  return blockers.length > 0 ? 1 : 0;
}

function reportStagedFindings(label, locations) {
  if (locations.length === 0) return;
  process.stderr.write(
    `[check-secrets] ${label} — ${locations.length} achado(s) de segredos no stage:\n`
  );
  for (const { File, RuleID, StartLine } of locations.slice(0, 20)) {
    process.stderr.write(`  • [${RuleID}] ${File}:${StartLine}\n`);
  }
}

/**
 * Aplica o ratchet (direction:down) sobre a contagem medida vs o baseline.
 * Sem --ratchet: advisory (exit 0). Com --ratchet: exit 1 numa regressão real
 * (medida > baseline). Baseline ausente → SKIP gracioso (exit 0).
 *
 * @param {number} findingCount - Contagem MEDIDA (medição bem-sucedida).
 */
function applyRatchet(findingCount) {
  if (!RATCHET) {
    if (!QUIET) {
      process.stderr.write(
        "[check-secrets] ADVISORY — não falha pela contagem (passe --ratchet para bloquear regressão).\n"
      );
    }
    process.exitCode = 0;
    return;
  }

  const baselineValue = readBaselineSecretsValue(BASELINE_PATH);
  if (baselineValue === null) {
    if (!QUIET) {
      process.stderr.write(
        "[check-secrets] baseline ausente (metrics.secretFindings) — SKIP gracioso, sai 0.\n"
      );
    }
    process.exitCode = 0;
    return;
  }

  const { regressed } = evaluateSecretsRatchet(findingCount, baselineValue);
  if (regressed) {
    process.stderr.write(
      `[check-secrets] REGRESSÃO — ${findingCount} secret findings > baseline ${baselineValue}\n` +
        "  → Remova o novo secret (ou allowliste em .gitleaks.toml se for falso-positivo legítimo),\n" +
        "    depois re-baseline metrics.secretFindings em config/quality/quality-baseline.json.\n"
    );
    process.exitCode = 1;
    return;
  }

  if (!QUIET) {
    process.stderr.write(
      `[check-secrets] OK — sem regressão (${findingCount} findings, baseline ${baselineValue}).\n`
    );
  }
  process.exitCode = 0;
}

if (isMainModule(import.meta.url)) main();
