import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

const stub =
  "data:text/javascript," +
  encodeURIComponent(`
export const calls = [];
export async function safeOutboundFetch(url, init) {
  calls.push({url,...init});
  return Response.json([[], {id:"job"}, {done:true}, {generations:[]}, {}][calls.length-1]);
}
export const saveCallLog = async () => {};
export const fetchRemoteImage = async () => { throw Error("unexpected download"); };
`);
const hook = registerHooks({
  resolve(id, context, next) {
    return [
      "@/shared/network/safeOutboundFetch",
      "../../imageResult.ts",
      "../../../utils/remoteMediaFetch.ts",
    ].includes(id)
      ? { shortCircuit: true, url: stub }
      : next(id, context);
  },
});
test("Horde generation uses bounded API calls and cancels independently of the caller", async (t) => {
  t.after(() => hook.deregister());
  const { calls } = await import(stub);
  const { aiHordeImageCatalog, AI_HORDE_CLIENT_AGENT } =
    await import("../../open-sse/services/aihordeImageCatalog.ts");
  const { handleAiHordeImageGeneration } =
    await import("../../open-sse/handlers/imageGeneration/providers/aihorde.ts");
  t.mock.method(Date, "now", () => 1700000000000);
  const { signal } = new AbortController();
  await aiHordeImageCatalog.refresh({ signal });
  const common = { Accept: "application/json", "Client-Agent": AI_HORDE_CLIENT_AGENT };
  const base = "https://aihorde.net/api/v2/";
  assert.deepEqual(calls[0], {
    url: base + "status/models?type=image",
    guard: "none",
    timeoutMs: 15000,
    method: "GET",
    headers: common,
    signal,
  });
  aiHordeImageCatalog.setFetch(async () => Response.json([{ name: "model", count: 1 }]));
  await aiHordeImageCatalog.refresh();
  const result = await handleAiHordeImageGeneration({
    provider: "aihorde",
    model: "model",
    credentials: { apiKey: "mock" },
    body: { model: "model", prompt: "fox" },
    signal,
    timeoutMs: 4500,
  });
  assert.equal(result.success, false);
  const headers = { ...common, apikey: "mock", "Content-Type": "application/json" };
  const bounded = { headers, signal, timeoutMs: 4500, guard: "none" };
  assert.equal(JSON.parse(calls[1].body).prompt, "fox");
  assert.deepEqual(calls.slice(1), [
    { ...bounded, url: base + "generate/async", method: "POST", body: calls[1].body },
    { ...bounded, url: base + "generate/check/job" },
    { ...bounded, url: base + "generate/status/job" },
    {
      headers,
      url: base + "generate/status/job",
      method: "DELETE",
      guard: "none",
      timeoutMs: 30000,
    },
  ]);
});
