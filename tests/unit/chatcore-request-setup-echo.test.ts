import assert from "node:assert/strict";
import { test } from "node:test";

import {
  resolveChatCoreRequestSetup,
  resolveClientEchoModel,
} from "../../open-sse/handlers/chatCore/requestSetup.ts";

test("absent or non-object client snapshots fall back to the dispatched model name", () => {
  const { requestedModel } = resolveChatCoreRequestSetup({}, { model: "provider/leaf" }, "leaf");
  for (const snapshot of [undefined, null, "client-alias", false, 42]) {
    assert.equal(resolveClientEchoModel(snapshot, requestedModel), "provider/leaf");
  }
});

test("blank and non-string client models cannot replace a usable request name", () => {
  for (const model of [undefined, null, "", " \t\n", 12, ["team/alias"], { id: "team/alias" }]) {
    assert.equal(resolveClientEchoModel({ model }, "team/default"), "team/default");
  }
});

test("the resolved model is the final fallback when both request names are missing", () => {
  const { requestedModel } = resolveChatCoreRequestSetup(null, { model: "  " }, "leaf");
  assert.equal(resolveClientEchoModel({}, requestedModel), "leaf");
  assert.equal(resolveClientEchoModel({ model: "team/alias" }, requestedModel), "team/alias");
});
