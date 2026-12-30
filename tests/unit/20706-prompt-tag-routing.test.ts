import test from "node:test";
import assert from "node:assert/strict";
import { findTagCombo, routeByPromptTag } from "../../open-sse/services/promptTagRouting.ts";

const COMBOS = ["coding-fast", "audit-pro", "opencode-go"].map((name) => ({ name }));
const comboFor = async (tag: string) => findTagCombo(tag, COMBOS)?.name ?? null;

const user = (content: unknown) => ({ role: "user", content });
const text = (value: string) => ({ type: "text", text: value });

test("a leading tag picks the combo and leaves the text", async () => {
  const body = { model: "coding-fast", messages: [user("[audit-pro]   review the patch")] };
  const routed = await routeByPromptTag(body, comboFor);

  assert.equal(routed?.combo, "audit-pro");
  assert.deepEqual(routed?.body, { ...body, messages: [user("review the patch")] });
  assert.equal(body.messages[0].content, "[audit-pro]   review the patch", "the caller's body");
});

test("the tag holds for the thread until a newer one names another combo", async () => {
  const thread = [
    user("[audit-pro] inspect the logs"),
    { role: "assistant", content: null, tool_calls: [{ id: "call_a", type: "function" }] },
    { role: "tool", tool_call_id: "call_a", content: "[opencode-go] tool output" },
    user("go on"),
  ];
  assert.equal((await routeByPromptTag({ messages: thread }, comboFor))?.combo, "audit-pro");

  const newer = [...thread, user("[coding-fast] now fix it")];
  const routed = await routeByPromptTag({ messages: newer }, comboFor);
  assert.equal(routed?.combo, "coding-fast");
  // Every tag that names a combo goes, so the history sent upstream is the same on each turn.
  assert.deepEqual(routed?.body, {
    messages: [user("inspect the logs"), ...thread.slice(1), user("now fix it")],
  });
});

test("text in brackets that names no combo is left alone and hides no earlier tag", async () => {
  for (const prose of ["[see the docs] how?", "[Image #1]", "[x] done", "[Request interrupted]"]) {
    assert.equal(await routeByPromptTag({ messages: [user(prose)] }, comboFor), null);

    const routed = await routeByPromptTag(
      { messages: [user("[audit-pro] start"), user(prose)] },
      comboFor
    );
    assert.equal(routed?.combo, "audit-pro", prose);
    assert.deepEqual(routed?.body, { messages: [user("start"), user(prose)] });
  }
});

test("every text part of a message is read", async () => {
  const reminder = text("<system-reminder>context</system-reminder>");
  const image = { type: "image_url", image_url: { url: "data:image/png;base64,AA==" } };
  const routed = await routeByPromptTag(
    { messages: [user([reminder, image, text("\n[audit-pro] review")])] },
    comboFor
  );
  assert.equal(routed?.combo, "audit-pro");
  assert.deepEqual(routed?.body, { messages: [user([reminder, image, text("review")])] });
});

test("a tool result inside a user message picks nothing", async () => {
  const result = { type: "tool_result", tool_use_id: "t1", content: [text("[audit-pro] output")] };
  assert.equal(await routeByPromptTag({ messages: [user([result])] }, comboFor), null);
});

test("a message that is only a tag keeps its text", async () => {
  const body = { messages: [user("[audit-pro]")] };
  const routed = await routeByPromptTag(body, comboFor);
  assert.equal(routed?.combo, "audit-pro");
  assert.deepEqual(routed?.body, body);
});

test("the Responses input is read as items and as a string", async () => {
  const items = await routeByPromptTag({ input: [user("[audit-pro] hello")] }, comboFor);
  assert.deepEqual(items, { combo: "audit-pro", body: { input: [user("hello")] } });

  const string = await routeByPromptTag({ input: "[audit-pro] hello" }, comboFor);
  assert.deepEqual(string, { combo: "audit-pro", body: { input: "hello" } });
});

test("a tag names a combo with or without the prefix and in any case", () => {
  assert.equal(findTagCombo("combo/audit-pro", COMBOS)?.name, "audit-pro");
  assert.equal(findTagCombo(" Audit-Pro ", COMBOS)?.name, "audit-pro");
  assert.equal(findTagCombo("audit", COMBOS), null);
});

test("combos that differ only by case are never guessed", () => {
  const mixed = [{ name: "Audit" }, { name: "audit" }];
  assert.equal(findTagCombo("audit", mixed)?.name, "audit");
  assert.equal(findTagCombo("Audit", mixed)?.name, "Audit");
  assert.equal(findTagCombo("AUDIT", mixed), null);
});
