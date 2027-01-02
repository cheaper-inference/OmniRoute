import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-providers-validate-route-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const originalAllowPrivateProviderUrls = process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
const originalAllowLocalProviderUrls = process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS;

// Load modules at top level
const core = await import("../../src/lib/db/core.ts");
const compliance = await import("../../src/lib/compliance/index.ts");
const validateRoute = await import("../../src/app/api/providers/validate/route.ts");
const { buildProviderValidateRequestBody } =
  await import("../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/providerValidateRequestBody.ts");

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (originalAllowPrivateProviderUrls === undefined) {
    delete process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
  } else {
    process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = originalAllowPrivateProviderUrls;
  }
  if (originalAllowLocalProviderUrls === undefined) {
    delete process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS;
  } else {
    process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS = originalAllowLocalProviderUrls;
  }
});

test("providers validate route returns 400 for invalid JSON", async () => {
  await resetStorage();

  const request = new Request("http://localhost/api/providers/validate", {
    method: "POST",
    body: "invalid json",
  });

  const response = await validateRoute.POST(request);

  assert.equal(response.status, 400);
  const body = (await response.json()) as any;
  assert.equal(body.error.message, "Invalid request");
});

test("providers validate route returns 400 for missing provider and apiKey", async () => {
  await resetStorage();

  // Empty body
  const request = new Request("http://localhost/api/providers/validate", {
    method: "POST",
    body: JSON.stringify({}),
  });

  const response = await validateRoute.POST(request);

  assert.equal(response.status, 400);
});

test("providers validate route returns 400 for invalid provider type", async () => {
  await resetStorage();

  // Provider validation not supported returns 400
  const request = new Request("http://localhost/api/providers/validate", {
    method: "POST",
    body: JSON.stringify({ provider: "unknown-provider", apiKey: "test-key" }),
  });

  const response = await validateRoute.POST(request);

  // Should return 400 for unsupported
  assert.equal(response.status, 400);
  // #5565/#5567: the body must carry `unsupported: true` so the dashboard can
  // treat "validation not supported" as a non-blocking warning (allow Save)
  // instead of a hard "Invalid" block.
  const body = await response.json();
  assert.equal(body.unsupported, true);
});

