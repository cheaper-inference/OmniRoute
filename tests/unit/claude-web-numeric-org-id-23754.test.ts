/**
 * Regression guard for #23754.
 *
 * `GET https://claude.ai/api/organizations` returns `uuid` as a string but `id`
 * as a JSON number on some accounts. The record schema only accepted a string
 * `id`, so every organization record failed validation, the picker returned
 * null and each chat request answered 502 "Unable to determine the
 * authenticated Claude Web organization".
 */
import test from "node:test";
import assert from "node:assert/strict";

const { ClaudeWebExecutor } = await import("../../open-sse/executors/claude-web.ts");
const { __setTlsFetchOverrideForTesting } =
  await import("../../open-sse/services/claudeTlsClient.ts");
const { __resetClaudeWebSessionForTesting } =
  await import("../../open-sse/executors/claude-web/session.ts");

const COOKIE = "sessionKey=session-secret";

function completionStream(): ReadableStream<Uint8Array> {
  const events = [
    { type: "message_start", message: { model: "claude-sonnet-5" } },
    { type: "content_block_start", index: 0, content_block: { type: "text" } },
    { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "answer" } },
    { type: "content_block_stop", index: 0 },
    { type: "message_delta", delta: { stop_reason: "end_turn" } },
    { type: "message_stop" },
  ];
  const bytes = new TextEncoder().encode(
    events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join("")
  );
  return new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(bytes);
      controller.close();
    },
  });
}

/** Serve a fixed /api/organizations payload and record the completion URLs. */
function installOrganizationsPayload(organizations: unknown[]) {
  const completionUrls: string[] = [];
  __setTlsFetchOverrideForTesting(async (url: string) => {
    if (url.includes("/organizations") && !url.includes("/chat_conversations")) {
      return {
        status: 200,
        headers: new Headers({ "Content-Type": "application/json" }),
        text: JSON.stringify(organizations),
        body: null,
      };
    }
    completionUrls.push(url);
    return {
      status: 200,
      headers: new Headers({ "Content-Type": "text/event-stream" }),
      text: null,
      body: completionStream(),
    };
  });
  return {
    completionUrls,
    restore: () => {
      __setTlsFetchOverrideForTesting(null);
      __resetClaudeWebSessionForTesting();
    },
  };
}

function executeWithoutOrgId() {
  return new ClaudeWebExecutor().execute({
    model: "claude-sonnet-5",
    body: { messages: [{ role: "user", content: "hello" }] },
    stream: false,
    credentials: { cookie: COOKIE },
    signal: null,
  });
}

test("discovered organization with a numeric id reaches the completion endpoint (#23754)", async () => {
  const { completionUrls, restore } = installOrganizationsPayload([
    { uuid: "org-api", id: 1001, capabilities: ["api"] },
    { uuid: "org-chat", id: 2002, capabilities: ["chat"] },
  ]);
  try {
    const { response } = await executeWithoutOrgId();
    assert.equal(response.status, 200);
    assert.equal(completionUrls.length, 1);
    assert.match(completionUrls[0], /\/organizations\/org-chat\/chat_conversations\//);
  } finally {
    restore();
  }
});

test("numeric id without a uuid is normalized into the completion URL (#23754)", async () => {
  const { completionUrls, restore } = installOrganizationsPayload([
    { id: 2002, capabilities: ["chat"] },
  ]);
  try {
    const { response } = await executeWithoutOrgId();
    assert.equal(response.status, 200);
    assert.equal(completionUrls.length, 1);
    assert.match(completionUrls[0], /\/organizations\/2002\/chat_conversations\//);
  } finally {
    restore();
  }
});
