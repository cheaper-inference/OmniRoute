import test from "node:test";
import assert from "node:assert/strict";
import type { WebSessionCredentialRequirement } from "../../src/shared/providers/webSessionCredentials.ts";
import type { ProviderMessageTranslator } from "../../src/app/(dashboard)/dashboard/providers/[id]/providerCredentialText.ts";

const { WEB_SESSION_CREDENTIAL_REQUIREMENTS } =
  await import("../../src/shared/providers/webSessionCredentials.ts");
const {
  getWebSessionCredentialHint,
  getWebSessionCredentialLabel,
  getWebSessionCredentialCheckLabel,
  getAddCredentialModalTitle,
} = await import("../../src/app/(dashboard)/dashboard/providers/[id]/providerCredentialText.ts");
const twinmindAuth = await import("../../open-sse/services/twinmindAuth.ts");
const { validateTwinmindProvider } =
  await import("../../src/lib/providers/validation/webProvidersB.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");

const t = Object.assign((key: string) => key, {
  has: () => false,
}) as unknown as ProviderMessageTranslator;

const asRequirement = (value: unknown): WebSessionCredentialRequirement =>
  value as WebSessionCredentialRequirement;

type Requirement = {
  kind: string;
  credentialName: string;
  placeholder: string;
  hintKey?: string;
  hintFallback?: string;
  guideSteps?: readonly string[];
  credentialLabel?: string;
  credentialCheckLabel?: string;
  modalTitle?: string;
  requiredCredentialLabel?: string;
};

const TARGETS: Array<{
  id: keyof typeof WEB_SESSION_CREDENTIAL_REQUIREMENTS;
  name: string;
  hintTerms: RegExp[];
  stepTerms: RegExp[];
}> = [
  {
    id: "kimi-web",
    name: "Kimi Web",
    hintTerms: [/Local Storage/i, /www\.kimi\.ai/i, /access_token/i],
    stepTerms: [/Local Storage/i, /access_token/i, /kimi-auth/i],
  },
  {
    id: "adobe-firefly",
    name: "Adobe Firefly",
    hintTerms: [/IMS/i, /Bearer/i, /eyJ/i, /adobelogin\.com/i, /guest/i],
    stepTerms: [/firefly-3p/i, /Authorization/i, /adobelogin\.com/i, /eyJ/i],
  },
  {
    id: "twinmind",
    name: "Twinmind",
    hintTerms: [/stsTokenManager/i, /IndexedDB/i, /accessToken/i, /refreshToken/i],
    stepTerms: [/IndexedDB/i, /stsTokenManager/i, /accessToken/i, /refreshToken/i],
  },
  {
    id: "syntx",
    name: "SYNTX.ai",
    hintTerms: [/Authorization/i, /Bearer/i, /api\.syntx\.ai/i, /JWT/i],
    stepTerms: [/api\.syntx\.ai/i, /Authorization/i, /Bearer/i, /eyJ/i],
  },
  {
    id: "muse-spark-web",
    name: "Muse Spark Web",
    hintTerms: [/ecto_1_sess/i, /ecto1:/i, /WebSocket/i],
    stepTerms: [/ecto_1_sess/i, /ecto1:/i, /WS/i, /clippy/i],
  },
];

test("target token/credential providers use provider-specific guide steps instead of generic cookie export", () => {
  for (const target of TARGETS) {
    const requirement = WEB_SESSION_CREDENTIAL_REQUIREMENTS[target.id] as Requirement;
    assert.ok(requirement, `${target.id} requirement must exist`);
    assert.ok(
      requirement.guideSteps && requirement.guideSteps.length >= 3,
      `${target.id} must define guideSteps`
    );
    assert.ok(requirement.hintKey, `${target.id} must define a hintKey so hintFallback renders`);
    assert.ok(requirement.hintFallback, `${target.id} must define hintFallback`);

    const guideText = requirement.guideSteps!.join("\n");
    assert.doesNotMatch(
      guideText,
      /Cookie Editor|Fast path|Manual path|HAR/i,
      `${target.id} guide must not fall back to generic cookie copy`
    );
    for (const term of target.stepTerms) {
      assert.match(guideText, term, `${target.id} guide should explain ${term}`);
    }

    const hint =
      getWebSessionCredentialHint(t, asRequirement(requirement), target.name, false) ?? "";
    assert.doesNotMatch(
      hint,
      /Cookie Editor|Fast path|Manual path|HAR/i,
      `${target.id} hint must not fall back to generic copy`
    );
    for (const term of target.hintTerms) {
      assert.match(hint, term, `${target.id} hint should explain ${term}`);
    }
  }
});

