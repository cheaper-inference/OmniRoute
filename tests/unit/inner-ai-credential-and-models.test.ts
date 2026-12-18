import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const { InnerAiExecutor, findModel } = await import("../../open-sse/executors/inner-ai.ts");
const { validateInnerAiProvider } =
  await import("../../src/lib/providers/validation/webProvidersB.ts");
const { parseInnerAiCredential } = await import("../../open-sse/utils/innerAiCredential.ts");

const jwt = `eyJhbGciOiJIUzI1NiJ9.${Buffer.from(
  JSON.stringify({ device_id: "d1", sub: "u@x.com", exp: 4102444800 })
).toString("base64url")}.sig`;

/** Signature is long enough for the error sanitizer to recognize the credential. */
function credentialJwt(payload: Record<string, unknown>): string {
  return `eyJhbGciOiJIUzI1NiJ9.${Buffer.from(JSON.stringify(payload)).toString("base64url")}.signature1`;
}

function headerValue(
  headers: Record<string, string> | undefined,
  name: string
): string | undefined {
  if (!headers) return undefined;
  const found = Object.entries(headers).find(([key]) => key.toLowerCase() === name.toLowerCase());
  return found?.[1];
}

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
  assert.equal(headers?.["Cookie"], `token=${jwt}`);
  assert.equal(headers?.["USER-EMAIL"], "u@x.com");
});

