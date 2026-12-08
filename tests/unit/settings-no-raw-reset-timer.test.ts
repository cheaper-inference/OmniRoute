import assert from "node:assert/strict";
import { test } from "node:test";
import ts from "typescript";

import { readSrc } from "../_helpers/readSrc";

const SETTINGS_COMPONENTS = "src/app/(dashboard)/dashboard/settings/components";
const COMPONENTS = [
  "BackgroundDegradationTab",
  "ClaudeFastModeTab",
  "CodexFastTierTab",
  "MemorySkillsTab",
  "ModelAliasesUnified",
  "ModelCapabilityOverridesTab",
  "ModelsDevSyncTab",
  "PricingTab",
  "ResponsesStatePolicyTab",
  "ThinkingBudgetTab",
  "proxy/FreePoolTab",
];

function callName(node: ts.Node): string | undefined {
  if (!ts.isCallExpression(node)) return;
  const { expression } = node;
  if (ts.isIdentifier(expression)) return expression.text;
  if (ts.isPropertyAccessExpression(expression)) return expression.name.text;
  if (
    ts.isElementAccessExpression(expression) &&
    ts.isStringLiteral(expression.argumentExpression)
  ) {
    return expression.argumentExpression.text;
  }
}

function callsSetter(node: ts.Node): boolean {
  return /^set[A-Z]/.test(callName(node) ?? "") || !!ts.forEachChild(node, callsSetter);
}

for (const component of COMPONENTS) {
  test(`${component} cleans up state reset timers`, () => {
    const file = `${SETTINGS_COMPONENTS}/${component}.tsx`;
    const source = ts.createSourceFile(file, readSrc(file), ts.ScriptTarget.Latest);
    const resetLines: number[] = [];
    let hasClearTimeout = false;

    function visit(node: ts.Node) {
      const name = callName(node);
      if (name === "clearTimeout") hasClearTimeout = true;
      if (name === "setTimeout" && ts.isCallExpression(node)) {
        const [callback] = node.arguments;
        if (
          callback &&
          (ts.isArrowFunction(callback) || ts.isFunctionExpression(callback)) &&
          callsSetter(callback.body)
        ) {
          resetLines.push(source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1);
        }
      }
      ts.forEachChild(node, visit);
    }

    visit(source);
    assert.ok(
      hasClearTimeout || resetLines.length === 0,
      `${file} has ${resetLines.length} state reset timer(s) without clearTimeout at lines ${resetLines.join(", ")}`
    );
  });
}
