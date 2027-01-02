import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import ts from "typescript";
import { normalizeComplianceEventTypes } from "../../src/i18n/request";
import { auditEventTypeKey } from "../../src/lib/audit/eventTypeKey";

/**
 * Every action the audit log records needs a `compliance.eventTypes` label in en.json. Without
 * one the audit page prints the code (`team.key.unassign`), in English, in every language.
 */
const ROOT = join(import.meta.dirname, "../..");
const EN = JSON.parse(readFileSync(join(ROOT, "src/i18n/messages/en.json"), "utf8"));
const LABELS: Record<string, string> = EN.compliance.eventTypes;

/** Every statement that inserts into `audit_log`. The scan below follows the callers of both. */
const INSERTS = [
  "src/lib/compliance/index.ts", // logAuditEvent
  "src/lib/db/repositories/sqliteAuditLogRepository.ts", // insertAuthTouchAndTrim
];

/**
 * Files that record an action without writing its name in the call, or that hand the recording
 * function on, and the actions they record. A new file of that kind has to be listed here.
 */
const COMPOSED: Record<string, string[]> = {
  // A read request accepted with an API key. Its name is a constant.
  "src/lib/compliance/index.ts": ["api_key.auth.touch"],
  // Hands logAuditEvent to nonStreamingResponse.ts.
  "open-sse/handlers/chatCore.ts": [],
  // Hands logAuditEvent to recordConsent, whose calls to `audit` the scan reads.
  "src/server/selfService/lendingHandler.ts": [],
  // onAuditAccountRotation, called from providerExecutionPipeline.ts
  "open-sse/handlers/chatCore/nonStreamingResponse.ts": ["codex.account_rotation"],
  "open-sse/handlers/chatCore/streamingResponse.ts": ["codex.account_rotation"],
  "src/app/api/providers/quarantine/route.ts": [
    "provider.credentials.quarantined",
    "provider.credentials.released",
  ],
  "src/lib/usage/bankedResetAudit.ts": ["bankedReset.redeem"],
  "src/lib/webhooks/audit.ts": ["webhook.create", "webhook.delete", "webhook.update"],
  // Wrappers: their callers name the action, see WRAPPERS.
  "src/lib/budget/routeHelpers.ts": [],
  "src/lib/db/keyTemplates.ts": [],
  "src/server/auth/currentPasswordGate.ts": [],
  "src/server/auth/mfaRouteSupport.ts": [],
  "src/server/auth/passkeyAttempt.ts": [],
};

/** Functions that take the action from their caller, and the actions each call can record. */
const WRAPPERS: Record<string, (action: string) => string[]> = {
  audit: (action) => [action],
  logMfaEvent: (action) => [action],
  beginMfaAttempt: (action) => [`${action}.locked`],
  requireCurrentPassword: (action) => [`${action}.failed`, `${action}.locked`],
  // The sign-in options route only opens the attempt, so nothing fails under that name.
  openPasskeyAttempt: (action) =>
    action === "auth.passkey.login.options" ? [`${action}.locked`] : [action, `${action}.locked`],
};

const ACTION = /^[a-zA-Z_]+(\.[a-zA-Z0-9_]+)+$/;

function sourceFiles(dir: string, kind = /\.tsx?$/): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "node_modules" ? [] : sourceFiles(path, kind);
    return kind.test(entry.name) ? [path] : [];
  });
}

/** True when `node` is logAuditEvent renamed or used as a value, so its calls are elsewhere. */
function handsRecorderOn(node: ts.Node): boolean {
  if (!ts.isIdentifier(node) || node.text !== "logAuditEvent") return false;
  const isMember = ts.isPropertyAccessExpression(node.parent) && node.parent.name === node;
  const use = isMember ? node.parent : node;
  const { parent } = use;
  if (ts.isImportSpecifier(parent) || ts.isBindingElement(parent)) {
    return parent.propertyName !== undefined;
  }
  const isCalled = ts.isCallExpression(parent) && parent.expression === use;
  const isDeclared = ts.isFunctionDeclaration(parent) || ts.isPropertySignature(parent);
  return !isCalled && !isDeclared && !ts.isTypeQueryNode(parent);
}

/** True when a call records an event and its action is not written in the call itself. */
function hidesAction(node: ts.CallExpression, callee: string, source: ts.SourceFile): boolean {
  if (!/^(logAuditEvent|insertAuthTouchAndTrim)$/.test(callee)) return false;
  return !node.arguments.some(
    (argument) =>
      ts.isObjectLiteralExpression(argument) &&
      argument.properties.some((property) => property.name?.getText(source) === "action")
  );
}