test("providers validate route checks the key over the protocol chosen in the form", async () => {
  await resetStorage();
  const form = {
    customUserAgent: "",
    baseUrl: "https://gateway.example/v1",
    region: "global-sg",
    awsAccessKeyId: "",
    awsSessionToken: "",
    cx: "",
    runtimeKey: "",
    tunnelId: "",
    connectorName: "",
  };
  const originalFetch = globalThis.fetch;
  // A server that only speaks Anthropic.
  globalThis.fetch = (async (url: string | URL | Request, init: RequestInit = {}) => {
    const accepted =
      String(url).endsWith("/messages") && new Headers(init.headers).get("x-api-key") === "own-key";
    return Response.json({}, { status: accepted ? 200 : 401 });
  }) as typeof fetch;
  const check = async (targetFormat: string) => {
    const body = buildProviderValidateRequestBody({
      provider: "qwen-cloud-token-plan",
      apiKey: "own-key",
      formData: { ...form, targetFormat },
      isAwsPolly: false,
      showsRegion: true,
      defaultRegion: "global-sg",
      isChatGptWebCodex: false,
    });
    const response = await validateRoute.POST(
      new Request("http://localhost/api/providers/validate", {
        method: "POST",
        body: JSON.stringify(body),
      })
    );
    return ((await response.json()) as { valid?: boolean }).valid;
  };
  try {
    assert.equal(await check("claude"), true);
    assert.equal(await check(""), false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("providers validate route forwards baseUrl to built-in specialty validators", async () => {
  await resetStorage();

  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url, init = {}) => {
    if (String(url) === "https://us.inference.heroku.com/v1/chat/completions") {
      assert.equal(init.headers.Authorization, "Bearer heroku-key");
      return new Response(JSON.stringify({ error: "bad request" }), { status: 400 });
    }
    throw new Error(`unexpected fetch: ${url}`);
  };

  try {
    const request = new Request("http://localhost/api/providers/validate", {
      method: "POST",
      body: JSON.stringify({
        provider: "heroku",
        apiKey: "heroku-key",
        baseUrl: "https://us.inference.heroku.com",
      }),
    });

    const response = await validateRoute.POST(request);
    const body = (await response.json()) as any;

    assert.equal(response.status, 200);
    assert.equal(body.valid, true);
    assert.equal(body.error, null);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("providers validate route checks BytePlus Coding and returns a sanitized plan warning", async (t) => {
  await resetStorage();
  const apiKey = "ark-fake-test-key";
  const url = "https://ark.ap-southeast.bytepluses.com/api/coding/v3/chat/completions";
  const fetch = t.mock.method(
    globalThis,
    "fetch",
    async (input: RequestInfo | URL, init?: RequestInit) => {
      assert.equal(String(input), url);
      assert.equal(JSON.parse(String(init?.body)).model, "ark-deployment");
      return Response.json(
        { error: { code: "AccessDenied", message: `Coding Plan is required for ${apiKey}` } },
        { status: 403 }
      );
    }
  );

  const response = await validateRoute.POST(
    new Request("http://localhost/api/providers/validate", {
      method: "POST",
      body: JSON.stringify({
        provider: "byteplus",
        apiKey,
        endpointMode: "coding",
        validationModelId: "  ark-deployment  ",
      }),
    })
  );
  assert.equal(response.status, 200);
  assert.equal(fetch.mock.callCount(), 1);
  const result = await response.json();
  assert.equal(result.valid, true);
  assert.equal(result.error, null);
  assert.match(result.warning, /Coding Plan is required/);
  assert.ok(!result.warning.includes(apiKey));
});

test("saved BytePlus connections are tested on their own surface and retain a valid key on plan errors", async (t) => {
  await resetStorage();
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  const { testSingleConnection } = await import("../../src/app/api/providers/[id]/test/route.ts");
  const fetch = t.mock.method(
    globalThis,
    "fetch",
    async (input: RequestInfo | URL, init?: RequestInit) => {
      const model = JSON.parse(String(init?.body)).model;
      switch (new URL(String(input)).pathname) {
        case "/api/v3/chat/completions":
          assert.equal(model, "seed-2.0");
          return Response.json({ choices: [] });
        case "/api/coding/v3/chat/completions":
          assert.equal(model, "coding-deployment");
          return Response.json(
            { error: { code: "ModelNotOpen", message: "Activate the model in your Coding Plan" } },
            { status: 404 }
          );
        default:
          throw new Error(`Unexpected ModelArk probe ${String(input)}`);
      }
    }
  );
  const standard = await createProviderConnection({
    provider: "byteplus",
    authType: "apikey",
    name: "legacy-standard",
    apiKey: "ark-test-standard",
  });
  const coding = await createProviderConnection({
    provider: "byteplus",
    authType: "apikey",
    name: "coding-plan",
    apiKey: "ark-test-coding",
    providerSpecificData: { endpointMode: "coding", validationModelId: "coding-deployment" },
  });
  assert.ok(typeof standard.id === "string");
  assert.ok(typeof coding.id === "string");

  const standardResult = await testSingleConnection(standard.id);
  assert.equal(standardResult.valid, true);
  assert.equal(standardResult.warning, null);
  const codingResult = await testSingleConnection(coding.id);
  assert.equal(codingResult.valid, true);
  assert.equal(codingResult.error, null);
  assert.match(codingResult.warning ?? "", /Activate the model in your Coding Plan/);
  assert.equal(fetch.mock.callCount(), 2);
});

test("providers validate route blocks private baseUrl values when local provider URLs are disabled", async () => {
  await resetStorage();
  delete process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
  // #5066: local provider URLs are allowed by default; this test exercises the strict
  // public-only path by explicitly disabling the local-first allowance.
  process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS = "false";

  let called = false;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    called = true;
    return Response.json({ ok: true });
  };

  try {
    const request = new Request("http://localhost/api/providers/validate", {
      method: "POST",
      body: JSON.stringify({
        provider: "heroku",
        apiKey: "heroku-key",
        baseUrl: "http://127.0.0.1:8080",
      }),
    });

    const response = await validateRoute.POST(request);

    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), {
      error: "Blocked private or local provider URL",
    });
    assert.equal(called, false);
    const auditEntries = compliance.getAuditLog({
      action: "provider.validation.ssrf_blocked",
      resourceType: "provider_validation",
    });
    assert.equal(auditEntries.length, 1);
    assert.equal(auditEntries[0].target, "heroku");
    assert.equal(auditEntries[0].status, "blocked");
    assert.equal(auditEntries[0].requestId, auditEntries[0].request_id);
    assert.deepEqual(auditEntries[0].metadata, {
      provider: "heroku",
      route: "/api/providers/validate",
      reason: "Blocked private or local provider URL",
      baseUrl: "http://127.0.0.1:8080",
    });
  } finally {
    globalThis.fetch = originalFetch;
    delete process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS;
  }
});

test("providers validate route allows a local baseUrl by default (#5066 local-first)", async () => {
  await resetStorage();
  delete process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
  delete process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS; // default ON

  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url, init = {}) => {
    assert.equal(String(url), "http://127.0.0.1:3264/api/v1/chat/completions");
    return new Response(JSON.stringify({ error: "bad request" }), { status: 400 });
  };

  try {
    const request = new Request("http://localhost/api/providers/validate", {
      method: "POST",
      body: JSON.stringify({
        provider: "heroku",
        apiKey: "local-key",
        baseUrl: "http://127.0.0.1:3264/api",
      }),
    });

    const response = await validateRoute.POST(request);
    const body = (await response.json()) as { valid?: boolean };

    // A reachable local endpoint must NOT be SSRF-blocked — it validates (the 400 from the
    // local server is a normal validation outcome, not an outbound-guard 503).
    assert.equal(response.status, 200);
    assert.equal(body.valid, true);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("providers validate route still blocks cloud-metadata even with local URLs allowed (#5066)", async () => {
  await resetStorage();
  delete process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
  delete process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS; // default ON

  let called = false;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    called = true;
    return Response.json({ ok: true });
  };

  try {
    const request = new Request("http://localhost/api/providers/validate", {
      method: "POST",
      body: JSON.stringify({
        provider: "heroku",
        apiKey: "heroku-key",
        baseUrl: "http://169.254.169.254/latest/meta-data",
      }),
    });

    const response = await validateRoute.POST(request);

    // The IMDS / cloud-metadata pivot is never a valid provider endpoint — blocked even
    // when local/private provider URLs are allowed.
    assert.equal(response.status, 503);
    assert.equal(called, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("providers validate route allows private baseUrl values when opt-in env is enabled", async () => {
  await resetStorage();
  process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = "true";

  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url, init = {}) => {
    assert.equal(String(url), "http://127.0.0.1:8080/v1/chat/completions");
    assert.equal(init.headers.Authorization, "Bearer heroku-key");
    return new Response(JSON.stringify({ error: "bad request" }), { status: 400 });
  };

  try {
    const request = new Request("http://localhost/api/providers/validate", {
      method: "POST",
      body: JSON.stringify({
        provider: "heroku",
        apiKey: "heroku-key",
        baseUrl: "http://127.0.0.1:8080",
      }),
    });

    const response = await validateRoute.POST(request);
    const body = (await response.json()) as any;

    assert.equal(response.status, 200);
    assert.equal(body.valid, true);
    assert.equal(body.error, null);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalAllowPrivateProviderUrls === undefined) {
      delete process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
    } else {
      process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = originalAllowPrivateProviderUrls;
    }
  }
});

test("providers validate route returns 504 on controlled outbound timeout", async () => {
  await resetStorage();
  delete process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;

  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    const error = new Error("aborted");
    error.name = "AbortError";
    throw error;
  };

  try {
    const request = new Request("http://localhost/api/providers/validate", {
      method: "POST",
      body: JSON.stringify({
        provider: "heroku",
        apiKey: "heroku-key",
        baseUrl: "https://us.inference.heroku.com",
      }),
    });

    const response = await validateRoute.POST(request);
    const body = (await response.json()) as any;

    assert.equal(response.status, 504);
    assert.match(body.error, /timed out/i);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
