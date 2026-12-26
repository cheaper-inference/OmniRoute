import assert from "node:assert/strict";
import test from "node:test";

import { applyBetaRejectionRecovery } from "../../open-sse/executors/base/betaRejectionRecovery.ts";

// An upstream that sends the 400 headers and then stalls must not hold the request in the beta
// recovery: the body is read with the same deadline as the other error-body readers, and the
// refused response is released once the resend goes out.

const EFFORT = "effort-2025-11-24";
const REFUSAL = JSON.stringify({
  type: "error",
  error: {
    type: "invalid_request_error",
    message: `Unexpected value(s) \`${EFFORT}\` for the \`anthropic-beta\` header.`,
  },
});
const ERROR_BODY_READ_TIMEOUT_MS = 5_000;

/** A 400 whose body sends `firstChunk` (if any) and then never ends. */
function stalledRefusal(firstChunk: string | null, onCancel: () => void): Response {
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      if (firstChunk) controller.enqueue(new TextEncoder().encode(firstChunk));
    },
    cancel: onCancel,
  });
  return new Response(stream, { status: 400, headers: { "content-type": "application/json" } });
}

const okReply = () => new Response("{}", { status: 200 });

function paramsFor(
  response: Response,
  fetchFn: (url: string, init: RequestInit) => Promise<Response>
) {
  return {
    response,
    url: "https://relay.example/v1/messages",
    provider: "claude",
    connectionId: null,
    headers: { "anthropic-beta": `claude-code-20250219,${EFFORT}` } as Record<string, string>,
    clientBeta: EFFORT,
    fetchOptions: { method: "POST", body: "{}" } as RequestInit,
    fetchFn,
  };
}

/** Advance the error-body deadline and report whether the recovery finished by then. */
async function settle<T>(
  context: { mock: { timers: { tick(ms: number): void } } },
  pending: Promise<T>
): Promise<T | "hung"> {
  for (let i = 0; i < 5; i++) await new Promise((resolve) => setImmediate(resolve));
  context.mock.timers.tick(ERROR_BODY_READ_TIMEOUT_MS);
  const hung = new Promise<"hung">((resolve) =>
    setImmediate(() => setImmediate(() => resolve("hung")))
  );
  return Promise.race([pending, hung]);
}

test("a 400 whose body never ends is returned after the read deadline, not held", async (context) => {
  context.mock.timers.enable({ apis: ["setTimeout"] });
  let sends = 0;
  const refused = stalledRefusal(null, () => {});
  const outcome = await settle(
    context,
    applyBetaRejectionRecovery(
      paramsFor(refused, async () => {
        sends++;
        return okReply();
      })
    )
  );
  assert.notEqual(outcome, "hung", "the recovery still waits for the 400 body");
  assert.equal(outcome, refused, "nothing to recover from: the refusal goes back as it is");
  assert.equal(sends, 0);
});

test("a refusal read before the deadline still resends, and the refused body is cancelled", async (context) => {
  context.mock.timers.enable({ apis: ["setTimeout"] });
  let cancelled = false;
  let sends = 0;
  const resent = okReply();
  const outcome = await settle(
    context,
    applyBetaRejectionRecovery(
      paramsFor(
        stalledRefusal(REFUSAL, () => {
          cancelled = true;
        }),
        async (_url, init) => {
          sends++;
          assert.equal(
            (init.headers as Record<string, string>)["anthropic-beta"],
            "claude-code-20250219"
          );
          return resent;
        }
      )
    )
  );
  assert.notEqual(outcome, "hung", "the recovery still waits for the 400 body");
  assert.equal(outcome, resent);
  assert.equal(sends, 1);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(cancelled, true, "the refused response body is still open after the resend");
});
