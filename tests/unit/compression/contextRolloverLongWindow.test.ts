import test from "node:test";
import assert from "node:assert/strict";
import {
  appendPreservingCcrEngine,
  retrieveBlock,
} from "../../../open-sse/services/compression/engines/appendPreservingCcr/index.ts";

for (const limit of [512_000, 600_000, 768_000]) {
  test("stable archive and recoverable sections across three replays at " + limit, () => {
    const principalId = "window-" + limit;
    const history = Array.from({ length: 48 }, (_, i) => [
      {
        role: "user",
        content:
          "question " +
          i +
          " " +
          String.fromCharCode(65 + (i % 26)).repeat(Math.ceil((limit * 3.8) / 48)),
      },
      { role: "assistant", content: "reference " + i },
    ]).flat();
    let previous: string[] = [];
    for (let turn = 0; turn < 3; turn++) {
      const last = { role: "user", content: "next " + turn };
      const response = appendPreservingCcrEngine.apply(
        { messages: [...history, last] },
        { principalId, modelContextLimit: limit, requestMaxTokens: 2048 }
      );
      assert.equal(response.compressed, true);
      const sent = response.body.messages as typeof history;
      assert.deepEqual(sent.at(-1), last);
      const markers = sent
        .filter((m) => m.content.startsWith("[CCR retrieve "))
        .map((m) => m.content);
      assert.ok(markers.length > 0);
      assert.deepEqual(markers.slice(0, previous.length), previous);
      const contents = markers.map((m) =>
        retrieveBlock(m.match(/hash=([0-9a-f]{24})/)![1], principalId)
      );
      assert.ok(contents.every(Boolean));
      assert.ok(contents.join("").includes(history[0].content + "\n\nreference 0"));
      previous = markers;
      history.push(
        { role: "user", content: "addition " + turn + " " + "X".repeat(96000) },
        { role: "assistant", content: "acknowledged" }
      );
    }
  });
}
