// A pasted Gemini credential can be a bare PSID value, a full Cookie header, or a browser-export JSON
// (flat, or wrapped in a `cookies` object). normalizeGeminiCookieInput turns each into a `name=value;`
// header, and normalizeGeminiValidationCookie also strips a pasted `Cookie:` prefix and returns null
// unless the result carries a non-empty __Secure-1PSID. All values below are obvious placeholders.
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  normalizeGeminiCookieInput,
  normalizeGeminiValidationCookie,
} from "../../open-sse/utils/geminiCookies.ts";

test("a bare value becomes the default PSID cookie, and a custom name is honoured", () => {
  assert.equal(normalizeGeminiCookieInput("  FAKE-PSID-VALUE  "), "__Secure-1PSID=FAKE-PSID-VALUE");
  assert.equal(normalizeGeminiCookieInput("FAKE", "OTHER"), "OTHER=FAKE");
});

test("empty and blank input stay empty", () => {
  assert.equal(normalizeGeminiCookieInput(""), "");
  assert.equal(normalizeGeminiCookieInput("   "), "");
});

test("a value that already holds a pair is kept as pasted", () => {
  assert.equal(normalizeGeminiCookieInput("a=1; b=2"), "a=1; b=2");
});

test("a flat JSON export becomes a cookie header, skipping blank and non-string values", () => {
  const raw = JSON.stringify({
    "__Secure-1PSID": " FAKE-1 ",
    "__Secure-1PSIDTS": "FAKE-2",
    empty: "  ",
    n: 5,
  });
  assert.equal(normalizeGeminiCookieInput(raw), "__Secure-1PSID=FAKE-1; __Secure-1PSIDTS=FAKE-2");
});

test("a JSON export wrapped in a cookies object is unwrapped", () => {
  const raw = JSON.stringify({ cookies: { "__Secure-1PSID": "FAKE-1" }, other: "ignored" });
  assert.equal(normalizeGeminiCookieInput(raw), "__Secure-1PSID=FAKE-1");
});

const exportedCookies = [
  { name: "__Secure-1PSID", value: "FAKE-1==", domain: ".google.com", path: "/" },
  { name: "__Secure-1PSIDTS", value: "FAKE-2" },
];

test("a Cookie-Editor array becomes a cookie header without browser metadata", () => {
  const raw = JSON.stringify(exportedCookies);
  assert.equal(normalizeGeminiCookieInput(raw), "__Secure-1PSID=FAKE-1==; __Secure-1PSIDTS=FAKE-2");
});

test("a Cookie-Editor array wrapped in a cookies property is unwrapped", () => {
  const raw = JSON.stringify({ cookies: exportedCookies, version: "1" });
  assert.equal(normalizeGeminiCookieInput(raw), "__Secure-1PSID=FAKE-1==; __Secure-1PSIDTS=FAKE-2");
});

test("empty arrays and arrays with invalid cookie names or values are rejected", () => {
  const invalidArrays = [
    [],
    [{ name: "", value: "FAKE-1" }],
    [{ name: "invalid;name", value: "FAKE-1" }],
    [{ name: "__Secure-1PSID", value: 5 }],
    [{ name: "other", value: "FAKE-1; __Secure-1PSID=FAKE-2" }],
    [{ name: "__Secure-1PSID", value: "FAKE-1\r\n" }],
  ];
  for (const cookies of invalidArrays) {
    for (const input of [cookies, { cookies }]) {
      const raw = JSON.stringify(input);
      assert.equal(normalizeGeminiCookieInput(raw), "", raw);
      assert.equal(normalizeGeminiValidationCookie(raw), null, raw);
    }
  }
});

test("an export without a non-empty PSID is rejected for connection validation", () => {
  for (const cookies of [
    [{ name: "other", value: "FAKE-1" }],
    [{ name: "__Secure-1PSID", value: "" }],
  ]) {
    for (const input of [cookies, { cookies }]) {
      assert.equal(normalizeGeminiValidationCookie(JSON.stringify(input)), null);
    }
  }
});

