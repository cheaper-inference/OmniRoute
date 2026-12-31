import assert from "node:assert/strict";
import { test } from "node:test";

import {
  createCustomJsonForm,
  newCustomJsonField,
  parseCustomJsonForm,
  switchCustomJsonTemplateMode,
} from "../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/customJsonForm.ts";

test("saving and switching editors report the same invalid field without losing input", () => {
  const form = createCustomJsonForm();
  form.extraFields = [newCustomJsonField(" options ", "json", "{")];
  const problem = { key: "customJsonFieldInvalidJson", values: { name: "options" } };
  assert.deepEqual(parseCustomJsonForm(form), { error: problem });
  const result = switchCustomJsonTemplateMode(form, "json");
  assert.deepEqual(result.error, problem);
  assert.equal(result.form, form);
  assert.equal(form.extraFields[0].value, "{");
});

test("unexpected errors propagate unchanged from both form operations", () => {
  const failure = new Error("field unavailable");
  const form = createCustomJsonForm();
  form.extraFields = [
    {
      ...newCustomJsonField(),
      get name(): string {
        throw failure;
      },
    },
  ];
  assert.throws(
    () => parseCustomJsonForm(form),
    (error: unknown) => error === failure
  );
  assert.throws(
    () => switchCustomJsonTemplateMode(form, "json"),
    (error: unknown) => error === failure
  );
});
