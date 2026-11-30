/**
 * Claude setup-token OAuth (IAF-2818 R2): authorize URL builder and code exchange.
 * Uses a local HTTP stub (port 21960+); no external network. The token is fictional.
 */

import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import http from "node:http";
import type { AddressInfo } from "node:net";

Object.assign(process.env, {
  CLAUDE_OAUTH_CLIENT_ID: "9d1c250a-e61b-44d9-88ed-5944d1962f5e",
});
const previousTokenUrl = process.env.CLAUDE_OAUTH_TOKEN_URL;

const oauth = await import("../../src/lib/oauth/utils/claudeSetupTokenOAuth.ts");
const { CLAUDE_CONFIG, CLAUDE_SETUP_TOKEN_OAUTH } =
  await import("../../src/lib/oauth/constants/oauth.ts");

const PREFIX = ["sk", "ant", "oat01"].join("-") + "-";
const TOKEN = `${PREFIX}TESTEsegredo0123456789abcdefghij_-XYZ`;
const CODE = "CODIGOtesteABC123xyz";
const VERIFIER = crypto.randomBytes(32).toString("base64url");
const STATE = crypto.randomBytes(32).toString("base64url");

interface Seen {
  method?: string;
  url?: string;
  contentType?: string;
  body: Record<string, unknown> | null;
}
let seen: Seen[] = [];
let handler: (req: http.IncomingMessage, res: http.ServerResponse) => void = (_req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify({ access_token: TOKEN, expires_in: 31536000 }));
};

const server = http.createServer((req, res) => {
  const chunks: Buffer[] = [];
  req.on("data", (c) => chunks.push(c));
  req.on("end", () => {
    let body: Record<string, unknown> | null = null;
    try {
      body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
      body = null;
    }
    seen.push({
      method: req.method,
      url: req.url,
      contentType: String(req.headers["content-type"] || ""),
      body,
    });
    handler(req, res);
  });
});

let stubUrl = "";
test.before(async () => {
  for (let port = 21960; port <= 21979; port++) {
    try {
      await new Promise<void>((resolve, reject) => {
        server.once("error", reject);
        server.listen(port, "127.0.0.1", () => {
          server.off("error", reject);
          resolve();
        });
      });
      break;
    } catch {
      /* port busy, try next */
    }
  }
  const addr = server.address() as AddressInfo;
  assert.ok(addr && addr.port >= 21960 && addr.port <= 21979, "stub on the reserved range");
  stubUrl = `http://127.0.0.1:${addr.port}/v1/oauth/token`;
});

test.after(async () => {
  server.closeAllConnections();
  await new Promise((r) => server.close(r));
  if (previousTokenUrl === undefined) delete process.env.CLAUDE_OAUTH_TOKEN_URL;
  else process.env.CLAUDE_OAUTH_TOKEN_URL = previousTokenUrl;
});

test.beforeEach(() => {
  seen = [];
  process.env.CLAUDE_OAUTH_TOKEN_URL = stubUrl;
  handler = (_req, res) => {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ access_token: TOKEN, expires_in: 31536000 }));
  };
});

function exchange(extra: Record<string, unknown> = {}) {
  return oauth.exchangeClaudeSetupTokenCode({
    code: CODE,
    codeVerifier: VERIFIER,
    state: STATE,
    ...extra,
  });
}

async function kindOf(fn: () => Promise<unknown>): Promise<string> {
  try {
    await fn();
  } catch (error) {
    assert.ok(error instanceof oauth.ClaudeSetupTokenExchangeError, "typed error");
    return (error as { kind: string }).kind;
  }
  assert.fail("expected the exchange to fail");
}

// ── authorize data ────────────────────────────────────────────────────────

test("setup-token authorize data: URL, single scope, fixed manual redirect, no prompt", () => {
  const data = oauth.generateClaudeSetupTokenAuthData();
  const url = new URL(data.authUrl);
  assert.equal(`${url.origin}${url.pathname}`, CLAUDE_SETUP_TOKEN_OAUTH.authorizeUrl);
  assert.notEqual(CLAUDE_SETUP_TOKEN_OAUTH.authorizeUrl, CLAUDE_CONFIG.authorizeUrl);
  assert.equal(url.searchParams.get("scope"), "user:inference");
  assert.equal(url.searchParams.get("redirect_uri"), CLAUDE_SETUP_TOKEN_OAUTH.redirectUri);
  assert.equal(url.searchParams.get("client_id"), CLAUDE_CONFIG.clientId);
  assert.equal(url.searchParams.get("code"), "true");
  assert.equal(url.searchParams.get("response_type"), "code");
  assert.equal(url.searchParams.get("code_challenge_method"), "S256");
  assert.equal(url.searchParams.has("prompt"), false, "no prompt=login in setup-token mode");
  assert.equal(data.mode, "setup_token");
  assert.equal(data.redirectUri, CLAUDE_SETUP_TOKEN_OAUTH.redirectUri);
});

