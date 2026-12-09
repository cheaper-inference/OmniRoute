import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import readline from "node:readline";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";
import { NextRequest } from "next/server";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-profiles-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "fixture-orchestration-profile";
process.env.OMNIROUTE_DISABLE_REDIS_AUTH_CACHE = "1";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createApiKey, updateApiKeyPermissions } = await import("../../src/lib/db/apiKeys.ts");
const { createCombo, getComboById } = await import("../../src/lib/db/combos.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const {
  findOrchestrationSessionProfile,
  getOrBindOrchestrationPrompt,
  observeOrchestrationSession,
} = await import("../../src/lib/db/orchestrationProfiles.ts");
const { createSharedOrchestrationAdmission } =
  await import("../../src/lib/db/orchestrationTasks.ts");
const { POST, DELETE } = await import("../../src/app/api/mcp/stream/route.ts");
const { closeAuditDb } = await import("../../open-sse/mcp-server/audit.ts");

const CONTROL_SCOPES = [
  "mcp:connect",
  "read:orchestration-profile",
  "write:orchestration-profile",
  "read:orchestration-trace",
  "cancel:orchestration-scope",
];
const URI = "http://localhost/api/mcp/stream";
const SESSION = "f59403ab-7a4c-4b63-87f8-17848baf8d53";
const FIRST_PROMPT = "d5cc3f95-5bc0-4413-b580-648e1ad71493";
const SECOND_PROMPT = "dc1a7efc-728c-4efd-8493-0ca04a98ca3c";

type RpcResponse = {
  result?: {
    content?: Array<{ type: string; text?: string }>;
    structuredContent?: Record<string, unknown>;
    isError?: boolean;
  };
  error?: { code: number; message: string };
};

async function respond(response: Response): Promise<RpcResponse> {
  assert.equal(response.status, 200);
  const body = await response.text();
  if (response.headers.get("content-type")?.includes("text/event-stream")) {
    const event = body.split("\n").find((line) => line.startsWith("data: {"));
    assert.ok(event);
    return JSON.parse(event.slice("data: ".length)) as RpcResponse;
  }
  return JSON.parse(body) as RpcResponse;
}

async function connect(key: string) {
  const headers = new Headers({
    Authorization: `Bearer ${key}`,
    Accept: "application/json, text/event-stream",
    "Content-Type": "application/json",
  });
  const post = (message: Record<string, unknown>) =>
    POST(
      new NextRequest(URI, {
        method: "POST",
        headers,
        body: JSON.stringify({ jsonrpc: "2.0", ...message }),
      })
    );

  const response = await post({
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: "2025-03-26",
      capabilities: {},
      clientInfo: { name: "test", version: "1.0.0" },
    },
  });
  const sessionId = response.headers.get("mcp-session-id");
  assert.ok(sessionId);
  const initialized = await respond(response);
  assert.equal(initialized.error, undefined);
  headers.set("mcp-session-id", sessionId);
  const accepted = await post({ method: "notifications/initialized" });
  assert.equal(accepted.status, 202);
  await accepted.text();
  let nextId = 2;

  return {
    call: async (tool: string, params: Record<string, unknown> = {}) => {
      const reply = await respond(
        await post({
          id: nextId++,
          method: "tools/call",
          params: { name: `omniroute_orchestration_${tool}`, arguments: params },
        })
      );
      assert.equal(reply.error, undefined);
      assert.ok(reply.result);
      return reply.result;
    },
    close: () => DELETE(new NextRequest(URI, { method: "DELETE", headers })),
  };
}

type ToolResult = Awaited<ReturnType<Awaited<ReturnType<typeof connect>>["call"]>>;
function expectToolError(result: ToolResult, code: string) {
  assert.equal(result.isError, true);
  const message = result.content?.[0]?.text;
  assert.ok(message);
  assert.equal(JSON.parse(message).code, code);
}

function expectProfile(result: ToolResult, revision: number) {
  assert.notEqual(result.isError, true, result.content?.[0]?.text);
  const profile = result.structuredContent?.profile as
    | {
        profileId?: string;
        revision?: number;
        roles?: Record<string, { primaryStepId: string; reasoningMode: string }>;
      }
    | undefined;
  assert.ok(profile?.profileId);
  assert.equal(profile.revision, revision);
  return { id: profile.profileId, roles: profile.roles };
}

const BINDING_WORKER = String.raw`
  import { getOrBindOrchestrationPrompt } from "./src/lib/db/orchestrationProfiles.ts";
  process.stdout.write("profile-ready\n");
  let input = "";
  for await (const chunk of process.stdin) input += chunk;
  const { owner, sessionId, promptId } = JSON.parse(input);
  const bound = getOrBindOrchestrationPrompt(owner, sessionId, promptId);
  if (!bound) throw new Error("Expected the observed session to bind");
  process.stdout.write("profile-bound " + JSON.stringify({
    id: bound.bindingId, revision: bound.profile.revision,
    budget: bound.profile.budget, boundAt: bound.boundAt,
  }) + "\n");
`;

