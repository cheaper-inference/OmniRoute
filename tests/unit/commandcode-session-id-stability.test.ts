import test from "node:test";
import assert from "node:assert/strict";

import {
  commandCodeSessionId,
  providerConversationParams,
} from "../../open-sse/executors/commandCode/sessionId.ts";

const V4_UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const TENANT_KEY = "conn-a";

function idFor(
  body: unknown,
  options: { clientHeaders?: Record<string, string>; tenantKey?: string } = {}
) {
  return commandCodeSessionId({
    body,
    params: providerConversationParams(body),
    clientHeaders: options.clientHeaders,
    tenantKey: options.tenantKey ?? TENANT_KEY,
  });
}

test("the same opening text has one session id as a string or text blocks", () => {
  const text = "Fix the test.";
  const expected = idFor({ messages: [{ role: "user", content: text }] });
  assert.match(expected, V4_UUID_RE);
  assert.equal(
    idFor({ messages: [{ role: "user", content: [{ type: "text", text }] }] }),
    expected
  );
  assert.equal(idFor({ input: text }), expected);
  assert.equal(
    idFor({
      input: [{ type: "message", role: "user", content: [{ type: "input_text", text }] }],
    }),
    expected
  );
  assert.equal(
    idFor({ messages: [{ role: "user", content: [] }] }),
    idFor({ messages: [{ role: "user", content: "" }] })
  );
});

test("a cache_control marker on the first user message does not change the session id", () => {
  const marked = { type: "text", text: "Fix the test.", cache_control: { type: "ephemeral" } };
  const expected = idFor({ messages: [{ role: "user", content: "Fix the test." }] });
  assert.equal(idFor({ messages: [{ role: "user", content: [marked] }] }), expected);

  const withImage = (marker?: Record<string, unknown>) => ({
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: "Describe this.", ...marker },
          {
            type: "image_url",
            image_url: { url: "https://example.test/one.png" },
            ...marker,
          },
        ],
      },
    ],
  });
  const imageId = idFor(withImage());
  assert.equal(idFor(withImage({ cache_control: { type: "ephemeral" } })), imageId);
  assert.notEqual(
    idFor({
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "Describe this." },
            {
              type: "image_url",
              image_url: { url: "https://example.test/two.png" },
            },
          ],
        },
      ],
    }),
    imageId
  );
});

test("a system or developer message appended after the first user turn does not change the id", () => {
  for (const role of ["system", "developer"]) {
    const opening = [
      { role, content: "Be brief." },
      { role: "user", content: "Fix the test." },
    ];
    const withLater = [...opening, { role, content: "Added after the first turn." }];
    assert.equal(idFor({ messages: withLater }), idFor({ messages: opening }), `Chat ${role}`);
    assert.equal(idFor({ input: withLater }), idFor({ input: opening }), `Responses ${role}`);
  }
});

test("output_text content parts normalize like other text parts", () => {
  const expected = idFor({
    input: [
      { type: "message", role: "developer", content: [{ type: "input_text", text: "Rule." }] },
      { type: "message", role: "user", content: [{ type: "input_text", text: "Hi" }] },
    ],
  });
  assert.equal(
    idFor({
      input: [
        {
          type: "message",
          role: "developer",
          content: [{ type: "output_text", text: "Rule." }],
        },
        { type: "message", role: "user", content: [{ type: "output_text", text: "Hi" }] },
      ],
    }),
    expected
  );
});

test("providerConversationParams keeps the previous system ordering", () => {
  assert.equal(
    providerConversationParams({
      system: "Top-level.",
      messages: [
        { role: "system", content: "Leading." },
        { role: "user", content: "Hi" },
      ],
    }).system,
    "Leading.\n\nTop-level."
  );
  assert.equal(
    providerConversationParams({
      instructions: "Instructions.",
      input: [
        {
          type: "message",
          role: "system",
          content: [{ type: "input_text", text: "Leading." }],
        },
        { type: "message", role: "user", content: "Hi" },
      ],
    }).system,
    "Instructions.\n\nLeading."
  );
});

test("placeholder session candidates fall through to lower-priority valid ids", () => {
  const opening = { messages: [{ role: "user", content: "Fix the test." }] };
  const expected = idFor({ ...opening, session_id: "valid-session" });
  assert.equal(
    idFor({ ...opening, metadata: { session_id: "null" }, session_id: "valid-session" }),
    expected
  );
  assert.equal(
    idFor(opening, {
      clientHeaders: { "x-opencode-session": "undefined", "x-session-id": "valid-session" },
    }),
    expected
  );
});

test("literal null or undefined client session ids are ignored", () => {
  const bodyA = { messages: [{ role: "user", content: "Conversation A" }] };
  const bodyB = { messages: [{ role: "user", content: "Conversation B" }] };
  const expectedA = idFor(bodyA);
  for (const value of ["null", "undefined", " NULL ", "Undefined"]) {
    const a = idFor(bodyA, { clientHeaders: { "CommandCode-Session-Id": value } });
    const b = idFor(bodyB, { clientHeaders: { "commandcode-session-id": value } });
    assert.match(a, V4_UUID_RE, value);
    assert.equal(a, expectedA, value);
    assert.notEqual(b, a, value);
    assert.equal(idFor({ ...bodyA, prompt_cache_key: value }), expectedA, value);
    assert.equal(idFor({ ...bodyA, session_id: value }), expectedA, value);
  }
});
