// Authenticated quota-tracker embed. An explicitly allowlisted ancestor with a
// dashboard session gets the session quota HTML. Any other ancestor, or a
// request without a session, stays blocked. The framing exception is the widget
// path only — the dashboard and the API keep frame-ancestors 'none'.

import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { getPathMatch } from "next/dist/shared/lib/router/utils/path-match.js";

import { DASHBOARD_EMBED_ENV } from "../../scripts/build/dashboardEmbed.mjs";
import {
  QUOTA_WIDGET_EMBED_ORIGINS_ENV,
  QUOTA_WIDGET_EMBED_PATH,
  ancestorOriginFromHeaders,
  applyQuotaWidgetEmbedHeaders,
  buildQuotaWidgetEmbedResponse,
  decideQuotaWidgetEmbedAccess,
  parseQuotaWidgetEmbedOrigins,
} from "../../scripts/build/quotaWidgetEmbed.mjs";
import {
  loadQuotaWidgetEmbedSession,
  quotaWidgetAccountLabel,
} from "../../src/server/quota/loadQuotaWidgetEmbedSession.ts";

const modulePath = path.join(process.cwd(), "next.config.mjs");
const originalEmbed = process.env[DASHBOARD_EMBED_ENV];
const originalOrigins = process.env[QUOTA_WIDGET_EMBED_ORIGINS_ENV];

interface HeaderEntry {
  key: string;
  value: string;
}
interface HeaderRule {
  source: string;
  headers: HeaderEntry[];
}

const ALLOWED = "https://status.example";
const SESSION = {
  accounts: [
    {
      provider: "codex",
      label: "Work account",
      quotas: [{ name: "Session", remaining: "75%" }],
    },
  ],
};

async function loadHeaders(label: string): Promise<HeaderRule[]> {
  const mod = await import(`${pathToFileURL(modulePath).href}?quota-embed=${label}-${Date.now()}`);
  return mod.default.headers();
}

function effectiveHeaders(rules: HeaderRule[], pathname: string): Record<string, string> {
  const merged: Record<string, string> = {};
  for (const rule of rules) {
    if (getPathMatch(rule.source, { removeUnnamedParams: true })(pathname) === false) continue;
    for (const { key, value } of rule.headers) merged[key] = value;
  }
  return merged;
}

function restoreEnv(): void {
  if (originalEmbed === undefined) delete process.env[DASHBOARD_EMBED_ENV];
  else process.env[DASHBOARD_EMBED_ENV] = originalEmbed;
  if (originalOrigins === undefined) delete process.env[QUOTA_WIDGET_EMBED_ORIGINS_ENV];
  else process.env[QUOTA_WIDGET_EMBED_ORIGINS_ENV] = originalOrigins;
}

test.afterEach(restoreEnv);

test("quota widget embed stays disabled unless every origin is an explicit http(s) origin", () => {
  for (const raw of [
    undefined,
    "",
    "  ",
    "*",
    "https://status.example/*",
    "https://user:pw@status.example",
    "https://status.example/path",
    "null",
    "vscode-webview:",
    "https://ok.example, *",
    "https://ok.example, https://ok.example",
    // Plain http outside loopback lets a network attacker inject the frame.
    "http://status.example",
    "https://ok.example, http://192.168.0.10:8080",
  ]) {
    assert.deepEqual(
      parseQuotaWidgetEmbedOrigins(raw),
      [],
      `origins ${JSON.stringify(raw)} must not enable embedding`
    );
  }

  assert.deepEqual(
    parseQuotaWidgetEmbedOrigins(" https://Status.example:443 , http://127.0.0.1:20128 "),
    ["https://status.example", "http://127.0.0.1:20128"]
  );
  assert.deepEqual(parseQuotaWidgetEmbedOrigins("http://localhost:3000, http://[::1]:8080"), [
    "http://localhost:3000",
    "http://[::1]:8080",
  ]);
});

