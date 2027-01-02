import assert from "node:assert/strict";
import test from "node:test";

import {
  buildOllamaSystemOneBody,
  validateOllamaSystemOneBody as validate,
} from "../../open-sse/handlers/systemOneOllama.ts";

const body = { state: "delivery", questions: { category: { type: "noul" } } };

test("Ollama body enforces score list limits and distinguishes choice maps", () => {
  const criteria = Array.from({ length: 26 }, (_, i) => "rating" + i);
  for (const list of [criteria.slice(0, 2), criteria]) {
    assert.deepEqual(
      validate({ ...body, questions: { rating: { type: "score", criteria: list } } }),
      { ok: true }
    );
  }
  for (const question of [
    { type: "score", criteria: ["only"] },
    { type: "score", criteria: [...criteria, "extra"] },
    { type: "score", criteria: { a: "A", b: "B" } },
    { type: "choice", criteria: ["A", "B"] },
  ]) {
    const result = validate({ ...body, questions: { ...body.questions, rating: question } });
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.status, 400);
      assert.match(result.message, /^rating\.criteria/);
    }
  }
});

test("Ollama body preserves zero and duration strings but rejects invalid keep_alive values", () => {
  for (const keep_alive of [0, "5m"]) {
    const request = { ...body, keep_alive, images: ["YQ=="] };
    assert.deepEqual(validate(request), { ok: true });
    assert.deepEqual(
      buildOllamaSystemOneBody("local", { ...request, model: "alias", metadata: {} }),
      { ...request, model: "local" }
    );
  }
  for (const keep_alive of [Infinity, NaN, false, null]) {
    assert.deepEqual(validate({ ...body, keep_alive }), {
      ok: false,
      status: 400,
      message: "keep_alive must be a duration string or finite number",
    });
  }
});

test("Ollama body counts UTF-8 bytes and only raises the text limit for nonempty images", () => {
  const request = { ...body, state: "é", images: [] as string[] };
  request.state += "x".repeat(65536 - Buffer.byteLength(JSON.stringify(request)));
  assert.deepEqual(validate(request), { ok: true });
  request.state += "x";
  const result = validate(request);
  assert.equal(result.ok === false && result.status, 413);
  assert.deepEqual(validate({ ...request, images: ["YQ=="] }), { ok: true });
});
