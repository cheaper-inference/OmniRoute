// A Codex request advertises the CALLER's own client version upstream when it sends one
// (resolveCodexAdvertisedVersion). A refusal caused by the caller's client version must not lock
// the model on the accounts, so the lock is learned only when the caller sent no version or a
// plain x.y.z at least as new as the one OmniRoute advertises by itself.
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import ts from "typescript";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("codex-rejection-caller-version");
const providersDb = await import("../../src/lib/db/providers.ts");
const locks = await import("../../open-sse/services/accountFallback.ts");
const codexClient = await import("../../open-sse/config/codexClient.ts");
const cliVersions = await import("../../open-sse/config/cliVersions.ts");
const auth = await import("../../src/sse/services/auth.ts");
const MODEL = "gpt-6.1-sol";
const MESSAGE = `The '${MODEL}' model is not supported when using Codex with a ChatGPT account.`;
const OLD_VERSION = "0.1.0";
const NEWER_VERSION = "999.0.0";
const TOK = {
  a: "fixture-token-version-a",
  b: "fixture-token-version-b",
  refuse: "fixture-token-version-refuse",
};
const calls = { refused: 0, served: 0 };

function completedSse(text: string): Response {
  const completed = {
    type: "response.completed",
    response: {
      id: "resp_fixture",
      object: "response",
      status: "completed",
      model: MODEL,
      output: [
        {
          id: "msg_fixture",
          type: "message",
          role: "assistant",
          content: [{ type: "output_text", text, annotations: [] }],
        },
      ],
      usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
    },
  };
  const delta = { type: "response.output_text.delta", item_id: "msg_fixture", delta: text };
  return new Response(
    `data: ${JSON.stringify(delta)}\n\ndata: ${JSON.stringify(completed)}\n\ndata: [DONE]\n\n`,
    { headers: { "Content-Type": "text/event-stream" } }
  );
}

async function seedCodex(name: string, token: string, priority: number): Promise<string> {
  const c = await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name,
    accessToken: token,
    refreshToken: `${token}-r`,
    expiresAt: new Date(Date.now() + 3600_000).toISOString(),
    isActive: true,
    testStatus: "active",
    priority,
    providerSpecificData: {},
  });
  return String(c.id);
}

function rejectedModels(connectionId: string): string[] {
  return providersDb.readCodexUnsupportedModels(connectionId).map((entry) => entry.model);
}

function chatRequest(label: string, headers: Record<string, string> = {}) {
  return h.buildRequest({
    headers,
    body: {
      model: `codex/${MODEL}`,
      stream: false,
      messages: [{ role: "user", content: `${label} ${crypto.randomUUID()}` }],
    },
  });
}

