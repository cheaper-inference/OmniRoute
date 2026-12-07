#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { isMainModule } from "../lib/is-main-module.mjs";

const omittedFiles = new Set([
  "fonts/FFL.txt",
  "fonts/Switzer-Variable.woff2",
  "fonts/Switzer-VariableItalic.woff2",
]);

const scriptCoverageComment = `/* Use one system font family for these locales to avoid mixing glyphs within a
   word. The rule applies to the document, .ci-theme roots and inner elements
   with lang attributes. Hosts can override the token with a matching webfont. */`;

function walk(directory) {
  return fs
    .readdirSync(directory, { recursive: true, withFileTypes: true })
    .flatMap((entry) => (entry.isDirectory() ? [] : [path.join(entry.parentPath, entry.name)]));
}

export function assertNoSwitzer(sourceDir) {
  for (const file of walk(sourceDir)) {
    const relative = path.relative(sourceDir, file);
    if (
      omittedFiles.has(relative) ||
      /switzer/i.test(relative) ||
      (/\.(css|tsx?)$/.test(file) && /switzer/i.test(fs.readFileSync(file, "utf8")))
    ) {
      throw new Error(`Public UI kit contains a Switzer asset or reference: ${relative}`);
    }
  }
}

function removeSwitzerFaces(stylesheet) {
  if (!fs.existsSync(stylesheet)) return;

  const original = fs.readFileSync(stylesheet, "utf8");
  const updated = original.replace(/\/\*[\s\S]*?\*\/|@font-face\s*\{[^}]*\}/g, (rule) =>
    /switzer/i.test(rule) ? "" : rule
  );
  if (updated === original) return;
  if (updated.trim()) fs.writeFileSync(stylesheet, updated);
  else fs.unlinkSync(stylesheet);
}

export function prepareUiKitSnapshot(sourceDir) {
  const stylesheet = path.join(sourceDir, "ci-fonts.css");
  removeSwitzerFaces(stylesheet);
  for (const file of walk(sourceDir)) {
    const relative = path.relative(sourceDir, file);
    if (omittedFiles.has(relative)) {
      fs.unlinkSync(file);
      continue;
    }
    if (!/\.(css|tsx?)$/.test(file)) continue;

    const original = fs.readFileSync(file, "utf8");
    let updated = original;
    if (/\.tsx?$/.test(file)) {
      // Next.js and Vite resolve the kit's TypeScript source without .js extensions.
      updated = updated.replace(/(from "\.{1,2}\/[^"]+)\.js"/g, '$1"');
    }
    if (relative === "ci-tokens.css") {
      if (!fs.existsSync(stylesheet)) {
        updated = updated.replace(/^@import "\.\/ci-fonts\.css";\n\n?/m, "");
      }
      updated = updated.replace(
        /\/\* Script coverage: the bundled Switzer[\s\S]*?\*\//,
        scriptCoverageComment
      );
    }
    if (relative === "ci-typography.css") {
      updated = updated.replace("Switzer family;", "font family;");
    }
    if (relative === "ci-tokens.css" || relative === "tokens.ts") {
      updated = updated.replaceAll('"Switzer"', '"Inter"');
    }
    if (updated !== original) fs.writeFileSync(file, updated);
  }
  assertNoSwitzer(sourceDir);
}

if (isMainModule(import.meta.url)) {
  prepareUiKitSnapshot(path.resolve(process.argv[2]));
}
