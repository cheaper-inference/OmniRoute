import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import dns from "node:dns";
import http from "node:http";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-validate-pindns-22353-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
delete process.env.INITIAL_PASSWORD;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const compliance = await import("../../src/lib/compliance/index.ts");
const { setSafeOutboundPinnedFetchTestOverride } =
  await import("../../src/shared/network/safeOutboundFetch.ts");
const { POST } = await import("../../src/app/api/provider-nodes/validate/route.ts");
const { createSilentAudioProbeWav } = await import("../../src/shared/utils/silentAudioProbe.ts");

const PROXY_ENV_KEYS = [
  "HTTP_PROXY",
  "HTTPS_PROXY",
  "ALL_PROXY",
  "NO_PROXY",
  "http_proxy",
  "https_proxy",
  "all_proxy",
  "no_proxy",
] as const;

const GUARD_ENV_KEYS = [
  "OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS",
  "OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS",
  "OUTBOUND_SSRF_GUARD_ENABLED",
] as const;

const savedEnv = new Map<string, string | undefined>();
for (const key of [...PROXY_ENV_KEYS, ...GUARD_ENV_KEYS]) {
  savedEnv.set(key, process.env[key]);
}

function clearProxyEnv() {
  for (const key of PROXY_ENV_KEYS) {
    delete process.env[key];
  }
}

function resetGuardEnv() {
  delete process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
  delete process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS;
  process.env.OUTBOUND_SSRF_GUARD_ENABLED = "true";
}

function restoreSavedEnv() {
  for (const [key, value] of savedEnv.entries()) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}

test.beforeEach(() => {
  clearProxyEnv();
  resetGuardEnv();
  setSafeOutboundPinnedFetchTestOverride(undefined);
});

test.afterEach(() => {
  setSafeOutboundPinnedFetchTestOverride(undefined);
  restoreSavedEnv();
});

