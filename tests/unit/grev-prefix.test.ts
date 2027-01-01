import test from "node:test";
import assert from "node:assert/strict";
import { grevPrefix } from "../../open-sse/handlers/chatCore/grevPrefix.ts";
import { DEFAULT_MEMORY_SETTINGS } from "../../src/lib/memory/settings.ts";

const settings = {
  ...DEFAULT_MEMORY_SETTINGS,
  enabled: true,
  skillsEnabled: true,
};
const intro = { role: "system", content: "client" };
const user = { role: "user", content: "chapter one" };
const tool = { type: "function", function: { name: "client" } };
function setup(session: string) {
  let calls = 0,
    revision = "one";
  const scope = { principal: "principal", session, enabled: true };
  const input = {
    body: { messages: [intro, user], tools: [tool] },
    sourceFormat: "openai",
    targetFormat: "openai",
    provider: "llama-cpp",
    memoryOwnerId: "owner",
    effectiveModel: "qwen",
    backgroundReason: null,
    log: null,
  };
  const inject: Parameters<typeof grevPrefix>[0] = async ({ body }) => {
    calls++;
    const messages = body.messages as unknown[];
    return {
      memorySettings: settings,
      memoryText: "memory" + calls,
      builtinToolNames: ["save"],
      injectedCustomSkillNames: ["skill" + calls],
      body: {
        ...body,
        messages: [
          ...messages.slice(0, -1),
          { role: "system", content: "memory" + calls },
          { role: "system", content: "guide" + calls },
          messages.at(-1),
        ],
        tools: [...(body.tools as unknown[]), { name: "skill" + calls }],
      },
    };
  };
  const run = (
    changes: Partial<Parameters<typeof grevPrefix>[2]> = {},
    context: Partial<typeof scope> = {}
  ) =>
    grevPrefix(inject, { ...scope, ...context }, { ...input, ...changes }, async () => ({
      settings,
      revision,
    }));
  return { run, input, count: () => calls, update: () => (revision = "two") };
}
test("only injected context is pinned, preserving tool results and current options", async () => {
  const { run, input, count } = setup("chat");
  const start = await run();
  const before = structuredClone(start.body);
  start.builtinToolNames.push("transient");
  (start.body.tools as unknown[]).pop();
  const tail = [
    { role: "assistant", tool_calls: [{ id: "a" }] },
    { role: "tool", tool_call_id: "a", content: "fresh" },
    { role: "user", content: "chapter two" },
  ];
  const next = await run({
    body: { ...input.body, messages: [intro, user, ...tail], max_tokens: 57 },
  });
  assert.equal(count(), 1);
  assert.deepEqual(next.body, {
    ...before,
    messages: [...(before.messages as unknown[]), ...tail],
    max_tokens: 57,
  });
  assert.deepEqual(next.builtinToolNames, ["save"]);
  assert.deepEqual(next.injectedCustomSkillNames, ["skill1"]);
  assert.deepEqual(input.body.messages, [intro, user]);
});
test("different owner, principal, session, model, client tool, first user or policy gets a fresh setup", async () => {
  const { run, input, count, update } = setup("isolate");
  await run();
  await run({ memoryOwnerId: "second" });
  await run({}, { principal: "second" });
  await run({}, { session: "second" });
  await run({ effectiveModel: "other" });
  await run({ body: { ...input.body, tools: [] } });
  await run({
    body: { ...input.body, messages: [{ role: "user", content: "reset" }] },
  });
  update();
  await run();
  await run();
  assert.equal(count(), 8);
});
test("bypasses opted out, unscoped, explicit skill, background and unsupported requests", async () => {
  const { run, input, count } = setup("pass");
  await run();
  await run({}, { enabled: false });
  await run({}, { session: "" });
  await run({ memoryOwnerId: null });
  await run({ backgroundReason: "classifier" });
  await run({ provider: "other" });
  await run({ body: { ...input.body, cache_prompt: false } });
  await run({
    body: {
      ...input.body,
      messages: [intro, user, { role: "user", content: "/skill example" }],
    },
  });
  await run();
  assert.equal(count(), 8);
});
