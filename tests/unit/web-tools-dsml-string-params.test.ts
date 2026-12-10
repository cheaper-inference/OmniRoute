import { describe, test } from "node:test";
import assert from "node:assert/strict";
import {
  collectDsmlInvokeParameters,
  extractFullWidthDsmlArgs,
  parseDeepSeekToolCalls,
} from "../../open-sse/translator/deepseekWebTools.ts";
import {
  getToolNonce,
  normalizeDsmlToolCalls,
  parseToolCallsFromText,
} from "../../open-sse/translator/webTools.ts";

const BROWSER_TOOL = { type: "function", function: { name: "browser" } };
const ASCII_DSML = "|DSML|";
const FULL_WIDTH_DSML = "｜｜DSML｜｜ ";

function browserCall(
  nonce: string,
  parameters = dsmlParameter("action", "act", ' string="true"'),
  marker = ASCII_DSML
) {
  return (
    `<${marker}calls><${marker}invoke name="browser">` +
    dsmlParameter("_nonce", nonce, ' string="true"', marker) +
    parameters +
    `</${marker}invoke></${marker}calls>`
  );
}

function dsmlParameter(name: string, value: string, attributes = "", marker = ASCII_DSML) {
  return `<${marker}parameter name="${name}"${attributes}>${value}<${marker}parameter>`;
}

describe("webTools — DSML string parameters", () => {
  for (const nonce of ["12345678", "4e123456", "1e999999"]) {
    test(`preserves the numeric-looking binding ${nonce} in the normalized envelope`, () => {
      const normalized = normalizeDsmlToolCalls(browserCall(nonce));
      assert.match(normalized, /^<tool>.*<\/tool>$/);
      assert.deepEqual(JSON.parse(normalized.slice("<tool>".length, -"</tool>".length)), {
        name: "browser",
        arguments: { _nonce: nonce, action: "act" },
      });
    });
  }

  test("keeps the emitted DSML binding in the shared parser's arguments", () => {
    const tools = [BROWSER_TOOL];
    const nonce = getToolNonce(tools);
    const { content, toolCalls } = parseToolCallsFromText(browserCall(nonce), "call", tools);
    assert.equal(content, "");
    assert.ok(toolCalls);
    assert.equal(toolCalls.length, 1);
    assert.equal(toolCalls[0].function.name, "browser");
    assert.deepEqual(JSON.parse(toolCalls[0].function.arguments), { _nonce: nonce, action: "act" });
  });

  test("preserves trimmed strings with either style of attribute quotes", () => {
    const tools = [BROWSER_TOOL];
    const text = browserCall(
      getToolNonce(tools),
      dsmlParameter("doubleQuoted", " 123 ", ' string="true"') +
        dsmlParameter("singleQuoted", "123", " string='true'")
    );
    const { toolCalls } = parseToolCallsFromText(text, "call", tools);
    assert.ok(toolCalls);
    assert.deepEqual(JSON.parse(toolCalls[0].function.arguments), {
      _nonce: getToolNonce(tools),
      doubleQuoted: "123",
      singleQuoted: "123",
    });
  });

  for (const attributes of [' string="TRUE"', " string='True'", 'string="true"']) {
    test(`normalizes a numeric-looking value as text with the attribute ${attributes.trim()}`, () => {
      const normalized = normalizeDsmlToolCalls(
        browserCall("12345678", dsmlParameter("action", "123", attributes))
      );
      assert.deepEqual(JSON.parse(normalized.slice("<tool>".length, -"</tool>".length)), {
        name: "browser",
        arguments: { _nonce: "12345678", action: "123" },
      });
    });
  }

  test("still parses JSON and falls back to text without string=true", () => {
    const tools = [BROWSER_TOOL];
    const text =
      `<|DSML|invoke name="browser">` +
      dsmlParameter("count", "123", ' string="false"') +
      dsmlParameter("enabled", "true") +
      dsmlParameter("options", '{"a":1}', " string='false'") +
      dsmlParameter("action", "click") +
      `</|DSML|invoke>`;
    const { toolCalls } = parseToolCallsFromText(text, "call", tools);
    assert.ok(toolCalls);
    assert.deepEqual(JSON.parse(toolCalls[0].function.arguments), {
      count: 123,
      enabled: true,
      options: { a: 1 },
      action: "click",
    });
  });
});

