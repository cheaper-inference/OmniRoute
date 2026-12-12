import assert from "node:assert/strict";
import test from "node:test";

import { WORKBUDDY_UA_VERSION } from "../../open-sse/config/providerHeaderProfiles.ts";
import { CodeBuddyCnExecutor } from "../../open-sse/executors/codebuddy-cn.ts";
import { CodeBuddyIntlExecutor } from "../../open-sse/executors/codebuddy-intl.ts";
import { checkFallbackError, isModelLocked } from "../../open-sse/services/accountFallback.ts";
import { shouldSkipConnDisable } from "../../open-sse/services/combo/comboPredicates.ts";
import { parseUpstreamError } from "../../open-sse/utils/error.ts";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";

// The validate/create route tests below start connection follow-ups (auto-test, model sync).
settleConnectionFollowUpsAfterEachTest();

// Built at runtime so the fixture never reads as a literal credential to secret scanners.
const KEY = ["ck", "fixture", "12345678"].join("_");
const gateways = [
  { provider: "codebuddy-cn", host: "copilot.tencent.com", Executor: CodeBuddyCnExecutor },
  { provider: "codebuddy-intl", host: "www.codebuddy.ai", Executor: CodeBuddyIntlExecutor },
] as const;

function assertApiKeyHeaders(headers: Headers, product: string) {
  assert.equal(headers.get("authorization"), `Bearer ${KEY}`);
  assert.equal(headers.get("x-api-key"), KEY);
  assert.equal(headers.get("x-user-id"), "anonymous_12345678");
  assert.equal(headers.get("x-domain"), null);
  assert.equal(headers.get("x-ide-type"), "WorkBuddy");
  // One WorkBuddy version across the API-key path and the WorkBuddy gateway profile.
  assert.equal(headers.get("x-ide-version"), WORKBUDDY_UA_VERSION);
  assert.equal(
    headers.get("user-agent"),
    `WorkBuddy/${WORKBUDDY_UA_VERSION} ${product}/${WORKBUDDY_UA_VERSION} CLI/2.189.0`
  );
  assert.equal(headers.get("x-agent-runtime"), "local-agent");
}