test("embedded account labels never expose a raw e-mail", () => {
  assert.equal(
    quotaWidgetAccountLabel({ provider: "codex", name: "Work", email: "dev.person@example.com" }),
    "Work"
  );
  assert.equal(
    quotaWidgetAccountLabel({
      provider: "codex",
      displayName: "Team",
      email: "dev.person@example.com",
    }),
    "Team"
  );
  assert.equal(
    quotaWidgetAccountLabel({ provider: "codex", email: "dev.person@example.com" }),
    "codex"
  );
  // Importers store the e-mail as the connection name: it is masked there too.
  const maskedName = quotaWidgetAccountLabel({ provider: "codex", name: "dev.person@example.com" });
  assert.notEqual(maskedName, "dev.person@example.com");
  assert.match(maskedName, /\*/);
  const masked = quotaWidgetAccountLabel({ provider: "", email: "dev.person@example.com" });
  assert.notEqual(masked, "dev.person@example.com");
  assert.match(masked, /\*/);
});

test("authorized ancestor plus a session renders session quota; other cases stay blocked", () => {
  const allowedOrigins = parseQuotaWidgetEmbedOrigins(`${ALLOWED}, https://home.example`);
  const ancestor = ancestorOriginFromHeaders({
    referer: `${ALLOWED}/board`,
  });
  assert.equal(ancestor, ALLOWED);

  const allowed = decideQuotaWidgetEmbedAccess({
    hasSession: true,
    ancestorOrigin: ancestor,
    allowedOrigins,
  });
  const rendered = buildQuotaWidgetEmbedResponse({ decision: allowed, sessionData: SESSION });
  assert.equal(allowed.allowed, true);
  assert.equal(rendered.status, 200);
  assert.match(rendered.body, /Work account/);
  assert.match(rendered.body, /75%/);
  assert.doesNotMatch(rendered.body, /Quota widget unavailable|Authentication required/);

  const unsigned = buildQuotaWidgetEmbedResponse({
    decision: decideQuotaWidgetEmbedAccess({
      hasSession: false,
      ancestorOrigin: ALLOWED,
      allowedOrigins,
    }),
    sessionData: SESSION,
  });
  assert.equal(unsigned.status, 403);
  assert.doesNotMatch(unsigned.body, /Work account/);
  assert.doesNotMatch(unsigned.body, /75%/);

  const foreign = buildQuotaWidgetEmbedResponse({
    decision: decideQuotaWidgetEmbedAccess({
      hasSession: true,
      ancestorOrigin: ancestorOriginFromHeaders({ origin: "https://evil.example" }),
      allowedOrigins,
    }),
    sessionData: SESSION,
  });
  assert.equal(foreign.status, 403);
  assert.doesNotMatch(foreign.body, /Work account/);

  const disabled = buildQuotaWidgetEmbedResponse({
    decision: decideQuotaWidgetEmbedAccess({
      hasSession: true,
      ancestorOrigin: ALLOWED,
      allowedOrigins: [],
    }),
    sessionData: SESSION,
  });
  assert.equal(disabled.status, 403);
  assert.doesNotMatch(disabled.body, /Work account/);
});

test("session quota HTML escapes account labels and ignores a disagreed origin", () => {
  const allowedOrigins = [ALLOWED];
  const rendered = buildQuotaWidgetEmbedResponse({
    decision: decideQuotaWidgetEmbedAccess({
      hasSession: true,
      ancestorOrigin: ALLOWED,
      allowedOrigins,
    }),
    sessionData: {
      accounts: [
        {
          provider: "codex",
          label: `<script>alert("x")</script>`,
          quotas: [{ name: "Session", remaining: "1%" }],
        },
      ],
    },
  });
  assert.equal(rendered.status, 200);
  assert.doesNotMatch(rendered.body, /<script\b/i);
  assert.match(rendered.body, /&lt;script&gt;/);

  assert.equal(
    ancestorOriginFromHeaders({
      origin: ALLOWED,
      referer: "https://evil.example/phish",
    }),
    null
  );
});