test("setup-token authorize data: PKCE is S256 of the returned verifier and state differs", () => {
  const data = oauth.generateClaudeSetupTokenAuthData();
  const url = new URL(data.authUrl);
  const expected = crypto.createHash("sha256").update(data.codeVerifier).digest("base64url");
  assert.equal(url.searchParams.get("code_challenge"), expected);
  assert.equal(data.codeChallenge, expected);
  assert.equal(url.searchParams.get("state"), data.state);
  assert.notEqual(data.state, data.codeVerifier);
  assert.match(data.codeVerifier, /^[A-Za-z0-9_-]{43}$/);
  assert.notEqual(oauth.generateClaudeSetupTokenAuthData().state, data.state, "fresh each time");
});

// ── env token URL ─────────────────────────────────────────────────────────

test("resolveClaudeOAuthTokenUrl uses the env only when set to a valid http(s) URL", () => {
  const dflt = CLAUDE_SETUP_TOKEN_OAUTH.tokenUrl;
  delete process.env.CLAUDE_OAUTH_TOKEN_URL;
  assert.equal(oauth.resolveClaudeOAuthTokenUrl(), dflt);
  process.env.CLAUDE_OAUTH_TOKEN_URL = "   ";
  assert.equal(oauth.resolveClaudeOAuthTokenUrl(), dflt);
  process.env.CLAUDE_OAUTH_TOKEN_URL = "file:///etc/passwd";
  assert.equal(oauth.resolveClaudeOAuthTokenUrl(), dflt);
  process.env.CLAUDE_OAUTH_TOKEN_URL = "not a url";
  assert.equal(oauth.resolveClaudeOAuthTokenUrl(), dflt);
  process.env.CLAUDE_OAUTH_TOKEN_URL = "http://127.0.0.1:21960/v1/oauth/token";
  assert.equal(oauth.resolveClaudeOAuthTokenUrl(), "http://127.0.0.1:21960/v1/oauth/token");
});

// ── exchange ──────────────────────────────────────────────────────────────

test("exchange posts the JSON body of the CLI flow to the env URL and returns the token", async () => {
  const before = Date.now();
  const result = await exchange();
  assert.equal(result.accessToken, TOKEN);
  assert.equal(seen.length, 1);
  assert.equal(seen[0].method, "POST");
  assert.equal(seen[0].url, "/v1/oauth/token");
  assert.match(seen[0].contentType || "", /application\/json/);
  assert.deepEqual(seen[0].body, {
    grant_type: "authorization_code",
    code: CODE,
    redirect_uri: CLAUDE_SETUP_TOKEN_OAUTH.redirectUri,
    client_id: CLAUDE_CONFIG.clientId,
    code_verifier: VERIFIER,
    state: STATE,
    expires_in: 31536000,
  });
  const expiresMs = Date.parse(result.expiresAt);
  assert.ok(
    Math.abs(expiresMs - (before + 31536000 * 1000)) < 10_000,
    "expiresAt = now + expires_in"
  );
});

test("expires_in from the response drives expiresAt; absent or invalid falls back to 365 days", async () => {
  handler = (_req, res) => {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ access_token: TOKEN, expires_in: 3600 }));
  };
  let t = Date.now();
  let r = await exchange();
  assert.ok(Math.abs(Date.parse(r.expiresAt) - (t + 3600_000)) < 10_000);

  for (const body of [
    { access_token: TOKEN },
    { access_token: TOKEN, expires_in: "soon" },
    { access_token: TOKEN, expires_in: -5 },
    { access_token: TOKEN, expires_in: null },
  ]) {
    handler = (_req, res) => {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(body));
    };
    t = Date.now();
    r = await exchange();
    assert.ok(
      Math.abs(Date.parse(r.expiresAt) - (t + 365 * 86_400_000)) < 10_000,
      `fallback for ${JSON.stringify((body as { expires_in?: unknown }).expires_in)}`
    );
  }
});

test("refresh_token and other fields of the response are discarded", async () => {
  handler = (_req, res) => {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        access_token: TOKEN,
        refresh_token: "REFRESH-FICTICIO-nao-gravar",
        expires_in: 31536000,
        scope: "user:inference",
        account: { email_address: "x@example.invalid" },
      })
    );
  };
  const result = (await exchange()) as unknown as Record<string, unknown>;
  assert.deepEqual(Object.keys(result).sort(), ["accessToken", "expiresAt"]);
  assert.ok(!JSON.stringify(result).includes("REFRESH-FICTICIO"));
});

test("4xx from upstream is invalid_grant", async () => {
  for (const status of [400, 401, 403, 404, 422]) {
    handler = (_req, res) => {
      res.writeHead(status, { "content-type": "application/json" });
      res.end(JSON.stringify({ error: "invalid_grant", error_description: "corpo secreto" }));
    };
    assert.equal(await kindOf(exchange), "invalid_grant", `status ${status}`);
  }
});

