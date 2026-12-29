import assert from "node:assert/strict";
import test from "node:test";

import { CREDENTIAL_PATTERNS } from "../../open-sse/utils/credentialPatterns.ts";
import { redactCredentials } from "../../src/lib/guardrails/credentialMasker.ts";
import {
  addValue,
  credentialSpans,
  cutOutsideSpans,
  dropHead,
  joinedSpans,
  maskSpans,
  type HeldValues,
} from "../../src/lib/credentialSpans.ts";

// The metadata window needs to know where the catalog masks a text, not only the masked text.
// These tests tie the positions to `redactCredentials`: masking them gives the same result.

const hex = (length: number) => "0123456789abcdef".repeat(4).slice(0, length);
const word = (length: number) => "Q7w2E9r4T1y6U3i8".repeat(6).slice(0, length);

// One text per catalog pattern, by name. Assembled in parts, none of them real.
const SAMPLES: Record<string, string> = {
  openai_proj: "sk" + "-proj-" + word(32),
  openai: "sk" + "-" + word(48),
  anthropic: "sk" + "-ant-api03-" + word(32),
  anthropic_alt: "sk" + "-ant-" + word(32),
  groq: "gsk" + "_" + word(36),
  xai: "xai" + "-" + word(36),
  oma_live: "oma" + "_live_" + word(32),
  google: "AI" + "za" + word(35),
  huggingface: "hf" + "_" + word(34),
  replicate: "r8" + "_" + word(37),
  github: "gh" + "p_" + word(36),
  slack: "xox" + "b-" + word(24),
  linear: "lin" + "_api_" + word(40),
  notion: "secret" + "_" + word(43),
  npm: "npm" + "_" + word(36),
  postman: "PM" + "AK-" + hex(8) + "-" + hex(32),
  discord: "M" + word(23) + "." + word(6) + "." + word(27),
  stripe: "sk" + "_live_" + word(27),
  square: "sq0" + "atp-" + word(22),
  aws_access_key: "AK" + "IA" + "ABCDEFGHIJKLMNOP",
  twilio: "S" + "K" + hex(32),
  sendgrid: "SG" + "." + word(22) + "." + word(43),
  mailgun: "key" + "-" + hex(32),
  private_key:
    "-----BEGIN RSA PRIVATE" + " KEY-----" + word(60) + "-----END RSA PRIVATE" + " KEY-----",
  jwt: "ey" + "J" + word(20) + "." + word(27) + "." + word(22),
  connection_string: "postgres" + "://" + "admin:" + word(13) + "@db.internal:5432/prod",
  auth_header: "Authorization: Bearer " + word(30),
  labelled_secret: "DB_PASS" + "WORD=" + word(16),
  openai_compatible: "sk" + "-" + hex(32),
};

const throughSpans = (text: string) => maskSpans(text, credentialSpans(text));

test("every catalog pattern has a sample that the catalog masks", () => {
  assert.deepEqual(
    Object.keys(SAMPLES).sort(),
    CREDENTIAL_PATTERNS.map((pattern) => pattern.name).sort()
  );
  for (const [name, sample] of Object.entries(SAMPLES))
    assert.ok(redactCredentials(sample).modified, name + " is not masked");
});

test("masking the spans of a text gives what the catalog gives", () => {
  const samples = Object.values(SAMPLES);
  const joined = samples.flatMap((left) =>
    samples.flatMap((right) => ["", " ", "x", "_", "7", "="].map((glue) => left + glue + right))
  );
  const nested = [
    SAMPLES.private_key.replace(word(60), "a " + SAMPLES.groq + " b"),
    "postgres" + "://" + "admin:" + SAMPLES.groq + "@db.internal",
    "Authorization: Bearer " + SAMPLES.jwt,
    "api_key=" + SAMPLES.openai_proj + "/tail",
    "plain text",
    "",
  ];
  for (const text of [...samples, ...joined, ...nested])
    assert.equal(throughSpans(text), redactCredentials(text).text);
});

test("an image data URL has no span", () => {
  const image = "data:image/png;base64," + "AAAA" + SAMPLES.google;
  assert.deepEqual(credentialSpans(image), []);
  assert.equal(throughSpans(image + " " + SAMPLES.groq), image + " [REDACTED:groq]");
});

test("spans that cross become one, and spans that touch stay two", () => {
  const span = (start: number, end: number, label: string) => ({ start, mask: start, end, label });
  assert.equal(maskSpans("0123456789", [span(4, 8, "[b]"), span(1, 5, "[a]")]), "0[a]89");
  assert.equal(maskSpans("0123456789", [span(1, 8, "[a]"), span(3, 5, "[b]")]), "0[a]89");
  assert.equal(maskSpans("0123456789", [span(1, 4, "[a]"), span(4, 8, "[b]")]), "0[a][b]89");
});