for (const { dialect, marker, readParameters } of [
  {
    dialect: "single-pipe",
    marker: ASCII_DSML,
    readParameters: (body: string) => collectDsmlInvokeParameters(body).args,
  },
  { dialect: "full-width", marker: FULL_WIDTH_DSML, readParameters: extractFullWidthDsmlArgs },
]) {
  describe(`deepseekWebTools — ${dialect} DSML`, () => {
    for (const value of ["12345678", "4e123456", "1e999999", "123"]) {
      test(`reads ${value} as text with string=true`, () => {
        const body = dsmlParameter("value", value, ' string="true"', marker);
        assert.deepEqual(readParameters(body), { value });
      });
    }

    for (const attributes of [' string="TRUE"', " string='True'", 'string="true"']) {
      test(`reads 123 as text with the attribute ${attributes.trim()}`, () => {
        const body = dsmlParameter("value", "123", attributes, marker);
        assert.deepEqual(readParameters(body), { value: "123" });
      });
    }

    test("does not treat a data-string attribute as string=true", () => {
      const body = dsmlParameter("value", "123", ' data-string="true"', marker);
      assert.deepEqual(readParameters(body), { value: 123 });
    });

    test("still reads numbers and plain text with string=false or no attribute", () => {
      const body =
        dsmlParameter("count", "123", "", marker) +
        dsmlParameter("explicitCount", "123", ' string="false"', marker) +
        dsmlParameter("action", "click", "", marker) +
        dsmlParameter("explicitAction", "click", ' string="false"', marker);
      assert.deepEqual(readParameters(body), {
        count: 123,
        explicitCount: 123,
        action: "click",
        explicitAction: "click",
      });
    });

    test("accepts a DSML call with the issued binding and a numeric-looking string argument", () => {
      const tools = [BROWSER_TOOL];
      const parameters = dsmlParameter("value", "123", ' string="true"', marker);
      const text = browserCall(getToolNonce(tools), parameters, marker);
      const { content, toolCalls } = parseDeepSeekToolCalls(text, "call", tools);
      assert.equal(content, "");
      assert.ok(toolCalls);
      assert.equal(toolCalls.length, 1);
      assert.equal(toolCalls[0].function.name, "browser");
      assert.deepEqual(JSON.parse(toolCalls[0].function.arguments), { value: "123" });
    });
  });
}

describe("deepseekWebTools — DSML binding", () => {
  test("rejects a DSML call with a binding that was never issued", () => {
    const text = browserCall("never-issued!");
    const { content, toolCalls } = parseDeepSeekToolCalls(text, "call", [BROWSER_TOOL]);
    assert.equal(toolCalls, null);
    assert.equal(content, text);
  });
});

describe("getToolNonce", () => {
  test("cannot generate JSON even when the old generator would produce digits", (t) => {
    // The old base-36 generator emitted 12345678 for this input.
    t.mock.method(Math, "random", () => 0.029387755102126614, { times: 1 });
    const nonce = getToolNonce([BROWSER_TOOL]);
    assert.throws(() => JSON.parse(nonce), SyntaxError);
  });

  test("issues short bindings: an n followed by 12 hex digits", () => {
    assert.match(getToolNonce([BROWSER_TOOL]), /^n[0-9a-f]{12}$/);
  });

  test("issues distinct fixed-length non-JSON bindings for 5,000 tool arrays", () => {
    const bindings = new Set<string>();
    const length = getToolNonce([BROWSER_TOOL]).length;
    assert.ok(length > 0);

    for (let i = 0; i < 5_000; i++) {
      const tools = [BROWSER_TOOL];
      const nonce = getToolNonce(tools);
      assert.throws(() => JSON.parse(nonce), SyntaxError);
      assert.equal(nonce.length, length);
      assert.equal(getToolNonce(tools), nonce);
      bindings.add(nonce);
    }

    assert.equal(bindings.size, 5_000);
  });
});
