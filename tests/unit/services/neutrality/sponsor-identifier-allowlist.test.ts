// Limit sponsor tokens in combo.ts, combo/, autoCombo/, accountFallback*, constants.ts and src/sse/services/.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

import { SPONSOR_PROVIDER_IDS } from "./_invariance.ts";

const root = fileURLToPath(new URL("../../../../", import.meta.url));
const allowedFiles = new Set([
  // Cheaper Inference accepts PDF input only on its compatible native routes.
  "open-sse/services/combo/mediaCompatibility.ts",
  // Kimi is a model-family name in deprecation messages.
  "open-sse/services/combo/deprecationPeek.ts",
  // Kimi backends exposing bare k3 IDs need a model-family classification.
  "open-sse/services/autoCombo/modelFamily.ts",
  // Classify Moonshot Open Platform's empty-wallet response at account scope.
  "open-sse/services/accountFallback.ts",
  // Kimi Code OAuth billing class approved in #20061. The entry may land with PR #22622.
  "open-sse/config/connectionBillingCatalog.ts",
  // Respect Kimi's native effort suffixes and exclude unverified Cheaper Inference batch IDs.
  "src/sse/services/model.ts",
  // Wire the upload-admission exception into account health handling.
  "src/sse/services/auth.ts",
  // Identify Cheaper Inference's structured upload-admission 429.
  "src/sse/services/ciPayloadQuotaFailure.ts",
]);

// Match provider tokens in code and paths while allowing distinct model names such as kimi-k3.
const sponsorToken = new RegExp(
  `(?<![a-z0-9_-])(?:${SPONSOR_PROVIDER_IDS.join("|")})(?![a-z0-9_-])`,
  "i"
);

function routingFiles(): string[] {
  const services = "open-sse/services";
  const files = [
    `${services}/combo.ts`,
    "open-sse/config/constants.ts",
    "open-sse/config/connectionBillingCatalog.ts",
    ...readdirSync(join(root, services))
      .filter((name) => /^accountFallback.*\.ts$/.test(name))
      .map((name) => `${services}/${name}`),
  ];
  for (const directory of [
    `${services}/combo`,
    `${services}/autoCombo`,
    `${services}/accountFallback`,
    "src/sse/services",
  ]) {
    const entries = readdirSync(join(root, directory), { recursive: true, withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile() || !/\.(?:[cm]?[jt]sx?|json)$/.test(entry.name)) continue;
      if (entry.parentPath.split(sep).includes("__tests__") || /\.(test|spec)\./.test(entry.name)) {
        continue;
      }
      files.push(relative(root, join(entry.parentPath, entry.name)).split(sep).join("/"));
    }
  }
  return files;
}

test("routing code references sponsor IDs only in the documented adapter files", () => {
  const unexpected: string[] = [];
  for (const file of routingFiles()) {
    if (allowedFiles.has(file)) continue;
    const text = readFileSync(join(root, file), "utf8");
    if (!sponsorToken.test(text)) continue;

    // Inspect code tokens so documentation and source comments do not need allowlist entries.
    const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest);
    const visit = (node: ts.Node) => {
      if (
        ts.isStringLiteralLike(node) ||
        ts.isTemplateLiteralToken(node) ||
        ts.isIdentifier(node) ||
        ts.isRegularExpressionLiteral(node)
      ) {
        const match = node.text.match(sponsorToken);
        if (match) {
          const { line } = source.getLineAndCharacterOfPosition(node.getStart(source));
          unexpected.push(`${file}:${line + 1} references ${match[0]}`);
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
  }
  assert.deepEqual(unexpected.sort(), []);
});
