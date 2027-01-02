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

/** Actions put together at run time. A new call of that kind has to be listed here. */
const COMPOSED: Record<string, string[]> = {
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

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "node_modules" ? [] : sourceFiles(path);
    return /\.tsx?$/.test(entry.name) ? [path] : [];
  });
}

function collectActions() {
  const actions = new Map<string, string>();
  const composedFiles = new Set<string>();
  const files = [join(ROOT, "src"), join(ROOT, "open-sse")].flatMap(sourceFiles);
  for (const path of files) {
    const text = readFileSync(path, "utf8");
    if (
      !/logAuditEvent|MfaAttempt|recordMfaFailure|openPasskeyAttempt|requireCurrentPassword|budget\/routeHelpers/.test(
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
      if (ts.isCallExpression(node)) {
        const callee = node.expression.getText(source).split(".").pop() ?? "";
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

test("a file that puts an audit action together at run time is listed in COMPOSED", () => {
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
