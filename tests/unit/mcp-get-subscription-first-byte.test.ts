import test from "node:test";
import assert from "node:assert/strict";

const { handleMcpStreamableHTTP, shutdownMcpHttp } =
  await import("../../open-sse/mcp-server/httpTransport.ts");

const url = "http://localhost/api/mcp/stream";

function post(body: unknown, sessionId?: string) {
  return handleMcpStreamableHTTP(
    new Request(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json, text/event-stream",
        ...(sessionId ? { "mcp-session-id": sessionId } : {}),
      },
      body: JSON.stringify(body),
    })
  );
}

// The HTTP server sends the response headers together with the first body bytes, so a
// silent GET subscription stalls every client that waits for them.
test("GET subscription sends its first bytes at once and stays open", async () => {
  const initialized = await post({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: "2025-06-18",
      capabilities: {},
      clientInfo: { name: "test", version: "1" },
    },
  });
  const sessionId = initialized.headers.get("mcp-session-id");
  assert.ok(sessionId);
  await initialized.text();
  await post({ jsonrpc: "2.0", method: "notifications/initialized" }, sessionId);

  const response = await handleMcpStreamableHTTP(
    new Request(url, { headers: { accept: "text/event-stream", "mcp-session-id": sessionId } })
  );
  assert.equal(response.status, 200);
  const reader = response.body!.getReader();
  try {
    const wait = (ms: number) =>
      new Promise<"silent">((resolve) => setTimeout(() => resolve("silent"), ms));
    const first = await Promise.race([reader.read(), wait(2_000)]);
    assert.notEqual(first, "silent", "no bytes within 2 seconds");
    const text = new TextDecoder().decode((first as { value: Uint8Array }).value);
    assert.match(text, /^:.*\n\n$/, "an SSE comment, which clients ignore");
    assert.equal(await Promise.race([reader.read(), wait(200)]), "silent", "must stay open");
  } finally {
    await reader.cancel();
    shutdownMcpHttp();
  }
});