test("token providers clearly state accepted input formats and credential sources", () => {
  const kimi = WEB_SESSION_CREDENTIAL_REQUIREMENTS["kimi-web"] as Requirement;
  assert.match(kimi.placeholder, /www\.kimi\.ai/);
  assert.doesNotMatch(kimi.placeholder, /www\.kimi\.com/);
  const kimiHint = getWebSessionCredentialHint(t, asRequirement(kimi), "Kimi Web", false) ?? "";
  assert.match(kimiHint, /raw token/i);
  assert.match(kimiHint, /access_token=/);

  const twinmind = WEB_SESSION_CREDENTIAL_REQUIREMENTS.twinmind as Requirement;
  assert.match(twinmind.placeholder, /accessToken/);
  assert.match(twinmind.placeholder, /refreshToken/);
  const twinmindHint =
    getWebSessionCredentialHint(t, asRequirement(twinmind), "Twinmind", false) ?? "";
  assert.match(twinmindHint, /Cookie header is not/i);

  const syntx = WEB_SESSION_CREDENTIAL_REQUIREMENTS.syntx as Requirement;
  const syntxHint = getWebSessionCredentialHint(t, asRequirement(syntx), "SYNTX.ai", false) ?? "";
  assert.match(syntxHint, /Bearer/);
  assert.match(syntxHint, /not a Cookie header/i);
});

test("Adobe Firefly and Muse Spark Web align modal title, field label and check label with their credentials", () => {
  const adobe = WEB_SESSION_CREDENTIAL_REQUIREMENTS["adobe-firefly"] as Requirement;
  assert.match(getAddCredentialModalTitle(t, "Adobe Firefly", asRequirement(adobe)), /web token/i);
  assert.match(getWebSessionCredentialLabel(t, asRequirement(adobe), false), /IMS JWT|token/i);
  assert.equal(getWebSessionCredentialCheckLabel(t, asRequirement(adobe)), "Check token");
  assert.match(
    getWebSessionCredentialHint(t, asRequirement(adobe), "Adobe Firefly", false) ?? "",
    /guest token/i
  );
  assert.match(
    getWebSessionCredentialHint(t, asRequirement(adobe), "Adobe Firefly", true) ?? "",
    /IMS token or Cookie header/i
  );

  const muse = WEB_SESSION_CREDENTIAL_REQUIREMENTS["muse-spark-web"] as Requirement;
  assert.match(
    getAddCredentialModalTitle(t, "Muse Spark Web", asRequirement(muse)),
    /session credential/i
  );
  assert.match(getWebSessionCredentialLabel(t, asRequirement(muse), false), /ecto_1_sess/);
  assert.match(getWebSessionCredentialLabel(t, asRequirement(muse), false), /ecto1:/);
  assert.equal(getWebSessionCredentialCheckLabel(t, asRequirement(muse)), "Check credential");
  assert.match(
    getWebSessionCredentialHint(t, asRequirement(muse), "Muse Spark Web", true) ?? "",
    /ecto_1_sess cookie \+ ecto1: WS auth token/i
  );
});

test("Twinmind credential parser accepts stsTokenManager JSON shapes and rejects malformed JSON", () => {
  const jwt =
    "eyJhbGciOiJub25lIn0." +
    Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 3600 })).toString(
      "base64url"
    ) +
    ".x";
  const direct = twinmindAuth.parseTwinmindCredentialInput(
    JSON.stringify({ accessToken: jwt, refreshToken: "AMf-refresh" })
  );
  assert.equal(direct.accessToken, jwt);
  assert.equal(direct.refreshToken, "AMf-refresh");
  assert.equal(direct.malformedJson, false);

  const nested = twinmindAuth.parseTwinmindCredentialInput(
    JSON.stringify({ stsTokenManager: { accessToken: jwt, refreshToken: "AMf-refresh-2" } })
  );
  assert.equal(nested.accessToken, jwt);
  assert.equal(nested.refreshToken, "AMf-refresh-2");

  const indexedDbValue = twinmindAuth.parseTwinmindCredentialInput(
    JSON.stringify({
      value: JSON.stringify({
        stsTokenManager: { accessToken: jwt, refreshToken: "AMf-refresh-3" },
      }),
    })
  );
  assert.equal(indexedDbValue.accessToken, jwt);
  assert.equal(indexedDbValue.refreshToken, "AMf-refresh-3");

  const malformed = twinmindAuth.parseTwinmindCredentialInput('{"accessToken":');
  assert.equal(malformed.malformedJson, true);
  assert.equal(malformed.accessToken, "");
  assert.equal(malformed.refreshToken, "");

  assert.equal(
    twinmindAuth.resolveTwinmindAccessToken({
      apiKey: JSON.stringify({ accessToken: jwt, refreshToken: "AMf-refresh" }),
    }),
    jwt
  );
  assert.equal(
    twinmindAuth.resolveTwinmindRefreshToken({
      apiKey: JSON.stringify({ accessToken: jwt, refreshToken: "AMf-refresh" }),
    }),
    "AMf-refresh"
  );
  const jsonCredential = JSON.stringify({ accessToken: jwt, refreshToken: "AMf-inner-refresh" });
  assert.equal(
    twinmindAuth.resolveTwinmindRefreshToken({
      providerSpecificData: { refreshToken: jsonCredential },
    }),
    "AMf-inner-refresh"
  );
  assert.equal(
    twinmindAuth.resolveTwinmindRefreshToken({
      refreshToken: "AMf-rotated",
      providerSpecificData: { refreshToken: jsonCredential },
    }),
    "AMf-rotated"
  );
  assert.equal(
    twinmindAuth.resolveTwinmindAccessToken({
      providerSpecificData: { accessToken: jsonCredential },
    }),
    jwt
  );
});

