import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

const usage =
  "data:text/javascript," +
  encodeURIComponent(`
  export const calls = [];
  export function saveCallLog(entry) {
    calls.push(entry);
    return entry.status === 200 ? new Promise(() => {}) : Promise.reject(new Error("log unavailable"));
  }
`);
const hook = registerHooks({
  resolve(specifier, context, next) {
    return specifier === "@/lib/usageDb"
      ? { url: usage, shortCircuit: true }
      : next(specifier, context);
  },
});
const { calls } = (await import(usage)) as { calls: Array<Record<string, unknown>> };
const { handleGeminiMusicGeneration } =
  await import("../../open-sse/handlers/mediaGeneration/geminiMusic.ts");
const { handleMinimaxMusicGeneration } =
  await import("../../open-sse/handlers/mediaGeneration/minimaxMusic.ts");
hook.deregister();

for (const [provider, generate] of [
  ["gemini", handleGeminiMusicGeneration],
  ["minimax", handleMinimaxMusicGeneration],
] as const) {
  for (const success of [true, false]) {
    test(`${provider} logs music ${success ? "success without waiting" : "failure despite a rejected write"}`, async (t) => {
      calls.length = 0;
      const payload =
        provider === "gemini"
          ? {
              candidates: [
                { content: { parts: [{ inlineData: { mimeType: "audio/mp3", data: "YQ==" } }] } },
              ],
            }
          : { data: { audio: "61" } };
      let requestBody: unknown;
      t.mock.method(globalThis, "fetch", async (_url: unknown, init: RequestInit) => {
        requestBody = JSON.parse(String(init.body));
        return Response.json(success ? payload : {}, {
          status: success || provider === "gemini" ? 200 : 429,
        });
      });
      const result = await generate({
        provider,
        model: "music",
        providerConfig: { baseUrl: "https://music.invalid" },
        body: { prompt: "piano" },
        credentials: { apiKey: "test" },
        log: undefined,
      });
      assert.equal(result.success, success);
      const duration = calls[0]?.duration;
      assert.ok(typeof duration === "number" && duration >= 0);
      assert.deepEqual(calls, [
        {
          method: "POST",
          path: "/v1/music/generations",
          provider,
          model: provider + "/music",
          duration,
          ...(success
            ? { status: 200, responseBody: { audio_count: 1 } }
            : provider === "gemini"
              ? { status: 502, error: "Gemini Lyria returned no audio content" }
              : { status: 429, error: "MiniMax music generation failed (429)", requestBody }),
        },
      ]);
    });
  }
}
