import test from "node:test";
import assert from "node:assert/strict";

const { OPENAI_RESPONSES_ERROR_FRAME, withEarlyStreamKeepalive } = await import(
  "../../open-sse/utils/earlyStreamKeepalive.ts"
);

async function readAll(response: Response): Promise<string> {
  const reader = response.body!.getReader();
  const decoder = new TextDecoder();
  let out = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    out += decoder.decode(value);
  }
  return out;
}

function lastDataPayload(body: string): Record<string, unknown> {
  const dataLines = [...body.matchAll(/^data: (.+)$/gm)]
    .map((m) => m[1])
    .filter((payload) => payload !== "[DONE]");
  return JSON.parse(dataLines[dataLines.length - 1]);
}

test("static Responses error frame is a terminal response.failed event", () => {
  const payload = JSON.parse(
    new TextDecoder().decode(OPENAI_RESPONSES_ERROR_FRAME).replace(/^data: /, "")
  );
  assert.equal(payload.type, "response.failed");
  assert.equal((payload.response as { status?: string }).status, "failed");
  assert.equal((payload.response as { error?: { code?: string } }).error?.code, "stream_error");
});

test("Responses post-keepalive failure emits a terminal response.failed frame", async () => {
  const { promise: slowFail, resolve: resolveFailure } = Promise.withResolvers<Response>();
  const result = await withEarlyStreamKeepalive(slowFail, {
    thresholdMs: 20,
    intervalMs: 20,
    errorFrame: OPENAI_RESPONSES_ERROR_FRAME,
  });
  resolveFailure(
    new Response(JSON.stringify({ error: { message: "boom", code: "bad_request" } }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    })
  );

  assert.equal(result.status, 200);
  const payload = lastDataPayload(await readAll(result));
  assert.equal(payload.type, "response.failed");
  const responseBody = payload.response as { status?: string; error?: { message?: string } };
  assert.equal(responseBody.status, "failed");
  assert.equal(responseBody.error?.message, "boom");
});
