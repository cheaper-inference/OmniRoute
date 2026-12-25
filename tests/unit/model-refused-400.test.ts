/**
 * isModelRefused400() tells a 400 that refuses the model from a 400 that refuses something the
 * request carries. Only the first one says that later requests to the model would fail too.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { isModelScoped400 } from "../../open-sse/services/modelAccessDenied.ts";
import { isModelRefused400 } from "../../open-sse/services/modelRefused400.ts";

const REFUSED_PARAMETER = [
  "Unsupported parameter: 'max_tokens' is not supported with this model. Use 'max_completion_tokens' instead.",
  "Unsupported value: 'temperature' does not support 0.2 with this model. Only the default (1) value is supported.",
  "Unsupported value: 'messages[0].role' does not support 'system' with this model.",
  "Unsupported value: 'low' is not supported with the 'gpt-5.1-codex' model. Supported values are: 'medium'.",
  "Unknown parameter: 'reasoning_effort' for this model.",
  "Unsupported field 'model' in tools[0]",
  "Invalid parameter: 'response_format' of type 'json_schema' is not supported with this model.",
  "Model grok-4 does not support parameter presencePenalty.",
  "Argument not supported on this model: presencePenalty",
  "Unrecognized request argument supplied: model-not-found",
  "This model does not support the effort parameter.",
  "This model doesn't support the temperature field. Remove temperature and try again.",
  "The parameter temperature is not supported by the model a/m1",
  'Model "a/m1" does not support reasoning_effort "off".',
  "Kimi Web model does not support reasoning_effort=api",
  "The model `a/m1` does not support `logprobs`",
  "`top_p` is not supported by this model",
  "reasoning_effort is not supported with this model",
  "thinking.type.enabled is not supported for this model. Use thinking.type.adaptive instead.",
  "additionalModelRequestFields is not supported for this model",
  "Thinking budget is not supported for this model",
  "Reasoning effort 'xhigh' is not supported by the selected connection model",
  "temperature is not supported with this model",
  "model a/m1: temperature is not supported with this model",
  "This model does not support tools.",
  "This model does not support tools, please choose another model.",
  "This model does not support tools with the Responses API.",
  "This endpoint does not support the temperature parameter for model a/m1",
  "tools.0.model: claude-nope was not found",
  "tools[0].model: claude-nope was not found",
  "Unknown parameter: model-not-found",
  ...["parameter", "field", "property", "option", "value"].flatMap((label) => [
    `Unsupported ${label}: model-not-found`,
    `That ${label} is not supported with this model`,
  ]),
  // Parameters whose name is a plain word.
  ...["stream", "Streaming", "stop", "seed", "logprobs", "verbosity", "Reasoning", "effort"].map(
    (name) => `${name} is not supported with this model`
  ),
  "Response format is not supported with this model",
  // Ways to say which model the refusal is about.
  ...["with this model", "on this model", "in this model", "when this model is used"].flatMap(
    (tail) => [
      `The temperature parameter is not supported ${tail}`,
      `This endpoint does not support the temperature parameter ${tail}`,
    ]
  ),
];

for (const message of REFUSED_PARAMETER) {
  test(`refuses a parameter, not the model: ${message}`, () => {
    assert.equal(isModelScoped400(message), true, "the combo still moves on to the next target");
    assert.equal(isModelRefused400(message, "a/m1"), false);
  });
}

// The upstream quotes a value of the request back; the words inside the quotes are not its own.
const QUOTED_REQUEST_VALUE = [
  "Invalid value: 'invalid model'. Supported values are: 'auto' and 'default'.",
  "Invalid value: 'model not found'. Supported values are: 'auto' and 'default'.",
  'Unexpected role "the requested model is not supported" in messages.',
  "Reasoning effort 'this model' is not supported by the selected connection model",
  // The value has quotes of its own.
  "Invalid value: 'the 'old' invalid model'. Supported values are: 'auto' and 'default'.",
  "service_tier: unknown variant `the `old` invalid model`, expected one of `auto`, `default`",
  String.raw`Input should be 'auto' or 'default', got 'the \'old\' invalid model'`,
  `Unsupported "service_tier" for this account: 'the "old" invalid model'`,
  "Invalid value: 'the 'old'\ninvalid model'. Supported values are: 'auto' and 'default'.",
  "reasoning_effort 'the 'old'. one' is not supported with this model",
  // The value is, or starts with, a name that the upstream could have quoted itself.
  "Unknown parameter: 'model' invalid model 'x'.",
  "Unknown parameter: 'x' invalid model parameter 'model'.",
  "Invalid value: 'a/m1' invalid model 'x'. Supported values are: 'auto' and 'default'.",
  "Invalid value: 'x' invalid model 'a/m1'",
  "'a/m1' invalid model 'x' is not one of ['auto', 'default']",
  "Invalid value for this model: 'a/m1' invalid model 'x'",
  "tool_choice.model: 'a/m1' invalid model 'x' is not valid",
  "The image model 'a/m1' invalid model 'x' is not valid",
  "The model 'a/m1' takes no reasoning_effort 'invalid model'",
  "This model does not support the 'a/m1' model, invalid model 'x' effort",
  "Invalid max_tokens 400 model 'a/m1' invalid model 'x'",
  "Invalid max_tokens 400 the 'a/m1' model invalid model 'x'",
  "Invalid value: 1400 model 'a/m1' invalid model 'x'",
  // The request also names the called model, in a tool.
  "The model 'a/m1' is not supported in 'tools[0].model'",
  // Other quotes.
  "Invalid value: “invalid model”. Supported values are: “auto” and “default”.",
  "Invalid value: ‘invalid model’. Supported values are: ‘auto’ and ‘default’.",
  "Input should be 'auto' or 'default' [type=enum, input_value=b'invalid model']",
  "Invalid value: b'invalid model'",
  "Invalid value: u'invalid model'",
  // The text was cut inside the value.
  "tool_choice: 'the old invalid model",
  "Invalid value: 'the 'old' invalid model",
  "Invalid value: 'the 'old' invalid model 'x",
];

for (const message of QUOTED_REQUEST_VALUE) {
  test(`quotes the request, says nothing about the model: ${message}`, () => {
    assert.equal(isModelRefused400(message, "a/m1"), false);
  });
}

// Providers repeat a value of the request without quotes in some fixed sentences.
const UNQUOTED_REQUEST_VALUE: Array<(value: string) => string> = [
  (value) => `${value}: Extra inputs are not permitted`,
  (value) => `Malformed input request: #: extraneous key [${value}] is not permitted`,
  (value) => `1 validation error for ChatRequest\nlogit_bias.${value}\n  Input should be a number`,
  (value) =>
    `Failed to deserialize the JSON body into the target type: stop.${value}: invalid type: integer`,
  (value) => `No tool output found for function call ${value}.`,
  (value) => `No tool call found for function call output with call_id ${value}.`,
  (value) => `Tool call id was ${value} but must be a-z, A-Z, 0-9, with a length of 9.`,
  (value) => `Unexpected tool call id ${value} in tool results`,
  (value) => `* GenerateContentRequest.response_schema.properties[${value}].items: missing field.`,
  (value) => `Unsupported MIME type: ${value}`,
  // The text was cut before the words of the provider.
  (value) => `metadata.${value} ${"x".repeat(4_000)}`,
];

for (const say of UNQUOTED_REQUEST_VALUE) {
  test(`repeats the request, says nothing about the model: ${say("VALUE").slice(0, 90)}`, () => {
    // The value may hold a quote before the words of the provider.
    for (const value of ["invalid model", "model-not-found", 'invalid model "x"']) {
      assert.equal(isModelScoped400(say(value)), true, "the combo still moves on");
      assert.equal(isModelRefused400(say(value), "a/m1"), false, value);
    }
  });
}

test("a MIME type that starts with the word model is not the model", () => {
  assert.equal(isModelRefused400("Unsupported MIME type: model/gltf-binary", "a/m1"), false);
});

// The model lacks a feature that this request uses. A request without it is served.
const REFUSED_FEATURE = [
  "This model does not support image input.",
  "This model does not support images. Please use a model that does.",
  'Example model "a/m1" does not support image input',
  'This account does not support image input for model "a/m1"',
  "Image inputs are not supported by this model.",
  "This model does not support image, audio, file, or tool content",
  "Model a/m1 does not support vision",
  "This model does not support audio.",
  "This model doesn't support video input.",
  "Selected model does not support required input: image",
  "This model does not support function calling.",
  "This model does not support tool calling.",
  "Tool use with function calling is unsupported by the model.",
  "`tool calling` is not supported with this model",
  'Model "a/m1" does not support tool calling. Remove "tools" from the request or use a tool-capable model.',
  "Structured outputs are not supported by this model.",
  "This model does not support structured output",
  "JSON mode is not supported with this model",
  "This model doesn't support system messages. Try again without a system message.",
  "This model does not support web search.",
  "This model does not support documents.",
  "PDF input is not supported with this model.",
  "Prompt caching is not supported with this model.",
  "This model does not support citations.",
  "This model does not support application/pdf files.",
  "This model does not support image/svg+xml.",
  "This model does not support the context-1m-2025-08-07 beta.",
  "Logit bias is not supported by this model.",
  "This model does not support the developer role.",
  "Service tier flex is not supported for this model.",
  "Aspect ratio 21:9 is not supported by this model.",
  "This model does not support image size 512x512.",
  "This model does not support n > 1.",
  "Unsupported image format for this model.",
  "Unknown response format for this model.",
  "This model does not support images (see the API reference).",
  "Model a/m1.5 does not support image input",
  "[400]: Unsupported content type 'image/svg+xml' for model a/m1",
];

for (const message of REFUSED_FEATURE) {
  test(`refuses a feature, not the model: ${message}`, () => {
    assert.equal(isModelScoped400(message), true, "the combo still moves on to the next target");
    assert.equal(isModelRefused400(message, "a/m1"), false);
  });
}

const REFUSED_MODEL = [
  "The requested model is not supported.",
  'The requested model is not available for integrator "vscode-chat". Available models: [gpt-4.1].',
  "invalid_request_error: model a/m1 is not supported",
  "The model gemini-3.1-pro-low is not supported for this project.",
  // The refusal ends before the text names a parameter.
  ...[". ", "; ", "\n"].map(
    (end) => `The model a/m1 does not exist${end}This endpoint does not support the stream option`
  ),
  ...[", ", " (", ": "].map(
    (end) => `This model does not support chat completions${end}remove the stream option`
  ),
  "The 'a/m1' model is not supported with this account.",
  "The model `a/m1` does not exist or you do not have access to it.",
  "models/a-m1 is not found for API version v1beta, or is not supported for generateContent. Call ListModels to see the list of available models and their supported methods.",
  'Model "a/m1" is not supported by any configured account in this model group',
  "This endpoint does not support chat completions for model a/m1",
  "unknown provider for model a/m1",
  "Unsupported model: a/m1",
  "Invalid model: 'a/m1'",
  "model a/m1 does not support Responses API.",
  "Model does not support this protocol.",
  "Model a/m1 does not support /v1/chat/completions, please use /v1/responses instead.",
  "This model does not support chat completions.",
  "This model does not support your account.",
  "Unsupported API for this model.",
  "This model does not support the generateContent method.",
  "The free plan is not supported for this model.",
  "Your subscription is not supported for this model.",
  "Your region is not supported for this model.",
  "The model a/m1 is unsupported due to its deprecation.",
  "Model a/m1 is not supported for format oa-compat",
  "This model is not supported for image generation",
  "This provider does not support image model a/m1",
  "The vision model a/m1 is not supported by this model provider",
  "This model does not support the image generation endpoint",
];

for (const message of REFUSED_MODEL) {
  test(`refuses the model: ${message}`, () => {
    assert.equal(isModelRefused400(message, "a/m1"), true);
  });
}

// The name of the called model is quoted too, and here the refusal follows the quotes.
for (const quote of ["'", '"', "`"]) {
  const name = `${quote}gpt-4o${quote}`;
  for (const message of [
    `The model ${name} does not exist`,
    `model ${name} not found`,
    `Model ${name} is not supported`,
    `The model ${name} is not available. Choose one of ${quote}gpt-4.1${quote}, ${quote}o3${quote}.`,
    `Model ${name} is not supported by provider ${quote}acme${quote}`,
    `The ${name} model is not supported when using Codex with a ChatGPT account.`,
    `[400]: The ${name} model is not supported with this account.`,
    `[400]: unknown model ${name}`,
    `The requested model ${name} doesn't exist`,
    `unknown provider for model ${name}`,
    // An SDK puts the status before the words.
    `400 The ${name} model is not supported when using Codex with a ChatGPT account.`,
    `[400]: 400 model ${name} not found`,
  ]) {
    test(`refuses the called model by name: ${message}`, () => {
      assert.equal(isModelRefused400(message, "gpt-4o"), true);
    });
  }

  test(`refuses the called model under another name, quoted with ${quote}`, () => {
    for (const [other, called] of [
      ["gpt-4o-2024-08-06", "gpt-4o"],
      ["models/gemini-3.1-pro", "gemini-3.1-pro-low"],
      ["claude-sonnet-4-5", "anthropic/Claude-Sonnet-4-5"],
    ]) {
      const message = `The model ${quote}${other}${quote} does not exist`;
      assert.equal(isModelRefused400(message, called), true, called);
    }
  });

  test(`refuses another model that the request names, quoted with ${quote}`, () => {
    const message = `The model ${quote}dall-e-9${quote} does not exist`;
    assert.equal(isModelRefused400(message, "gpt-4o"), false);
  });
}

test("a quoted value is the request's, whatever its length", () => {
  const value = `${"x ".repeat(40_000)}invalid model`;
  const message = `Invalid value: '${value}'. Supported values are: 'auto' and 'default'.`;
  assert.equal(isModelRefused400(message, "a/m1"), false);
});

test("the time to read a text grows with its length, not with what was left open", () => {
  const start = process.cpuUsage();
  for (const text of [
    " 'a".repeat(40_000),
    '{"message":"'.repeat(40_000),
    `${'{"error":'.repeat(40_000)}1${"}".repeat(40_000)}`,
    `{${"}   (request id: 1".repeat(40_000)}`,
    `{${"} (request id: 1)".repeat(40_000)}`,
    "properties[metadata.".repeat(40_000),
  ]) {
    assert.equal(isModelRefused400(text, "a/m1"), false);
  }
  const { user, system } = process.cpuUsage(start);
  assert.ok(user + system < 5_000_000, `took ${(user + system) / 1_000_000} s of CPU`);
});

function errorObject(message: string, extra = {}): string {
  return JSON.stringify({ error: { message, ...extra } });
}

function pythonText(text: string): string {
  return `'${text.replace(/[\\']/g, "\\$&").replace(/\n/g, "\\n")}'`;
}

// A gateway may forward the error that it received in its own message or in its details.
const FORWARDED: Array<[string, (message: string) => string]> = [
  ["a JSON body", (message) => errorObject(message, { param: "model" })],
  ["an object in the message", (message) => `[400]: ${errorObject(message)}`],
  ...["Provider returned error", "Request failed", "Upstream exception", "Bad Request"].map(
    (words): [string, (message: string) => string] => [
      `an object after "${words}"`,
      (message) => `${words}: ${errorObject(message)}`,
    ]
  ),
  ["an object inside another one", (message) => errorObject(`[400]: ${errorObject(message)}`)],
  [
    "the details of the body",
    (message) =>
      JSON.stringify({
        error: { message: "[400]: Provider returned error" },
        upstream_details: {
          error: { message: "Provider returned error", metadata: { raw: errorObject(message) } },
        },
      }),
  ],
  ["a list of errors", (message) => JSON.stringify({ errors: [{ message }] })],
  ["an object after a line break", (message) => `\n${errorObject(message)}\n`],
  ["an object in a list", (message) => `[${errorObject(message)}]`],
  ["an object in a list, in the message", (message) => `[400]: [${errorObject(message)}]`],
  [
    "an object before a request id",
    (message) => `[400]: ${errorObject(message)} (request id: 20261223104512345678)`,
  ],
  ["a detail", (message) => JSON.stringify({ detail: message })],
  ["a list of details", (message) => JSON.stringify({ detail: [{ loc: ["body"], msg: message }] })],
  [
    "a Python dict",
    (message) => `Error code: 400 - {'error': {'message': ${pythonText(message)}, 'param': None}}`,
  ],
];

for (const [label, forward] of FORWARDED) {
  test(`reads the message in ${label}`, () => {
    for (const message of [...REFUSED_PARAMETER, ...REFUSED_FEATURE, ...QUOTED_REQUEST_VALUE]) {
      assert.equal(isModelRefused400(forward(message), "a/m1"), false, message);
    }
    for (const message of REFUSED_MODEL) {
      assert.equal(isModelRefused400(forward(message), "a/m1"), true, message);
    }
  });
}

test("an error code refuses the model when the message does not say it", () => {
  const body = errorObject("a/m1 is not a valid model ID", { code: "model_not_found" });
  assert.equal(isModelRefused400(body, "a/m1"), true);
});

test("an error object sent as a value of the request says nothing about the model", () => {
  const value = errorObject("The model x does not exist");
  const quoted = `Invalid value: '${value}'. Supported values are: 'auto'.`;
  for (const message of [
    quoted,
    `Invalid value: ${value}. Supported values are: auto.`,
    `tool_choice: ${value} is not valid`,
    ...FORWARDED.map(([, forward]) => forward(quoted)),
    JSON.stringify({ detail: [{ msg: "Input should be a string", input: JSON.parse(value) }] }),
    "Error code: 400 - {'msg': 'Input should be a string', 'input': {'message': 'invalid model'}}",
    // A validator starts with the value.
    "[400]: {'message': 'invalid model'} is not of type 'string'",
    "[{'message': 'invalid model'}] is not of type 'string'",
    "{'message': 'invalid model'} is not one of ['auto', 'none']",
    "[400]: {'message': 'invalid model'} is not of type 'string' (request id: 20261223)",
    "[400]: {'message': 'invalid model'} (tool_choice)",
    "Validation error: {'message': 'invalid model'} is not valid under any of the given schemas",
  ]) {
    assert.equal(isModelRefused400(message, "a/m1"), false, message);
  }
});

/** An object as a gateway forwards it: alone, in a list, or before the id of its request. */
const forwardedForms = (object: string) => [
  object,
  `[${object}]`,
  `[400]: [${object}]`,
  `${object} (request id: 20261223)`,
  `[${object}] (request id: 20261223)`,
];

