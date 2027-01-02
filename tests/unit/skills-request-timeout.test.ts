import assert from "node:assert/strict";
import test from "node:test";
import { fetchSkillMd, searchSkillsSh } from "@/lib/skills/skillssh";

for (const [label, request] of [
  ["search", () => searchSkillsSh("example")],
  ["markdown", () => fetchSkillMd("owner/repo", "example")],
] as const) {
  test(`${label} keeps the deadline active while the response body stalls`, async (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    let signal: AbortSignal | undefined;
    t.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit) => {
      signal = init.signal ?? undefined;
      assert.ok(signal);
      const body = new ReadableStream<Uint8Array>({
        start(controller) {
          signal?.addEventListener("abort", () => controller.error(new Error("cancelled")));
        },
      });
      return new Response(body);
    });
    const pending = request();
    await new Promise<void>((resolve) => setImmediate(resolve));
    t.mock.timers.tick(14999);
    assert.equal(signal?.aborted, false);
    t.mock.timers.tick(1);
    assert.equal(signal?.aborted, true);
    await assert.rejects(pending, /cancelled/);
  });
}
