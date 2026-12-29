import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import ts from "typescript";

test("combo candidate registration is owned by the complete resolution and dispatch scope", () => {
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
  const token = statements[definition].declarationList.declarations.find(
    (declaration) =>
      ts.isIdentifier(declaration.name) && declaration.name.text === "_candidateToken"
  );
  assert.ok(token?.initializer && ts.isConditionalExpression(token.initializer));
  assert.equal(token.initializer.condition.getText(source), 'strategy === "auto"');
  assert.equal(token.initializer.whenTrue.getText(source), "nextExecutionCandidateToken(true)");
  assert.equal(token.initializer.whenFalse.getText(source), "undefined");

  const [resolutionStatement, early] = owner.tryBlock.statements;
  assert.ok(ts.isVariableStatement(resolutionStatement), "resolution must begin inside ownership");
  const resolution = resolutionStatement.declarationList.declarations.find(
    (declaration) =>
      ts.isIdentifier(declaration.name) && declaration.name.text === "targetResolution"
  );
  assert.ok(resolution?.initializer && ts.isAwaitExpression(resolution.initializer));
  const resolveCall = resolution.initializer.expression;
  assert.ok(ts.isCallExpression(resolveCall));
  assert.equal(resolveCall.expression.getText(source), "resolveComboTargetPipeline");
  assert.equal(resolveCall.arguments.length, 1);
  const options = resolveCall.arguments[0];
  assert.ok(ts.isObjectLiteralExpression(options));
  const candidateToken = options.properties.find(
    (property) =>
      ts.isPropertyAssignment(property) && property.name.getText(source) === "candidateToken"
  );
  assert.ok(candidateToken);
  assert.equal(candidateToken.initializer.getText(source), "_candidateToken");
  assert.ok(ts.isIfStatement(early));
  assert.ok(ts.isReturnStatement(early.thenStatement));
  assert.match(early.expression.getText(source), /"earlyResponse" in targetResolution/);
  assert.equal(early.thenStatement.expression?.getText(source), "targetResolution.earlyResponse");
  assert.ok(owner.finallyBlock);
  assert.equal(owner.finallyBlock.statements.length, 1);
  const cleanup = owner.finallyBlock.statements[0];
  assert.ok(ts.isExpressionStatement(cleanup));
  assert.ok(ts.isCallExpression(cleanup.expression));
  assert.equal(cleanup.expression.expression.getText(source), "_unregisterExecutionCandidates");
  assert.equal(cleanup.expression.arguments.length, 1);
  assert.equal(cleanup.expression.arguments[0].getText(source), "[_candidateToken]");
  let cleanupCalls = 0;
  let resolutionCalls = 0;
  function visit(node) {
    if (
      ts.isCallExpression(node) &&
      node.expression.getText(source) === "_unregisterExecutionCandidates"
    ) {
      cleanupCalls += 1;
    }
    if (
      ts.isCallExpression(node) &&
      node.expression.getText(source) === "resolveComboTargetPipeline"
    ) {
      resolutionCalls += 1;
      assert.equal(node, resolveCall, "every resolution must be inside the owner scope");
    }
    ts.forEachChild(node, visit);
  }
  visit(handler);
  assert.equal(cleanupCalls, 1, "registration must be released exactly once by the owner");
  assert.equal(resolutionCalls, 1, "resolution must occur exactly once inside ownership");
});
