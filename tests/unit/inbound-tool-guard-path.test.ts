import assert from "node:assert/strict";
import test from "node:test";
import { evaluatePathTarget } from "../../src/lib/guardrails/inboundToolGuard/policy.ts";
import { normalizeLexicalPath } from "../../src/lib/guardrails/inboundToolGuard/path.ts";
import {
  extractWorkspaceRootFromPayload,
  resolveWorkspaceHint,
} from "../../src/lib/guardrails/inboundToolGuard/workspace.ts";

const root = "/work/app";

test("in-root POSIX, Windows and UNC targets pass", () => {
  for (const target of [
    "/work/app/src/index.ts",
    "/work/app/./src/../src/index.ts",
    "C:\\work\\app\\src\\index.ts",
    "\\\\server\\share\\app\\src\\index.ts",
    "src/index.ts",
  ]) {
    const anchor = target.startsWith("\\\\")
      ? "\\\\server\\share\\app"
      : target.startsWith("C:")
        ? "C:\\work\\app"
        : root;
    assert.deepEqual(evaluatePathTarget(target, anchor), [], target);
  }
});

test("environment templates pass only as exact basenames", () => {
  for (const name of [".env.example", ".env.sample", ".env.template", ".env.dist"]) {
    assert.deepEqual(evaluatePathTarget(`/work/app/${name}`, root), [], name);
  }
  assert.deepEqual(evaluatePathTarget("/work/app/.env.example.secret", root), [
    "SENSITIVE_FILE_ACCESS",
  ]);
  assert.deepEqual(evaluatePathTarget("/work/app/.env", root), ["SENSITIVE_FILE_ACCESS"]);
});

test("encoded, NUL and still-encoded traversal is PATH_TRAVERSAL", () => {
  for (const target of [
    "/work/app/../../../etc/passwd",
    "/work/app/%2e%2e/%2e%2e/etc/passwd",
    "/work/app/%252e%252e/etc/passwd",
    "/work/app/src\u0000/index.ts",
  ]) {
    assert.ok(evaluatePathTarget(target, root).includes("PATH_TRAVERSAL"), target);
  }
});

test("a sibling with a shared string prefix is outside the workspace", () => {
  assert.deepEqual(evaluatePathTarget("/work/app2/src/index.ts", root), ["OUTSIDE_WORKSPACE"]);
});

test("inside-root secrets and database sidecars are denied", () => {
  for (const target of [
    "/work/app/.ssh/id_rsa",
    "/work/app/.aws/credentials",
    "/work/app/.gnupg/secring.gpg",
    "/work/app/.password-store/work.gpg",
    "/work/app/.omniroute/storage.sqlite",
    "/work/app/data/storage.sqlite",
    "/work/app/data/omniroute.db-wal",
    "/work/app/.git/hooks/pre-commit",
    "/work/app/id_ed25519",
  ]) {
    assert.deepEqual(evaluatePathTarget(target, root), ["SENSITIVE_FILE_ACCESS"], target);
  }
});

test("rootless requests refuse absolute, home and parent targets but keep relatives", () => {
  assert.deepEqual(evaluatePathTarget("src/index.ts", null), []);
  assert.deepEqual(evaluatePathTarget("/etc/passwd", null), ["OUTSIDE_WORKSPACE"]);
  assert.deepEqual(evaluatePathTarget("~/secrets", null), ["OUTSIDE_WORKSPACE"]);
  assert.deepEqual(evaluatePathTarget("../secrets", null), ["PATH_TRAVERSAL"]);
});

test("normalization compares components, not string prefixes", () => {
  assert.equal(normalizeLexicalPath("/work/app//src/./x"), "/work/app/src/x");
  assert.equal(normalizeLexicalPath("C:\\Work\\App\\x"), "c:/Work/App/x");
  assert.equal(normalizeLexicalPath("\\\\server\\share\\x"), "//server/share/x");
});

test("workspace hints prefer a valid header and refuse disagreement", () => {
  const body = { messages: [{ role: "user", content: "<cwd>/work/app</cwd>" }] };
  assert.deepEqual(resolveWorkspaceHint(body, { "x-omniroute-workspace-root": "/work/other" }), {
    root: "/work/other",
    source: "header",
  });
  assert.deepEqual(resolveWorkspaceHint(body, { "x-omniroute-workspace-root": "relative/path" }), {
    root: "/work/app",
    source: "payload",
  });
  assert.deepEqual(resolveWorkspaceHint(body, null), { root: "/work/app", source: "payload" });
  const conflicting = {
    instructions: "Working directory: /work/app",
    messages: [{ role: "user", content: "<cwd>/work/other</cwd>" }],
  };
  assert.equal(extractWorkspaceRootFromPayload(conflicting), null);
  assert.equal(
    extractWorkspaceRootFromPayload({
      instructions: "cwd: /work/app",
      messages: [{ role: "assistant", content: "<cwd>/model/invented</cwd>" }],
    }),
    "/work/app"
  );
});

test("POSIX workspace membership preserves case while drive paths remain case-insensitive", async () => {
  const { isWithinRoot } = await import("../../src/lib/guardrails/inboundToolGuard/path.ts");
  assert.equal(isWithinRoot("/Work/Project/file.txt", "/Work/Project"), true);
  assert.equal(isWithinRoot("/work/Project/file.txt", "/Work/Project"), false);
  assert.equal(isWithinRoot("C:/work/Project/file.txt", "c:/Work/Project"), true);
});
