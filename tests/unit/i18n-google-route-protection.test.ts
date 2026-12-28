import test from "node:test";
import assert from "node:assert/strict";

const google = await import("../../scripts/i18n/lib/google-translate.mjs");

// No network: a fake of the keyless endpoint that rewrites every word it can see, as the real one
// did when it answered "/v1/modelos" for "/v1/models".
const fetchImpl = async (_url: string, init: { body: string }) => ({
  ok: true,
  status: 200,
  json: async () =>
    new URLSearchParams(init.body).getAll("q").map((html) =>
      html
        .split(/(<[^>]+>)/)
        .map((part) =>
          part.startsWith("<") || /^zq[a-z]+$/.test(part) ? part : part.replace(/[a-z]+/g, "x")
        )
        .join("")
    ),
});

const ROUTES: [text: string, routes: string[]][] = [
  ["Import from /models", ["/models"]],
  ["The router selects /responses automatically.", ["/responses"]],
  ["Chat Completions (/chat/completions)", ["/chat/completions"]],
  ["Management endpoints (/dashboard, /api/*) require a session", ["/dashboard", "/api/*"]],
  [
    "Read them through GET /v1/me/sessions/{id}/messages after the run",
    ["/v1/me/sessions/{id}/messages"],
  ],
  ["{count} provider(s) blocked from /models", ["{count}", "/models"]],
  ["Open **/v1/models** now", ["**/v1/models**"]],
];

test("google engine leaves an API route as it is and translates the text around it", async () => {
  const out = await google.translateStringsWithGoogle(
    ROUTES.map(([text]) => text),
    "es",
    { fetchImpl, backoffMs: 1, apiKey: "" }
  );
  ROUTES.forEach(([text, routes], i) => {
    const value = out[i];
    assert.ok(value, `no translation for: ${text}`);
    for (const route of routes) assert.ok(value.includes(route), `${route} missing from: ${value}`);
    assert.notEqual(value, text, "the text around the route must still be translated");
  });
});

test("a slash between words is not an API route", () => {
  const masked = (text: string) =>
    google.maskInline(text).tokens.map((token: { raw: string }) => token.raw);
  assert.deepEqual(masked("Turn it on / off"), []);
  assert.deepEqual(masked("Call /v1/models. Then wait"), ["/v1/models"]);
});
