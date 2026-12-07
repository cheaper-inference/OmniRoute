import test from "node:test";
import assert from "node:assert/strict";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";

type Rec = Record<string, unknown>;

const FLAG = "DASHSCOPE_REQUEST_EXTRAS_ENABLED";
const PROVIDERS = ["alibaba", "alibaba-cn", "qwen-cloud", "qwen-cloud-token-plan"] as const;
const creds = { apiKey: "synthetic" };

const tool = {
  type: "function",
  function: { name: "read", description: "read a file", parameters: { type: "object" } },
};
const messages = [
  { role: "system", content: "You are terse." },
  { role: "user", content: "hello" },
  { role: "assistant", content: "hi" },
  { role: "user", content: "read a.txt" },
];

function run(provider: string, model: string, extra: Rec = {}, stream = false): Rec {
  return new DefaultExecutor(provider).transformRequest(
    model,
    { model, messages: structuredClone(messages), ...structuredClone(extra) },
    stream,
    creds
  ) as Rec;
}

test.afterEach(() => {
  delete process.env[FLAG];
});

// ── enable_thinking ─────────────────────────────────────────────────────────────────
for (const provider of PROVIDERS) {
  test(`${provider}: a qwen model asked to reason gets top-level enable_thinking true`, () => {
    for (const extra of [
      { reasoning_effort: "high" },
      { reasoning: { effort: "medium" } },
      { reasoning_effort: "low" },
    ]) {
      assert.equal(
        run(provider, "qwen3.7-plus", extra).enable_thinking,
        true,
        JSON.stringify(extra)
      );
    }
  });
}

test("no reasoning request, or reasoning off, adds no enable_thinking", () => {
  assert.equal("enable_thinking" in run("alibaba", "qwen3.7-plus"), false);
  assert.equal(
    "enable_thinking" in run("alibaba", "qwen3.7-plus", { reasoning_effort: "none" }),
    false
  );
  assert.equal(
    "enable_thinking" in run("alibaba", "qwen3.7-plus", { reasoning: { effort: "none" } }),
    false
  );
});

test("an enable_thinking the client sent is never overwritten", () => {
  const out = run("alibaba", "qwen3.7-plus", { reasoning_effort: "high", enable_thinking: false });
  assert.equal(out.enable_thinking, false);
});

test("tiered qwen families take reasoning_effort alone, without enable_thinking", () => {
  for (const model of ["qwen3.8-max", "qwen4-max"]) {
    const out = run("alibaba", model, { reasoning_effort: "high" });
    assert.equal("enable_thinking" in out, false, model);
    assert.equal(out.reasoning_effort, "high", model);
  }
});

test("a non-qwen model on the same endpoint and another provider are left alone", () => {
  assert.equal("enable_thinking" in run("alibaba", "glm-5.2", { reasoning_effort: "high" }), false);
  assert.equal(
    "enable_thinking" in run("openai", "qwen3.7-plus", { reasoning_effort: "high" }),
    false
  );
});

// ── tool_choice under thinking ──────────────────────────────────────────────────────
test("tool_choice required or an object is dropped while thinking is on", () => {
  for (const tool_choice of ["required", { type: "function", function: { name: "read" } }]) {
    const viaEffort = run("alibaba", "qwen3.7-plus", {
      reasoning_effort: "high",
      tools: [tool],
      tool_choice,
    });
    assert.equal("tool_choice" in viaEffort, false, "reasoning_effort");
    const viaClientFlag = run("qwen-cloud", "qwen3.7-plus", {
      enable_thinking: true,
      tools: [tool],
      tool_choice,
    });
    assert.equal("tool_choice" in viaClientFlag, false, "client enable_thinking");
    assert.equal(viaClientFlag.enable_thinking, true);
  }
});

test("tool_choice stays when thinking is off or the value is compatible", () => {
  assert.equal(
    run("alibaba", "qwen3.7-plus", { tools: [tool], tool_choice: "required" }).tool_choice,
    "required"
  );
  assert.equal(
    run("alibaba", "qwen3.7-plus", { reasoning_effort: "high", tools: [tool], tool_choice: "auto" })
      .tool_choice,
    "auto"
  );
  assert.equal(
    run("alibaba", "qwen3.7-plus", {
      enable_thinking: false,
      tools: [tool],
      tool_choice: "required",
    }).tool_choice,
    "required"
  );
  assert.equal(
    run("openai", "gpt-4.1", { reasoning_effort: "high", tools: [tool], tool_choice: "required" })
      .tool_choice,
    "required"
  );
});

// ── opt-in extras (default off) ─────────────────────────────────────────────────────
function hasCacheMarker(value: unknown): boolean {
  return JSON.stringify(value).includes('"cache_control"');
}

