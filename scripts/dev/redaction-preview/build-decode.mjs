/**
 * Generate the package's decoder from the one TypeScript source.
 * Run from the repo root. Writes redaction-decode.mjs next to this file.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import * as prettier from "prettier";

const here = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(here, "../../../src/lib/guardrails/redactionPreview.ts"), "utf8");
const out = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  reportDiagnostics: true,
});
if (out.diagnostics.length) {
  for (const item of out.diagnostics)
    process.stderr.write(ts.flattenDiagnosticMessageText(item.messageText, "\n") + "\n");
  process.exit(1);
}
const target = process.argv[2] ?? join(here, "redaction-decode.mjs");
const options = (await prettier.resolveConfig(join(here, "redaction-decode.mjs"))) ?? {};
const formatted = await prettier.format(out.outputText, {
  ...options,
  filepath: join(here, "redaction-decode.mjs"),
});
writeFileSync(target, formatted);
process.stdout.write(`wrote redaction-decode.mjs, diagnostics ${out.diagnostics.length}\n`);
