// The session id that the Codex and ChatGPT executors send upstream, and the client headers it
// comes from, are captured in the request log like the other masked headers: never whole.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { createRequestLogger } = await import("../../open-sse/utils/requestLogger.ts");
const { getCodexClientSessionId } = await import("../../open-sse/config/codexIdentity.ts");

const SESSION = "0b6f9c1e-7a52-4d3b-9e10-5c2f8a41d7e3";
const SHORT_SESSION = "sess-1";

type Captured = Record<string, unknown>;

async function capturedHeaders(headers: Record<string, string>) {
  const logger = await createRequestLogger("openai", "codex", "gpt-5", {});
  logger.logClientRawRequest("/v1/responses", {}, headers);
  logger.logTargetRequest("https://chatgpt.com/backend-api/codex/responses", headers, {});
  const payloads = logger.getPipelinePayloads();
  return {
    client: payloads?.clientRawRequest?.headers as Captured,
    provider: payloads?.providerRequest?.headers as Captured,
  };
}

/** The header names getCodexClientSessionId() reads, taken from its source. */
function clientSessionHeaderNames(): string[] {
  const source = readFileSync(
    new URL("../../open-sse/config/codexIdentity.ts", import.meta.url),
    "utf8"
  );
  const start = source.indexOf("export function getCodexClientSessionId(");
  assert.ok(start >= 0, "getCodexClientSessionId must exist");
  const body = source.slice(start, source.indexOf("\n}\n", start));
  return [...body.matchAll(/readNamedHeader\(headers, "([^"]+)"\)/g)].map((match) => match[1]);
}

test("the upstream session id headers are not captured whole", async () => {
  const { provider } = await capturedHeaders({ session_id: SESSION, "session-id": SESSION });
  for (const name of ["session_id", "session-id"]) {
    assert.equal(typeof provider[name], "string", `${name} stays in the capture`);
    assert.notEqual(provider[name], SESSION, `${name} must not be captured whole`);
    assert.equal(provider[name], `${SESSION.slice(0, 10)}...${SESSION.slice(-5)}`);
  }
});

test("a short session id is replaced, as other short masked values are", async () => {
  const { provider } = await capturedHeaders({ session_id: SHORT_SESSION });
  assert.equal(provider.session_id, "[REDACTED]");
});

test("every client session header the executors read is masked on the way in", async () => {
  const names = clientSessionHeaderNames();
  assert.ok(names.length >= 6, `expected the session header aliases, got ${names.join(", ")}`);
  for (const name of names) {
    assert.equal(
      getCodexClientSessionId({ [name]: SESSION }),
      SESSION,
      `${name} is a session header`
    );
    const { client, provider } = await capturedHeaders({ [name]: SESSION });
    assert.notEqual(client[name], SESSION, `${name} must not be captured whole (client)`);
    assert.notEqual(provider[name], SESSION, `${name} must not be captured whole (provider)`);
  }
});

test("headers that are not session ids are captured as they came", async () => {
  const { client, provider } = await capturedHeaders({
    "content-type": "application/json",
    "x-request-id": SESSION,
    "x-ratelimit-remaining-requests": "42",
    originator: "codex_cli_rs",
  });
  for (const captured of [client, provider]) {
    assert.equal(captured["content-type"], "application/json");
    assert.equal(captured["x-request-id"], SESSION);
    assert.equal(captured["x-ratelimit-remaining-requests"], "42");
    assert.equal(captured.originator, "codex_cli_rs");
  }
});