test("invalid or valueless JSON falls back to the bare-value rule", () => {
  assert.equal(normalizeGeminiCookieInput("{not json"), "__Secure-1PSID={not json");
  assert.equal(normalizeGeminiCookieInput('{"a":""}'), '__Secure-1PSID={"a":""}');
});

test("validation strips a Cookie: prefix and keeps a header that carries the PSID", () => {
  assert.equal(
    normalizeGeminiValidationCookie("Cookie: __Secure-1PSID=FAKE-1; other=2"),
    "__Secure-1PSID=FAKE-1; other=2"
  );
  assert.equal(normalizeGeminiValidationCookie("FAKE-BARE"), "__Secure-1PSID=FAKE-BARE");
});

test("validation returns null when the PSID is missing or empty", () => {
  assert.equal(normalizeGeminiValidationCookie("other=2; another=3"), null);
  assert.equal(normalizeGeminiValidationCookie("__Secure-1PSID=; other=2"), null);
  assert.equal(normalizeGeminiValidationCookie("   "), null);
});

test("the PSID name is matched without regard to case", () => {
  assert.equal(normalizeGeminiValidationCookie("__secure-1psid=FAKE-1"), "__secure-1psid=FAKE-1");
});

// #22589: pairs separated by commas, spaces or newlines (in either order) used to be sent as one
// malformed cookie. Cookie values cannot contain those characters, so they are split into a header.
test("pairs separated by commas, spaces or newlines become a cookie header", () => {
  const header = "__Secure-1PSID=FAKE-1; __Secure-1PSIDTS=FAKE-2";
  for (const raw of [
    "__Secure-1PSID=FAKE-1, __Secure-1PSIDTS=FAKE-2",
    "__Secure-1PSID=FAKE-1,__Secure-1PSIDTS=FAKE-2",
    "__Secure-1PSID=FAKE-1 __Secure-1PSIDTS=FAKE-2",
    "__Secure-1PSID=FAKE-1\n__Secure-1PSIDTS=FAKE-2\n",
    "__Secure-1PSID=FAKE-1,\r\n  __Secure-1PSIDTS=FAKE-2",
    "__Secure-1PSID=FAKE-1;\n__Secure-1PSIDTS=FAKE-2",
    "__Secure-1PSID=FAKE-1;\r\n__Secure-1PSIDTS=FAKE-2",
  ]) {
    assert.equal(normalizeGeminiCookieInput(raw), header, JSON.stringify(raw));
    assert.equal(normalizeGeminiValidationCookie(raw), header, JSON.stringify(raw));
  }
});

test("validation finds the PSID in a comma paste that lists PSIDTS first", () => {
  assert.equal(
    normalizeGeminiValidationCookie("__Secure-1PSIDTS=FAKE-2, __Secure-1PSID=FAKE-1"),
    "__Secure-1PSIDTS=FAKE-2; __Secure-1PSID=FAKE-1"
  );
});

test("a semicolon header is kept byte-for-byte", () => {
  for (const raw of ["a=1; b=2", "a=1;b=2", "__Secure-1PSID=FAKE-1==; NID=511=x"]) {
    assert.equal(normalizeGeminiCookieInput(raw), raw);
  }
});

test("the shared normalizer strips a pasted Cookie: prefix, as validation does", () => {
  const header = "__Secure-1PSID=FAKE-1; __Secure-1PSIDTS=FAKE-2";
  assert.equal(normalizeGeminiCookieInput(`Cookie: ${header}`), header);
  assert.equal(normalizeGeminiCookieInput(`cookie:${header}`), header);
  assert.equal(
    normalizeGeminiCookieInput("Cookie: __Secure-1PSID=FAKE-1, __Secure-1PSIDTS=FAKE-2"),
    header
  );
  assert.equal(normalizeGeminiCookieInput("Cookie: FAKE-BARE"), "__Secure-1PSID=FAKE-BARE");
});
