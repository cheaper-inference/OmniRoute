import assert from "node:assert/strict";
import test from "node:test";
import { getExampleTemplates } from "../../src/app/(dashboard)/dashboard/translator/exampleTemplates.tsx";

test("weather examples use independent localized schemas in each wire format", () => {
  const example = getExampleTemplates((key) => key).find(
    (template) => template.id === "tool-calling"
  );
  assert.ok(example);
  const { openai, claude, gemini } = example.formats;
  const schemas = [
    openai.tools?.[0].function.parameters,
    claude?.tools?.[0].input_schema,
    gemini?.tools?.[0].functionDeclarations[0].parameters,
  ];
  const unitLists = new Set<string[]>();
  for (const schema of schemas) {
    assert.ok(schema && "location" in schema.properties);
    unitLists.add(schema.properties.unit.enum);
    assert.deepEqual(schema.required, ["location"]);
    assert.equal(
      schema.properties.location.description,
      "templatePayloads.toolCalling.cityNameDescription"
    );
    assert.deepEqual(schema.properties.unit.enum, ["celsius", "fahrenheit"]);
  }
  assert.equal(unitLists.size, 3);
});