test("5xx, 408, 429, redirects, bad JSON and missing access_token are upstream_unavailable", async () => {
  for (const status of [408, 429, 500, 502, 503]) {
    handler = (_req, res) => {
      res.writeHead(status);
      res.end("x");
    };
    assert.equal(await kindOf(exchange), "upstream_unavailable", `status ${status}`);
  }
  seen = [];
  handler = (_req, res) => {
    res.writeHead(302, { location: `${stubUrl}-other` });
    res.end();
  };
  assert.equal(await kindOf(exchange), "upstream_unavailable", "redirect is not followed");
  assert.equal(seen.length, 1, "the redirect target was not requested");

  handler = (_req, res) => {
    res.writeHead(200, { "content-type": "application/json" });
    res.end("<html>not json");
  };
  assert.equal(await kindOf(exchange), "upstream_unavailable");

  for (const body of [{}, { access_token: 42 }, { access_token: "" }, []]) {
    handler = (_req, res) => {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(body));
    };
    assert.equal(await kindOf(exchange), "upstream_unavailable", JSON.stringify(body));
  }
});

test("a token that does not look like a setup token is upstream_invalid_token", async () => {
  const wrongPrefix = ["sk", "ant", "api03"].join("-") + "-TESTE0123456789012345678901";
  for (const bad of [wrongPrefix, `${PREFIX}curto`, "abc"]) {
    handler = (_req, res) => {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ access_token: bad, expires_in: 31536000 }));
    };
    assert.equal(await kindOf(exchange), "upstream_invalid_token", bad.slice(0, 12));
  }
});

test("timeout and network failure are upstream_unavailable", async () => {
  handler = () => {
    /* never answers */
  };
  assert.equal(await kindOf(() => exchange({ timeoutMs: 150 })), "upstream_unavailable");

  const closed = http.createServer();
  await new Promise<void>((r) => closed.listen(0, "127.0.0.1", () => r()));
  const port = (closed.address() as AddressInfo).port;
  await new Promise((r) => closed.close(r));
  process.env.CLAUDE_OAUTH_TOKEN_URL = `http://127.0.0.1:${port}/v1/oauth/token`;
  assert.equal(await kindOf(exchange), "upstream_unavailable");
});

test("errors and logs never carry the code, verifier, state, token or upstream body", async () => {
  const lines: string[] = [];
  const original = { ...console };
  const grab = (...a: unknown[]) => lines.push(a.map(String).join(" "));
  console.log = console.warn = console.error = console.info = grab;
  const messages: string[] = [];
  try {
    for (const status of [400, 500]) {
      handler = (_req, res) => {
        res.writeHead(status, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: "x", detail: `eco ${CODE} ${VERIFIER} ${TOKEN}` }));
      };
      try {
        await exchange();
      } catch (e) {
        messages.push(String((e as Error).message), String((e as Error).stack));
      }
    }
  } finally {
    Object.assign(console, original);
  }
  const all = [...lines, ...messages].join("\n");
  for (const secret of [CODE, VERIFIER, STATE, TOKEN, "eco "]) {
    assert.ok(!all.includes(secret), `leaked ${secret.slice(0, 6)}`);
  }
});

// ── pasted code parsing ───────────────────────────────────────────────────

test("splitClaudePastedCode accepts code#state or code, and rejects mismatches", () => {
  assert.deepEqual(oauth.splitClaudePastedCode(`${CODE}#${STATE}`, STATE), { code: CODE });
  assert.deepEqual(oauth.splitClaudePastedCode(`  ${CODE}  `, STATE), { code: CODE });
  assert.deepEqual(oauth.splitClaudePastedCode(`${CODE}#`, STATE), { code: CODE });
  assert.deepEqual(oauth.splitClaudePastedCode(`${CODE}#${STATE}x`, STATE), {
    error: "state_mismatch",
  });
  assert.deepEqual(oauth.splitClaudePastedCode(`${CODE}#a#b`, STATE), { error: "invalid_code" });
  assert.deepEqual(oauth.splitClaudePastedCode("", STATE), { error: "invalid_code" });
  assert.deepEqual(oauth.splitClaudePastedCode(`#${STATE}`, STATE), { error: "invalid_code" });
  assert.deepEqual(oauth.splitClaudePastedCode("co de", STATE), { error: "invalid_code" });
  assert.deepEqual(oauth.splitClaudePastedCode("a".repeat(513), STATE), { error: "invalid_code" });
});

test("an upstream response above 64 KB is upstream_unavailable and is cut while streaming", async () => {
  let written = 0;
  handler = (_req, res) => {
    res.writeHead(200, { "content-type": "application/json" });
    const timer = setInterval(() => {
      if (res.destroyed || res.writableEnded || written > 50 * 1024 * 1024) {
        clearInterval(timer);
        if (!res.destroyed) res.end();
        return;
      }
      written += 16 * 1024;
      res.write(Buffer.alloc(16 * 1024, 0x20));
    }, 1);
  };
  assert.equal(await kindOf(exchange), "upstream_unavailable");
  assert.ok(written < 10 * 1024 * 1024, "did not buffer the whole body");
});

test("a tiny positive expires_in is not trusted (fallback to 365 days)", async () => {
  handler = (_req, res) => {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ access_token: TOKEN, expires_in: 1e-300 }));
  };
  const t = Date.now();
  const r = await exchange();
  assert.ok(Math.abs(Date.parse(r.expiresAt) - (t + 365 * 86_400_000)) < 10_000);
});
