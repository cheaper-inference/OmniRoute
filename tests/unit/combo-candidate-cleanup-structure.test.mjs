import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import ts from "typescript";

test("combo candidate registration is owned by the complete post-resolution scope", () => {
  const path = new URL("../../open-sse/services/combo.ts", import.meta.url);
  const source = ts.createSourceFile(
    "combo.ts",
    fs.readFileSync(path, "utf8"),
    ts.ScriptTarget.Latest,
    true
  );
  assert.deepEqual(source.parseDiagnostics, []);
  const handler = source.statements.find(
    (node) => ts.isFunctionDeclaration(node) && node.name?.text === "handleComboChatInner"
  );
  assert.ok(handler?.body);
  const statements = [...handler.body.statements];
  const definition = statements.findIndex(
    (node) =>
      ts.isVariableStatement(node) &&
      node.declarationList.declarations.some(
        (declaration) =>
          ts.isIdentifier(declaration.name) && declaration.name.text === "_candidateToken"
      )
  );
  assert.ok(definition >= 0, "missing candidate ownership declaration");
  const owner = statements[definition + 1];
  assert.ok(
    ts.isTryStatement(owner),
    "candidate registration must immediately enter cleanup scope"
  );
  assert.equal(owner, statements.at(-1), "cleanup must enclose all remaining handler work");
  const localExits = statements.slice(0, definition);
  const resolution = localExits.findIndex(
    (node) =>
      ts.isVariableStatement(node) &&
      node.declarationList.declarations.some(
        (declaration) =>
          ts.isIdentifier(declaration.name) && declaration.name.text === "targetResolution"
      )
  );
  assert.ok(resolution >= 0);
  assert.equal(
    definition,
    resolution + 2,
    "only the no-registration early response precedes ownership"
  );
  const early = statements[resolution + 1];
  assert.ok(ts.isIfStatement(early));
  assert.ok(ts.isReturnStatement(early.thenStatement));
  assert.match(early.expression.getText(source), /"earlyResponse" in targetResolution/);
  assert.ok(owner.finallyBlock);
  assert.equal(owner.finallyBlock.statements.length, 1);
  const cleanup = owner.finallyBlock.statements[0];
  assert.ok(ts.isExpressionStatement(cleanup));
  assert.ok(ts.isCallExpression(cleanup.expression));
  assert.equal(cleanup.expression.expression.getText(source), "_unregisterExecutionCandidates");
  assert.equal(cleanup.expression.arguments.length, 1);
  assert.equal(cleanup.expression.arguments[0].getText(source), "[_candidateToken]");
  let cleanupCalls = 0;
  function visit(node) {
    if (
      ts.isCallExpression(node) &&
      node.expression.getText(source) === "_unregisterExecutionCandidates"
    ) {
      cleanupCalls += 1;
    }
    ts.forEachChild(node, visit);
  }
  visit(handler);
  assert.equal(cleanupCalls, 1, "registration must be released exactly once by the owner");
});