function raceFirstBinding(
  context: TestContext,
  owner: { principalId: string },
  sessionId: string,
  promptId: string
) {
  const request = JSON.stringify({ owner, sessionId, promptId });
  const workers = Array.from({ length: 2 }, () =>
    spawn(
      process.execPath,
      ["--import", "tsx/esm", "--input-type=module", "--eval", BINDING_WORKER],
      {
        timeout: 20_000,
        signal: context.signal,
        stdio: ["pipe", "pipe", "pipe"],
      }
    )
  );
  let ready = 0;
  return Promise.all(
    workers.map(
      (worker) =>
        new Promise<{ id: string; revision: number; budget: unknown; boundAt: string }>(
          (resolve, reject) => {
            let result: string | undefined;
            let diagnostics = "";
            const lines = readline.createInterface({ input: worker.stdout });
            lines.on("line", (line) => {
              if (line === "profile-ready" && ++ready === workers.length) {
                for (const contender of workers) contender.stdin.end(request);
              }
              if (line.startsWith("profile-bound ")) result = line.slice("profile-bound ".length);
            });
            worker.stderr.on("data", (chunk: Buffer) => {
              diagnostics = (diagnostics + chunk.toString("utf8")).slice(-1000);
            });
            worker.stdin.on("error", reject);
            worker.once("error", reject);
            worker.once("close", (code) => {
              if (code !== 0 || !result) {
                reject(new Error(`Binding worker ended with status ${code}. ${diagnostics}`));
                return;
              }
              try {
                resolve(JSON.parse(result));
              } catch (error) {
                reject(error);
              }
            });
          }
        )
    )
  );
}

test.before(async () => {
  await updateSettings({ mcpEnabled: true, mcpTransport: "streamable-http", requireLogin: true });
});

