import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";
import { setImmediate } from "node:timers/promises";

test("compression writes are lazy, ordered and isolate receipt failures", async (t) => {
  const stub =
    "data:text/javascript," +
    encodeURIComponent(`
 export const calls=[];
 export function insertCompressionAnalyticsRow(row){
   calls.push(["insert",row.request_id,row.original_tokens]);
   if(row.request_id==="bad") throw new Error("insert failed");
 }
 export function attachCompressionUsageReceipt(id,usage,source){
   calls.push(["receipt",id,usage,source]);
   throw new Error("receipt failed");
 }
 `);
  let imports = 0;
  const hook = registerHooks({
    resolve(id, context, next) {
      if (id === "@/lib/db/compressionAnalytics" || id === "@/lib/db/compressionAnalytics.ts") {
        imports++;
        return { url: stub, shortCircuit: true };
      }
      return next(id, context);
    },
  });
  t.after(() => hook.deregister());
  const { writeCavemanOutputAnalytics } =
    await import("../../open-sse/handlers/chatCore/cavemanOutputAnalytics.ts");
  const { attachCompressionUsageReceiptAfterAnalytics: attach } =
    await import("../../open-sse/handlers/chatCore/compressionUsageReceipt.ts");
  const usage = { prompt_tokens: 12 };
  assert.equal(
    attach(usage, "provider", {
      pendingWrite: Promise.reject(new Error("prior failure")),
      skillRequestId: "failed",
    }),
    undefined
  );
  await setImmediate();
  assert.equal(imports, 0);

  const warnings: unknown[][] = [];
  const args = {
    comboName: null,
    provider: null,
    compressionComboId: null,
    estimatedTokens: 10,
    skillRequestId: "req",
    cavemanOutputModeIntensity: "heavy",
    log: { warn: (...args: unknown[]) => warnings.push(args) },
  };
  const pendingWrite = writeCavemanOutputAnalytics(args);
  assert.ok(pendingWrite instanceof Promise);
  args.estimatedTokens = 12;
  const ctx = { pendingWrite, skillRequestId: args.skillRequestId };
  assert.equal(attach(usage, "stream", ctx), undefined);
  ctx.skillRequestId = "changed";
  await pendingWrite;
  const { calls } = await import(stub);
  await setImmediate();
  assert.deepEqual(calls, [
    ["insert", "req", 12],
    ["receipt", "req", usage, "stream"],
  ]);
  assert.deepEqual(warnings, []);
  await writeCavemanOutputAnalytics({ ...args, skillRequestId: "bad" });
  assert.deepEqual(warnings, [
    ["COMPRESSION", "Caveman output analytics write skipped: insert failed"],
  ]);
});
