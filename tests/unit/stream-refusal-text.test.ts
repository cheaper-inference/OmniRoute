/**
 * A Chat Completions stream sends the refusal of the model in its own field, delta.refusal. With
 * the value vault on, the reader must get the original values there too, in that same field.
 */
import assert from "node:assert/strict";
import test from "node:test";

import { createDetokenizeSseTransform } from "../../src/lib/pii/detokenizeSseTransform.ts";
import { RequestTokenVault } from "../../src/lib/pii/tokenVault.ts";
import { classifyField } from "../../src/lib/sseTextTransform.ts";

type Delta = { role?: string; content?: string | null; refusal?: string | null };

const VALUE = "jane@example.com";

function vaultWithToken() {
  const vault = new RequestTokenVault({ nonce: "QAZWSXED" });
  return { vault, token: vault.tokenize("email", VALUE)! };
}

function stream(deltas: Delta[], choice = 0): string {
  const frame = (delta: Delta, finish_reason: string | null) =>
    "data: " +
    JSON.stringify({
      id: "chatcmpl-1",
      object: "chat.completion.chunk",
      created: 1,
      model: "m",
      choices: [{ index: choice, delta, finish_reason }],
    }) +
    "\n\n";
  return (
    deltas.map((delta) => frame(delta, null)).join("") + frame({}, "stop") + "data: [DONE]\n\n"
  );
}

async function restore(vault: RequestTokenVault, body: string): Promise<string> {
  return new Response(
    new Response(body).body!.pipeThrough(createDetokenizeSseTransform(vault))
  ).text();
}

/** The non-empty text pieces, in the order they reach the client: [choice, field, text]. */
function pieces(output: string): Array<[number, string, string]> {
  return output
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .flatMap((line) => JSON.parse(line.slice(6)).choices)
    .flatMap(({ index, delta }: { index: number; delta: Delta }) =>
      (["content", "refusal"] as const).flatMap((field) => {
        const text = delta[field];
        return text ? [[index, field, text] as [number, string, string]] : [];
      })
    );
}

const textOf = (output: string, field: string) =>
  pieces(output)
    .filter(([, name]) => name === field)
    .map(([, , text]) => text)
    .join("");

test("a refusal is text of its own, apart from the answer", () => {
  assert.equal(classifyField("refusal", "delta", "reply"), "refusal");
  assert.equal(classifyField("refusal", "delta"), null);
  assert.equal(classifyField("content", "delta", "reply"), "content");
});

test("a refusal in one piece gets the original value back", async () => {
  const { vault, token } = vaultWithToken();
  const output = await restore(vault, stream([{ refusal: "I can't write to " + token + "." }]));
  assert.equal(textOf(output, "refusal"), "I can't write to " + VALUE + ".");
  assert.equal(textOf(output, "content"), "");
});

test("a refusal sent one character at a time gets the original value back", async () => {
  const { vault, token } = vaultWithToken();
  const refusal = "I can't write to " + token + " today.";
  const output = await restore(vault, stream(Array.from(refusal, (char) => ({ refusal: char }))));
  assert.equal(textOf(output, "refusal"), "I can't write to " + VALUE + " today.");
  assert.equal(textOf(output, "content"), "");
});

test("the text before a refusal stays in its field and arrives first", async () => {
  const { vault, token } = vaultWithToken();
  const output = await restore(
    vault,
    stream([{ content: "About " + token }, { content: ": " }, { refusal: "no mail to " + token }])
  );
  assert.equal(textOf(output, "content"), "About " + VALUE + ": ");
  assert.equal(textOf(output, "refusal"), "no mail to " + VALUE);
  assert.deepEqual(
    pieces(output).map(([, field]) => field),
    ["content", "content", "refusal"]
  );
});

test("a refusal that ends in the start of a token keeps that end, in the refusal", async () => {
  const { vault, token } = vaultWithToken();
  const output = await restore(vault, stream([{ refusal: "Cut " + token.slice(0, 4) }], 1));
  assert.equal(textOf(output, "refusal"), "Cut " + token.slice(0, 4));
  assert.equal(textOf(output, "content"), "");
  assert.ok(pieces(output).every(([choice]) => choice === 1));
});

test("a tool argument named refusal is not the refusal of the model", async () => {
  const { vault } = vaultWithToken();
  const args = {
    refusal: "polite",
    message: { refusal: "polite" },
    choices: [{ delta: { refusal: "polite" } }],
  };
  const frame = (parts: unknown[], finishReason?: string) =>
    "data: " +
    JSON.stringify({
      candidates: [{ index: 0, content: { role: "model", parts }, finishReason }],
    }) +
    "\n\n";
  const body = frame([{ functionCall: { name: "reply", args } }]) + frame([{ text: "" }], "STOP");
  assert.equal(await restore(vault, body), body);
});

test("an answer with a null refusal is unchanged", async () => {
  const { vault } = vaultWithToken();
  const body = stream([{ role: "assistant", content: "", refusal: null }, { content: "Hello" }]);
  assert.equal(await restore(vault, body), body);
});
