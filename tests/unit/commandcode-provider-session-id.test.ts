import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(
  path.join(os.tmpdir(), "omniroute-commandcode-provider-session-id-")
);
process.env.DATA_DIR = TEST_DATA_DIR;

const { CommandCodeExecutor } = await import("../../open-sse/executors/commandCode.ts");
const core = await import("../../src/lib/db/core.ts");

const originalFetch = globalThis.fetch;
const MODEL = "deepseek/deepseek-v4-flash";
const V4_UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

type ProviderCall = {
  url: string;
  headers: Record<string, string>;
  body: Record<string, unknown>;
};

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function providerCall(
  body: Record<string, unknown>,
  options: {
    model?: string;
    credentials?: Record<string, unknown>;
    clientHeaders?: Record<string, string>;
    upstreamExtraHeaders?: Record<string, string>;
  } = {}
): Promise<ProviderCall> {
  const calls: ProviderCall[] = [];
  globalThis.fetch = async (url, init = {}) => {
    const urlStr = String(url);
    assert.match(urlStr, /\/provider\/v1\//);
    calls.push({
      url: urlStr,
      headers: (init.headers || {}) as Record<string, string>,
      body: JSON.parse(String(init.body)) as Record<string, unknown>,
    });
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };

  await new CommandCodeExecutor().execute({
    model: options.model ?? MODEL,
    stream: false,
    credentials: options.credentials ?? { apiKey: "cc_key_a", connectionId: "conn-a" },
    clientHeaders: options.clientHeaders,
    upstreamExtraHeaders: options.upstreamExtraHeaders,
    body,
  });

  assert.equal(calls.length, 1, "expected exactly one /provider/v1/ call");
  return calls[0];
}

function conversation(
  extraTurns: Array<Record<string, unknown>> = [],
  firstUser = "Fix the test."
) {
  return {
    messages: [
      { role: "system", content: "You are a coding agent." },
      { role: "user", content: firstUser },
      ...extraTurns,
    ],
  };
}

test("Provider chat sends a v4 UUID CommandCode-Session-Id header and no x-session-id", async () => {
  const call = await providerCall(conversation());
  assert.ok(call.url.endsWith("/provider/v1/chat/completions"));
  assert.match(call.headers["CommandCode-Session-Id"], V4_UUID_RE);
  assert.equal(call.headers["x-session-id"], undefined);
});

test("Provider chat keeps one CommandCode-Session-Id across turns and changes on a new opening", async () => {
  const first = await providerCall(conversation());
  const second = await providerCall(
    conversation([
      { role: "assistant", content: "Running the suite now." },
      { role: "user", content: "Any update?" },
    ])
  );
  const different = await providerCall(conversation([], "Write a changelog entry."));
  assert.equal(second.headers["CommandCode-Session-Id"], first.headers["CommandCode-Session-Id"]);
  assert.notEqual(
    different.headers["CommandCode-Session-Id"],
    first.headers["CommandCode-Session-Id"]
  );
});

test("Provider chat isolates the same conversation across connectionIds", async () => {
  const a = await providerCall(conversation(), {
    credentials: { apiKey: "cc_key_a", connectionId: "conn-a" },
  });
  const b = await providerCall(conversation(), {
    credentials: { apiKey: "cc_key_a", connectionId: "conn-b" },
  });
  assert.match(b.headers["CommandCode-Session-Id"], V4_UUID_RE);
  assert.notEqual(b.headers["CommandCode-Session-Id"], a.headers["CommandCode-Session-Id"]);
});

test("Provider chat reuses an explicit prompt_cache_key UUID lowercased", async () => {
  const key = "3F2504E0-4F89-41D3-9A0C-0305E82C3301";
  const call = await providerCall({ ...conversation(), prompt_cache_key: key });
  assert.equal(call.headers["CommandCode-Session-Id"], key.toLowerCase());
});

test("Provider chat hashes X-Claude-Code-Session-Id into a stable v4 UUID", async () => {
  const clientHeaders = { "X-Claude-Code-Session-Id": "claude-code-session-7" };
  const a = await providerCall(conversation(), { clientHeaders });
  const b = await providerCall(conversation([], "Another opening."), { clientHeaders });
  const unkeyed = await providerCall(conversation());
  assert.match(a.headers["CommandCode-Session-Id"], V4_UUID_RE);
  assert.notEqual(a.headers["CommandCode-Session-Id"], "claude-code-session-7");
  assert.equal(b.headers["CommandCode-Session-Id"], a.headers["CommandCode-Session-Id"]);
  assert.notEqual(a.headers["CommandCode-Session-Id"], unkeyed.headers["CommandCode-Session-Id"]);
});

test("Provider Claude model routes to /provider/v1/messages and carries CommandCode-Session-Id", async () => {
  const call = await providerCall(conversation(), { model: "claude-sonnet-5-5" });
  assert.ok(call.url.endsWith("/provider/v1/messages"));
  assert.match(call.headers["CommandCode-Session-Id"], V4_UUID_RE);
});

test("Provider Responses shape routes to /provider/v1/responses and carries a stable v4 UUID", async () => {
  const body = { stream: false, input: "Hi", instructions: "Be brief" };
  const first = await providerCall(body);
  const second = await providerCall(body);
  assert.ok(first.url.endsWith("/provider/v1/responses"));
  assert.match(first.headers["CommandCode-Session-Id"], V4_UUID_RE);
  assert.equal(second.headers["CommandCode-Session-Id"], first.headers["CommandCode-Session-Id"]);
});

test("upstreamExtraHeaders overrides the derived CommandCode-Session-Id", async () => {
  const call = await providerCall(conversation(), {
    upstreamExtraHeaders: { "CommandCode-Session-Id": "operator-fixed" },
  });
  assert.equal(call.headers["CommandCode-Session-Id"], "operator-fixed");
});

test("Provider chat honors native CommandCode-Session-Id client header case-insensitively", async () => {
  const a = await providerCall(conversation(), {
    clientHeaders: { "CommandCode-Session-Id": "conv-abc-123" },
  });
  const sameDifferentOpening = await providerCall(conversation([], "Different opening."), {
    clientHeaders: { "CommandCode-Session-Id": "conv-abc-123" },
  });
  const lowercase = await providerCall(conversation(), {
    clientHeaders: { "commandcode-session-id": "conv-abc-123" },
  });
  const other = await providerCall(conversation(), {
    clientHeaders: { "CommandCode-Session-Id": "conv-xyz-999" },
  });
  const unkeyed = await providerCall(conversation());

  assert.match(a.headers["CommandCode-Session-Id"], V4_UUID_RE);
  assert.notEqual(a.headers["CommandCode-Session-Id"], "conv-abc-123");
  assert.equal(
    sameDifferentOpening.headers["CommandCode-Session-Id"],
    a.headers["CommandCode-Session-Id"]
  );
  assert.equal(lowercase.headers["CommandCode-Session-Id"], a.headers["CommandCode-Session-Id"]);
  assert.notEqual(other.headers["CommandCode-Session-Id"], a.headers["CommandCode-Session-Id"]);
  assert.notEqual(unkeyed.headers["CommandCode-Session-Id"], a.headers["CommandCode-Session-Id"]);
});

test("upstreamExtraHeaders wins over native CommandCode-Session-Id client header", async () => {
  const call = await providerCall(conversation(), {
    clientHeaders: { "CommandCode-Session-Id": "conv-abc-123" },
    upstreamExtraHeaders: { "CommandCode-Session-Id": "operator-fixed" },
  });
  assert.equal(call.headers["CommandCode-Session-Id"], "operator-fixed");
});

test("Provider chat hashes array-form system messages and top-level system blocks", async () => {
  const makeMsgSystem = (
    text: string,
    extraTurns: Array<Record<string, unknown>> = []
  ): Record<string, unknown> => ({
    messages: [
      { role: "system", content: [{ type: "text", text }] },
      { role: "user", content: "Fix the test." },
      ...extraTurns,
    ],
  });

  const sysA = await providerCall(makeMsgSystem("You are assistant A."));
  const sysB = await providerCall(makeMsgSystem("You are assistant B."));
  const sysASecondTurn = await providerCall(
    makeMsgSystem("You are assistant A.", [
      { role: "assistant", content: "Working on it." },
      { role: "user", content: "Status?" },
    ])
  );

  assert.match(sysA.headers["CommandCode-Session-Id"], V4_UUID_RE);
  assert.match(sysB.headers["CommandCode-Session-Id"], V4_UUID_RE);
  assert.notEqual(sysB.headers["CommandCode-Session-Id"], sysA.headers["CommandCode-Session-Id"]);
  assert.equal(
    sysASecondTurn.headers["CommandCode-Session-Id"],
    sysA.headers["CommandCode-Session-Id"]
  );

  const topArray = await providerCall({
    system: [{ type: "text", text: "System A" }],
    messages: [{ role: "user", content: "Hello" }],
  });
  const topArrayB = await providerCall({
    system: [{ type: "text", text: "System B" }],
    messages: [{ role: "user", content: "Hello" }],
  });
  const topString = await providerCall({
    system: "System B",
    messages: [{ role: "user", content: "Hello" }],
  });
  assert.notEqual(
    topArray.headers["CommandCode-Session-Id"],
    topArrayB.headers["CommandCode-Session-Id"]
  );
  // Block-array and string system text normalize to the same fingerprint.
  assert.equal(
    topString.headers["CommandCode-Session-Id"],
    topArrayB.headers["CommandCode-Session-Id"]
  );
});

test("Provider Responses hashes developer/system input items and input_text parts", async () => {
  const makeResponsesBody = (developerText: string, systemText: string) => ({
    stream: false,
    input: [
      {
        type: "message",
        role: "developer",
        content: [{ type: "input_text", text: developerText }],
      },
      {
        type: "message",
        role: "user",
        content: [{ type: "input_text", text: "Hi" }],
      },
      {
        type: "message",
        role: "system",
        content: [{ type: "input_text", text: systemText }],
      },
    ],
  });

  const first = await providerCall(makeResponsesBody("Rule A", "Sys A"));
  const second = await providerCall(makeResponsesBody("Rule A", "Sys A"));
  const diffDev = await providerCall(makeResponsesBody("Rule B", "Sys A"));
  const diffSys = await providerCall(makeResponsesBody("Rule A", "Sys B"));

  assert.ok(first.url.endsWith("/provider/v1/responses"));
  assert.match(first.headers["CommandCode-Session-Id"], V4_UUID_RE);
  assert.equal(second.headers["CommandCode-Session-Id"], first.headers["CommandCode-Session-Id"]);
  assert.notEqual(
    diffDev.headers["CommandCode-Session-Id"],
    first.headers["CommandCode-Session-Id"]
  );
  assert.notEqual(
    diffSys.headers["CommandCode-Session-Id"],
    first.headers["CommandCode-Session-Id"]
  );
});
