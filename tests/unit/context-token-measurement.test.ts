import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../_setup/tempDataDir";

const { cleanup } = createTempDataDir("omniroute-context-measurement-");
test.after(cleanup);
const { measureContextTokenCounts } =
  await import("../../open-sse/handlers/chatCore/contextTokenMeasurement.ts");
const { estimateTokens } = await import("../../open-sse/services/contextManager.ts");

test("translated declarations use their original names and keep deferred tools separate", () => {
  const skill = { name: "translated" };
  const deferred = { name: "later", defer_loading: true };
  const counts = measureContextTokenCounts(
    {
      request: { tools: [{ functionDeclarations: [skill, deferred] }] },
      _toolNameMap: new Map([["translated", "lookup"]]),
    },
    { skillToolNames: ["lookup"], memoryToolNames: [] }
  );
  assert.equal(counts?.skills, estimateTokens(skill));
  assert.equal(counts?.deferred, estimateTokens(deferred));
  assert.equal(counts?.tools, 0);
});

test("a mixed namespace charges only its deferred children to the deferred category", () => {
  const active = { name: "active" };
  const deferred = { function: { name: "later", defer_loading: true } };
  const namespace = { type: "namespace", name: "tools", tools: [active, deferred] };
  const counts = measureContextTokenCounts({ tools: [namespace] });
  assert.equal(counts?.deferred, estimateTokens([deferred]));
  assert.equal(counts?.tools, estimateTokens({ ...namespace, tools: [active] }));
  assert.deepEqual(namespace.tools, [active, deferred]);
});

test("memory is counted once across mixed parts and repeated messages", () => {
  const memoryText = "Remember the preferred format";
  const system = { role: "system", parts: [null, { text: memoryText }] };
  const user = { role: "user", content: [{ text: memoryText }] };
  const counts = measureContextTokenCounts(
    { contents: [system, user] },
    {
      memoryText,
      memoryToolNames: [],
      skillToolNames: [],
    }
  );
  assert.equal(counts?.memory, estimateTokens(memoryText));
  assert.equal(counts?.context, estimateTokens(system) - estimateTokens(memoryText));
  assert.equal(counts?.messages, estimateTokens(user));
});