for (const { provider, host, Executor } of gateways) {
  test(`${provider} executes with the WorkBuddy key and keeps API-key mode on retry`, async (t) => {
    const calls: Array<{ url: string; headers: Headers }> = [];
    t.mock.method(globalThis, "fetch", async (url, init?: RequestInit) => {
      calls.push({ url: String(url), headers: new Headers(init?.headers) });
      if (calls.length === 1) {
        return Response.json(
          {
            msg: "抱歉，系统检测到您当前输入的信息存在敏感内容，我无法响应您的请求，请检查后重新输入",
          },
          { status: 400 }
        );
      }
      return new Response("data: [DONE]\n\n", {
        headers: { "Content-Type": "text/event-stream" },
      });
    });

    const executor = new Executor();
    const credentials = { apiKey: ` ${KEY} `, connectionId: "key-connection" };
    const result = await executor.execute({
      model: "glm-5.2",
      stream: true,
      credentials,
      body: {
        session_id: "session-42",
        messages: [
          { role: "system", content: "Answer in Portuguese." },
          { role: "user", content: "Hello" },
        ],
      },
    });
    assert.equal((result instanceof Response ? result : result.response).status, 200);
    assert.equal(calls.length, 2);
    for (const call of calls) {
      assert.equal(call.url, `https://${host}/v2/chat/completions`);
      assertApiKeyHeaders(
        call.headers,
        provider === "codebuddy-intl" ? "workbuddy-ai" : "WorkBuddy"
      );
      assert.ok(call.headers.get("x-conversation-id"));
      assert.ok(call.headers.get("x-root-request-id"));
    }
    assert.equal(
      calls[0].headers.get("x-conversation-id"),
      calls[1].headers.get("x-conversation-id")
    );
    assert.equal(credentials.apiKey, ` ${KEY} `);
  });

  test(`${provider} uses OAuth JWT identity and the existing CLI profile for OAuth`, () => {
    const payload = Buffer.from(JSON.stringify({ sub: "user-42", enterprise_id: "org-42" }));
    const token = `eyJhbGciOiJIUzI1NiJ9.${payload.toString("base64url")}.c2ln`;
    const headers = new Headers(new Executor().buildHeaders({ accessToken: token, apiKey: KEY }));
    assert.equal(headers.get("authorization"), `Bearer ${token}`);
    assert.equal(headers.get("x-api-key"), null);
    assert.equal(headers.get("x-user-id"), "user-42");
    assert.equal(headers.get("x-enterprise-id"), "org-42");
    assert.equal(headers.get("x-tenant-id"), "org-42");
    assert.equal(headers.get("x-domain"), host);
    assert.equal(headers.get("x-ide-type"), "CLI");
  });

  test(`${provider} keeps caller instructions and sends replayed assistant reasoning`, () => {
    const transformed = new Executor().transformRequest(
      "glm-5.2",
      {
        max_completion_tokens: 80,
        messages: [
          { role: "developer", content: "Answer in Portuguese." },
          { role: "system", content: "Use concise sentences." },
          { role: "user", content: "Hello" },
          { role: "assistant", content: "Olá", reasoning_content: "Use a greeting." },
          { role: "user", content: "Continue" },
          {
            role: "assistant",
            content: "Tudo bem?",
            reasoning_details: [{ summary: "Ask a question." }],
          },
        ],
      },
      true,
      { apiKey: KEY }
    ) as { max_tokens: number; messages: Array<Record<string, unknown>> };

    assert.equal(transformed.max_tokens, 80);
    assert.deepEqual(transformed.messages.slice(0, 2), [
      { role: "system", content: "Answer in Portuguese." },
      { role: "system", content: "Use concise sentences." },
    ]);
    assert.deepEqual(
      transformed.messages
        .filter(({ role }) => role === "assistant")
        .map(({ reasoning }) => reasoning),
      ["Use a greeting.", "Ask a question."]
    );
  });

  test(`${provider} normalizes known harness identity prompts`, () => {
    for (const content of [
      "You are ZCode.",
      "Powered by DeepSeek Harness.",
      "Codex CLI is an open source project.",
      "x-anthropic-billing-header: fixture",
    ]) {
      const body = new Executor().transformRequest(
        "glm-5.2",
        { messages: [{ role: "developer", content }] },
        true,
        { apiKey: KEY }
      ) as { messages: Array<{ role: string; content: string }> };
      assert.equal(body.messages[0].role, "system");
      assert.equal(
        body.messages[0].content,
        "You are a helpful AI assistant that helps with software engineering tasks."
      );
    }
  });

  test(`${provider} validates, registers, tests and reads usage for a stored WorkBuddy key`, async (t) => {
    const { POST: validate } = await import("../../src/app/api/providers/validate/route.ts");
    const { POST: create } = await import("../../src/app/api/providers/route.ts");
    const { POST: testConnection } = await import("../../src/app/api/providers/[id]/test/route.ts");
    const { GET: getUsage } = await import("../../src/app/api/usage/[connectionId]/route.ts");
    const { waitForConnectionFollowUps } =
      await import("../../src/lib/providers/connectionFollowUps.ts");
    const { getProviderConnectionById } = await import("../../src/lib/db/providers.ts");

    const calls: Array<{ url: string; method?: string; headers: Headers }> = [];
    let code = 0;
    t.mock.method(globalThis, "fetch", async (url, init?: RequestInit) => {
      calls.push({ url: String(url), method: init?.method, headers: new Headers(init?.headers) });
      return Response.json({ code, msg: "upstream diagnostic" });
    });

    const credential = { provider, apiKey: ` ${KEY} ` };
    const validation = await validate(
      new Request("http://localhost/api/providers/validate", {
        method: "POST",
        body: JSON.stringify(credential),
      })
    );
    assert.equal(validation.status, 200);
    assert.equal((await validation.json()).valid, true);

    const created = await create(
      new Request("http://localhost/api/providers", {
        method: "POST",
        headers: { "x-skip-model-sync": "true" },
        body: JSON.stringify({ ...credential, name: "WorkBuddy key" }),
      })
    );
    assert.equal(created.status, 201);
    const { connection } = await created.json();
    assert.equal(connection.authType, "apikey");
    assert.equal(connection.apiKey, undefined);
    const id = String(connection.id);
    assert.equal(await waitForConnectionFollowUps(), true);
    assert.equal((await getProviderConnectionById(id))?.isActive, true);

    const request = new Request(`http://localhost/api/providers/${id}/test`, { method: "POST" });
    const tested = await testConnection(request, { params: Promise.resolve({ id }) });
    assert.equal((await tested.json()).valid, true);

    const usage = await getUsage(new Request(`http://localhost/api/usage/${id}`), {
      params: Promise.resolve({ connectionId: id }),
    });
    assert.equal(usage.status, 200);
    const limits = await usage.json();
    assert.equal(limits.plan, "API Key");
    assert.deepEqual(limits.quotas, {});

    code = 10001;
    const rejected = await validate(
      new Request("http://localhost/api/providers/validate", {
        method: "POST",
        body: JSON.stringify(credential),
      })
    );
    const invalid = await rejected.json();
    assert.equal(invalid.valid, false);
    assert.doesNotMatch(invalid.error, /upstream diagnostic/);
    assert.equal(calls.length, 5);
    for (const call of calls) {
      assert.equal(call.url, `https://${host}/v3/config`);
      assert.equal(call.method, "GET");
      assertApiKeyHeaders(
        call.headers,
        provider === "codebuddy-intl" ? "workbuddy-ai" : "WorkBuddy"
      );
    }
  });
}