test.after(() => {
  setSafeOutboundPinnedFetchTestOverride(undefined);
  restoreSavedEnv();
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

function validate(body: Record<string, unknown>) {
  return POST(
    new Request("http://localhost/api/provider-nodes/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );
}

async function withLoopbackServer(
  handler: (req: http.IncomingMessage, res: http.ServerResponse, body: Buffer) => void,
  run: (ctx: {
    port: number;
    requests: Array<{
      method?: string;
      url?: string;
      host?: string;
      contentType?: string;
      body: Buffer;
    }>;
  }) => Promise<void>
) {
  const requests: Array<{
    method?: string;
    url?: string;
    host?: string;
    contentType?: string;
    body: Buffer;
  }> = [];
  const server = http.createServer((req, res) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk: Buffer) => chunks.push(chunk));
    req.on("end", () => {
      const body = Buffer.concat(chunks);
      requests.push({
        method: req.method,
        url: req.url,
        host: req.headers.host,
        contentType: req.headers["content-type"],
        body,
      });
      handler(req, res, body);
    });
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  assert.ok(address && typeof address === "object");
  try {
    await run({ port: address.port, requests });
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

function stubLookup(
  t: TestContext,
  resolver: (
    hostname: string,
    callIndex: number
  ) => Promise<Array<{ address: string; family: number }>>
) {
  let calls = 0;
  t.mock.method(dns.promises, "lookup", async (hostname: string) => {
    calls += 1;
    return resolver(hostname, calls);
  });
  return () => calls;
}

test("all four validation fetch sites pin DNS to the checked address and bypass unpinned global fetch", async (t) => {
  const cases = [
    {
      name: "openai-compatible /models",
      ip: "203.0.113.41",
      body: {
        baseUrl: "https://rebind-openai-models.example.test/v1",
        apiKey: "sk-test",
        type: "openai-compatible",
      },
      responses: [() => Response.json({ data: [] })],
      expectedUrls: ["https://rebind-openai-models.example.test/v1/models"],
      expectedBody: { valid: true, error: null },
    },
    {
      name: "openai-compatible /chat/completions fallback",
      ip: "203.0.113.42",
      body: {
        baseUrl: "https://rebind-openai-chat.example.test/v1",
        apiKey: "sk-test",
        type: "openai-compatible",
        modelId: "gpt-4o-mini",
      },
      responses: [
        () => new Response("not found", { status: 404 }),
        () => Response.json({ id: "chatcmpl-ok" }),
      ],
      expectedUrls: [
        "https://rebind-openai-chat.example.test/v1/models",
        "https://rebind-openai-chat.example.test/v1/chat/completions",
      ],
      expectedBody: { valid: true, error: null, method: "chat" },
    },
    {
      name: "openai-compatible /audio/transcriptions",
      ip: "203.0.113.43",
      body: {
        baseUrl: "https://rebind-audio.example.test/v1",
        apiKey: "sk-test",
        type: "openai-compatible",
        apiType: "audio-transcriptions",
        modelId: "whisper-1",
      },
      responses: [() => Response.json({ text: "" })],
      expectedUrls: ["https://rebind-audio.example.test/v1/audio/transcriptions"],
      expectedBody: { valid: true, error: null, method: "audio-transcriptions" },
    },
    {
      name: "anthropic-compatible /models + /chat/completions fallback",
      ip: "203.0.113.44",
      body: {
        baseUrl: "https://rebind-anthropic.example.test/v1/messages",
        apiKey: "sk-ant-test",
        type: "anthropic-compatible",
        modelId: "claude-3-5-sonnet",
      },
      responses: [
        () => new Response("not found", { status: 404 }),
        () => Response.json({ id: "chatcmpl-ok" }),
      ],
      expectedUrls: [
        "https://rebind-anthropic.example.test/v1/models",
        "https://rebind-anthropic.example.test/v1/chat/completions",
      ],
      expectedBody: { valid: true, error: null, method: "chat" },
    },
  ];

  for (const tc of cases) {
    await t.test(tc.name, async (st) => {
      const pinnedTargets: Array<{ address: string; family: number; url: string }> = [];
      let globalFetchCalled = false;
      let responseIdx = 0;

      const lookupCount = stubLookup(st, async (_host, call) =>
        call <= tc.expectedUrls.length
          ? [{ address: tc.ip, family: 4 }]
          : [{ address: "169.254.169.254", family: 4 }]
      );

      st.mock.method(globalThis, "fetch", async () => {
        globalFetchCalled = true;
        throw new Error("unpinned globalThis.fetch must not be reached when pinDns is active");
      });

      setSafeOutboundPinnedFetchTestOverride((address, family) => async (input) => {
        pinnedTargets.push({ address, family, url: String(input) });
        const factory = tc.responses[responseIdx++] ?? tc.responses[tc.responses.length - 1];
        return factory();
      });
      st.after(() => setSafeOutboundPinnedFetchTestOverride(undefined));

      const response = await validate(tc.body);
      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), tc.expectedBody);
      assert.equal(globalFetchCalled, false, "unpinned globalThis.fetch must not be invoked");
      assert.equal(lookupCount(), tc.expectedUrls.length);
      assert.deepEqual(
        pinnedTargets,
        tc.expectedUrls.map((url) => ({ address: tc.ip, family: 4, url }))
      );
    });
  }
});

test("real createPinnedFetch connects to the checked address without a second DNS lookup across all four probe paths", async (t) => {
  await withLoopbackServer(
    (req, res) => {
      if (req.url === "/v1/models" && req.headers.host?.startsWith("fallback-")) {
        res.writeHead(404);
        res.end("not found");
        return;
      }
      if (
        req.url === "/v1/audio/transcriptions" &&
        !/^multipart\/form-data;\s*boundary=/i.test(req.headers["content-type"] || "")
      ) {
        res.writeHead(400, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: "expected multipart/form-data" }));
        return;
      }
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: true }));
    },
    async ({ port, requests }) => {
      let globalFetchCalled = false;
      t.mock.method(globalThis, "fetch", async () => {
        globalFetchCalled = true;
        throw new Error("globalThis.fetch must not be reached when real createPinnedFetch runs");
      });

      // 1. OpenAI /models (:341) — 2nd DNS answer would rebind to IMDS, never queried.
      {
        const lookups = stubLookup(t, async (_host, call) =>
          call === 1
            ? [{ address: "127.0.0.1", family: 4 }]
            : [{ address: "169.254.169.254", family: 4 }]
        );
        const res = await validate({
          baseUrl: `http://direct-openai.example.test:${port}/v1`,
          apiKey: "sk-test",
          type: "openai-compatible",
        });
        assert.equal(res.status, 200);
        assert.deepEqual(await res.json(), { valid: true, error: null });
        assert.equal(lookups(), 1);
      }

      // 2. OpenAI /chat/completions fallback (:157)
      {
        const lookups = stubLookup(t, async (_host, call) =>
          call <= 2
            ? [{ address: "127.0.0.1", family: 4 }]
            : [{ address: "169.254.169.254", family: 4 }]
        );
        const res = await validate({
          baseUrl: `http://fallback-openai.example.test:${port}/v1`,
          apiKey: "sk-test",
          type: "openai-compatible",
          modelId: "gpt-4o-mini",
        });
        assert.equal(res.status, 200);
        assert.deepEqual(await res.json(), { valid: true, error: null, method: "chat" });
        assert.equal(lookups(), 2);
      }

      // 3. OpenAI /audio/transcriptions (:186)
      {
        const lookups = stubLookup(t, async (_host, call) =>
          call === 1
            ? [{ address: "127.0.0.1", family: 4 }]
            : [{ address: "169.254.169.254", family: 4 }]
        );
        const res = await validate({
          baseUrl: `http://direct-audio.example.test:${port}/v1`,
          apiKey: "sk-test",
          type: "openai-compatible",
          apiType: "audio-transcriptions",
          modelId: "whisper-1",
        });
        assert.equal(res.status, 200);
        assert.deepEqual(await res.json(), {
          valid: true,
          error: null,
          method: "audio-transcriptions",
        });
        assert.equal(lookups(), 1);
      }

      // 4. Anthropic /models (:284) + /chat/completions fallback (:157)
      {
        const lookups = stubLookup(t, async (_host, call) =>
          call <= 2
            ? [{ address: "127.0.0.1", family: 4 }]
            : [{ address: "169.254.169.254", family: 4 }]
        );
        const res = await validate({
          baseUrl: `http://fallback-anthropic.example.test:${port}/v1/messages`,
          apiKey: "sk-ant-test",
          type: "anthropic-compatible",
          modelId: "claude-3-5-sonnet",
        });
        assert.equal(res.status, 200);
        assert.deepEqual(await res.json(), { valid: true, error: null, method: "chat" });
        assert.equal(lookups(), 2);
      }

      assert.equal(globalFetchCalled, false);
      assert.deepEqual(
        requests.map((r) => `${r.method} ${r.url} @ ${r.host}`),
        [
          `GET /v1/models @ direct-openai.example.test:${port}`,
          `GET /v1/models @ fallback-openai.example.test:${port}`,
          `POST /v1/chat/completions @ fallback-openai.example.test:${port}`,
          `POST /v1/audio/transcriptions @ direct-audio.example.test:${port}`,
          `GET /v1/models @ fallback-anthropic.example.test:${port}`,
          `POST /v1/chat/completions @ fallback-anthropic.example.test:${port}`,
        ]
      );

      // Verify /audio/transcriptions over real createPinnedFetch transmits a valid
      // multipart/form-data payload (model + WAV file), never "[object FormData]".
      const audioReq = requests.find((r) => r.url === "/v1/audio/transcriptions");
      assert.ok(audioReq, "expected /v1/audio/transcriptions request");
      assert.match(
        audioReq.contentType || "",
        /^multipart\/form-data;\s*boundary=/i,
        "pinned audio probe must send multipart/form-data with boundary"
      );
      assert.ok(
        !audioReq.body.toString("utf8").includes("[object FormData]"),
        "pinned audio probe must not stringify FormData"
      );
      const parsedAudioForm = await new Response(new Uint8Array(audioReq.body), {
        headers: { "content-type": audioReq.contentType || "" },
      }).formData();
      assert.equal(parsedAudioForm.get("model"), "whisper-1");
      const uploadedFile = parsedAudioForm.get("file");
      assert.ok(uploadedFile instanceof File, "expected uploaded WAV File part");
      assert.equal(uploadedFile.name, "omniroute-validation.wav");
      assert.equal(uploadedFile.type, "audio/wav");
      const wavBytes = Buffer.from(await uploadedFile.arrayBuffer());
      assert.deepEqual(wavBytes, Buffer.from(createSilentAudioProbeWav()));
      assert.equal(wavBytes.subarray(0, 4).toString("ascii"), "RIFF");
      assert.equal(wavBytes.subarray(8, 12).toString("ascii"), "WAVE");
    }
  );
});

