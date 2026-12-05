import test from "node:test";
import assert from "node:assert/strict";

const { InnerAiExecutor, findModel } = await import("../../open-sse/executors/inner-ai.ts");
const { validateInnerAiProvider } =
  await import("../../src/lib/providers/validation/webProvidersB.ts");

const jwt = `eyJhbGciOiJIUzI1NiJ9.${Buffer.from(
  JSON.stringify({ device_id: "d1", sub: "u@x.com", exp: 4102444800 })
).toString("base64url")}.sig`;

async function sentHeaders(apiKey: string) {
  const seen: Array<{ url: string; headers: Record<string, string> }> = [];
  const original = globalThis.fetch;
  globalThis.fetch = (async (url: unknown, init: RequestInit = {}) => {
    seen.push({ url: String(url), headers: init.headers as Record<string, string> });
    return String(url).includes("/chat")
      ? new Response("", { status: 401 })
      : new Response("{}", { status: 200 });
  }) as typeof fetch;
  try {
    await new InnerAiExecutor().execute({
      model: "gpt-4o",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: { apiKey },
      signal: null,
    } as never);
  } finally {
    globalThis.fetch = original;
  }
  return seen.find((s) => s.url.includes("/chat"))?.headers;
}

test("a pasted cookie line sends only the token value as USER-TOKEN", async () => {
  const headers = await sentHeaders(`token=${jwt}; _ga=1; theme=dark u@x.com`);
  assert.equal(headers?.["USER-TOKEN"], jwt);
  assert.equal(headers?.["USER-EMAIL"], "u@x.com");
});

test("a plain 'token email' credential is unchanged", async () => {
  const headers = await sentHeaders(`${jwt} u@x.com`);
  assert.equal(headers?.["USER-TOKEN"], jwt);
  assert.equal(headers?.["USER-EMAIL"], "u@x.com");
});

test("validation accepts the same pasted cookie line", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = (async () => new Response("[]", { status: 200 })) as typeof fetch;
  try {
    const result = await validateInnerAiProvider({
      apiKey: `token=${jwt}; _ga=1; theme=dark u@x.com`,
    } as never);
    assert.equal(result.valid, true, JSON.stringify(result));
  } finally {
    globalThis.fetch = original;
  }
});

test("findModel skips an entry without llm_model", () => {
  assert.equal(findModel([{ id: "u1" } as never], "gpt-4o"), null);
  assert.equal(
    findModel([{ id: "u1" } as never, { llm_model: "gpt-4o" } as never], "gpt-4o")?.llm_model,
    "gpt-4o"
  );
});

test("execute() does not throw when /ai_models lists an entry without llm_model", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = (async (url: unknown) => {
    const href = String(url);
    if (href.includes("ai_models")) {
      return new Response(JSON.stringify([{ id: "u1", ai_model_categories: [{ name: "text" }] }]), {
        status: 200,
      });
    }
    if (href.includes("/chat")) {
      return new Response(
        'data: {"type":"text","item":"ok"}\n\ndata: {"type":"end_stream","item":"e"}\n\n',
        { status: 200 }
      );
    }
    return new Response("{}", { status: 200 });
  }) as typeof fetch;
  try {
    const result = await new InnerAiExecutor().execute({
      model: "gpt-4o",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: { apiKey: "tok-exec10 a@b.c" },
      signal: null,
    } as never);
    assert.equal(result.response.status, 200);
  } finally {
    globalThis.fetch = original;
  }
});
