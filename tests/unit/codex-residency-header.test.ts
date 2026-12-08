/**
 * Region-pinned ChatGPT workspaces answer 401 `Workspace is not authorized in this region` when a
 * Codex request does not declare the workspace's residency. Codex-compatible clients (Hermes 0.23,
 * Kilo 7.8, Oh My Pi 19.4) read it from the OAuth access token's `https://api.openai.com/auth`
 * claim (`chatgpt_data_residency`, else `chatgpt_compute_residency`) and send it as
 * `x-openai-internal-codex-residency`. OmniRoute sent only `chatgpt-account-id`.
 *
 * Rules pinned here: the header follows the current access token (a refreshed token carries the
 * new value); a claim that is absent, `no_constraint` or not header-safe sends nothing; an opaque
 * or malformed token sends nothing and never throws.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { CodexExecutor } from "../../open-sse/executors/codex.ts";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// The harness sets DATA_DIR before the database modules load, so it is built before any test.
const harness = await createChatPipelineHarness("codex-residency");
const { buildRequest, handleChat } = harness;
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");

test.after(harness.cleanup);

const HEADER = "x-openai-internal-codex-residency";

function jwt(authClaims: Record<string, unknown>): string {
  const encode = (value: unknown) => Buffer.from(JSON.stringify(value)).toString("base64url");
  return [
    encode({ alg: "RS256", typ: "JWT" }),
    encode({ sub: "user-1", "https://api.openai.com/auth": authClaims }),
    "signature",
  ].join(".");
}

function headersFor(accessToken: string): Record<string, string> {
  return new CodexExecutor().buildHeaders(
    { accessToken, providerSpecificData: { workspaceId: "ws-1" } } as never,
    true
  ) as Record<string, string>;
}

test("chatgpt_compute_residency in the access token is sent", () => {
  const headers = headersFor(jwt({ chatgpt_account_id: "ws-1", chatgpt_compute_residency: "us" }));
  assert.equal(headers[HEADER], "us");
  assert.equal(headers["chatgpt-account-id"], "ws-1");
});

test("chatgpt_data_residency wins over chatgpt_compute_residency", () => {
  const headers = headersFor(
    jwt({ chatgpt_data_residency: "eu", chatgpt_compute_residency: "us" })
  );
  assert.equal(headers[HEADER], "eu");
});

test("no_constraint is not a residency: nothing is sent, and it is not overridden", () => {
  assert.equal(headersFor(jwt({ chatgpt_compute_residency: "no_constraint" }))[HEADER], undefined);
  assert.equal(
    headersFor(jwt({ chatgpt_data_residency: "no_constraint", chatgpt_compute_residency: "us" }))[
      HEADER
    ],
    undefined
  );
});

test("a token without the claim sends no header and the other headers are unchanged", () => {
  // The two tokens differ, so their Authorization headers do too: compare everything else.
  const withoutAuth = (headers: Record<string, string>) => {
    const { Authorization: _auth, authorization: _lower, [HEADER]: _res, ...rest } = headers;
    return rest;
  };
  const without = headersFor(jwt({ chatgpt_account_id: "ws-1" }));
  assert.equal(HEADER in without, false);
  const withClaim = headersFor(
    jwt({ chatgpt_account_id: "ws-1", chatgpt_compute_residency: "us" })
  );
  assert.equal(withClaim[HEADER], "us");
  assert.deepEqual(withoutAuth(withClaim), withoutAuth(without));
});

test("an opaque or malformed token sends nothing and does not throw", () => {
  for (const token of ["at-personal-access-token", "not.a.jwt", "a.b", ""]) {
    assert.equal(headersFor(token)[HEADER], undefined, token);
  }
});

test("a value that is not header-safe is never sent", () => {
  for (const claim of ["us\r\nx-evil: 1", "x".repeat(64), "  ", 7, null]) {
    assert.equal(headersFor(jwt({ chatgpt_compute_residency: claim }))[HEADER], undefined);
  }
});

test("a refreshed access token carries its own value into the next request", () => {
  const executor = new CodexExecutor();
  const call = (accessToken: string) =>
    (
      executor.buildHeaders({ accessToken, providerSpecificData: {} } as never, true) as Record<
        string,
        string
      >
    )[HEADER];

  assert.equal(call(jwt({ chatgpt_compute_residency: "us" })), "us");
  assert.equal(call(jwt({ chatgpt_compute_residency: "eu" })), "eu");
  assert.equal(call(jwt({})), undefined);
});

// ── Real request path: a stored OAuth connection through handleChat ─────────────────────────────
function sseResponse() {
  const completed = {
    id: "resp_residency",
    object: "response",
    model: "gpt-5.5",
    status: "completed",
    output: [
      { type: "message", role: "assistant", content: [{ type: "output_text", text: "ok" }] },
    ],
    usage: { input_tokens: 4, output_tokens: 2, total_tokens: 6 },
  };
  const events = [
    ["response.created", { type: "response.created", response: { ...completed, output: [] } }],
    ["response.completed", { type: "response.completed", response: completed }],
  ];
  const body = events.map(([n, d]) => `event: ${n}\ndata: ${JSON.stringify(d)}\n\n`).join("");
  return new Response(body, { headers: { "Content-Type": "text/event-stream" } });
}

test("two calls of one conversation send the same residency header on the wire", async (t) => {
  await harness.resetStorage();
  await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "codex-residency",
    email: "residency@example.com",
    accessToken: jwt({ chatgpt_account_id: "ws-1", chatgpt_compute_residency: "us" }),
    refreshToken: "refresh-token",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { workspaceId: "ws-1" },
  });
  const sent: Array<{ residency: string | null; account: string | null }> = [];
  (
    t.mock.method as (
      o: object,
      n: string,
      f: (u: unknown, i?: RequestInit) => Promise<Response>
    ) => void
  )(globalThis, "fetch", async (_url, init) => {
    const headers = new Headers(init?.headers);
    sent.push({ residency: headers.get(HEADER), account: headers.get("chatgpt-account-id") });
    return sseResponse();
  });
  const first = [{ role: "user", content: "plan the work" }];
  for (const messages of [
    first,
    [...first, { role: "assistant", content: "step one" }, { role: "user", content: "continue" }],
  ]) {
    const response = await handleChat(
      buildRequest({
        body: { model: "codex/gpt-5.5", stream: false, messages },
        headers: { "x-session-id": "conv-residency" },
      })
    );
    await response.text();
    assert.equal(response.status, 200);
  }

  assert.deepEqual(sent, [
    { residency: "us", account: "ws-1" },
    { residency: "us", account: "ws-1" },
  ]);
});
