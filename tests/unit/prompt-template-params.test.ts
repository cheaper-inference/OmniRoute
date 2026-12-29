import assert from "node:assert/strict";
import test from "node:test";
import { expandPromptTemplates } from "../../src/lib/promptTemplateExpand.ts";

const ref = { content: "template://intro" };

test("invalid parameter containers fail before template lookup", () => {
  for (const template_params of [null, [], 42, "text"]) {
    assert.deepEqual(
      expandPromptTemplates({ messages: [ref], template_params }, () =>
        assert.fail("unexpected lookup")
      ),
      {
        ok: false,
        status: 400,
        message: "template_params: Expected an object of string values",
      }
    );
  }
});

test("unused non-string parameters also fail before lookup", () => {
  assert.deepEqual(
    expandPromptTemplates({ messages: [ref], template_params: { name: "Ada", other: {} } }, () =>
      assert.fail("unexpected lookup")
    ),
    {
      ok: false,
      status: 400,
      message: "template_params.other: Expected a string",
    }
  );
});

test("only string references expand in a mixed message list", () => {
  const parts = { content: ["template://intro"] };
  const result = expandPromptTemplates(
    { messages: [parts, ref], template_params: { name: "" } },
    () => "Hi {{name}}!"
  );
  assert.deepEqual(result, { ok: true, body: { messages: [parts, { content: "Hi !" }] } });
});