test("flag OFF: no cache markers, no header, no tool_stream, no preserve_thinking", () => {
  const out = run("alibaba", "qwen3.7-plus", { reasoning_effort: "high", tools: [tool] }, true);
  assert.equal(hasCacheMarker(out), false);
  assert.equal("tool_stream" in out, false);
  assert.equal("preserve_thinking" in out, false);
  const headers = new DefaultExecutor("alibaba").buildHeaders(creds, true) as Record<
    string,
    string
  >;
  assert.equal(
    Object.keys(headers).some((k) => k.toLowerCase() === "x-dashscope-cachecontrol"),
    false
  );
});

test("flag ON, streaming: system and latest message carry one ephemeral marker each", () => {
  process.env[FLAG] = "true";
  const out = run("alibaba", "qwen3.7-plus", {}, true);
  const msgs = out.messages as Array<{ role: string; content: unknown }>;
  const marked = msgs.filter((m) => hasCacheMarker(m.content));
  assert.deepEqual(
    marked.map((m) => m.role),
    ["system", "user"]
  );
  assert.deepEqual(msgs[0].content, [
    { type: "text", text: "You are terse.", cache_control: { type: "ephemeral" } },
  ]);
  assert.deepEqual(msgs[3].content, [
    { type: "text", text: "read a.txt", cache_control: { type: "ephemeral" } },
  ]);
  assert.equal(msgs[1].content, "hello");
  assert.equal(msgs[2].content, "hi");
});

test("flag ON, not streaming: only the system message is marked", () => {
  process.env[FLAG] = "true";
  const msgs = run("qwen-cloud", "qwen3.7-plus", {}, false).messages as Array<{
    role: string;
    content: unknown;
  }>;
  assert.deepEqual(
    msgs.filter((m) => hasCacheMarker(m.content)).map((m) => m.role),
    ["system"]
  );
});

test("flag ON: the cache header is sent, and a marker the client set is kept as it is", () => {
  process.env[FLAG] = "true";
  const headers = new DefaultExecutor("alibaba").buildHeaders(creds, true) as Record<
    string,
    string
  >;
  assert.equal(headers["X-DashScope-CacheControl"], "enable");
  const own = [
    {
      role: "system",
      content: [{ type: "text", text: "S", cache_control: { type: "ephemeral", ttl: "1h" } }],
    },
    { role: "user", content: "hi" },
  ];
  const out = new DefaultExecutor("alibaba").transformRequest(
    "qwen3.7-plus",
    { model: "qwen3.7-plus", messages: structuredClone(own) },
    true,
    creds
  ) as Rec;
  assert.deepEqual(out.messages, own, "a request that already has a marker is not changed");
});

test("flag ON: two calls with one more turn keep the shared prefix bytes identical", () => {
  process.env[FLAG] = "true";
  const call = (turns: Array<{ role: string; content: string }>) =>
    (
      new DefaultExecutor("alibaba").transformRequest(
        "qwen3.7-plus",
        { model: "qwen3.7-plus", messages: structuredClone(turns) },
        true,
        creds
      ) as { messages: unknown[] }
    ).messages;
  const first = call(messages);
  const second = call([
    ...messages,
    { role: "assistant", content: "ok" },
    { role: "user", content: "next" },
  ]);
  assert.equal(JSON.stringify(first[0]), JSON.stringify(second[0]), "system block identical");
  assert.equal(JSON.stringify(first[1]), JSON.stringify(second[1]));
  assert.equal(JSON.stringify(first[2]), JSON.stringify(second[2]));
});

test("flag ON: tool_stream is set for the listed families on a DashScope host, streaming with tools", () => {
  process.env[FLAG] = "true";
  for (const model of ["qwen3.7-plus", "qwen3.8-max", "qwen3.8-flash", "qwen4-max"]) {
    assert.equal(run("alibaba", model, { tools: [tool] }, true).tool_stream, true, model);
  }
  assert.equal("tool_stream" in run("alibaba", "qwen3.6-plus", { tools: [tool] }, true), false);
  assert.equal("tool_stream" in run("alibaba", "qwen3.7-plus", { tools: [tool] }, false), false);
  assert.equal("tool_stream" in run("alibaba", "qwen3.7-plus", {}, true), false);
  assert.equal(
    run("alibaba", "qwen3.7-plus", { tools: [tool], tool_stream: false }, true).tool_stream,
    false
  );
});

test("flag ON: preserve_thinking rides with thinking, never without it", () => {
  process.env[FLAG] = "true";
  assert.equal(
    run("alibaba", "qwen3.7-plus", { reasoning_effort: "high" }).preserve_thinking,
    true
  );
  assert.equal("preserve_thinking" in run("alibaba", "qwen3.7-plus"), false);
});

test("flag ON leaves other providers untouched", () => {
  process.env[FLAG] = "true";
  const out = run("openai", "gpt-4.1", { tools: [tool] }, true);
  assert.equal(hasCacheMarker(out), false);
  assert.equal("tool_stream" in out, false);
});
