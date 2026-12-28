import assert from "node:assert/strict";
import test from "node:test";
import { restoreGrokBuildCustomToolCalls } from "../../open-sse/executors/grokCliCustomTools.ts";
import { restoreGrokBuildNamespaceToolCalls } from "../../open-sse/executors/grokCliNamespaceTools.ts";

const item = { type: "function_call", name: "lookup", arguments: '{"input":"Köln"}' };
const cases = [
  {
    name: "custom",
    restore: (response: Response) =>
      restoreGrokBuildCustomToolCalls(
        response,
        new Map([["lookup", { type: "custom", name: "lookup" }]])
      ),
    expected: { type: "custom_tool_call", name: "lookup", input: "Köln" },
  },
  {
    name: "namespace",
    restore: (response: Response) =>
      restoreGrokBuildNamespaceToolCalls(
        response,
        new Map([["lookup", { namespace: "places", name: "find" }]])
      ),
    expected: { ...item, namespace: "places", name: "find" },
  },
];

for (const { name, restore, expected } of cases) {
  test(`${name} restores JSON and preserves metadata except stale content length`, async () => {
    const response = await restore(
      Response.json(
        { output: [item] },
        { status: 201, statusText: "Created", headers: { "content-length": "123", "x-id": "id" } }
      )
    );
    assert.equal(response.status, 201);
    assert.equal(response.statusText, "Created");
    assert.equal(response.headers.get("x-id"), "id");
    assert.equal(response.headers.has("content-length"), false);
    assert.deepEqual(await response.json(), { output: [expected] });
    const malformed = new Response("{invalid", { headers: { "content-type": "application/json" } });
    assert.equal(await (await restore(malformed)).text(), "{invalid");
    const failure = new Response("failed", { status: 502 });
    assert.equal(await restore(failure), failure);
  });

  test(`${name} handles split UTF-8, CRLF boundaries and a final unterminated SSE block`, async () => {
    const event = "data: " + JSON.stringify({ item });
    const bytes = new TextEncoder().encode(event + "\r\n\r\n" + event);
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        for (const byte of bytes) controller.enqueue(Uint8Array.of(byte));
        controller.close();
      },
    });
    const response = await restore(
      new Response(stream, { headers: { "content-type": "text/event-stream", "x-id": "id" } })
    );
    assert.equal(response.headers.get("x-id"), "id");
    const events = (await response.text())
      .trim()
      .split(/\r?\n\r?\n/)
      .map((line) => JSON.parse(line.slice(6)));
    assert.deepEqual(events, [{ item: expected }, { item: expected }]);
  });
}