test("CodeBuddy classifies plan restrictions, unusual activity and drained credits with their own scope", () => {
  const cases = [
    ["cbcn", '{"code":11158,"msg":"当前账号类型暂不支持该模型"}', "model", 120_000],
    [
      "cbai",
      '{"error":{"code":"MODEL_NOT_IN_PLAN","message":"Model not included in plan"}}',
      "model",
      120_000,
    ],
    ["codebuddy-cn", '{"code":11140,"msg":"账号存在异常行为"}', "connection", 1_800_000],
    ["codebuddy-intl", '{"code":14018,"msg":"credits exhausted"}', "connection", 120_000],
  ] as const;

  for (const [provider, message, scope, cooldown] of cases) {
    const result = checkFallbackError(400, message, 0, "glm-5.2", provider);
    assert.equal(result.shouldFallback, true, String(message));
    assert.equal(result.ruleScope, scope);
    assert.equal(result.cooldownMs, cooldown);
  }
  assert.equal(checkFallbackError(400, cases[0][1], 0, "glm-5.2", "openai").shouldFallback, false);
});

test("CodeBuddy plan rejection locks only the denied model on that connection", async () => {
  const { markAccountUnavailable } = await import("../../src/sse/services/auth.ts");
  const { createProviderConnection, getProviderConnectionById } =
    await import("../../src/lib/db/providers.ts");
  const provider = "codebuddy-intl";
  const connection = await createProviderConnection({
    provider,
    authType: "apikey",
    name: "Plan restriction",
    apiKey: KEY,
    isActive: true,
  });
  const id = connection?.id;
  assert.ok(typeof id === "string" && id.length > 0);
  const response = Response.json({ code: 11158, msg: "Model not available" }, { status: 400 });
  const upstream = await parseUpstreamError(response.clone(), provider);
  const code = upstream.errorCode;
  assert.ok(typeof code === "string");
  assert.equal(code, "11158");
  assert.equal(
    shouldSkipConnDisable(
      { status: 400, response, errorCode: code, rawMessage: upstream.message },
      false,
      false,
      provider
    ),
    false
  );
  const result = await markAccountUnavailable(
    id,
    upstream.statusCode,
    upstream.message,
    provider,
    "glm-5.2",
    null,
    { structuredError: { code }, upstreamErrorBody: upstream.responseBody }
  );
  assert.equal(result.shouldFallback, true);
  assert.equal(result.cooldownMs, 120_000);
  assert.equal(isModelLocked(provider, id, "glm-5.2"), true);
  assert.equal(isModelLocked(provider, id, "glm-5.3"), false);
  assert.equal((await getProviderConnectionById(id))?.rateLimitedUntil ?? null, null);
});

test.after(async () => {
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  resetDbInstance();
});
