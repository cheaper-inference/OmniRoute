import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import {
  createInvocationId,
  resetComboTraceStore,
  startComboTrace,
} from "../../open-sse/services/combo/decisionTrace.ts";
import {
  currentOrchestrationInvocationId,
  runWithOrchestrationPhase,
  runWithOrchestrationProvider,
  runWithOrchestrationRequest,
} from "../../open-sse/services/orchestrationRequest.ts";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-orchestration-log-"));
const originalDataDir = process.env.DATA_DIR;
const originalPassword = process.env.INITIAL_PASSWORD;
process.env.DATA_DIR = dataDir;
process.env.INITIAL_PASSWORD = "local-fixture-password";

const core = await import("../../src/lib/db/core.ts");
const { getCallLogs, saveCallLog, waitForCallLogSaves } =
  await import("../../src/lib/usage/callLogs.ts");
const { persistAttemptLogs } = await import("../../open-sse/handlers/chatCore/attemptLogging.ts");
const { GET: logDetail } = await import("../../src/app/api/logs/[id]/route.ts");
const { GET: comboTrace } = await import("../../src/app/api/usage/combo-trace/[id]/route.ts");

test.after(() => {
  resetComboTraceStore();
  core.resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
  if (originalPassword === undefined) delete process.env.INITIAL_PASSWORD;
  else process.env.INITIAL_PASSWORD = originalPassword;
});

const correlationId = "same-client-id";

function save(model: string, noLog = false) {
  return saveCallLog({
    method: "POST",
    path: "/v1/chat/completions",
    status: 200,
    duration: 7,
    provider: "openai",
    model,
    comboName: "production-workflow",
    correlationId,
    noLog,
  });
}

const routeContext = (id: string) => ({ params: Promise.resolve({ id }) });
const trusted = undefined as unknown as Request;

test("the authorized request detail exposes a live role trace only for its exact call log", async () => {
  const invocationId = createInvocationId();
  startComboTrace(invocationId, { strategy: "pipeline", comboName: "production-workflow" });

  const finishStream = await runWithOrchestrationRequest(
    undefined,
    undefined,
    () =>
      runWithOrchestrationPhase(
        { role: "executor", phase: "execute", target: "openai/role" },
        async () => {
          await runWithOrchestrationProvider(
            { provider: "openai", model: "role" },
            async () => null,
            async () => null,
            async () => new Response(null)
          );
          await save("role");
          await save("no-log", true);
          const orchestrationInvocationId = currentOrchestrationInvocationId();
          return () =>
            persistAttemptLogs(
              { status: 200 },
              {
                traceId: "completed-stream",
                orchestrationInvocationId,
                provider: "openai",
                model: "streamed-role",
                requestedModel: "streamed-role",
                connectionId: null,
                skillRequestId: "streamed-role",
                detailedLoggingEnabled: false,
                reqLogger: null,
                pendingRequestId: null,
                clientRawRequest: { endpoint: "/v1/chat/completions" },
                credentials: null,
                startTime: Date.now(),
                body: null,
                sourceFormat: "openai",
                targetFormat: "openai",
                comboName: "production-workflow",
                comboStepId: null,
                comboExecutionKey: null,
                tokensCompressed: 0,
                apiKeyInfo: null,
                noLogEnabled: false,
                correlationId,
              }
            );
        }
      ),
    { invocationId }
  );
  assert.equal(currentOrchestrationInvocationId(), undefined);
  finishStream();
  await save("ordinary");
  assert.equal(await waitForCallLogSaves(5000), true);

  const rows = await getCallLogs({});
  const byModel = new Map(rows.map((row) => [row.model, row.id]));
  const roleRow = byModel.get("role");
  const privateRow = byModel.get("no-log");
  const ordinaryRow = byModel.get("ordinary");
  const streamedRow = byModel.get("streamed-role");
  assert.ok(roleRow && privateRow && ordinaryRow && streamedRow);
  assert.notEqual(roleRow, correlationId);

  const denied = await logDetail(
    new Request(`http://localhost/api/logs/${roleRow}`),
    routeContext(roleRow)
  );
  assert.equal(denied.status, 401);
  assert.equal((await denied.text()).includes(invocationId), false);
  const deniedTrace = await comboTrace(
    new Request(`http://localhost/api/usage/combo-trace/${invocationId}`),
    routeContext(invocationId)
  );
  assert.equal(deniedTrace.status, 401);

  const roleResponse = await logDetail(trusted, routeContext(roleRow));
  assert.equal(roleResponse.status, 200);
  assert.equal((await roleResponse.json()).comboTraceInvocationId, invocationId);
  const streamedResponse = await logDetail(trusted, routeContext(streamedRow));
  assert.equal(streamedResponse.status, 200);
  assert.equal((await streamedResponse.json()).comboTraceInvocationId, invocationId);
  for (const id of [ordinaryRow, privateRow]) {
    const response = await logDetail(trusted, routeContext(id));
    assert.equal(response.status, 200);
    assert.equal("comboTraceInvocationId" in (await response.json()), false);
  }
  const trace = await comboTrace(trusted, routeContext(invocationId));
  assert.equal(trace.status, 200);
  assert.deepEqual(
    (await trace.json()).orchestrationAttempts.map((attempt: { role: string }) => attempt.role),
    ["executor"]
  );

  resetComboTraceStore();
  const unavailable = await logDetail(trusted, routeContext(roleRow));
  assert.equal(unavailable.status, 200);
  assert.equal("comboTraceInvocationId" in (await unavailable.json()), false);
});