test("the metadata that a response object repeats is the request's", () => {
  const metadata = { message: "invalid model", raw: errorObject("The model x does not exist") };
  const response = { object: "response", status: "failed", metadata };
  const error = { code: "invalid_prompt", message: "Your prompt was flagged." };
  for (const body of [
    { ...response, error },
    { input: metadata, error },
    { error: { ...error, details: { ...response, error } } },
    { error: { ...error, details: { raw: JSON.stringify({ model: "a/m1", metadata }) } } },
  ]) {
    for (const text of forwardedForms(JSON.stringify(body))) {
      assert.equal(isModelRefused400(text, "a/m1"), false, text);
    }
  }
});

test("the error counts when the metadata of the request comes before it", () => {
  const error = { message: "The requested model is not supported." };
  for (const text of forwardedForms(JSON.stringify({ metadata: { message: "hello" }, error }))) {
    assert.equal(isModelRefused400(text, "a/m1"), true, text);
  }
});

test("a 400 that does not move the combo on marks no model", () => {
  const body = errorObject("This model does\nnot support it");
  assert.equal(isModelScoped400(body), false);
  assert.equal(isModelRefused400(body, "a/m1"), false);
});

test("a 400 that is not about a model is not a refused model", () => {
  for (const text of [null, undefined, "", "Bad Request", "messages: at least one is required"]) {
    assert.equal(isModelRefused400(text, "a/m1"), false);
  }
});