test("blocks DNS resolution to cloud metadata and private/loopback addresses with audit event", async (t) => {
  await withLoopbackServer(
    (_req, res) => {
      res.writeHead(200);
      res.end("ok");
    },
    async ({ port, requests }) => {
      // Cloud metadata blocked in default block-metadata mode
      stubLookup(t, async () => [{ address: "169.254.169.254", family: 4 }]);
      const metadataRes = await validate({
        baseUrl: `http://metadata-rebind.example.test:${port}/v1`,
        apiKey: "sk-test",
        type: "openai-compatible",
      });
      assert.equal(metadataRes.status, 503);
      const metadataPayload = (await metadataRes.json()) as { error: string };
      assert.match(metadataPayload.error, /resolves to a blocked address/i);

      // Loopback blocked in strict public-only mode
      process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS = "false";
      stubLookup(t, async () => [{ address: "127.0.0.1", family: 4 }]);
      const loopbackRes = await validate({
        baseUrl: `http://loopback-rebind.example.test:${port}/v1`,
        apiKey: "sk-test",
        type: "anthropic-compatible",
      });
      assert.equal(loopbackRes.status, 503);
      const loopbackPayload = (await loopbackRes.json()) as { error: string };
      assert.match(loopbackPayload.error, /resolves to a blocked address/i);

      assert.equal(requests.length, 0, "blocked DNS answers must never connect to local listener");
      const auditEntries = compliance.getAuditLog({
        action: "provider.validation.ssrf_blocked",
        resourceType: "provider_validation",
      });
      assert.ok(auditEntries.length >= 2);
    }
  );
});