test("a cut inside a span moves back to its start, label included", () => {
  const spans = [
    { start: 2, mask: 6, end: 10, label: "[a]" },
    { start: 8, mask: 8, end: 20, label: "[b]" },
  ];
  assert.equal(cutOutsideSpans(spans, 25), 25);
  assert.equal(cutOutsideSpans(spans, 20), 20);
  // Leaving the second span lands inside the first one.
  assert.equal(cutOutsideSpans(spans, 15), 2);
  assert.equal(cutOutsideSpans(spans, 4), 2);
  assert.equal(cutOutsideSpans(spans, 2), 2);
});

test("a credential next to one that a value already has is found", () => {
  const own = credentialSpans(SAMPLES.groq);
  const text = SAMPLES.groq + SAMPLES.groq;
  // The catalog reads the start of the second one as the tail of the first, and the two spans cross.
  assert.ok(redactCredentials(text).text.endsWith(word(36)));
  assert.equal(maskSpans(text, joinedSpans(text, own)), "[REDACTED:groq]");
  assert.deepEqual(joinedSpans(text, []), credentialSpans(text));
});

test("own spans that cross or nest are blanked once", () => {
  const span = (start: number, end: number) => ({ start, mask: start, end, label: "[a]" });
  const text = "0123456789" + SAMPLES.github;
  for (const own of [
    [span(1, 5), span(4, 6)],
    [span(1, 8), span(3, 5)],
    [span(1, 5), span(4, 10)],
  ]) {
    const found = joinedSpans(text, own);
    assert.ok(found.some(({ start, end }) => start === 10 && end === text.length));
  }
});

const NONE: HeldValues = { spans: [], starts: [] };
const known = { prefixes: ["gsk_", "sk-", "oma_live_"], window: 512 };

function heldAfter(values: string[]): { held: string; values: HeldValues } {
  let held = "";
  let state = NONE;
  for (const value of values) {
    state = addValue(state, held, value, known);
    held += value;
  }
  return { held, values: state };
}

test("a credential in four values is found whatever is around it", () => {
  const text = SAMPLES.discord;
  const pieces = [0, 15, 30, 45].map((at) => text.slice(at, at === 45 ? undefined : at + 15));
  const { held, values } = heldAfter(["x", ...pieces, "x"]);
  assert.equal(redactCredentials(held).modified, false);
  assert.equal(maskSpans(held, values.spans), "x[REDACTED:discord]x");
});

test("a value that opens with a fixed prefix is read for as long as the window", () => {
  const pieces = [...SAMPLES.groq];
  assert.equal(
    maskSpans("x" + SAMPLES.groq, heldAfter(["x", ...pieces]).values.spans),
    "x[REDACTED:groq]"
  );
  const { values } = heldAfter(["x", "gsk_", ..."-".repeat(600)]);
  assert.ok(!values.starts.includes(1));
});

test("a value stays known while it can still become a fixed prefix", () => {
  // One character at a time, the start is no longer one of the latest values when `oma_live_` ends.
  const text = SAMPLES.oma_live;
  const { values } = heldAfter(["x", ...text]);
  assert.equal(maskSpans("x" + text, values.spans), "x[REDACTED:oma]");
});

test("a label that came in an earlier value stays with the value it names", () => {
  const label = "Authorization: ";
  const text = SAMPLES.openai_proj;
  const { held, values } = heldAfter([label, text.slice(0, 20), text.slice(20)]);
  assert.equal(maskSpans(held, values.spans), label + "[REDACTED:openai]");
  // A cut inside the credential leaves before the label.
  assert.equal(cutOutsideSpans(values.spans, label.length + 5), 0);
});

test("the values that are read again are bounded, and the spans stay apart", () => {
  // The latest four and the new one, plus eight that open with a prefix.
  const bounds = { x: 5, s: 5, "-": 5, "sk-": 13, [SAMPLES.groq]: 13 };
  for (const [value, bound] of Object.entries(bounds)) {
    const { values } = heldAfter(Array(300).fill(value));
    assert.equal(values.starts.length, bound, value);
    values.spans.slice(1).forEach(({ mask }, at) => assert.ok(mask >= values.spans[at].end));
  }
});

test("an empty value changes nothing, and the head takes its spans and starts with it", () => {
  const { held, values } = heldAfter(["ab", SAMPLES.groq, " cd"]);
  assert.deepEqual(addValue(values, held, "", known), values);
  assert.deepEqual(dropHead(values, 2), heldAfter([SAMPLES.groq, " cd"]).values);
  assert.deepEqual(dropHead(values, 2 + SAMPLES.groq.length), { spans: [], starts: [0] });
});
