/**
 * "Import to CC Switch" links built from an OmniRoute API key.
 *
 * The link format is cc-switch's `ccswitch://v1/import?resource=provider&…` deep link
 * (cc-switch docs/guides/deeplink-site-integration-guide-en.md). These tests parse the
 * link back, check the endpoint form each app needs, and run the usage query script
 * the way CC Switch does: substitute the placeholders, evaluate the expression, call
 * `extractor` on a /v1/me/status answer.
 */

import test from "node:test";
import assert from "node:assert/strict";
import { runInNewContext } from "node:vm";

import {
  CC_SWITCH_APPS,
  CC_SWITCH_USAGE_SCRIPT,
  CcSwitchLinkError,
  buildCcSwitchImportLink,
  canShowCcSwitchUsage,
  normalizeCcSwitchBaseUrl,
} from "../../src/shared/utils/ccSwitchImportLink.ts";

const KEY = "sk-omni-test-1234";

function parse(link: string): URLSearchParams {
  assert.ok(link.startsWith("ccswitch://v1/import?"), `unexpected link prefix: ${link}`);
  return new URLSearchParams(link.slice("ccswitch://v1/import?".length));
}

type UsageScript = {
  request: { url: string; method: string; headers: Record<string, string> };
  extractor: (response: unknown) => unknown;
};

/** Mirrors CC Switch: replace placeholders, then evaluate the expression in a sandbox. */
function loadUsageScript(base64: string, baseUrl: string, apiKey: string): UsageScript {
  const source = Buffer.from(base64, "base64")
    .toString("utf8")
    .replaceAll("{{baseUrl}}", baseUrl.replace(/\/+$/, ""))
    .replaceAll("{{apiKey}}", apiKey);
  return runInNewContext(source, {}) as UsageScript;
}

test("a Claude Code link points at the root endpoint and carries the key", () => {
  const params = parse(
    buildCcSwitchImportLink({
      app: "claude",
      baseUrl: "https://omni.example.com/",
      apiKey: KEY,
      keyName: "laptop",
    })
  );
  assert.equal(params.get("resource"), "provider");
  assert.equal(params.get("app"), "claude");
  assert.equal(params.get("name"), "OmniRoute (laptop)");
  assert.equal(params.get("endpoint"), "https://omni.example.com");
  assert.equal(params.get("apiKey"), KEY);
  assert.equal(params.get("apiFormat"), "anthropic");
  assert.equal(params.get("homepage"), "https://omni.example.com");
  assert.equal(params.get("iconUrl"), "https://omni.example.com/icon-512.png");
  assert.equal(params.has("model"), false, "Claude Code keeps its own models when none is picked");
});

test("a picked model fills Claude Code's haiku, sonnet and opus aliases", () => {
  const params = parse(
    buildCcSwitchImportLink({
      app: "claude",
      baseUrl: "http://localhost:20128",
      apiKey: KEY,
      model: "combo/coding",
    })
  );
  for (const name of ["model", "haikuModel", "sonnetModel", "opusModel"]) {
    assert.equal(params.get(name), "combo/coding", name);
  }
});

test("OpenAI-format apps get the /v1 endpoint, root apps do not", () => {
  const expected: Record<string, string> = {
    claude: "https://omni.example.com/omniroute",
    gemini: "https://omni.example.com/omniroute",
    codex: "https://omni.example.com/omniroute/v1",
    grokbuild: "https://omni.example.com/omniroute/v1",
    opencode: "https://omni.example.com/omniroute/v1",
    openclaw: "https://omni.example.com/omniroute/v1",
    hermes: "https://omni.example.com/omniroute/v1",
    pi: "https://omni.example.com/omniroute/v1",
  };
  assert.deepEqual(CC_SWITCH_APPS.map((spec) => spec.id).sort(), Object.keys(expected).sort());
  for (const spec of CC_SWITCH_APPS) {
    const params = parse(
      buildCcSwitchImportLink({
        app: spec.id,
        // A base URL that already ends in /v1 must not become /v1/v1.
        baseUrl: "https://omni.example.com/omniroute/v1/",
        apiKey: KEY,
        model: "openai/gpt-5.5",
      })
    );
    assert.equal(params.get("endpoint"), expected[spec.id], spec.id);
    assert.equal(params.get("apiFormat"), spec.apiFormat, spec.id);
  }
});

test("apps that need a model refuse to build a link without one", () => {
  for (const spec of CC_SWITCH_APPS.filter((app) => app.modelRequired)) {
    assert.throws(
      () =>
        buildCcSwitchImportLink({ app: spec.id, baseUrl: "http://localhost:20128", apiKey: KEY }),
      (error: unknown) => error instanceof CcSwitchLinkError && error.code === "model_required",
      spec.id
    );
  }
});

test("a missing key, a bad base URL or an unknown app is refused", () => {
  const cases: Array<[Parameters<typeof buildCcSwitchImportLink>[0], string]> = [
    [{ app: "claude", baseUrl: "http://localhost:20128", apiKey: "  " }, "missing_key"],
    [{ app: "claude", baseUrl: "file:///etc/passwd", apiKey: KEY }, "invalid_base_url"],
    [{ app: "claude", baseUrl: "not a url", apiKey: KEY }, "invalid_base_url"],
    [
      { app: "claude", baseUrl: "https://user:pw@omni.example.com", apiKey: KEY },
      "invalid_base_url",
    ],
    [
      { app: "claude-desktop" as never, baseUrl: "http://localhost:20128", apiKey: KEY },
      "unsupported_app",
    ],
  ];
  for (const [input, code] of cases) {
    assert.throws(
      () => buildCcSwitchImportLink(input),
      (error: unknown) => error instanceof CcSwitchLinkError && error.code === code,
      code
    );
  }
});