test("a cookie value that contains @ is not sent as USER-EMAIL", async () => {
  const token = credentialJwt({ device_id: "d1", sub: "device-user", exp: 4102444800 });
  const headers = await sentHeaders(`token=${token}; _ga=1; session=SENTINEL@evil.example`);
  assert.equal(headerValue(headers, "USER-TOKEN"), token);
  assert.equal(headerValue(headers, "Cookie"), `token=${token}`);
  assert.equal(headerValue(headers, "USER-EMAIL"), undefined);
  for (const value of Object.values(headers ?? {})) {
    assert.equal(value.includes("SENTINEL"), false);
  }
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

test("validation does not treat a later cookie that contains @ as the email", async () => {
  const token = credentialJwt({ device_id: "d1", sub: "device-user", exp: 4102444800 });
  const apiKey = `token=${token}; _ga=1; session=SENTINEL@evil.example`;
  const result = await validateInnerAiProvider({ apiKey } as never);
  // The email is optional, so the token alone is valid...
  assert.equal(result.valid, true, JSON.stringify(result));
  // ...and a cookie value that contains @ is still never taken as the email.
  assert.equal(parseInnerAiCredential(apiKey).credEmail, "");
});

test("findModel skips an entry without llm_model", () => {
  assert.equal(findModel([{ id: "u1" } as never], "gpt-4o"), null);
  assert.equal(
    findModel([{ id: "u1" } as never, { llm_model: "gpt-4o" } as never], "gpt-4o")?.llm_model,
    "gpt-4o"
  );
});

test("execute() does not throw when /ai_models lists an entry without llm_model", async () => {
  const calls: Array<{ url: string; body: string }> = [];
  const original = globalThis.fetch;
  globalThis.fetch = (async (url: unknown, init: RequestInit = {}) => {
    const href = String(url);
    calls.push({ url: href, body: typeof init.body === "string" ? init.body : "" });
    if (href.includes("ai_models")) {
      return new Response(
        JSON.stringify([
          { id: "u1", ai_model_categories: [{ name: "text" }] },
          { id: "u-gpt", llm_model: "gpt-4o", ai_model_categories: [{ name: "text" }] },
        ]),
        { status: 200 }
      );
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
    const chat = calls.find((call) => call.url.includes("/chat"));
    assert.ok(chat, "a named entry must still be sent when a nameless one is present");
    const payload = JSON.parse(chat.body) as { ai_model?: { id?: string } };
    assert.equal(payload.ai_model?.id, "u-gpt");
    assert.equal(result.response.status, 200);
  } finally {
    globalThis.fetch = original;
  }
});

test("a healthy list still sends the requested name when nothing matches", async () => {
  const calls: Array<{ url: string; body: string }> = [];
  const original = globalThis.fetch;
  globalThis.fetch = (async (url: unknown, init: RequestInit = {}) => {
    const href = String(url);
    calls.push({ url: href, body: typeof init.body === "string" ? init.body : "" });
    if (href.includes("ai_models")) {
      return new Response(
        JSON.stringify([
          { id: "u1", llm_model: "gpt-4o", ai_model_categories: [{ name: "text" }] },
        ]),
        { status: 200 }
      );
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
      model: "gemini-2.5-pro",
      body: { model: "gemini-2.5-pro", messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: { apiKey: "tok-healthy-unmatched a@b.c" },
      signal: null,
    } as never);
    const chat = calls.find((call) => call.url.includes("/chat"));
    assert.ok(chat, "unmatched model on a named catalog must still be sent upstream");
    const payload = JSON.parse(chat.body) as { ai_model?: { id?: string; llm_model?: string } };
    assert.equal(payload.ai_model?.llm_model, "gemini-2.5-pro");
    assert.equal(payload.ai_model?.id, undefined);
    assert.equal(result.response.status, 200);
  } finally {
    globalThis.fetch = original;
  }
});

test("a catalog with no model names returns an error and does not call chat", async () => {
  const calls: string[] = [];
  const original = globalThis.fetch;
  globalThis.fetch = (async (url: unknown) => {
    const href = String(url);
    calls.push(href);
    if (href.includes("ai_models")) {
      return new Response(
        JSON.stringify([
          { id: "u1", ai_model_categories: [{ name: "text" }] },
          { id: "u2", ai_model_categories: [{ unique_identifier: "text" }] },
        ]),
        { status: 200 }
      );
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
      credentials: { apiKey: "tok-nameless-catalog a@b.c" },
      signal: null,
    } as never);
    assert.equal(
      calls.some((href) => href.includes("ai_models")),
      true,
      "the catalog must be requested before deciding it has no usable id"
    );
    assert.equal(
      calls.some((href) => href.includes("/chat")),
      false,
      "chat must not be called with an omitted model id"
    );
    assert.equal(result.response.status, 502);
    const payload = (await result.response.json()) as { error?: { message?: string } };
    assert.match(payload.error?.message ?? "", /usable model id/i);
  } finally {
    globalThis.fetch = original;
  }
});

test("catalog refresh sends the token cookie, not the rest of the pasted line", async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-inner-ai-models-"));
  const previousDataDir = process.env.DATA_DIR;
  const previousPrivate = process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
  process.env.DATA_DIR = dataDir;
  // Skip the live DNS check inside the outbound guard. The route still passes the guard.
  process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = "true";
  const core = await import("../../src/lib/db/core.ts");
  core.resetDbInstance();
  const providersDb = await import("../../src/lib/db/providers.ts");
  const modelsRoute = await import("../../src/app/api/providers/[id]/models/route.ts");
  const { makeManagementSessionRequest } = await import("../helpers/managementSession.ts");
  const token = credentialJwt({ device_id: "d-refresh", sub: "device-user", exp: 4102444800 });
  const seen: Array<{ url: string; headers: Record<string, string> }> = [];
  const original = globalThis.fetch;
  globalThis.fetch = (async (url: unknown, init: RequestInit = {}) => {
    seen.push({
      url: String(url),
      headers: (init.headers ?? {}) as Record<string, string>,
    });
    return new Response(
      JSON.stringify({
        ai_models: [
          {
            llm_model: "gpt-4o",
            name: "GPT-4o",
            enable: true,
            ai_model_categories: [{ unique_identifier: "text" }],
          },
        ],
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }) as typeof fetch;
  try {
    const connection = await providersDb.createProviderConnection({
      provider: "inner-ai",
      authType: "apikey",
      name: "inner-ai-refresh",
      apiKey: `token=${token}; _ga=1; session=SENTINEL@evil.example real@user.com`,
    });
    const request = await makeManagementSessionRequest(
      `http://localhost/api/providers/${connection.id}/models?refresh=true`
    );
    const response = await modelsRoute.GET(request, { params: { id: connection.id } });
    assert.equal(response.status, 200);
    const catalog = seen.find((call) => call.url.includes("ai_models"));
    assert.ok(catalog, "catalog refresh must call the upstream models endpoint");
    assert.equal(headerValue(catalog.headers, "USER-TOKEN"), token);
    assert.equal(headerValue(catalog.headers, "Cookie"), `token=${token}`);
    assert.equal(headerValue(catalog.headers, "USER-EMAIL"), "real@user.com");
    for (const value of Object.values(catalog.headers)) {
      assert.equal(value.includes("SENTINEL"), false);
      assert.equal(value.includes("_ga"), false);
    }
  } finally {
    globalThis.fetch = original;
    core.resetDbInstance();
    fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    if (previousDataDir === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = previousDataDir;
    if (previousPrivate === undefined) delete process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
    else process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = previousPrivate;
  }
});

test("catalog refresh hides the credential when model discovery fails", async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-inner-ai-models-fail-"));
  const previousDataDir = process.env.DATA_DIR;
  const previousPrivate = process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
  process.env.DATA_DIR = dataDir;
  process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = "true";
  const core = await import("../../src/lib/db/core.ts");
  core.resetDbInstance();
  const providersDb = await import("../../src/lib/db/providers.ts");
  const modelsRoute = await import("../../src/app/api/providers/[id]/models/route.ts");
  const { makeManagementSessionRequest } = await import("../helpers/managementSession.ts");
  const token = credentialJwt({ device_id: "d-fail", sub: "device-user", exp: 4102444800 });
  const logs: string[] = [];
  const methods = ["log", "info", "warn", "error", "debug"] as const;
  const originals = methods.map((method) => console[method]);
  for (const method of methods) {
    console[method] = (...args: unknown[]) => {
      logs.push(args.map((arg) => String(arg)).join(" "));
    };
  }
  const original = globalThis.fetch;
  globalThis.fetch = (async () => {
    throw new Error(`upstream exploded ${token}`);
  }) as typeof fetch;
  try {
    const connection = await providersDb.createProviderConnection({
      provider: "inner-ai",
      authType: "apikey",
      name: "inner-ai-refresh-fail",
      apiKey: `token=${token}; _ga=1; theme=dark real@user.com`,
    });
    const request = await makeManagementSessionRequest(
      `http://localhost/api/providers/${connection.id}/models?refresh=true`
    );
    const response = await modelsRoute.GET(request, { params: { id: connection.id } });
    const body = await response.text();
    assert.equal(body.includes(token), false, body);
    assert.equal(
      logs.some((line) => line.includes(token)),
      false,
      logs.join("\n")
    );
  } finally {
    methods.forEach((method, index) => {
      console[method] = originals[index];
    });
    globalThis.fetch = original;
    core.resetDbInstance();
    fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    if (previousDataDir === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = previousDataDir;
    if (previousPrivate === undefined) delete process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
    else process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = previousPrivate;
  }
});

test("auth error messages point to the session token in the request headers, never echo it", async () => {
  const missing = await new InnerAiExecutor().execute({
    model: "gpt-4o",
    body: { messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials: { apiKey: "" },
    signal: null,
  } as never);
  assert.equal(missing.response.status, 401);
  const missingMessage = ((await missing.response.json()) as { error: { message: string } }).error
    .message;
  assert.match(missingMessage, /session token from the request headers/);
  assert.doesNotMatch(missingMessage, /Application → Cookies/);

  const token = credentialJwt({ device_id: "d9", sub: "msg-user", exp: 4102444800 });
  const original = globalThis.fetch;
  globalThis.fetch = (async (url: unknown) =>
    String(url).includes("/chat")
      ? new Response("", { status: 401 })
      : new Response("{}", { status: 200 })) as typeof fetch;
  try {
    const rejected = await new InnerAiExecutor().execute({
      model: "gpt-4o",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: { apiKey: `Authorization: Bearer ${token} msg@x.com` },
      signal: null,
    } as never);
    assert.equal(rejected.response.status, 401);
    const text = await rejected.response.text();
    assert.match(text, /re-paste your session token from the request headers/);
    assert.ok(!text.includes(token), "the token never appears in the error body");
    assert.ok(!text.includes("signature1"), "no piece of the token appears either");
  } finally {
    globalThis.fetch = original;
  }
});
