import assert from "node:assert/strict";
import { dirname, join } from "node:path";
import test from "node:test";

import type {
  AgyAccountTier,
  AgyPromptInput,
  AgyTurnResult,
} from "../../open-sse/services/agyCliAcp.ts";
import { installFakeAgy } from "./agy-acp-fake.ts";

const fake = installFakeAgy();
const root = dirname(fake.path);
const env = {
  DATA_DIR: root,
  AGY_CLI_ACCOUNTS_DIR: join(root, "homes"),
  AGY_PATH: fake.path,
  OMNIROUTE_AGY_AUTOINSTALL: "0",
};
const saved = Object.keys(env).map((key) => [key, process.env[key]] as const);
Object.assign(process.env, env);
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const db = await import("../../src/lib/db/providers.ts");
const { executeViaAgyCli } = await import("../../open-sse/executors/agyCliExecutor.ts");
const { canServeAgyAcpModel } = await import("../../open-sse/services/agyAcpEligibility.ts");
const { AgyAcpProcess } = await import("../../open-sse/services/agyCliAcp.ts");
const { runWithDirectFetchContext } = await import("../../open-sse/utils/proxyFetch.ts");

test.after(() => {
  resetDbInstance();
  for (const [key, value] of saved) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  fake.cleanup();
});

test("chat preserves trial evidence, accepts explicit changes and ignores an old home", async (t) => {
  const initial = {
    agyHome: "aaaaaaaa",
    agyStorage: "file",
    agyTier: "Pro",
    agyTierId: "pro-trial",
  };
  const row = await db.createProviderConnection({
    provider: "agy-acp",
    authType: "none",
    name: "ACP tier",
    providerSpecificData: initial,
  });
  const connectionId = String(row.id);
  let tier: AgyAccountTier = { name: "Google AI Pro" };
  const reply = async (input: AgyPromptInput): Promise<AgyTurnResult> => {
    input.onText?.("answer");
    return {
      text: "answer",
      thinking: "",
      stopReason: "end_turn",
      toolCalls: [],
      sessionId: null,
      model: null,
      tier,
    };
  };
  t.mock.method(AgyAcpProcess.prototype, "prompt", reply);
  const turn = async (providerSpecificData: Record<string, unknown>, stream: boolean) => {
    const { response } = await runWithDirectFetchContext(() =>
      executeViaAgyCli({
        provider: "agy-acp",
        model: "gemini-4-hydrogen",
        credentials: { connectionId, providerSpecificData },
        body: { request: { cwd: root, contents: [{ role: "user", parts: [{ text: "hi" }] }] } },
        stream,
      })
    );
    assert.equal(response.status, 200);
    assert.match(await response.text(), /answer/);
    const stored = await db.getProviderConnectionById(connectionId);
    return stored?.providerSpecificData as Record<string, unknown>;
  };

  const trial = await turn(initial, false);
  assert.equal(trial.agyTier, "Google AI Pro");
  assert.equal(trial.agyTierId, "pro-trial");
  assert.equal(canServeAgyAcpModel("gemini-4-neon", trial), false);
  assert.equal((await turn(trial, true)).agyTierId, "pro-trial");

  tier = { name: "Paid Pro" };
  const paid = await turn(trial, true);
  assert.equal(paid.agyTierId, undefined);
  assert.equal(canServeAgyAcpModel("gemini-4-neon", paid), true);
  tier = { name: "Google AI Pro" };
  assert.equal((await turn(paid, false)).agyTier, "Paid Pro");

  tier = { name: "Google AI Pro", id: "pro-trial" };
  const changed = await turn(paid, true);
  assert.equal(changed.agyTierId, "pro-trial");
  assert.equal(canServeAgyAcpModel("gemini-4-neon", changed), false);

  tier = { name: "Google AI Pro", id: "pro-paid" };
  const upgraded = await turn(changed, false);
  assert.equal(upgraded.agyTierId, "pro-paid");
  assert.equal(canServeAgyAcpModel("gemini-4-neon", upgraded), true);

  await db.mergeConnectionProviderSpecificData(connectionId, { agyHome: "bbbbbbbb" });
  tier = { name: "Google AI Pro", id: "pro-trial" };
  assert.equal((await turn(upgraded, false)).agyTierId, "pro-paid");
});