test("the provider name drops syntax OpenCode, OpenClaw, Hermes and Pi would expand", () => {
  const params = parse(
    buildCcSwitchImportLink({
      app: "pi",
      baseUrl: "http://localhost:20128",
      apiKey: KEY,
      keyName: "!rm ${HOME} {env:SECRET} $PATH",
      model: "openai/gpt-5.5",
    })
  );
  const name = params.get("name") ?? "";
  assert.doesNotMatch(name, /[${}!]/);
  assert.equal(name, "OmniRoute (rm HOME env:SECRET PATH)");
  assert.equal(
    parse(buildCcSwitchImportLink({ app: "claude", baseUrl: "http://x.test", apiKey: KEY })).get(
      "name"
    ),
    "OmniRoute"
  );
});

test("a key with a + or / survives the URL encoding", () => {
  const key = "sk-a+b/c=d&e";
  const link = buildCcSwitchImportLink({ app: "claude", baseUrl: "http://x.test", apiKey: key });
  assert.equal(parse(link).get("apiKey"), key);
  assert.doesNotMatch(link, /apiKey=sk-a\+b/, "a raw + would decode as a space");
});

test("no usage script or icon over plain HTTP, where CC Switch cannot use them", () => {
  const params = parse(
    buildCcSwitchImportLink({
      app: "claude",
      baseUrl: "http://localhost:20128",
      apiKey: KEY,
      withUsage: true,
    })
  );
  assert.equal(params.has("usageScript"), false);
  assert.equal(params.has("usageEnabled"), false);
  assert.equal(params.has("iconUrl"), false);
  assert.equal(canShowCcSwitchUsage("http://localhost:20128"), false);
  assert.equal(canShowCcSwitchUsage("https://omni.example.com"), true);
});

test("the usage script is left out unless the caller asks for it", () => {
  const params = parse(
    buildCcSwitchImportLink({ app: "claude", baseUrl: "https://omni.example.com", apiKey: KEY })
  );
  assert.equal(params.has("usageScript"), false);
});

test("the usage script queries /v1/me/status on the same origin for both endpoint forms", () => {
  for (const app of ["claude", "codex"] as const) {
    const params = parse(
      buildCcSwitchImportLink({
        app,
        baseUrl: "https://omni.example.com/omniroute",
        apiKey: KEY,
        model: "openai/gpt-5.5",
        withUsage: true,
      })
    );
    assert.equal(params.get("usageEnabled"), "true");
    const script = loadUsageScript(params.get("usageScript") ?? "", params.get("endpoint")!, KEY);
    assert.equal(script.request.url, "https://omni.example.com/omniroute/v1/me/status", app);
    assert.equal(script.request.method, "GET");
    assert.equal(script.request.headers.Authorization, `Bearer ${KEY}`);
  }
});

test("the usage extractor shows each USD limit, then falls back to the period spend", () => {
  const script = loadUsageScript(
    Buffer.from(CC_SWITCH_USAGE_SCRIPT, "utf8").toString("base64"),
    "https://omni.example.com",
    KEY
  );

  const withLimits = script.extractor({
    usage: { cost: { period: "monthly", usedUsd: 3, limitUsd: null, remainingUsd: null } },
    limits: [
      {
        id: "usage_limit:daily",
        metric: "usd",
        window: "daily",
        scope: { type: "global", value: null },
        limit: 5,
        used: 1.25,
        remaining: 3.75,
      },
      {
        id: "token_limit:x",
        metric: "tokens",
        window: "daily",
        scope: { type: "global", value: null },
        limit: 1000,
        used: 10,
        remaining: 990,
      },
      {
        id: "budget",
        metric: "usd",
        window: "weekly",
        scope: { type: "provider", value: "openai" },
        limit: 20,
        used: 2,
        remaining: 18,
      },
    ],
  });
  assert.deepEqual(JSON.parse(JSON.stringify(withLimits)), [
    { planName: "Daily limit", used: 1.25, total: 5, remaining: 3.75, unit: "USD" },
  ]);

  const spendOnly = script.extractor({
    usage: { cost: { period: "monthly", usedUsd: 3.5, limitUsd: null, remainingUsd: null } },
    limits: [],
  });
  assert.deepEqual(JSON.parse(JSON.stringify(spendOnly)), {
    planName: "Monthly spend",
    used: 3.5,
    unit: "USD",
  });

  const budget = script.extractor({
    usage: { cost: { period: "weekly", usedUsd: 4, limitUsd: 10, remainingUsd: 6 } },
  });
  assert.deepEqual(JSON.parse(JSON.stringify(budget)), {
    planName: "Weekly spend",
    used: 4,
    unit: "USD",
    remaining: 6,
    total: 10,
  });

  assert.deepEqual(JSON.parse(JSON.stringify(script.extractor({ error: "Unauthorized" }))), {
    isValid: false,
    invalidMessage: "Unauthorized",
  });
});

test("normalizeCcSwitchBaseUrl keeps a deploy base path and drops /v1", () => {
  assert.equal(
    normalizeCcSwitchBaseUrl("https://h.test/omniroute/v1/"),
    "https://h.test/omniroute"
  );
  assert.equal(normalizeCcSwitchBaseUrl("http://localhost:20128"), "http://localhost:20128");
  assert.equal(normalizeCcSwitchBaseUrl("ftp://h.test"), null);
});