function collectActions() {
  const actions = new Map<string, string>();
  const composedFiles = new Set<string>();
  const files = ["src", "open-sse"].flatMap((dir) => sourceFiles(join(ROOT, dir)));
  for (const path of files) {
    const text = readFileSync(path, "utf8");
    if (
      !/logAuditEvent|insertAuthTouchAndTrim|MfaAttempt|recordMfaFailure|openPasskeyAttempt|requireCurrentPassword|budget\/routeHelpers/.test(
        text
      )
    )
      continue;
    const file = relative(ROOT, path).replaceAll("\\", "/");
    const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);

    const addValue = (node: ts.Expression): void => {
      if (ts.isStringLiteralLike(node)) actions.set(node.text, file);
      else if (ts.isConditionalExpression(node)) {
        addValue(node.whenTrue);
        addValue(node.whenFalse);
      } else composedFiles.add(file);
    };
    const visit = (node: ts.Node): void => {
      if (handsRecorderOn(node)) composedFiles.add(file);
      if (ts.isCallExpression(node)) {
        const callee = node.expression.getText(source).split(".").pop() ?? "";
        if (hidesAction(node, callee, source)) composedFiles.add(file);
        const wrapper = Object.hasOwn(WRAPPERS, callee) ? WRAPPERS[callee] : undefined;
        for (const argument of node.arguments) {
          if (wrapper && ts.isStringLiteralLike(argument) && ACTION.test(argument.text)) {
            for (const action of wrapper(argument.text)) actions.set(action, file);
          }
          if (!/^(logAuditEvent|recordMfaFailure|audit)$/.test(callee)) continue;
          if (!ts.isObjectLiteralExpression(argument)) continue;
          for (const property of argument.properties) {
            if (property.name?.getText(source) !== "action") continue;
            if (ts.isPropertyAssignment(property)) addValue(property.initializer);
            else composedFiles.add(file);
          }
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
  }
  return { actions, composedFiles };
}

const { actions, composedFiles } = collectActions();

test("the scan finds the actions of every kind of call", () => {
  for (const action of [
    "team.create",
    "apiKey.unban",
    "budget_rule.create",
    "keyTemplate.update",
    "auth.mfa.enabled",
    "auth.mfa.verify_failed",
    "auth.mfa.setup.locked",
    "auth.passkey.login.failed.locked",
    "quota.pool.lending.updated",
  ]) {
    assert.ok(actions.has(action), `the scan missed ${action}`);
  }
});

test("only the two known statements insert into audit_log", () => {
  const found = ["src", "open-sse", "bin"]
    .flatMap((dir) => sourceFiles(join(ROOT, dir), /\.(sql|[cm]?[jt]sx?)$/))
    .flatMap((path) => {
      const inserts = readFileSync(path, "utf8").match(/\bINTO\s+["'`]?audit_log\b/gi) ?? [];
      return inserts.map(() => relative(ROOT, path).replaceAll("\\", "/"));
    })
    .sort();
  assert.deepEqual(found, INSERTS, "follow the callers of the new statement in collectActions");
});

test("a file whose calls do not write the action they record is listed in COMPOSED", () => {
  const unlisted = [...composedFiles].filter((file) => !Object.hasOwn(COMPOSED, file));
  assert.deepEqual(unlisted, [], "list these files, and the actions they record, in COMPOSED");
});

test("every audit action has a label in en.json", () => {
  const recorded = [...actions.keys(), ...Object.values(COMPOSED).flat()];
  const missing = recorded.filter((action) => !LABELS[auditEventTypeKey(action)]).sort();
  assert.deepEqual(missing, [], "add these to compliance.eventTypes in en.json");
});

test("every label can still be read after the dotted keys are nested", () => {
  const nested = normalizeComplianceEventTypes({ compliance: { eventTypes: LABELS } });
  const eventTypes = (nested.compliance as { eventTypes: Record<string, unknown> }).eventTypes;
  for (const [key, label] of Object.entries(LABELS)) {
    const value = key
      .split(".")
      .reduce<unknown>(
        (node, part) => (node as Record<string, unknown> | undefined)?.[part],
        eventTypes
      );
    assert.equal(value, label, key);
  }
});
