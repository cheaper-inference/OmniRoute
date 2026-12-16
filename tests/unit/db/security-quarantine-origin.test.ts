import assert from "node:assert/strict";
import { test } from "node:test";
import {
  normalizeQuarantineOrigin,
  resolveQuarantineOrigin,
} from "../../../src/lib/db/securityQuarantineOrigin.ts";

for (const [input, expected] of [
  ["HTTPS://Relay.Example:443/v1", "https://relay.example"],
  ["http://relay.example:80/other", "http://relay.example"],
  ["https://relay.example:8443/v1", "https://relay.example:8443"],
  ["https://bücher.example/v1", "https://xn--bcher-kva.example"],
  ["https://relay.example./v1", "https://relay.example."],
  ["https://relay.example/path@segment", "https://relay.example"],
  ["http://[::1]:8080/v1", "http://[::1]:8080"],
  ["HTTPS://[2001:db8::1]:443/v1", "https://[2001:db8::1]"],
]) {
  test(`canonical origin: ${input}`, () => {
    assert.equal(normalizeQuarantineOrigin(input), expected);
  });
}

for (const input of [
  undefined,
  null,
  "",
  42,
  {},
  " https://relay.example",
  "https://relay.example ",
  "https://relay.example/\npath",
  "https://relay.example/\u0000path",
  "ftp://relay.example",
  "https://user:pass@relay.example",
  "https://relay.example?",
  "https://relay.example?key=value",
  "https://relay.example#",
  "https://relay.example#fragment",
  "not a URL",
  `https://relay.example/${"x".repeat(2048)}`,
  "https://@relay.example/v1",
  "https://:@relay.example/v1",
  "https:@relay.example/v1",
  "https:/@relay.example/v1",
]) {
  test(`invalid origin input ${JSON.stringify(input)}`, () => {
    assert.equal(normalizeQuarantineOrigin(input), null);
  });
}

test("origin length accepts exactly 2048 characters and rejects the next character", () => {
  const prefix = "https://relay.example/";
  const atLimit = prefix + "x".repeat(2048 - prefix.length);
  assert.equal(atLimit.length, 2048);
  assert.equal(normalizeQuarantineOrigin(atLimit), "https://relay.example");
  assert.equal(normalizeQuarantineOrigin(`${atLimit}x`), null);
});

const nodes = [{ id: "openai-compatible-chat-synthetic", baseUrl: "https://node.example/v1" }];

test("explicit URL wins, and empty or null URL uses the compatible node", () => {
  assert.equal(
    resolveQuarantineOrigin(
      { provider: nodes[0].id, providerSpecificData: { baseUrl: "https://explicit.example/v1" } },
      nodes
    ),
    "https://explicit.example"
  );
  for (const baseUrl of [undefined, "", null]) {
    assert.equal(
      resolveQuarantineOrigin({ provider: nodes[0].id, providerSpecificData: { baseUrl } }, nodes),
      "https://node.example"
    );
  }
});

for (const provider of [
  "openai-compatible-chat",
  "openai-compatible-responses",
  "anthropic-compatible",
  "anthropic-compatible-cc",
]) {
  test(`bare compatible type resolves its sole node: ${provider}`, () => {
    const choices = [
      {
        id: `${provider}-aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa`,
        baseUrl: "https://sole.example/v1",
      },
    ];
    for (const baseUrl of [undefined, null, ""]) {
      assert.equal(
        resolveQuarantineOrigin({ provider, providerSpecificData: { baseUrl } }, choices),
        "https://sole.example"
      );
    }
    assert.equal(
      resolveQuarantineOrigin({ provider, providerSpecificData: { baseUrl: "bad" } }, choices),
      null
    );
    assert.equal(resolveQuarantineOrigin({ provider }, []), null);
    assert.equal(
      resolveQuarantineOrigin({ provider }, [
        ...choices,
        {
          id: `${provider}-bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb`,
          baseUrl: "https://other.example",
        },
      ]),
      null
    );
  });
}

test("invalid explicit URL never falls back to a valid node", () => {
  for (const baseUrl of [42, "bad", " ", "https://user:pass@bad.example"]) {
    assert.equal(
      resolveQuarantineOrigin({ provider: nodes[0].id, providerSpecificData: { baseUrl } }, nodes),
      null
    );
  }
});

test("native providers do not use node fallback; ambiguous compatible type is unavailable", () => {
  assert.equal(
    resolveQuarantineOrigin({ provider: "openai" }, [
      { id: "openai", baseUrl: "https://node.example" },
    ]),
    null
  );
  const choices = [
    {
      id: "openai-compatible-chat-aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
      baseUrl: "https://one.example",
    },
    {
      id: "openai-compatible-chat-bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
      baseUrl: "https://two.example",
    },
  ];
  assert.equal(resolveQuarantineOrigin({ provider: "openai-compatible-chat" }, choices), null);
  assert.equal(
    resolveQuarantineOrigin({ provider: "openai-compatible-chat-missing" }, nodes),
    null
  );
});