test.after(() => {
  closeAuditDb();
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

test("scoped HTTP tools keep immutable native bindings and reject cross-key access", async (context) => {
  const aliases = {
    planner: "combo/native-plan-leaf",
    executor: "combo/native-execute-leaf",
    reviewer: "combo/native-review-leaf",
  };
  const leafs = [];
  for (const [role, alias] of Object.entries(aliases)) {
    const account = await createProviderConnection({
      provider: "codex",
      authType: "oauth",
      name: `Synthetic ${role}`,
      accessToken: "fixture",
      isActive: true,
    });
    leafs.push(
      await createCombo({
        name: alias.slice("combo/".length),
        strategy: "priority",
        models: [
          { kind: "model", id: `${role}-step`, model: "codex/gpt-5.5", connectionId: account.id },
        ],
      })
    );
  }
  const base = leafs[0];
  const ownerKey = await createApiKey(
    "Scoped profile owner",
    "profile-owner-device",
    CONTROL_SCOPES
  );
  const otherKey = await createApiKey("Different owner", "other-profile-device", CONTROL_SCOPES);
  const connectKey = await createApiKey("MCP transport only", "mcp-transport-device", [
    "mcp:connect",
  ]);
  const owner = { principalId: ownerKey.id };
  const control = await connect(ownerKey.key);
  context.after(() => control.close());
  const other = await connect(otherKey.key);
  context.after(() => other.close());
  const narrow = await connect(connectKey.key);
  context.after(() => narrow.close());

  expectToolError(await narrow.call("get_profile"), "scope_denied");
  const source = await getComboById(String(base.id));
  const create = {
    expectedRevision: 0,
    patch: {
      ownerMode: "native",
      baseComboId: String(base.id),
      nativeRoleAliases: aliases,
      budget: { mode: "native-prompt-enforcement" },
    },
  };
  const { id } = expectProfile(await control.call("patch_profile", create), 1);
  const read = await control.call("get_profile", { profileId: id });
  const capabilities = read.structuredContent?.capabilities as {
    roles: Record<string, { targets: Array<{ route: string; connectionIds: string[] }> }>;
  };
  assert.deepEqual(
    Object.keys(aliases).map((role) => capabilities.roles[role].targets[0].route),
    Object.values(aliases)
  );
  assert.equal(
    new Set(Object.values(capabilities.roles).map(({ targets }) => targets[0].connectionIds[0]))
      .size,
    3
  );
  assert.deepEqual(await getComboById(String(base.id)), source);

  expectToolError(await other.call("get_profile", { profileId: id }), "profile_not_found");
  expectToolError(
    await other.call("bind_session", { profileId: id, sessionId: SESSION }),
    "profile_not_found"
  );
  const pending = await control.call("bind_session", {
    profileId: id,
    sessionId: SESSION.toUpperCase(),
  });
  assert.equal(pending.structuredContent?.status, "pending");
  assert.equal(findOrchestrationSessionProfile(owner, SESSION), null);
  assert.equal(observeOrchestrationSession(owner, "some-other-session").observed, false);
  assert.equal(
    (await control.call("get_activity", { sessionId: SESSION })).structuredContent?.observed,
    false
  );
  assert.equal(observeOrchestrationSession(owner, SESSION).observed, true);
  assert.equal(
    (await control.call("get_activity", { sessionId: SESSION })).structuredContent?.observed,
    true
  );

  const first = getOrBindOrchestrationPrompt(owner, SESSION, FIRST_PROMPT);
  assert.ok(first);
  assert.equal(first.profile.revision, 1);
  const changedPatch = {
    profileId: id,
    expectedRevision: 1,
    patch: { budget: { mode: "native-prompt-enforcement", maxUpstreamCalls: 2 } },
  };
  expectProfile(await control.call("patch_profile", changedPatch), 2);
  expectToolError(await control.call("patch_profile", changedPatch), "profile_revision_conflict");
  const second = getOrBindOrchestrationPrompt(owner, SESSION, SECOND_PROMPT);
  assert.equal(second?.profile.revision, 2);
  const newPrompt = "159d3070-b22c-4fa8-8ee3-f9e2357d19ab";
  const [left, right] = await raceFirstBinding(context, owner, SESSION, newPrompt);
  assert.deepEqual(left, right);
  assert.equal(left.revision, 2);
  assert.deepEqual(left.budget, { mode: "native-prompt-enforcement", maxUpstreamCalls: 2 });
  assert.equal(getOrBindOrchestrationPrompt(owner, SESSION, newPrompt)?.bindingId, left.id);
  assert.equal(
    getOrBindOrchestrationPrompt(owner, SESSION, FIRST_PROMPT)?.bindingId,
    first.bindingId
  );
  assert.equal(getOrBindOrchestrationPrompt(owner, SESSION, FIRST_PROMPT)?.profile.revision, 1);
  assert.deepEqual(await getComboById(String(base.id)), source);

  const admission = createSharedOrchestrationAdmission({
    ownerId: ownerKey.id,
    bindingId: first.bindingId,
    boundAt: first.boundAt,
    budgetPolicy: first.profile.budget,
  });
  assert.ok(admission);
  expectToolError(
    await other.call("cancel_scope", { bindingId: first.bindingId }),
    "activity_not_found"
  );
  assert.equal(
    (await control.call("cancel_scope", { bindingId: first.bindingId })).structuredContent?.state,
    "cancelled"
  );
});

test("gateway profile patch is atomic and restricts stored account pins", async (context) => {
  const accounts = await Promise.all(
    ["planner", "executor", "reviewer"].map((role) =>
      createProviderConnection({
        provider: "codex",
        authType: "oauth",
        name: `Synthetic gateway ${role}`,
        accessToken: "fixture",
        isActive: true,
      })
    )
  );
  const models = ["plan", "execute", "review"].map((id, index) => ({
    kind: "model" as const,
    id,
    model: "codex/gpt-5.5",
    connectionId: accounts[index].id,
  }));
  const combo = await createCombo({
    name: "profile-gateway-root",
    strategy: "pipeline",
    models,
    config: {
      agenticOrchestration: {
        version: 2,
        enabled: true,
        roles: {
          planner: { targetStepIds: ["plan"] },
          executor: { targetStepIds: ["execute"] },
          reviewer: { targetStepIds: ["review"] },
        },
        review: { maxRevisions: 1 },
      },
    },
  });
  const key = await createApiKey("Gateway owner", "gateway-owner-device", CONTROL_SCOPES);
  const restricted = await createApiKey("Restricted", "restricted-gateway-device", CONTROL_SCOPES);
  await updateApiKeyPermissions(restricted.id, { allowedConnections: [String(accounts[0].id)] });
  const control = await connect(key.key);
  context.after(() => control.close());
  const narrow = await connect(restricted.key);
  context.after(() => narrow.close());

  const initial = {
    expectedRevision: 0,
    patch: { ownerMode: "gateway", baseComboId: String(combo.id) },
  };
  expectToolError(await narrow.call("patch_profile", initial), "invalid_orchestration_profile");
  const { id } = expectProfile(await control.call("patch_profile", initial), 1);
  const selected = expectProfile(
    await control.call("patch_profile", {
      profileId: id,
      expectedRevision: 1,
      patch: { roles: { reviewer: null } },
    }),
    2
  );
  assert.equal(selected.roles?.reviewer, undefined);
  assert.equal(selected.roles?.executor?.primaryStepId, "execute");
  expectToolError(
    await control.call("patch_profile", {
      profileId: id,
      expectedRevision: 2,
      patch: {
        roles: {
          planner: { primaryStepId: "unknown-step", fallbackStepIds: [], reasoningMode: "inherit" },
        },
      },
    }),
    "invalid_orchestration_profile"
  );
  expectProfile(await control.call("get_profile", { profileId: id }), 2);
  assert.ok((await getComboById(String(combo.id)))?.config);
});
