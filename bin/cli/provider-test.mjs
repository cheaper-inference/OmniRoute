const DEFAULT_TIMEOUT_MS = 15000;

const PROVIDER_TEST_CONFIGS = {
  openai: {
    format: "openai",
    baseUrl: "https://api.openai.com/v1",
    model: "gpt-4o-mini",
  },
  openrouter: {
    format: "openai",
    baseUrl: "https://openrouter.ai/api/v1",
    model: "openai/gpt-4o-mini",
    // #11226: /models is public on OpenRouter (200 with any or no key) — probe the
    // authenticated key-info endpoint instead so a bad key fails the test here
    // instead of on the first real chat request.
    keyCheckPath: "/auth/key",
  },
  groq: {
    format: "openai",
    baseUrl: "https://api.groq.com/openai/v1",
    model: "llama-3.1-8b-instant",
  },
  mistral: {
    format: "openai",
    baseUrl: "https://api.mistral.ai/v1",
    model: "mistral-small-latest",
  },
  anthropic: {
    format: "anthropic",
    baseUrl: "https://api.anthropic.com/v1",
    model: "claude-3-5-haiku-latest",
  },
  gemini: {
    format: "google",
    baseUrl: "https://generativelanguage.googleapis.com/v1beta",
    model: "gemini-1.5-flash",
    // A running server tests saved connections itself: it uses the proxy of the connection and
    // knows Google OAuth tokens. This probe serves `setup` and a stopped server.
    preferServer: true,
  },
};

function joinUrl(baseUrl, suffix) {
  return `${baseUrl.replace(/\/+$/, "")}/${suffix.replace(/^\/+/, "")}`;
}

function providerEnvName(provider, suffix) {
  const normalizedProvider = String(provider || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "_");
  return `OMNIROUTE_PROVIDER_TEST_${normalizedProvider}_${suffix}`;
}

function resolveTestModel(input, config) {
  const providerOverride = process.env[providerEnvName(input.provider, "MODEL")];
  return (
    input.defaultModel ||
    providerOverride ||
    process.env.OMNIROUTE_PROVIDER_TEST_MODEL ||
    config.model
  );
}

function resolveProviderConfig(input) {
  const config = PROVIDER_TEST_CONFIGS[input.provider];
  if (!config) return null;

  return {
    ...config,
    baseUrl: input.baseUrl || config.baseUrl,
    model: resolveTestModel(input, config),
  };
}

async function fetchWithTimeout(url, init = {}, timeoutMs = DEFAULT_TIMEOUT_MS) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
}

function classifyResponse(response) {
  if (response.ok) return { valid: true, error: null, statusCode: response.status };
  if (response.status === 401 || response.status === 403) {
    return { valid: false, error: "Invalid API key", statusCode: response.status };
  }
  if (response.status >= 500) {
    return {
      valid: false,
      error: `Provider unavailable (${response.status})`,
      statusCode: response.status,
    };
  }

  return { valid: true, error: null, statusCode: response.status };
}

async function testOpenAILikeProvider(input, config) {
  const headers = {
    Authorization: `Bearer ${input.apiKey}`,
    "Content-Type": "application/json",
  };

  // Providers whose /models endpoint is public (e.g. OpenRouter) declare a
  // keyCheckPath pointing at an authenticated endpoint so the probe actually
  // exercises the key instead of the public catalog.
  const probeRes = await fetchWithTimeout(
    joinUrl(config.baseUrl, config.keyCheckPath || "/models"),
    {
      method: "GET",
      headers,
    }
  );

  if (probeRes.ok || probeRes.status === 401 || probeRes.status === 403) {
    return classifyResponse(probeRes);
  }

  const chatRes = await fetchWithTimeout(joinUrl(config.baseUrl, "/chat/completions"), {
    method: "POST",
    headers,
    body: JSON.stringify({
      model: config.model,
      messages: [{ role: "user", content: "test" }],
      max_tokens: 1,
    }),
  });

  return classifyResponse(chatRes);
}

async function testAnthropicProvider(input, config) {
  const response = await fetchWithTimeout(joinUrl(config.baseUrl, "/messages"), {
    method: "POST",
    headers: {
      "x-api-key": input.apiKey,
      "anthropic-version": "2023-06-01",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: config.model,
      messages: [{ role: "user", content: "test" }],
      max_tokens: 1,
    }),
  });

  return classifyResponse(response);
}

const GOOGLE_KEY_ERRORS = [
  "API_KEY_INVALID",
  "API_KEY_EXPIRED",
  "PERMISSION_DENIED",
  "UNAUTHENTICATED",
];

function isGoogleKeyError(body) {
  const error = body?.error;
  const details = Array.isArray(error?.details) ? error.details : [];
  return (
    [error?.status, ...details.map((detail) => detail?.reason)].some((code) =>
      GOOGLE_KEY_ERRORS.includes(code)
    ) || /api key (not valid|expired|invalid)/i.test(String(error?.message || ""))
  );
}

// Google answers a bad key with 400, not 401, so the body has to be read. Same verdicts as the
// server test (validateGeminiLikeProvider): 429 means the key was recognized and only the quota
// ran out; any other refusal is a failed test, because it does not show that the key works.
async function classifyGoogleResponse(response) {
  const { status } = response;
  if (response.ok || status === 429 || status === 401 || status === 403 || status >= 500) {
    return classifyResponse(response);
  }
  const body = status === 400 ? await response.json().catch(() => null) : null;
  return {
    valid: false,
    error: isGoogleKeyError(body) ? "Invalid API key" : `Validation failed: ${status}`,
    statusCode: status,
  };
}

async function testGoogleProvider(input, config) {
  // A saved base URL may already end in /models; the server accepts both forms.
  const baseUrl = config.baseUrl.replace(/\/models\/?$/, "");
  const url = new URL(joinUrl(baseUrl, "/models"));
  url.searchParams.set("key", input.apiKey);

  const response = await fetchWithTimeout(url.toString(), {
    method: "GET",
  });

  return classifyGoogleResponse(response);
}

export function prefersServerTest(provider) {
  return PROVIDER_TEST_CONFIGS[provider]?.preferServer === true;
}

export async function testProviderApiKey(input) {
  if (!input.apiKey) {
    return { valid: false, error: "Missing API key", statusCode: null };
  }

  const config = resolveProviderConfig(input);
  if (!config) {
    return { valid: false, error: "Provider test not supported", unsupported: true };
  }

  try {
    if (config.format === "openai") {
      return await testOpenAILikeProvider(input, config);
    }
    if (config.format === "anthropic") {
      return await testAnthropicProvider(input, config);
    }
    if (config.format === "google") {
      return await testGoogleProvider(input, config);
    }

    return { valid: false, error: "Provider test not supported", unsupported: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { valid: false, error: message || "Provider test failed", statusCode: null };
  }
}