test("blocks DNS rebinding between /models and /chat/completions fallback before second fetch", async (t) => {
  for (const mode of [
    { name: "metadata rebind in default mode", allowLocal: "true", rebindIp: "169.254.169.254" },
    { name: "loopback rebind in public-only mode", allowLocal: "false", rebindIp: "127.0.0.1" },
  ]) {
    await t.test(mode.name, async (st) => {
      process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS = mode.allowLocal;
      const fetchedUrls: string[] = [];

      stubLookup(st, async (_host, call) =>
        call === 1
          ? [{ address: "203.0.113.45", family: 4 }]
          : [{ address: mode.rebindIp, family: 4 }]
      );
      setSafeOutboundPinnedFetchTestOverride(() => async (input) => {
        fetchedUrls.push(String(input));
        return new Response("not found", { status: 404 });
      });
      st.after(() => setSafeOutboundPinnedFetchTestOverride(undefined));

      const res = await validate({
        baseUrl: "https://rebind-between-hops.example.test/v1",
        apiKey: "sk-test",
        type: "openai-compatible",
        modelId: "gpt-4o-mini",
      });

      assert.equal(res.status, 503);
      const payload = (await res.json()) as { error: string };
      assert.match(payload.error, /resolves to a blocked address/i);
      assert.deepEqual(fetchedUrls, ["https://rebind-between-hops.example.test/v1/models"]);
    });
  }
});

test("fails closed on DNS resolution errors without falling through to unpinned fetch", async (t) => {
  let globalFetchCalled = false;
  t.mock.method(globalThis, "fetch", async () => {
    globalFetchCalled = true;
    return Response.json({ data: [] });
  });

  // ENOTFOUND maps to connectivity error while still failing closed before any fetch.
  stubLookup(t, async () => {
    throw Object.assign(new Error("getaddrinfo ENOTFOUND"), { code: "ENOTFOUND" });
  });
  const enotfoundRes = await validate({
    baseUrl: "https://missing-host.example.test/v1",
    apiKey: "sk-test",
  });
  assert.equal(enotfoundRes.status, 200);
  assert.deepEqual(await enotfoundRes.json(), {
    valid: false,
    error: "DNS lookup failed for the provider node",
  });
  assert.equal(globalFetchCalled, false);

  // Generic resolver failure (SERVFAIL) also fails closed without falling back to unpinned fetch.
  stubLookup(t, async () => {
    throw new Error("SERVFAIL");
  });
  const servfailRes = await validate({
    baseUrl: "https://servfail-host.example.test/v1",
    apiKey: "sk-test",
  });
  assert.equal(servfailRes.status, 500);
  assert.deepEqual(await servfailRes.json(), { error: "Validation failed" });
  assert.equal(globalFetchCalled, false);
});