test("embed snapshot keeps quota labels and drops credential fields", async () => {
  const session = await loadQuotaWidgetEmbedSession({
    listConnections: async () => [
      {
        id: "c1",
        provider: "codex",
        authType: "oauth",
        name: "Work account",
        apiKey: "sk-secret-value",
        accessToken: "access-secret-value",
        providerSpecificData: { quotaEndpoint: { token: "endpoint-secret" } },
      },
      {
        id: "c2",
        provider: "codex",
        authType: "session",
        name: "Hidden",
      },
    ],
    listCaches: async () => ({
      c1: { marker: "cache" },
    }),
    readQuotas: () => [{ name: "Session", remaining: "75%" }],
  });

  const body = JSON.stringify(session);
  assert.match(body, /Work account/);
  assert.match(body, /75%/);
  assert.doesNotMatch(body, /sk-secret-value|access-secret-value|endpoint-secret|Hidden/);
  assert.equal(session.accounts.length, 1);
});

test("default build does not frame the quota widget, dashboard, or API", async () => {
  delete process.env[DASHBOARD_EMBED_ENV];
  delete process.env[QUOTA_WIDGET_EMBED_ORIGINS_ENV];
  const rules = await loadHeaders("off");
  for (const pathname of [QUOTA_WIDGET_EMBED_PATH, "/dashboard", "/api/v1/chat/completions"]) {
    const headers = effectiveHeaders(rules, pathname);
    assert.match(headers["Content-Security-Policy"], /frame-ancestors 'none'/);
    assert.equal(headers["X-Frame-Options"], "DENY");
  }
});

test("allowlisted widget path is framable and the dashboard and API stay denied", async () => {
  delete process.env[DASHBOARD_EMBED_ENV];
  process.env[QUOTA_WIDGET_EMBED_ORIGINS_ENV] = `${ALLOWED}, https://home.example`;
  const rules = await loadHeaders("on");

  const widget = effectiveHeaders(rules, QUOTA_WIDGET_EMBED_PATH);
  assert.match(
    widget["Content-Security-Policy"],
    /frame-ancestors https:\/\/status\.example https:\/\/home\.example/
  );
  const frameAncestors =
    widget["Content-Security-Policy"].match(/frame-ancestors ([^;]*)/)?.[1] ?? "";
  assert.equal(frameAncestors.includes("*"), false);
  assert.equal(widget["Content-Security-Policy"].includes("vscode-webview:"), false);
  assert.equal(widget["X-Frame-Options"], undefined);
  assert.match(widget["Content-Security-Policy"], /default-src 'self'/);

  for (const pathname of [
    "/dashboard",
    "/dashboard/quota",
    "/api/v1/chat/completions",
    "/embed/quota/extra",
    "/",
  ]) {
    const headers = effectiveHeaders(rules, pathname);
    assert.match(headers["Content-Security-Policy"], /frame-ancestors 'none'/, pathname);
    assert.equal(headers["X-Frame-Options"], "DENY", pathname);
  }

  const require = createRequire(import.meta.url);
  const loadCustomRoutes = require("next/dist/lib/load-custom-routes.js").default;
  const nextConfig = (
    await import(`${pathToFileURL(modulePath).href}?quota-embed-validate-${Date.now()}`)
  ).default;
  const routes = await loadCustomRoutes({
    ...nextConfig,
    trailingSlash: false,
    skipTrailingSlashRedirect: false,
    basePath: "",
    i18n: undefined,
  });
  assert.ok(routes.headers.length >= 2);
});

test("quota embed headers do not widen the vscode page exception", () => {
  const securityHeaders = [
    { key: "Content-Security-Policy", value: "frame-ancestors 'none'; default-src 'self'" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "X-Content-Type-Options", value: "nosniff" },
  ];
  const rules = applyQuotaWidgetEmbedHeaders([{ source: "/:path*", headers: securityHeaders }], {
    allowedOrigins: [ALLOWED],
    securityHeaders,
  });
  const widget = effectiveHeaders(rules, QUOTA_WIDGET_EMBED_PATH);
  const dashboard = effectiveHeaders(rules, "/dashboard");
  assert.match(widget["Content-Security-Policy"], /frame-ancestors https:\/\/status\.example/);
  assert.equal(widget["X-Frame-Options"], undefined);
  assert.equal(dashboard["X-Frame-Options"], "DENY");
  assert.match(dashboard["Content-Security-Policy"], /frame-ancestors 'none'/);
});
