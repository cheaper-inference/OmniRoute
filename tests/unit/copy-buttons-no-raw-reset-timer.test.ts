import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import ts from "typescript";

const components = [
  "src/app/(dashboard)/dashboard/ManualUpdateCommand.tsx",
  "src/app/(dashboard)/dashboard/batch/FileDetailModal.tsx",
  "src/app/(dashboard)/dashboard/cli-code/components/ClaudeGatewayOnboardingBlock.tsx",
  "src/app/(dashboard)/dashboard/cli-code/components/CopilotToolCard.tsx",
  "src/app/(dashboard)/dashboard/cli-code/components/CustomCliCard.tsx",
  "src/app/(dashboard)/dashboard/media-providers/components/PlaygroundCard.tsx",
  "src/app/(dashboard)/dashboard/providers/[id]/components/modals/AddApiKeyModal.tsx",
  "src/app/(dashboard)/dashboard/tools/traffic-inspector/components/HttpProxySnippetCard.tsx",
  "src/app/(dashboard)/dashboard/translator/components/advanced/StreamTransformerAccordion.tsx",
  "src/app/(dashboard)/dashboard/webhooks/components/shared/HmacRecipeBlock.tsx",
  "src/app/landing/components/GetStarted.tsx",
  "src/shared/components/ManualConfigModal.tsx",
];

function calls(node: ts.Node, name: RegExp): boolean {
  if (!ts.isCallExpression(node)) return false;
  const callee = ts.isPropertyAccessExpression(node.expression)
    ? node.expression.name
    : node.expression;
  return ts.isIdentifier(callee) && name.test(callee.text);
}

function contains(node: ts.Node, predicate: (node: ts.Node) => boolean): boolean {
  return (
    predicate(node) ||
    Boolean(ts.forEachChild(node, (child) => contains(child, predicate) || undefined))
  );
}

function resetsState(node: ts.Node): boolean {
  if (!ts.isCallExpression(node) || !calls(node, /^setTimeout$/)) return false;
  const callback = node.arguments[0];
  return Boolean(
    callback &&
    (ts.isArrowFunction(callback) || ts.isFunctionExpression(callback)) &&
    contains(callback.body, (child) => calls(child, /^set[A-Z]/))
  );
}

for (const path of components) {
  test(`${path} has no state reset timeout without cleanup`, () => {
    const source = ts.createSourceFile(
      path,
      readFileSync(new URL(`../../${path}`, import.meta.url), "utf8"),
      ts.ScriptTarget.Latest,
      false,
      ts.ScriptKind.TSX
    );

    if (contains(source, (node) => calls(node, /^clearTimeout$/))) return;
    assert.equal(
      contains(source, resetsState),
      false,
      "State setter called by setTimeout without clearTimeout"
    );
  });
}
