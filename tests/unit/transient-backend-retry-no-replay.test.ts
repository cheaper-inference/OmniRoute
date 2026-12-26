import assert from "node:assert/strict";
import test from "node:test";
import { runWithTransientBackendRetry } from "../../open-sse/services/transientBackendRetry.ts";
import {
  markNoReplayResponse,
  markNoSameConnectionReplayResponse,
} from "../../open-sse/utils/noReplayResponse.ts";

for (const status of [502, 503, 504]) {
  test(`a marked ${status} stops retries without sleeping or firing the retry hook`, async () => {
    const marked = markNoReplayResponse(new Response(null, { status }));
    const events: string[] = [];
    const result = await runWithTransientBackendRetry(
      async () => {
        events.push("call");
        return marked;
      },
      {
        onRetry: () => events.push("retry"),
        sleep: async () => {
          events.push("sleep");
        },
      }
    );
    assert.equal(result, marked);
    assert.deepEqual(events, ["call"]);
  });

  test(`a failover-only ${status} stops a same-connection retry without sleeping`, async () => {
    const marked = markNoSameConnectionReplayResponse(new Response(null, { status }));
    const events: string[] = [];
    const result = await runWithTransientBackendRetry(
      async () => {
        events.push("call");
        return marked;
      },
      {
        onRetry: () => events.push("retry"),
        sleep: async () => {
          events.push("sleep");
        },
      }
    );
    assert.equal(result, marked);
    assert.deepEqual(events, ["call"]);
  });
}