test("Twinmind validator distinguishes malformed input, expired tokens and accepts a JSON credential", async () => {
  const originalFetch = globalThis.fetch;
  const jwt =
    "eyJhbGciOiJub25lIn0." +
    Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 3600 })).toString(
      "base64url"
    ) +
    ".x";
  const expiredJwt =
    "eyJhbGciOiJub25lIn0." +
    Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) - 3600 })).toString(
      "base64url"
    ) +
    ".x";

  try {
    const malformed = await validateTwinmindProvider({ apiKey: '{"accessToken":' });
    assert.equal(malformed.valid, false);
    assert.match(malformed.error, /stsTokenManager JSON is invalid/i);

    const wrongShape = await validateTwinmindProvider({ apiKey: "sessionid=not-a-token" });
    assert.equal(wrongShape.valid, false);
    assert.match(wrongShape.error, /Cookie header is not accepted/i);

    let fetchCalled = false;
    globalThis.fetch = (async () => {
      fetchCalled = true;
      throw new Error("validator must not refresh or rotate a stored credential");
    }) as typeof fetch;

    const expiredWithRefresh = await validateProviderApiKey({
      provider: "twinmind",
      apiKey: JSON.stringify({ accessToken: expiredJwt, refreshToken: "AMf-refresh" }),
    });
    assert.equal(expiredWithRefresh.valid, true);
    assert.match(expiredWithRefresh.warning ?? "", /expired or missing/i);
    assert.equal(fetchCalled, false);

    const expiredWithoutRefresh = await validateProviderApiKey({
      provider: "twinmind",
      apiKey: JSON.stringify({ accessToken: expiredJwt }),
    });
    assert.equal(expiredWithoutRefresh.valid, false);
    assert.match(expiredWithoutRefresh.error ?? "", /expired and no refreshToken/i);
    assert.equal(fetchCalled, false);

    const calls: string[] = [];
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      calls.push(url);
      assert.match(url, /chat\/models/);
      assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${jwt}`);
      return new Response(
        JSON.stringify({
          providers: [{ models: [{ name: "auto" }, { name: "gemini-3.1-pro-thinking" }] }],
        }),
        { status: 200 }
      );
    }) as typeof fetch;

    const jsonCredential = JSON.stringify({ accessToken: jwt, refreshToken: "AMf-refresh" });
    const valid = await validateProviderApiKey({ provider: "twinmind", apiKey: jsonCredential });
    assert.equal(valid.valid, true);
    assert.ok(calls.length >= 1);

    globalThis.fetch = (async () =>
      new Response("<html>SPA fallback</html>", { status: 200 })) as typeof fetch;
    const unexpected = await validateProviderApiKey({
      provider: "twinmind",
      apiKey: jsonCredential,
    });
    assert.equal(unexpected.valid, false);
    assert.match(unexpected.error ?? "", /unexpected response/i);

    globalThis.fetch = (async () => new Response("unauthorized", { status: 401 })) as typeof fetch;
    const expired = await validateProviderApiKey({ provider: "twinmind", apiKey: jsonCredential });
    assert.equal(expired.valid, false);
    assert.match(expired.error ?? "", /session is invalid or expired/i);

    const fallbackCalls: string[] = [];
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      fallbackCalls.push(String(input));
      if (fallbackCalls.length === 1) throw new Error("network down");
      return new Response(
        JSON.stringify({
          providers: [{ models: [{ name: "auto" }, { name: "gemini-3.1-pro-thinking" }] }],
        }),
        { status: 200 }
      );
    }) as typeof fetch;
    const fallback = await validateProviderApiKey({ provider: "twinmind", apiKey: jsonCredential });
    assert.equal(fallback.valid, true);
    assert.equal(fallbackCalls.length, 2);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
