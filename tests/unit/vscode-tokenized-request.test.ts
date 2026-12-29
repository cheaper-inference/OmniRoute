import assert from "node:assert/strict";
import test from "node:test";

const tokenizedRequest = await import("../../src/app/api/v1/vscode/[token]/tokenizedRequest.ts");
const rawTokenizedRequest =
  await import("../../src/app/api/v1/vscode/raw/[token]/tokenizedRequest.ts");

test("vscode tokenized request helper infers grouped path token", () => {
  const request = new Request("http://localhost/api/v1/vscode/sk-grouped/models");
  const rewritten = tokenizedRequest.withPathTokenApiKey(request);

  assert.equal(rewritten.headers.get("x-api-key"), "sk-grouped");
  assert.equal(rewritten.headers.get("authorization"), "Bearer sk-grouped");
});

test("vscode tokenized request helper infers raw path token", () => {
  const request = new Request("http://localhost/api/v1/vscode/raw/sk-raw/models");
  const rewritten = rawTokenizedRequest.withPathTokenApiKey(request);

  assert.equal(rewritten.headers.get("x-api-key"), "sk-raw");
  assert.equal(rewritten.headers.get("authorization"), "Bearer sk-raw");
});

test("vscode tokenized request helper preserves existing auth headers", () => {
  const request = new Request("http://localhost/api/v1/vscode/sk-path/models", {
    headers: {
      authorization: "Bearer existing",
      "x-api-key": "sk-existing",
    },
  });
  const rewritten = tokenizedRequest.withPathTokenApiKey(request, "sk-explicit");

  assert.equal(rewritten.headers.get("x-api-key"), "sk-existing");
  assert.equal(rewritten.headers.get("authorization"), "Bearer existing");
});

test("vscode tokenized request helper carries POST bodies", async () => {
  const request = new Request("http://localhost/api/v1/vscode/raw/sk-raw/chat/completions", {
    method: "POST",
    body: JSON.stringify({ model: "test" }),
  });
  const rewritten = rawTokenizedRequest.withPathTokenApiKey(request);

  assert.equal(rewritten.headers.get("x-api-key"), "sk-raw");
  assert.deepEqual(await rewritten.json(), { model: "test" });
});

for (const [name, sent, forwarded] of [
  [
    "grouped",
    "/api/v1/vscode/sk-path/models?prefix=cx",
    "/api/v1/vscode/[redacted]/models?prefix=cx",
  ],
  ["raw", "/api/v1/vscode/raw/sk-path/responses", "/api/v1/vscode/raw/[redacted]/responses"],
  ["combos", "/api/v1/vscode/combos/sk-path/api/tags", "/api/v1/vscode/combos/[redacted]/api/tags"],
  ["rewritten", "/vscode/sk-path/chat/completions", "/vscode/[redacted]/chat/completions"],
  ["double slash", "/api/v1/vscode//sk-path/models", "/api/v1/vscode//[redacted]/models"],
]) {
  test(`vscode tokenized request helper forwards the ${name} URL without the key`, () => {
    const request = new Request(`http://localhost${sent}`);
    const rewritten = tokenizedRequest.withPathTokenApiKey(request);

    assert.equal(rewritten.url, `http://localhost${forwarded}`);
    assert.equal(rewritten.headers.get("authorization"), "Bearer sk-path");
    assert.equal(request.url, `http://localhost${sent}`, "the original request is left alone");
  });
}

test("vscode tokenized request helper leaves a URL without a key segment alone", () => {
  for (const url of ["http://localhost/api/v1/vscode/raw", "http://localhost/api/v1/models"]) {
    assert.equal(tokenizedRequest.withPathTokenApiKey(new Request(url), "sk-explicit").url, url);
  }
});

for (const [name, blank] of [
  ["absent", {}],
  ["blank", { "x-goog-api-key": " " }],
] as [string, Record<string, string>][]) {
  test(`vscode tokenized request helper keeps the path key usable next to the client's own headers (last one ${name})`, () => {
    const request = new Request("http://localhost/api/v1/vscode/sk-path/models", {
      headers: { authorization: "Bearer client-token", "x-api-key": "client-key", ...blank },
    });
    const rewritten = tokenizedRequest.withPathTokenApiKey(request);

    assert.equal(rewritten.headers.get("authorization"), "Bearer client-token");
    assert.equal(rewritten.headers.get("x-api-key"), "client-key");
    assert.equal(rewritten.headers.get("x-goog-api-key"), "sk-path");
  });
}
