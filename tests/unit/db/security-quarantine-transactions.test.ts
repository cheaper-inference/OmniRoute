import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const files = [
  "securityQuarantine.ts",
  "securityQuarantineStorage.ts",
  "securityQuarantineOrigin.ts",
].map((name) => `${root}src/lib/db/${name}`);

test("quarantine immediate callbacks and all local domain callees stay synchronous", () => {
  const config = ts.readConfigFile(`${root}tsconfig.json`, ts.sys.readFile);
  assert.equal(config.error, undefined);
  const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
  const program = ts.createProgram(files, { ...parsed.options, noEmit: true, incremental: false });
  const checker = program.getTypeChecker();
  const callbacks: string[] = [];
  const checkedFunctions: string[] = [];
  function nonPromise(type: ts.Type, location: string) {
    if (type.isUnion()) {
      for (const part of type.types) nonPromise(part, location);
      return;
    }
    assert.equal(
      checker.getPropertyOfType(type, "then"),
      undefined,
      `Promise-like result at ${location}`
    );
  }
  for (const file of files) {
    const source = program.getSourceFile(file);
    assert.ok(source);
    assert.equal(readFileSync(file, "utf8"), source.text);
    function visit(node: ts.Node) {
      const location = `${file}:${source!.getLineAndCharacterOfPosition(node.getStart(source)).line + 1}`;
      assert.equal(ts.isAwaitExpression(node), false, `await at ${location}`);
      if (
        ts.isFunctionDeclaration(node) ||
        ts.isFunctionExpression(node) ||
        ts.isArrowFunction(node)
      ) {
        assert.ok(
          !node.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.AsyncKeyword),
          `async at ${location}`
        );
        const signature = checker.getSignatureFromDeclaration(node);
        assert.ok(signature, `missing function signature at ${location}`);
        const result = checker.getReturnTypeOfSignature(signature);
        assert.equal(
          result.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown),
          0,
          `Untyped domain result at ${location}`
        );
        nonPromise(result, location);
        if (node.name) checkedFunctions.push(node.name.getText(source));
      }
      if (ts.isCallExpression(node)) {
        const signature = checker.getResolvedSignature(node);
        assert.ok(signature, `unresolved domain call at ${location}`);
        nonPromise(checker.getReturnTypeOfSignature(signature), location);
        if (
          ts.isPropertyAccessExpression(node.expression) &&
          ["immediate", "transaction"].includes(node.expression.name.text)
        ) {
          assert.equal(node.arguments.length, 1);
          const callback = node.arguments[0];
          assert.ok(
            ts.isFunctionExpression(callback) && callback.name,
            "transaction callback is named and inline"
          );
          callbacks.push(callback.name.text);
        }
      }
      ts.forEachChild(node, visit);
    }
    visit(source);
  }
  assert.deepEqual(callbacks.sort(), ["quarantineWrite", "readQuarantineSnapshot", "unlockWrite"]);
  for (const expected of [
    "rawQuarantineConnection",
    "rawQuarantineConnections",
    "quarantineNodes",
    "storedQuarantineSource",
    "findOriginLock",
    "findStickyLock",
    "hasQuarantineMembership",
    "withQuarantineStorage",
    "quarantineDb",
    "parseAction",
    "outstandingMembers",
    "normalizeQuarantineOrigin",
    "resolveQuarantineOrigin",
  ])
    assert.ok(checkedFunctions.includes(expected), `unchecked callee ${expected}`);
});
