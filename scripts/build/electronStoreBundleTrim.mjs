import { lstatSync, readdirSync, rmSync, rmdirSync } from "node:fs";
import { basename, join } from "node:path";
import { DOCS_RUNTIME_EXCLUDED_PAGES, isRuntimeDocsMirrorPath } from "./docsMirrorRuntime.mjs";

const SQL_JS_RUNTIME_FILES = new Set(["sql-wasm.js", "sql-wasm.wasm"]);
const STORE_DOCS_LOCALE = "pt-BR";
const UNUSED_ONNX_WASM = /^ort-wasm-simd-threaded\.(?:jsep|jspi|asyncify)\.(?:mjs|wasm)$/;
const LICENSE_FILE_PREFIX = /^(?:license|licence|notice|copying|authors)/i;
const GROUPS = ["A1", "A2", "A3", "A4", "A5", "B1", "C1"];

function removePayload(path, summary) {
  const stat = lstatSync(path);
  if (stat.isDirectory()) {
    for (const name of readdirSync(path)) removePayload(join(path, name), summary);
    if (readdirSync(path).length === 0) rmdirSync(path);
    return;
  }

  // License notices must ship with the redistributed package.
  if (LICENSE_FILE_PREFIX.test(basename(path))) return;
  rmSync(path, { force: true });
  summary.removedFiles += 1;
  summary.removedBytes += stat.size;
}

function dependencyRemovalGroup(parts, prebuild) {
  const modulesIndex = parts.lastIndexOf("node_modules");
  if (modulesIndex < 0) return;

  const [pkg, directory, artifact] = parts.slice(modulesIndex + 1);
  // Match the package directly under each node_modules, including Next's nested copies.
  if (parts.length === modulesIndex + 4) {
    if (pkg === "sql.js" && directory === "dist" && !SQL_JS_RUNTIME_FILES.has(artifact)) {
      return "A2";
    }
    if (pkg === "better-sqlite3" && directory === "prebuilds" && artifact !== prebuild) {
      return "A3";
    }
    // LLMLingua's Transformers Node entry uses the native CPU binding.
    if (pkg === "onnxruntime-web" && directory === "dist" && UNUSED_ONNX_WASM.test(artifact)) {
      return "C1";
    }
  }

  if (parts.some((name, index) => name === "typescript" && parts[index - 1] === "node_modules")) {
    return;
  }
  const name = parts.at(-1);
  if (pkg === "@types" || name.endsWith(".d.ts") || name.endsWith(".md")) return "A4";
}

function removalGroup(parts, directory, prebuild) {
  if (!directory && parts.at(-1).endsWith(".map")) return "A1";

  if (parts[0] === "docs") {
    if (parts[1] === "i18n" && !directory) {
      if (!isRuntimeDocsMirrorPath(parts.join("/"))) return "A5";
      if (parts[2] !== STORE_DOCS_LOCALE) return "B1";
    }
    if (DOCS_RUNTIME_EXCLUDED_PAGES.includes(parts.slice(1).join("/"))) return "A5";
  }

  return dependencyRemovalGroup(parts, prebuild);
}

function trimDirectory(directory, parentParts, prebuild, summary) {
  // Dirent and lstat keep the walk inside staging even if a symlink is present.
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const parts = [...parentParts, entry.name];
    const path = join(directory, entry.name);
    const group = removalGroup(parts, entry.isDirectory(), prebuild);
    if (group) {
      removePayload(path, summary[group]);
    } else if (entry.isDirectory()) {
      trimDirectory(path, parts, prebuild, summary);
      if (
        parts.length === 3 &&
        parts[0] === "docs" &&
        parts[1] === "i18n" &&
        entry.name !== STORE_DOCS_LOCALE
      ) {
        removePayload(path, summary.B1);
      }
    }
  }
}

/** Prune the disposable Store staging bundle and report the payload removed by each rule. */
export function trimStoreBundle(bundleRoot, { platform, arch }) {
  if (!lstatSync(bundleRoot).isDirectory()) {
    throw new Error(`[electron-store] expected a staging directory: ${bundleRoot}`);
  }
  const summary = Object.fromEntries(
    GROUPS.map((group) => [group, { removedFiles: 0, removedBytes: 0 }])
  );
  trimDirectory(bundleRoot, [], `${platform}-${arch}.node`, summary);
  return summary;
}