test("blocks 3xx redirects to private and metadata IPs across all validation paths", async (t) => {
  const cases = [
    {
      name: "openai /models redirect to metadata",
      body: {
        baseUrl: "https://redirect-openai.example.test/v1",
        apiKey: "sk-test",
        type: "openai-compatible",
      },
      responses: [() => Response.redirect("http://169.254.169.254/latest/meta-data/", 302)],
      expectedCalls: 1,
    },
    {
      name: "anthropic /models redirect to loopback",
      body: {
        baseUrl: "https://redirect-anthropic.example.test/v1",
        apiKey: "sk-ant-test",
        type: "anthropic-compatible",
      },
      responses: [() => Response.redirect("http://127.0.0.1:8080/internal", 307)],
      expectedCalls: 1,
    },
    {
      name: "chat fallback redirect to metadata",
      body: {
        baseUrl: "https://redirect-chat.example.test/v1",
        apiKey: "sk-test",
        type: "openai-compatible",
        modelId: "gpt-4o-mini",
      },
      responses: [
        () => new Response("not found", { status: 404 }),
        () => Response.redirect("http://169.254.169.254/latest/meta-data/", 302),
      ],
      expectedCalls: 2,
    },
    {
      name: "audio-transcriptions redirect to private IP",
      body: {
        baseUrl: "https://redirect-audio.example.test/v1",
        apiKey: "sk-test",
        type: "openai-compatible",
        apiType: "audio-transcriptions",
        modelId: "whisper-1",
      },
      responses: [() => Response.redirect("http://10.0.0.1/secret", 302)],
      expectedCalls: 1,
    },
  ];

  for (const tc of cases) {
    await t.test(tc.name, async (st) => {
      let fetchCalls = 0;
      stubLookup(st, async () => [{ address: "203.0.113.48", family: 4 }]);
      setSafeOutboundPinnedFetchTestOverride(() => async () => {
        const factory = tc.responses[fetchCalls] ?? tc.responses[tc.responses.length - 1];
        fetchCalls += 1;
        return factory();
      });
      st.after(() => setSafeOutboundPinnedFetchTestOverride(undefined));

      const res = await validate(tc.body);
      assert.equal(res.status, 503);
      const payload = (await res.json()) as { error: string };
      assert.match(payload.error, /^Redirect blocked/);
      assert.equal(fetchCalls, tc.expectedCalls, "redirect target must never be followed");
    });
  }
});

test("yields DNS pinning gracefully when an explicit env proxy is active while keeping pre-flight SSRF checks", async (t) => {
  process.env.HTTPS_PROXY = "http://127.0.0.1:18080";
  process.env.HTTP_PROXY = "http://127.0.0.1:18080";

  let pinnedOverrideCalled = false;
  setSafeOutboundPinnedFetchTestOverride(() => {
    pinnedOverrideCalled = true;
    return async () => {
      throw new Error("pinned connection must yield when an explicit proxy is active");
    };
  });

  // Public resolution proceeds cleanly through the proxy-aware fetch path.
  const fetchedUrls: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
    fetchedUrls.push(String(input));
    return Response.json({ data: [] });
  });
  stubLookup(t, async () => [{ address: "203.0.113.55", family: 4 }]);

  const okRes = await validate({
    baseUrl: "https://proxied-public.example.test/v1",
    apiKey: "sk-test",
    type: "openai-compatible",
  });
  assert.equal(okRes.status, 200);
  assert.deepEqual(await okRes.json(), { valid: true, error: null });
  assert.equal(pinnedOverrideCalled, false);
  assert.deepEqual(fetchedUrls, ["https://proxied-public.example.test/v1/models"]);

  // Metadata resolution is STILL rejected before reaching fetch even with a proxy configured.
  fetchedUrls.length = 0;
  stubLookup(t, async () => [{ address: "169.254.169.254", family: 4 }]);
  const blockedMetadataRes = await validate({
    baseUrl: "https://proxied-metadata.example.test/v1",
    apiKey: "sk-test",
    type: "openai-compatible",
  });
  assert.equal(blockedMetadataRes.status, 503);
  assert.match(
    ((await blockedMetadataRes.json()) as { error: string }).error,
    /resolves to a blocked address/i
  );
  assert.equal(fetchedUrls.length, 0);

  // Loopback resolution is STILL rejected in public-only mode even with a proxy configured.
  process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS = "false";
  stubLookup(t, async () => [{ address: "127.0.0.1", family: 4 }]);
  const blockedLoopbackRes = await validate({
    baseUrl: "https://proxied-loopback.example.test/v1",
    apiKey: "sk-test",
    type: "anthropic-compatible",
  });
  assert.equal(blockedLoopbackRes.status, 503);
  assert.match(
    ((await blockedLoopbackRes.json()) as { error: string }).error,
    /resolves to a blocked address/i
  );
  assert.equal(fetchedUrls.length, 0);

  // Rebinding between /models (404) and /chat/completions fallback is STILL blocked under proxy.
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
    fetchedUrls.push(String(input));
    return new Response("not found", { status: 404 });
  });
  stubLookup(t, async (_host, call) =>
    call === 1
      ? [{ address: "203.0.113.56", family: 4 }]
      : [{ address: "169.254.169.254", family: 4 }]
  );
  const rebindProxyRes = await validate({
    baseUrl: "https://proxied-rebind.example.test/v1",
    apiKey: "sk-test",
    type: "openai-compatible",
    modelId: "gpt-4o-mini",
  });
  assert.equal(rebindProxyRes.status, 503);
  assert.match(
    ((await rebindProxyRes.json()) as { error: string }).error,
    /resolves to a blocked address/i
  );
  assert.deepEqual(fetchedUrls, ["https://proxied-rebind.example.test/v1/models"]);
});
