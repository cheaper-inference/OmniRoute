import test from "node:test";
import assert from "node:assert/strict";

const { runWithTransientBackendRetry } =
  await import("../../open-sse/services/transientBackendRetry.ts");
const { markLocalProcessPressureResponse } =
  await import("../../open-sse/utils/localPressureResponse.ts");

function run(action: () => Promise<Response>) {
  const sleeps: number[] = [];
  const result = runWithTransientBackendRetry(action, {
    source: "global-fallback",
    sleep: async (ms: number) => {
      sleeps.push(ms);
    },
  });
  return { result, sleeps };
}

test("a local-pressure 503 is returned at once, without a retry", async () => {
  let calls = 0;
  const { result, sleeps } = run(async () => {
    calls += 1;
    return markLocalProcessPressureResponse(
      new Response("{}", { status: 503, headers: { "Retry-After": "5" } })
    );
  });
  assert.equal((await result).status, 503);
  assert.equal(calls, 1);
  assert.deepEqual(sleeps, []);
});

test("an unmarked 503 is still retried up to 3 attempts", async () => {
  let calls = 0;
  const { result, sleeps } = run(async () => {
    calls += 1;
    return new Response("{}", { status: 503 });
  });
  assert.equal((await result).status, 503);
  assert.equal(calls, 3);
  assert.equal(sleeps.length, 2);
});

test("a 503 that turns into a 200 on the second attempt is returned as 200", async () => {
  let calls = 0;
  const { result } = run(async () => {
    calls += 1;
    return calls === 1 ? new Response("{}", { status: 503 }) : new Response("{}", { status: 200 });
  });
  assert.equal((await result).status, 200);
  assert.equal(calls, 2);
});
