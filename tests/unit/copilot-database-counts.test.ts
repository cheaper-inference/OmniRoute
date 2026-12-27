/**
 * The copilot's system prompt and its built-in architecture answer describe the database layer.
 * They used to say how many modules and migrations it has ("45+", "55+"), and nothing updated
 * those numbers as the code grew.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { getCopilotSystemPrompt } = await import("../../src/lib/copilot/systemPrompt.ts");
const { processCopilotChat } = await import("../../src/lib/copilot/engine.ts");

test("the copilot describes the database layer without counting it", async () => {
  const { message } = await processCopilotChat({
    messages: [{ role: "user", content: "Explain the architecture" }],
  });
  for (const [name, text] of [
    ["system prompt", getCopilotSystemPrompt()],
    ["architecture answer", message],
  ]) {
    const lines = text.split("\n").filter((l) => /src\/lib\/db\/|migrationRunner/.test(l));
    assert.ok(lines.length > 0, `${name} no longer describes src/lib/db/`);
    for (const line of lines) assert.doesNotMatch(line, /\d/, name);
  }
});
