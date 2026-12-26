import assert from "node:assert/strict";
import test from "node:test";

import { handleFusionChat } from "../../open-sse/services/fusion.ts";

test("fusion reports HTTP, empty and malformed answers in panel order", async () => {
  const noop = () => {};
  const response = await handleFusionChat({
    body: { messages: [{ role: "user", content: "hello" }] },
    models: ["test/busy", "test/empty", "test/broken"],
    log: { info: noop, warn: noop, error: noop, debug: noop },
    handleSingleModel: async (_body, model) => {
      if (model === "test/busy") return new Response(null, { status: 429 });
      if (model === "test/empty") return Response.json({ choices: [] });
      return new Response("invalid json");
    },
  });
  assert.equal(response.status, 503);
  const body = await response.json();
  assert.match(
    body.error.message,
    /test\/busy=status_429, test\/empty=empty_content, test\/broken=unparseable/
  );
});