test.beforeEach(async () => {
  await h.resetStorage();
  locks.clearAllModelLockouts();
  calls.refused = 0;
  calls.served = 0;
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.settingsDb.updateSettings({ requestRetry: 0, maxRetryIntervalSec: 0 });
  // The upstream refuses the model to an old client on every account, and to the "refuse"
  // account whatever the client version (a real per-account entitlement gap).
  globalThis.fetch = async (input, init: RequestInit = {}) => {
    const url = String(input instanceof Request ? input.url : input);
    if (!/chatgpt\.com\/backend-api\/codex\/responses/.test(url)) {
      return new Response("{}", { status: 404, headers: { "Content-Type": "application/json" } });
    }
    const headers = new Headers(init.headers);
    const token = (headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    if (headers.get("version") === OLD_VERSION || token === TOK.refuse) {
      calls.refused += 1;
      return Response.json({ detail: MESSAGE }, { status: 400 });
    }
    calls.served += 1;
    return completedSse("served");
  };
});
test.after(() => {
  locks.clearAllModelLockouts();
  return h.cleanup();
});

test("an older caller client is refused on every account, nothing is learned, and a current caller is still served", async () => {
  const a = await seedCodex("version-a", TOK.a, 1);
  const b = await seedCodex("version-b", TOK.b, 2);

  const old = await h.handleChat(chatRequest("old client", { version: OLD_VERSION }));
  const oldText = await old.text();
  assert.equal(old.status, 400, oldText);
  assert.equal(calls.refused, 2, "both accounts were asked");
  assert.equal(locks.isModelLocked("codex", a, MODEL), false);
  assert.equal(locks.isModelLocked("codex", b, MODEL), false);
  assert.deepEqual(rejectedModels(a), []);
  assert.deepEqual(rejectedModels(b), []);

  const current = await h.handleChat(chatRequest("current client"));
  const currentText = await current.text();
  assert.equal(current.status, 200, currentText);
  assert.equal(current.headers.get("x-omniroute-selected-connection-id"), a);
  assert.equal(calls.served, 1);
});

test("a caller on a newer client than ours still teaches the lock for a real account refusal", async () => {
  const refusing = await seedCodex("version-refusing", TOK.refuse, 1);
  const serving = await seedCodex("version-serving", TOK.b, 2);

  const res = await h.handleChat(chatRequest("newer client", { version: NEWER_VERSION }));
  const text = await res.text();
  assert.equal(res.status, 200, text);
  assert.equal(res.headers.get("x-omniroute-selected-connection-id"), serving);
  assert.deepEqual(rejectedModels(refusing), [MODEL]);
  assert.deepEqual(rejectedModels(serving), []);
});

test("a caller version that cannot be compared with ours rotates without a lock", async () => {
  const refusing = await seedCodex("version-uncomparable-refusing", TOK.refuse, 1);
  const serving = await seedCodex("version-uncomparable-serving", TOK.b, 2);

  for (const version of ["0.1.0-x", "0.1"]) {
    const res = await h.handleChat(chatRequest(`caller ${version}`, { version }));
    const text = await res.text();
    assert.equal(res.status, 200, text);
    assert.equal(res.headers.get("x-omniroute-selected-connection-id"), serving);
    assert.equal(locks.isModelLocked("codex", refusing, MODEL), false, version);
    assert.deepEqual(rejectedModels(refusing), [], version);
  }
  assert.equal(calls.refused, 2, "the refusing account was asked again: nothing was learned");
});

test("markAccountUnavailable rotates without a lock for an untrusted caller version and learns it without one", async () => {
  const a = await seedCodex("version-direct-a", TOK.a, 1);
  await seedCodex("version-direct-b", TOK.b, 2);

  const skipped = await auth.markAccountUnavailable(a, 400, MESSAGE, "codex", MODEL, null, {
    callerHeaders: { version: "0.1.0-x" },
  });
  assert.equal(skipped.shouldFallback, true);
  assert.equal(skipped.cooldownMs, 0);
  assert.equal(locks.isModelLocked("codex", a, MODEL), false);
  assert.deepEqual(rejectedModels(a), []);

  const learned = await auth.markAccountUnavailable(a, 400, MESSAGE, "codex", MODEL, null, {});
  assert.equal(learned.shouldFallback, true);
  assert.equal(locks.isModelLocked("codex", a, MODEL), true);
  assert.deepEqual(rejectedModels(a), [MODEL]);
});

function exhaustionOptionObjects(relativePath: string): ts.ObjectLiteralExpression[] {
  const source = fs.readFileSync(new URL(relativePath, import.meta.url), "utf8");
  const sourceFile = ts.createSourceFile(relativePath, source, ts.ScriptTarget.Latest, true);
  const objects: ts.ObjectLiteralExpression[] = [];
  const visit = (node: ts.Node) => {
    if (
      ts.isCallExpression(node) &&
      ts.isIdentifier(node.expression) &&
      node.expression.text === "buildExhaustionOptions" &&
      node.arguments[1] &&
      ts.isObjectLiteralExpression(node.arguments[1])
    ) {
      objects.push(node.arguments[1]);
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return objects;
}

function propertyText(object: ts.ObjectLiteralExpression, name: string): string | null {
  for (const property of object.properties) {
    if (ts.isPropertyAssignment(property) && property.name.getText() === name) {
      return property.initializer.getText().replace(/\s+/g, "");
    }
  }
  return null;
}

test("the upstream-failure and stream-failure senders forward the caller's headers", () => {
  const chatSenders = exhaustionOptionObjects("../../src/sse/handlers/chat.ts").filter(
    (object) => propertyText(object, "upstreamErrorBody") !== null
  );
  assert.equal(chatSenders.length, 1);
  assert.equal(propertyText(chatSenders[0], "callerHeaders"), "clientRawRequest?.headers??null");

  const streamSenders = exhaustionOptionObjects("../../src/sse/handlers/chatHelpers.ts");
  assert.equal(streamSenders.length, 1);
  assert.equal(propertyText(streamSenders[0], "callerHeaders"), "clientRawRequest?.headers??null");
});

test("isCodexCallerVersionUntrustedForLock: only no version or a plain x.y.z at least as new as ours may teach the lock", () => {
  const own = codexClient.getCodexClientVersion();
  assert.match(own, /^\d+\.\d+\.\d+$/);
  const untrusted = codexClient.isCodexCallerVersionUntrustedForLock;
  assert.equal(untrusted(null), false);
  assert.equal(untrusted({}), false);
  assert.equal(untrusted({ version: "not a version!" }), false, "not sent upstream");
  assert.equal(untrusted({ version: own }), false);
  assert.equal(untrusted({ version: NEWER_VERSION }), false);
  assert.equal(untrusted({ version: OLD_VERSION }), true);
  assert.equal(
    untrusted({ "user-agent": `codex_cli_rs/${OLD_VERSION} (Linux 6.8; x86_64) xterm` }),
    true
  );
  for (const version of ["nightly", "0.1.0-x", "0.1", "0.1.0.0", "1"]) {
    assert.equal(untrusted({ version }), true, version);
  }
  cliVersions.setCliVersionOverrides({ codex: OLD_VERSION });
  try {
    assert.equal(untrusted({ version: OLD_VERSION }), false, "an override replaces the caller");
  } finally {
    cliVersions.setCliVersionOverrides({});
  }
});
