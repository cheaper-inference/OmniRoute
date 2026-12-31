import assert from "node:assert/strict";
import test from "node:test";

import { createPlaygroundImageStreamResponse } from "../../src/lib/playground/imageGenerationStream.ts";

for (const source of ["reader", "request"]) {
  test("playground image stream preserves the first abort reason from the " + source, async () => {
    const client = new AbortController();
    const request = new Request("https://example.org/images", { signal: client.signal });
    const reasons: unknown[] = [];
    const response = createPlaygroundImageStreamResponse(
      request,
      undefined,
      (forwarded) =>
        new Promise<Response>((resolve) => {
          forwarded.signal.addEventListener(
            "abort",
            () => {
              reasons.push(forwarded.signal.reason);
              resolve(new Response("late result"));
            },
            { once: true }
          );
        })
    );
    assert.ok(response.body);
    const reader = response.body.getReader();
    try {
      const first = await reader.read();
      assert.equal(new TextDecoder().decode(first.value), ": keepalive\n\n");
      const reason = { source };
      if (source === "reader") await reader.cancel(reason);
      else client.abort(reason);
      client.abort("later");
      assert.equal((await reader.read()).done, true);
      assert.equal(reasons.length, 1);
      assert.equal(reasons[0], reason);
    } finally {
      await reader.cancel();
      reader.releaseLock();
    }
  });
}
